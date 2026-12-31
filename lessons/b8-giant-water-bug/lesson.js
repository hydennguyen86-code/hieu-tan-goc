/* Grade 8 Natural Science (Biology, extension) — Giant water bug (Lethocerus indicus):
 * breathing air with tail tubes, laying eggs above water tended by the father, rice-field food
 * chain, and causes of decline.
 *
 * Sources consulted (verified 2026-12-31):
 * - Tạp chí Khoa học và Công nghệ ĐH Nguyễn Tất Thành (28/7/2026), sinh học và tập tính sinh sản
 *   cà cuống: https://jstdata.ntt.edu.vn/index.php/jst/article/download/1027/887/3596 [trích]
 * - Danh lục Đỏ Việt Nam 2023 — Lethocerus indicus (VU, giảm > 30 % trong ~30 năm):
 *   http://vnredlist.vast.vn/lethocerus-indicus/ [trích]
 * - Tạp chí Sinh học (Vũ Quang Mạnh, Lê Thị Bích Lam), sinh học cà cuống tại Việt Nam:
 *   https://vjs.ac.vn/vjbio/article/download/953/pdf%28Vietnamese%29/2891 [trích]
 * - Science & Technology Development Journal (STDJ 2023), môi trường sống ruộng lúa (< 50 cm, 81 %):
 *   https://std.vnuhcmjournal.com.vn/index.php/std/article/view/3994 [trích]
 * - Video VI (VTV10, verified 2026-12-31): https://www.youtube.com/watch?v=jPG73jRLZK0 [xem]
 * - Video EN (Deep Look, verified 2026-12-31): https://www.youtube.com/watch?v=lDfcEj4GhVQ [xem]
 *
 * Note: Practice scenarios and numeric problem figures are clearly marked as supposed ("giả sử")
 * classroom examples; pond table B uses 38 cm (<= 50 cm) so p6 numbers stay disjoint from p4. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, D = KL.widgets['b8-giant-water-bug/lab'].model.draw;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|giờ|phút|ngày|đêm|lần|ổ|trứng|con|năm|câu|giọt|đợt|bậc|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|hours?|minutes?|days?|nights?|trips?|clutches?|eggs?|bugs?|years?|cases?|drops?|sprays?|%)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function opt(vi, en, fvi, fen, right) {
    var o = { text: q(vi, en), feedback: q(fvi, fen) };
    if (right) o.correct = true;
    return o;
  }

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    WATER = '#bae6fd', WATER_DK = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', NIGHT = '#1e293b';

  /* ---------- Figures (every SVG verified under Rule 91) ---------- */
  var FIG_HOOK = {
    svg: S.card(
      D.pondBox(18, 16, 364, 152, 114, false) +
      D.plantStem(195, 28, 150, {}) +
      D.eggCluster(195, 68, { wet: true }) +
      D.waterBug(168, 72, { scale: 0.85, deg: 5 }) +
      S.arrow(132, 110, 132, 68, BLUE, 4) +
      S.arrow(248, 68, 248, 110, WATER_DK, 4) +
      S.t(200, 198, 'Bố leo lên tưới: vì sao?', 'Father climbs to wet: why?', { size: 22, weight: 700, fill: INK }), 246),
    alt: q('Cà cuống bố bám cạnh ổ trứng trên cọng cây cao hơn mặt nước, mũi tên lên xuống giữa nước và ổ trứng kèm câu hỏi vì sao.',
      'A father giant water bug clings beside an egg clutch on a stem above water, with up-and-down arrows between water and clutch asking why.')
  };

  var FIG_AIR = {
    svg: S.card(
      D.pondBox(20, 16, 360, 138, 68, false) +
      D.waterBug(190, 102, { scale: 1.05, deg: 180 }) +
      S.arrow(190, 34, 190, 62, BLUE, 4) +
      S.t(200, 186, 'Hai ống thở chạm mặt nước', 'Two tail tubes touch air', { size: 22, weight: 700, fill: INK }), 232),
    alt: q('Cà cuống chúc đầu dưới nước, hai ống thở nhỏ ở đuôi chạm mặt nước để lấy không khí.',
      'A giant water bug hangs head-down underwater with two tiny tail tubes touching the water surface to take in air.')
  };

  var FIG_CARE = {
    svg: S.card(
      D.pondBox(20, 16, 360, 138, 108, false) +
      D.plantStem(200, 26, 140, {}) +
      D.eggCluster(200, 68, { wet: true }) +
      D.waterBug(172, 72, { scale: 0.85, deg: 0 }) +
      S.t(200, 186, 'Ổ trên cọng cây, bố tưới', 'Clutch on stem, dad wets', { size: 22, weight: 700, fill: INK }), 232),
    alt: q('Ổ trứng bám quanh cọng cây phía trên mặt nước có cà cuống bố bám cạnh giữ ẩm và canh trứng.',
      'An egg clutch packed around a stem above water with the father clinging beside it to keep it moist and guarded.')
  };

  var FIG_HATCH = {
    svg: S.card(
      D.pondBox(20, 16, 360, 138, 96, false) +
      D.plantStem(150, 26, 140, {}) +
      D.eggCluster(150, 60, { hatched: true }) +
      S.arrow(174, 72, 224, 114, GREEN, 4) +
      D.waterBug(256, 122, { scale: 0.55, deg: 120 }) +
      D.waterBug(298, 118, { scale: 0.55, deg: 150 }) +
      S.t(200, 186, 'Nở sau 6–13 ngày', 'Hatch in 6–13 days', { size: 22, weight: 700, fill: INK }), 232),
    alt: q('Trứng mở nắp sau 6 đến 13 ngày, cà cuống non rơi xuống nước tự săn mồi.',
      'Eggs open after 6 to 13 days and nymphs drop into the water to hunt.')
  };

  var FIG_HABITAT = {
    svg: S.card(
      D.pondBox(20, 16, 360, 138, 96, false) +
      D.plantStem(95, 34, 140, {}) + D.plantStem(155, 42, 140, {}) +
      D.plantStem(245, 36, 140, {}) + D.plantStem(305, 44, 140, {}) +
      D.waterBug(200, 118, { scale: 0.72, deg: 90 }) +
      S.t(200, 186, 'Ruộng lúa nông dưới 50 cm', 'Shallow rice field < 50 cm', { size: 22, weight: 700, fill: INK }), 232),
    alt: q('Ruộng lúa ngập nước nông dưới 50 cm có nhiều khóm cỏ nước nơi cà cuống ẩn nấp và săn mồi.',
      'A shallow flooded rice field under 50 cm deep with aquatic plants where giant water bugs hide and hunt.')
  };

  var FIG_THREAT = {
    svg: S.card(
      D.pondBox(20, 16, 360, 138, 108, true) +
      D.path('M310,140 V34 H270', '#94a3b8', 4) +
      D.dot(270, 38, 8, '#fef08a', AMBER) +
      D.waterBug(210, 62, { scale: 0.65, deg: 55 }) +
      S.arrow(226, 56, 256, 44, AMBER, 3.5) +
      S.t(200, 186, 'Đèn sáng, thuốc sâu', 'Lights & pesticides', { size: 22, weight: 700, fill: INK }), 232),
    alt: q('Cảnh đêm bên ruộng lúa có đèn đường sáng hút cà cuống bay tới, minh họa nguyên nhân suy giảm số lượng.',
      'A night rice-field scene with a bright streetlight attracting a flying giant water bug, showing causes of decline.')
  };

  var FIG_TANK = {
    svg: S.card(
      D.rect(60, 20, 280, 130, '#e0f2fe', LINE, 2.5, 8) +
      D.rect(63, 86, 274, 61, WATER, null, 0, 4) +
      D.path('M63,86 H337', WATER_DK, 2) +
      D.plantStem(150, 36, 142, {}) + D.eggCluster(150, 62, { wet: true }) +
      D.waterBug(126, 66, { scale: 0.68, deg: 0 }) +
      D.plantStem(256, 42, 142, {}) +
      S.t(200, 186, 'Nuôi trong bể sạch', 'Clean breeding tank', { size: 22, weight: 700, fill: INK }), 232),
    alt: q('Bể nuôi cà cuống có nước sạch và cọng cây nhô lên trên mặt nước để đẻ trứng.',
      'A clean breeding tank with plant stems rising above the water surface for egg laying.')
  };

  var FIG_SUMMARY = {
    svg: S.card(
      D.pondBox(18, 16, 364, 140, 102, false) +
      D.plantStem(120, 28, 142, {}) + D.eggCluster(120, 64, { wet: true }) +
      D.waterBug(94, 68, { scale: 0.72, deg: 0 }) +
      D.waterBug(265, 122, { scale: 0.72, deg: 180 }) +
      S.t(200, 188, 'Thở khí · Trứng trên cạn', 'Air breather · Eggs above', { size: 22, weight: 700, fill: INK }), 236),
    alt: q('Tóm tắt hai đặc điểm chính: cà cuống thở không khí ở mặt nước và đẻ trứng trên cọng cây có bố tưới.',
      'Summary of two key traits: giant water bugs breathe air at the surface and lay eggs on stems tended by the father.')
  };

  /* Question figures */
  var FIG_C1 = {
    svg: S.card(
      D.pondBox(18, 16, 364, 142, 108, false) +
      D.plantStem(170, 30, 144, {}) +
      D.eggCluster(170, 72, {}) +
      S.t(290, 78, '?', '?', { size: 34, weight: 800, fill: RED }) +
      S.t(200, 190, 'Vắng bố: chăm trứng sao?', 'No father: how to help?', { size: 22, weight: 700, fill: INK }), 238),
    alt: q('Ổ trứng trên cọng cây trong bể nuôi, không có cà cuống bố ở cạnh, kèm dấu hỏi.',
      'An egg clutch on a stem in a breeding tank with no father beside it, and a question mark.')
  };

  var FIG_C2 = {
    svg: S.card(
      D.rect(18, 16, 364, 142, NIGHT, LINE, 2, 10) +
      D.rect(20, 122, 360, 34, '#475569', null, 0, 4) +
      D.dot(200, 36, 10, '#fef08a', AMBER) +
      D.waterBug(200, 130, { scale: 0.72, deg: 90 }) +
      S.t(334, 86, '?', '?', { size: 34, weight: 800, fill: '#facc15' }) +
      S.t(200, 190, 'Rơi dưới đèn hiên ban đêm', 'Under porch light at night', { size: 22, weight: 700, fill: INK }), 238),
    alt: q('Ban đêm một con cà cuống nằm lật ngửa dưới bóng đèn hiên nhà, kèm dấu hỏi cách xử lí an toàn.',
      'At night a giant water bug lies upside-down under a porch light, with a question mark on what to do safely.')
  };

  var FIG_P1 = {
    svg: S.card(
      D.rect(14, 34, 78, 92, '#ecfdf5', GREEN, 2, 10) +
      D.rect(112, 34, 78, 92, '#e0f2fe', WATER_DK, 2, 10) +
      D.rect(210, 34, 78, 92, '#fef3c7', AMBER, 2, 10) +
      D.rect(308, 34, 78, 92, '#f8fafc', LINE, 2, 10) +
      S.arrow(94, 80, 110, 80, LINE, 3) +
      S.arrow(192, 80, 208, 80, LINE, 3) +
      S.arrow(290, 80, 306, 80, LINE, 3) +
      D.plantStem(53, 52, 114, {}) +
      D.oval(146, 80, 12, 7, '#475569', INK) + D.path('M158,80 Q168,75 174,82', '#475569', 2.5) +
      D.waterBug(249, 82, { scale: 0.85, deg: 0 }) +
      D.oval(344, 84, 14, 9, '#ffffff', LINE) + D.path('M354,78 L360,60 L372,62', LINE, 2.5) +
      S.t(249, 162, '?', '?', { size: 32, weight: 800, fill: RED }) +
      S.t(200, 198, 'Rong → Nòng nọc → ? → Cò', 'Algae → Tadpole → ? → Egret', { size: 22, weight: 700, fill: INK }), 246),
    alt: q('Sơ đồ chuỗi thức ăn gồm 4 ô nối mũi tên: rong nước đến nòng nọc đến cà cuống đến cò, có dấu hỏi dưới ô cà cuống.',
      'A 4-box food chain diagram with arrows from algae to tadpole to giant water bug to egret, with a question mark under the bug.')
  };

  var FIG_P2 = {
    svg: S.card(
      D.pondBox(18, 16, 364, 142, 122, false) +
      D.plantStem(110, 78, 144, {}) + D.eggCluster(110, 104, {}) +
      D.plantStem(220, 24, 144, {}) + D.eggCluster(220, 50, {}) +
      S.t(320, 82, '?', '?', { size: 34, weight: 800, fill: RED }) +
      S.t(200, 190, 'Càng cao càng tốt?', 'Is higher always better?', { size: 22, weight: 700, fill: INK }), 238),
    alt: q('Hai ổ trứng trên hai cọng cây, một ổ gần mặt nước và một ổ ở rất cao, kèm dấu hỏi.',
      'Two egg clutches on two stems, one near the water and one much higher, with a question mark.')
  };

  var FIG_P3 = {
    svg: S.card(
      D.rect(24, 34, 100, 92, '#ecfdf5', GREEN, 2, 10) +
      D.rect(150, 34, 100, 92, '#e0f2fe', WATER_DK, 2, 10) +
      D.rect(276, 34, 100, 92, '#fef3c7', AMBER, 2, 10) +
      S.arrow(127, 80, 147, 80, LINE, 3) +
      S.arrow(253, 80, 273, 80, LINE, 3) +
      D.plantStem(74, 52, 114, {}) +
      D.oval(194, 80, 14, 8, '#475569', INK) + D.path('M208,80 Q220,74 228,83', '#475569', 2.5) +
      D.waterBug(326, 82, { scale: 0.85, deg: 0 }) +
      D.path('M292,50 L360,112 M360,50 L292,112', RED, 4) +
      S.t(200, 164, 'Mất cà cuống: ao ra sao?', 'No bugs: what changes?', { size: 22, weight: 700, fill: INK }), 212),
    alt: q('Chuỗi rong nước, nòng nọc, cà cuống; ô cà cuống bị gạch chéo, hỏi ao sẽ thay đổi ra sao.',
      'A chain of algae, tadpole and giant water bug; the bug box is crossed out, asking how the pond changes.')
  };

  var FIG_P4 = {
    svg: S.card(
      D.rect(18, 14, 364, 60, '#1e293b', LINE, 2, 10, ' class="p4-tile"') +
      D.rect(18, 82, 364, 60, '#e0f2fe', WATER_DK, 2, 10, ' class="p4-tile"') +
      D.rect(18, 150, 364, 60, '#fef9c3', AMBER, 2, 10, ' class="p4-tile"') +
      D.rect(18, 218, 364, 60, '#f8fafc', RED, 2, 10, ' class="p4-tile"') +
      S.t(200, 40, 'Đêm: 10 giờ (40 phút/lần)', 'Night: 10 h (40 min/trip)', { size: 22, weight: 700, fill: '#f8fafc' }) +
      S.t(200, 108, 'Ngày: 14 giờ (2 giờ/lần)', 'Day: 14 h (2 h/trip)', { size: 22, weight: 700, fill: INK }) +
      S.t(200, 176, 'Tổng: 6 ngày đêm', 'Total: 6 days', { size: 22, weight: 700, fill: INK }) +
      S.t(200, 244, 'Tổng số lần tưới: ? lần', 'Total wetting trips: ?', { size: 22, weight: 800, fill: RED }), 292),
    alt: q('Bốn ô số liệu giả sử: 10 giờ đêm cứ 40 phút một lần, 14 giờ ngày cứ 2 giờ một lần, kéo dài 6 ngày đêm, hỏi tổng số lần.',
      'Four supposed data tiles: 10 night hours every 40 minutes, 14 day hours every 2 hours, for 6 days and nights, asking total trips.')
  };

  var FIG_P5 = {
    svg: S.card(
      [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 42, 58, 66, '#f8fafc', LINE, 2, 10) +
          S.t(x + 29, 84, String(n), String(n), { size: 26, weight: 800, fill: BLUE }) +
          (i < 4 ? S.arrow(x + 60, 75, x + 74, 75, LINE, 3) : '');
      }).join(''), 146),
    alt: q('Năm ô trống đánh số từ 1 đến 5 nối nhau bằng mũi tên theo thứ tự phát triển của cà cuống.',
      'Five empty boxes numbered 1 to 5 connected by arrows for the order of giant water bug growth.')
  };

  var FIG_P6 = {
    svg: S.card(
      D.rect(14, 14, 372, 58, '#e2e8f0', LINE, 1.5, 6) +
      S.t(44, 38, 'Ao', 'Pond', { size: 22, weight: 800, fill: INK }) +
      S.t(160, 38, 'Sâu (cm)', 'Depth', { size: 22, weight: 800, fill: INK }) +
      S.t(310, 38, 'Phun/vụ', 'Sprays', { size: 22, weight: 800, fill: INK }) +
      [['A', '35', '5'], ['B', '38', '0'], ['C', '160', '0'], ['D', '150', '4']].map(function (r, i) {
        var y = 78 + i * 40;
        return '<rect class="trow" x="14" y="' + y + '" width="372" height="36" rx="6" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
          S.t(44, y + 25, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          S.t(160, y + 25, r[1], r[1], { size: 22, weight: 700, fill: INK }) +
          S.t(310, y + 25, r[2], r[2], { size: 22, weight: 700, fill: INK });
      }).join('') +
      S.t(200, 266, 'Chọn ao nào?', 'Which pond?', { size: 22, weight: 800, fill: RED }), 310),
    alt: q('Bảng 4 ao giả sử A, B, C, D với độ sâu nước theo cm và số đợt phun thuốc sâu mỗi vụ, kèm câu hỏi chọn ao nào.',
      'Table of 4 supposed ponds A, B, C, D with water depth in cm and pesticide sprays per season, asking which pond to pick.')
  };

  var FIG_A1 = {
    svg: S.card(
      D.pondBox(18, 16, 364, 142, 108, true) +
      D.path('M110,136 V34 H136 M290,136 V34 H264', '#94a3b8', 3.5) +
      D.dot(136, 38, 7, '#ffffff', '#cbd5e1') + D.dot(264, 38, 7, '#ffffff', '#cbd5e1') +
      D.waterBug(176, 56, { scale: 0.62, deg: -35 }) +
      S.t(226, 92, '?', '?', { size: 32, weight: 800, fill: '#facc15' }) +
      S.t(200, 190, 'Cần đèn: lắp thế nào?', 'Lights needed: how to fit?', { size: 22, weight: 700, fill: INK }), 238),
    alt: q('Hai cột đèn đường bên ruộng lúa ban đêm, một con cà cuống bay gần đèn, kèm dấu hỏi.',
      'Two streetlights beside a rice field at night with a giant water bug flying near, and a question mark.')
  };

  var FIG_A2 = {
    svg: S.card(
      D.rect(18, 16, 174, 142, NIGHT, LINE, 2, 10) +
      D.rect(208, 16, 174, 142, NIGHT, LINE, 2, 10) +
      D.dot(105, 56, 14, '#fef08a', AMBER) +
      D.dot(295, 56, 14, '#ffffff', '#cbd5e1') +
      S.t(105, 118, '?', '?', { size: 32, weight: 800, fill: '#facc15' }) +
      S.t(295, 118, '?', '?', { size: 32, weight: 800, fill: '#facc15' }) +
      S.t(200, 190, 'Thử đèn vàng với đèn trắng', 'Test yellow vs white light', { size: 22, weight: 700, fill: INK }), 238),
    alt: q('Hai khung thử nghiệm ban đêm đặt song song: một bóng đèn vàng và một bóng đèn trắng kèm dấu hỏi cách thử công bằng.',
      'Two night test frames side by side: one yellow bulb and one white bulb with question marks on how to run a fair test.')
  };

  var FIG_A3 = {
    svg: S.card(
      D.rect(18, 18, 364, 144, '#f8fafc', LINE, 2, 10) +
      D.rect(42, 44, 130, 88, '#e2e8f0', LINE, 2, 8) +
      D.rect(228, 44, 130, 88, '#e2e8f0', LINE, 2, 8) +
      S.t(107, 98, '?', '?', { size: 34, weight: 800, fill: INK }) +
      S.t(293, 98, '?', '?', { size: 34, weight: 800, fill: INK }) +
      S.t(200, 192, 'Có nên đập hết cà cuống?', 'Kill every water bug?', { size: 22, weight: 700, fill: INK }), 240),
    alt: q('Hình trung lập hai khung dấu hỏi về việc có nên đập chết cà cuống hay giữ khoảng cách an toàn.',
      'Neutral figure with two question frames asking whether to kill giant water bugs or simply keep a safe distance.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'b8-giant-water-bug',
    version: 1,
    subject: 'bio',
    grade: 8,
    minutes: 30,
    title: q('Cà cuống sống dưới nước, sao đẻ trứng trên cạn rồi bố phải leo lên tưới?',
      'Giant water bug: why lay eggs above water and make father climb up to wet them?'),
    summary: q('Mở rộng: Cà cuống thở khí qua ống đuôi, đẻ trứng trên cọng cây để bố tưới và giữ cân bằng ruộng lúa.',
      'Extension: Giant water bugs breathe air via tail tubes, lay eggs on stems tended by fathers, and balance rice fields.'),
    terms: [
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('chuỗi thức ăn', 'food chain'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('nhân tố sinh thái', 'ecological factor'),
      q('hệ sinh thái', 'ecosystem'),
      q('cân bằng tự nhiên', 'natural balance')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'VTV10', verified: '2026-12-31',
        title: q('Mô hình nuôi cà cuống tại Cần Thơ', 'Raising giant water bugs in Can Tho (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=jPG73jRLZK0'
      },
      {
        kind: 'video', lang: 'en', source: 'Deep Look', verified: '2026-12-31',
        title: q('Bọ nước bố cõng trứng, một loài họ hàng (tiếng Anh)', 'Don’t Go Chasing Water Bugs'),
        url: 'https://www.youtube.com/watch?v=lDfcEj4GhVQ'
      }
    ],
    steps: {
      hook: {
        scenario: q('Ven bờ ao nông, con thấy một con cà cuống nâu dẹt như chiếc lá bám cạnh ổ trứng trắng ngà trên cọng cỏ cao hơn mặt nước một gang. Cứ một lúc, nó lại bò xuống nước rồi leo ngược lên phủ nước ướt ổ trứng.',
          'By a shallow pond, you spot a flat brown leaf-like giant water bug clinging to an ivory egg clutch on a plant stem one hand-span above water. Every so often it climbs down to the water and back up to wet the eggs.'),
        prompt: q('Theo con, vì sao cà cuống không đẻ trứng luôn dưới nước cho đỡ phải leo lên tưới?',
          'Why do you think the giant water bug does not simply lay its eggs underwater instead of climbing up to wet them?'),
        figure: FIG_HOOK,
        options: [
          opt('Vì trứng cần không khí để thở, nhưng để trên cạn lại dễ khô nên bố phải leo lên tưới.',
            'Eggs need air to breathe, yet dry out above water, so the father climbs up to wet them.',
            'Trứng cà cuống cần không khí nên phải đặt trên cạn, và bố leo lên tưới để giữ ẩm cùng bảo vệ ổ.',
            'The eggs need air so they stay above water, and the father climbs up to keep them moist and safe.', true),
          opt('Vì nước ao quá lạnh làm vỏ trứng nứt vỡ ngay lập tức khi vừa chạm vào mặt nước.',
            'Pond water is so cold that the eggshells crack open the instant they touch the surface.',
            'Cà cuống con sau khi nở vẫn rơi ngay xuống nước sống bình thường; lí do chính là trứng cần không khí.',
            'Newly hatched nymphs drop straight into pond water safely; the real reason is that eggs need air.'),
          opt('Vì cà cuống mẹ không biết bơi lặn xuống sâu nên chỉ đẻ tạm ở chỗ cây gần bờ ao.',
            'Female giant water bugs cannot swim down deep, so they only lay on stems near the edge.',
            'Cà cuống bơi lặn săn mồi rất giỏi dưới nước; chúng đặt trứng trên cạn để trứng lấy được không khí.',
            'Giant water bugs swim and dive very well; they place eggs above water so the embryos get air.'),
          opt('Vì trứng cần phơi thật khô dưới nắng gắt cả ngày mới tách được vỏ cho con non chui ra.',
            'Eggs must bake bone-dry in strong sun all day before the shells can split for hatching.',
            'Phơi khô sẽ làm trứng hỏng; chính vì sợ khô nên cà cuống bố mới phải liên tục leo lên tưới nước.',
            'Drying out kills the eggs; preventing desiccation is the very reason the father keeps wetting them.')
        ],
        answer: 0,
        reveal: q('Cà cuống là côn trùng thở không khí, trứng của nó cũng cần không khí để phát triển. Đặt trứng trên cọng cây cao hơn mặt nước giúp trứng thở, nhưng gió nắng dễ làm khô trứng. Vì vậy cà cuống bố phải lặn lên xuống tưới nước, che nắng và canh giữ ổ trứng.',
          'Giant water bugs breathe air, and their eggs need air to develop too. Placing eggs on a stem above water lets them breathe, yet wind and sun dry them out. So the father climbs up and down to wet, shade and guard the clutch.')
      },
      explore: {
        intro: q('Con thử hai trò chơi bên dưới. Trò thứ nhất là các tình huống giả sử đổi một điều kiện quanh ổ trứng mẫu; trò thứ hai là đọc dấu hiệu ngoài ao, ruộng lúa. Con đoán trước rồi xem kết quả.',
          'Try the two games below. The first uses supposed changes around a sample egg clutch; the second reads real-world clues from ponds and rice fields. Guess first, then see the result.'),
        widget: 'b8-giant-water-bug/lab',
        tasks: [
          {
            id: 'b8cg-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Trứng nở được nhiều hơn hay ít hơn?".',
              'Get 4 cases right on the first try in "Do more or fewer eggs hatch?".')
          },
          {
            id: 'b8cg-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Dấu này nói gì?".',
              'Get 4 cases right on the first try in "What does this clue say?".')
          },
          {
            id: 'b8cg-t3', auto: false,
            text: q('Vẽ vào vở hình cà cuống chúc đầu thở qua hai ống đuôi ở mặt nước và một ổ trứng bám trên cọng cây trên cạn.',
              'Sketch in your notebook a giant water bug breathing head-down via two tail tubes at the surface and an egg clutch on a stem above water.')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                svg: FIG_AIR.svg, alt: FIG_AIR.alt,
                text: q('Cà cuống dài 7–12 cm, săn nòng nọc, cá con bằng chân kẹp, thở không khí qua hai ống đuôi chạm mặt nước.',
                  'Giant water bugs grow 7–12 cm, catch tadpoles and tiny fish with front pincers, and breathe air via two tail tubes.')
              },
              {
                svg: FIG_CARE.svg, alt: FIG_CARE.alt,
                text: q('Mỗi ổ khoảng 100 trứng đặt trên cọng cây cao hơn nước; bố leo lên xuống tưới nước, che nắng và đuổi kẻ phá.',
                  'Each clutch of about 100 eggs sits on a stem above water; the father climbs to wet, shade and guard it.')
              },
              {
                svg: FIG_HATCH.svg, alt: FIG_HATCH.alt,
                text: q('Sau 6–13 ngày trứng nở, con non rơi xuống nước săn mồi; một loài họ hàng để bố cõng trứng trên lưng.',
                  'Eggs hatch in 6–13 days and nymphs drop into water to hunt; a cousin species carries eggs on the male’s back.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            title: q('Hiểu nhầm hay gặp', 'Common myth'),
            text: q('Nhiều người tưởng cà cuống có mang như cá. Thực ra nó không có mang mà phải đưa hai ống thở ở đuôi chạm mặt nước.',
              'Many people think giant water bugs have gills like fish. In fact they lack gills and must touch two tail breathing tubes to the surface.')
          },
          {
            type: 'check',
            question: {
              id: 'b8cg-c1', type: 'mcq', kind: 'explain',
              prompt: q('Giả sử trong bể nuôi, một ổ trứng trên cọng cây vắng bố từ đêm qua. Người nuôi muốn làm thay việc của bố. Cách nào hợp lí nhất?', 'Suppose a clutch on a stem in a breeding tank lost its father last night. The keeper wants to do the father’s job. Which way is best?'),
              figure: FIG_C1,
              options: [
                opt('Hạ cọng cây cho cả ổ trứng chìm hẳn trong nước tới khi trứng nở', 'Lower the stem so the whole clutch stays underwater until hatching',
                  'Chìm hẳn thì ổ trứng luôn ướt, nhưng còn lấy được không khí không?', 'Underwater the clutch stays wet, but can it still get air?'),
                opt('Phun sương ổ trứng nhiều lần trong ngày và che bớt nắng gắt', 'Mist the clutch many times a day and shade it from harsh sun',
                  'Trứng vẫn ở ngoài không khí mà không bị khô, giống khi có bố tưới và che.', 'The eggs stay in the air without drying, just as when the father wets and shades them.', true),
                opt('Tưới thật đẫm một lần vào buổi sáng rồi để quạt thổi suốt ngày', 'Soak it once in the morning, then leave a fan blowing on it all day',
                  'Quạt thổi suốt ngày thì lớp nước tưới buổi sáng còn giữ được bao lâu?', 'With a fan blowing all day, how long would the morning water last?'),
                opt('Quấn kín ổ trứng bằng nhiều lớp ni lông để nước không bay hơi', 'Wrap the clutch tightly in plastic layers so that no water evaporates',
                  'Quấn kín giữ được ẩm, nhưng không khí có vào tới trứng không?', 'Tight wrapping holds moisture, but does air still reach the eggs?')
              ],
              explain: q('Trứng cần cả không khí lẫn độ ẩm. Phun sương nhiều lần giữ ẩm mà không làm trứng ngạt, còn che nắng giúp nước lâu khô hơn.', 'The eggs need both air and moisture. Frequent misting keeps them damp without smothering them, and shade slows drying.')
            }
          },
          {
            type: 'chain',
            items: [
              {
                svg: FIG_HABITAT.svg, alt: FIG_HABITAT.alt,
                text: q('Là sinh vật tiêu thụ bậc cao ăn nòng nọc, sâu bọ; một khảo sát gặp 81 % ở ruộng nông dưới 50 cm.',
                  'As a high-level consumer eating tadpoles and insects, 81 % in one survey were found in shallow fields under 50 cm.')
              },
              {
                svg: FIG_THREAT.svg, alt: FIG_THREAT.alt,
                text: q('Thuốc sâu, mất ao, bắt bán, đèn sáng khiến loài giảm trên 30 % trong 30 năm, mức Sẽ nguy cấp (VU).',
                  'Pesticides, lost ponds, capture and bright lights cut numbers over 30 % in 30 years, listing them Vulnerable (VU).')
              },
              {
                svg: FIG_TANK.svg, alt: FIG_TANK.alt,
                text: q('Con người đã nhân nuôi được cà cuống trong bể sạch có cọng cây nhô khỏi mặt nước để bảo tồn nguồn giống.',
                  'People can already breed giant water bugs in clean tanks with stems rising above water to conserve stock.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            title: q('Hiểu nhầm hay gặp', 'Common myth'),
            text: q('Có người nói cà cuống đã tuyệt chủng hết. Thực tế loài này ở mức Sẽ nguy cấp (VU) theo Danh lục Đỏ 2023 và vẫn nuôi được.',
              'Some say giant water bugs are already extinct. In fact they are Vulnerable (VU) on the 2023 Vietnam Red List and can still be bred.')
          },
          {
            type: 'callout', kind: 'warning',
            title: q('Lưu ý an toàn', 'Safety note'),
            text: q('Cà cuống chích rất đau: không bắt tay không, không ra ao ruộng ban đêm một mình; nếu bị chích hãy báo người lớn ngay.',
              'Giant water bugs bite very painfully: never grab by hand, never visit ponds alone at night; if bitten, tell an adult right away.')
          },
          {
            type: 'check',
            question: {
              id: 'b8cg-c2', type: 'mcq', kind: 'real-world',
              prompt: q('Giả sử buổi tối, một con cà cuống rơi lật ngửa dưới đèn hiên nhà và vẫn còn cử động. Cách làm nào an toàn và giúp nó tốt nhất?',
                'Suppose at night a giant water bug drops upside-down under your porch light and is still moving. What is the safest way to help it?'),
              figure: FIG_C2,
              options: [
                opt('Dùng tay không nhấc nó lên rồi mang thả ngay xuống mương nước gần nhà.',
                  'Pick it up with bare hands and drop it straight into a nearby ditch.',
                  'Cà cuống chích rất đau và phản xạ kẹp rất nhanh, không được bắt bằng tay không.',
                  'Giant water bugs bite painfully and grab fast; never touch one with bare hands.'),
                opt('Để yên nó nằm dưới bóng đèn sáng suốt đêm cho ấm người rồi sáng mai tự bay.',
                  'Leave it under the bright bulb all night to warm up and fly away at dawn.',
                  'Đèn sáng càng làm nó mất phương hướng và kiệt sức hoặc bị dẫm phải dưới nền sân.',
                  'Bright light keeps it disoriented until it exhausts itself or gets stepped on.'),
                opt('Nhốt nó vào lọ nước đổ đầy kín nắp để nó bơi trong nhà tới tuần sau.',
                  'Seal it inside a jar filled to the brim with water so it swims indoors all week.',
                  'Cà cuống thở không khí; đổ đầy nước kín nắp sẽ làm nó không đưa ống thở lên mặt nước được.',
                  'It breathes air; a brim-full sealed jar blocks its tail tubes from reaching air.'),
                opt('Nhờ người lớn dùng vợt hoặc cốc hớt thả ra ao gần nhà và tắt bớt đèn thừa.',
                  'Ask an adult to scoop it with a net or cup back to a nearby pond and dim extra lights.',
                  'Nhờ người lớn dùng dụng cụ tránh bị chích, đưa nó về nước và tắt bớt đèn giúp giảm thu hút thêm.',
                  'Having an adult use a tool prevents bites, returns it to water, and dimming lights prevents more falls.', true)
              ],
              explain: q('Nhờ người lớn dùng vợt hay cốc thả ra ao giúp an toàn khỏi vết chích và đưa cà cuống về môi trường sống; tắt bớt đèn giảm thu hút thêm.',
                'Asking an adult to scoop it back to water prevents bites and saves the bug, while dimming lights prevents more falls.')
            }
          }
        ]
      },
      summary: {
        figure: FIG_SUMMARY,
        keyPoints: [
          {
            svg: FIG_AIR.svg, alt: FIG_AIR.alt,
            text: q('Cà cuống sống dưới nước nhưng thở không khí qua hai ống đuôi.',
              'Giant water bugs live underwater yet breathe air via two tail tubes.')
          },
          {
            svg: FIG_CARE.svg, alt: FIG_CARE.alt,
            text: q('Trứng đặt trên cọng cây cần khí; bố leo lên tưới và canh giữ.',
              'Eggs on stems need air; the father climbs to wet and guard them.')
          },
          {
            svg: FIG_HABITAT.svg, alt: FIG_HABITAT.alt,
            text: q('Cà cuống săn mồi bậc cao, góp phần giữ cân bằng ruộng lúa.',
              'As a high-level predator, it helps keep rice-field ecosystems balanced.')
          },
          {
            svg: FIG_THREAT.svg, alt: FIG_THREAT.alt,
            text: q('Cà cuống đang ở mức VU do thuốc sâu, mất ao và đèn sáng.',
              'It is listed VU due to pesticides, lost ponds and bright lights.')
          }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Xem lại vai trò sinh vật tiêu thụ trong chuỗi thức ăn.', 'Review consumers in food chains.') },
          { lesson: 'b8-populations-communities', note: q('Xem lại biến động quần thể và cân bằng quần xã.', 'Review population changes and community balance.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'b8cg-p1', type: 'mcq', kind: 'connect',
            prompt: q('Xét chuỗi thức ăn ở ao nông: rong nước → nòng nọc → cà cuống → cò. Trong chuỗi này, cà cuống giữ vai trò nào?',
              'Look at this shallow-pond food chain: water algae → tadpole → giant water bug → egret. What role does the giant water bug play?'),
            figure: FIG_P1,
            options: [
              opt('Sinh vật tiêu thụ bậc hai, ăn nòng nọc và làm thức ăn cho cò.',
                'A secondary consumer that eats tadpoles and is eaten by egrets.',
                'Rong là sinh vật sản xuất, nòng nọc tiêu thụ bậc một, nên cà cuống là sinh vật tiêu thụ bậc hai.',
                'Algae are producers and tadpoles primary consumers, so the giant water bug is a secondary consumer.', true),
              opt('Sinh vật sản xuất, tự tạo chất hữu cơ từ ánh sáng mặt trời và nước ao.',
                'A producer making its own food from sunlight and pond water.',
                'Rong nước mới là sinh vật sản xuất; cà cuống phải săn mồi nên là sinh vật tiêu thụ.',
                'Algae are the producers; giant water bugs hunt animals, so they are consumers.'),
              opt('Sinh vật phân giải, chỉ ăn lá mục dưới đáy bùn để làm sạch nước ao.',
                'A decomposer eating only rotting leaves on the muddy pond bed.',
                'Cà cuống là động vật ăn thịt săn mồi sống như nòng nọc, không phải sinh vật phân giải.',
                'Giant water bugs hunt live prey like tadpoles rather than breaking down dead leaves.'),
              opt('Sinh vật tiêu thụ bậc một, chỉ ăn trực tiếp rong nước bám quanh bờ ao.',
                'A primary consumer feeding directly on algae along the pond bank.',
                'Nòng nọc mới ăn rong nước; cà cuống ăn nòng nọc nên đứng sau nòng nọc một bậc.',
                'Tadpoles eat the algae; giant water bugs eat tadpoles, one step higher in the chain.')
            ],
            explain: q('Rong nước là sinh vật sản xuất, nòng nọc là sinh vật tiêu thụ bậc 1, nên cà cuống ăn nòng nọc là sinh vật tiêu thụ bậc 2.',
              'Algae are producers and tadpoles primary consumers, so the tadpole-eating giant water bug is a secondary consumer.')
          },
          {
            id: 'b8cg-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Bạn Sơn nói: “Ổ trứng đặt càng cao càng tốt, cao hẳn một mét thì khỏi lo ngập nước.” Câu đó bỏ sót điều gì?', 'Son says: “The higher the clutch, the better. A full metre up, flooding is no worry at all.” What does this claim miss?'),
              figure: FIG_P2,
            options: [
                opt('Lên cao một mét thì không còn không khí cho trứng cà cuống thở nữa', 'A metre up, there is no air left for the giant water bug eggs to breathe',
                  'Cách mặt nước một mét thì không khí có khác gì ở sát mặt nước không?', 'Is the air a metre up any different from the air near the water?'),
                opt('Nước ao có thể dâng cao hơn một mét chỉ sau một đêm có sương rơi', 'Pond water can rise by more than a metre after just one dewy night',
                  'Sương một đêm có đủ làm nước ao dâng cả mét không?', 'Is one night of dew enough to raise a pond by a metre?'),
                opt('Lên cao thì gió làm trứng mau khô, bố lại phải leo xa mỗi lần tưới', 'Higher up, wind dries the eggs faster and father climbs further each trip',
                  'Tránh được ngập nhưng lại khó giữ ẩm, nên cao vừa phải là hợp hơn.', 'It avoids flooding but makes the eggs harder to keep damp, so a moderate height suits better.', true),
                opt('Cà cuống con nở ra ở trên cao sẽ mọc cánh ngay nên bay mất khỏi ao', 'Young that hatch high up grow wings at once and fly away from the pond',
                  'Cà cuống non phải lột xác nhiều lần rồi mới có cánh, dù nở ở đâu.', 'Young bugs must moult several times before they have wings, wherever they hatch.')
              ],
              explain: q('Đặt trứng cao thì đỡ ngập, nhưng nhiều gió hơn và xa nước hơn nên khó giữ ẩm. Chỗ đẻ hợp phải vừa tránh ngập vừa gần nước để bố tưới.', 'A high clutch avoids flooding, but it is windier and further from water, so it is harder to keep damp. A good spot is above the water yet close enough for the father to wet it.')
          },
          {
            id: 'b8cg-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử một ao nông mất hết cà cuống, nòng nọc lại không có kẻ săn nào khác. Trong vài tuần đầu, chuyện gì dễ xảy ra nhất?', 'Suppose a shallow pond loses all its giant water bugs, and nothing else hunts the tadpoles. What is most likely in the first few weeks?'),
              figure: FIG_P3,
            options: [
                opt('Nòng nọc giảm nhanh vì không còn cà cuống ở gần để chúng ăn thịt', 'Tadpoles drop fast because no giant water bugs are left for them to eat',
                  'Trong chuỗi thức ăn này, con nào ăn con nào?', 'In this food chain, which animal eats which?'),
                opt('Rong nước tăng vọt vì cà cuống không còn ở đó để ăn rong nữa', 'Algae shoot up because no giant water bugs are left there to eat them',
                  'Cà cuống có ăn rong không, hay con khác mới ăn rong?', 'Do giant water bugs eat algae, or does another animal do that?'),
                opt('Không có gì thay đổi vì mỗi loài trong ao sống riêng, không liên quan', 'Nothing changes because each species in the pond lives on its own',
                  'Nòng nọc bớt đi một kẻ săn thì số sống sót có như cũ không?', 'With one hunter fewer, would the same number of tadpoles survive?'),
                opt('Nòng nọc còn sống nhiều hơn, nên rong nước bị ăn nhiều hơn trước', 'More tadpoles survive, so the algae get eaten more than before',
                  'Mất kẻ săn thì con mồi tăng, và thức ăn của con mồi giảm theo.', 'Without the hunter the prey increases, and the prey’s own food goes down.', true)
              ],
              explain: q('Cà cuống ăn nòng nọc, nòng nọc ăn rong. Mất cà cuống thì nòng nọc sống sót nhiều hơn và rong bị ăn nhiều hơn: mất một loài, các loài khác cũng đổi theo.', 'Giant water bugs eat tadpoles, and tadpoles eat algae. Without the bugs more tadpoles survive and more algae get eaten: losing one species changes the others.')
          },
          {
            id: 'b8cg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử ban đêm 10 giờ bố tưới trứng cứ 40 phút một lần, ban ngày 14 giờ cứ 2 giờ một lần. Sau 6 ngày đêm, bố tưới bao nhiêu lần?',
              'Suppose over 10 night hours the father wets eggs once every 40 minutes, and over 14 day hours once every 2 hours. How many trips in total over 6 days and nights?'),
            figure: FIG_P4,
            answer: 132, tolerance: 0, unit: q('lần', 'trips'),
            hint: q('Đổi 10 giờ đêm ra phút rồi chia cho 40 để tìm số lần ban đêm, cộng với số lần ban ngày, rồi nhân cho 6 ngày đêm.',
              'Convert 10 night hours to minutes and divide by 40 for night trips, add day trips, then multiply by 6 days and nights.'),
            commonErrors: [
              { value: 22, feedback: q('Con mới tính số lần trong 1 ngày đêm (15 + 7); nhớ nhân thêm 6 ngày đêm nhé.', 'You found trips for 1 day and night (15 + 7); multiply by 6 days and nights.') },
              { value: 90, feedback: q('Con mới tính phần ban đêm trong 6 đêm; cần cộng thêm phần ban ngày nữa.', 'You counted only the 6 nights; add the daytime trips as well.') },
              { value: 42, feedback: q('Con mới tính phần ban ngày trong 6 ngày; cần cộng thêm phần ban đêm nữa.', 'You counted only the 6 days; add the nighttime trips as well.') }
            ],
            wrongFeedback: q('Con tính riêng số lần mỗi đêm, số lần mỗi ngày, cộng lại thành một ngày đêm rồi nhân 6.',
              'Find trips per night and trips per day separately, add them for one full day, then multiply by 6.'),
            explain: q('Mỗi đêm 10 giờ = 600 phút nên tưới 600 : 40 = 15 lần; mỗi ngày tưới 14 : 2 = 7 lần. Một ngày đêm tưới 15 + 7 = 22 lần; 6 ngày đêm là 22 × 6 = 132 lần.',
              'Each night 10 hours = 600 minutes gives 600 / 40 = 15 trips; each day gives 14 / 2 = 7 trips. One full day is 15 + 7 = 22 trips; 6 days and nights give 22 × 6 = 132 trips.')
          },
          {
            id: 'b8cg-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 bước vòng đời cà cuống từ lúc đẻ trứng đến khi trưởng thành có cánh đầy đủ.',
              'Put the 5 stages of the giant water bug life cycle in order from egg laying to winged adult.'),
            figure: FIG_P5,
            items: [
              { text: q('Cà cuống cái đẻ ổ trứng bám quanh cọng cây nhô trên mặt nước.', 'The female lays an egg clutch around a stem above water.') },
              { text: q('Cà cuống bố leo lên xuống tưới nước và canh giữ ổ trứng nhiều ngày.', 'The father climbs up and down wetting and guarding the clutch for days.') },
              { text: q('Nắp từng quả trứng bật mở để cà cuống non chui ra ngoài.', 'Each egg cap splits open so the young nymphs emerge.') },
              { text: q('Cà cuống non rơi xuống nước và bắt đầu tự săn mồi nhỏ.', 'The nymphs drop into the water and start hunting tiny prey.') },
              { text: q('Cà cuống non lột xác nhiều lần rồi mọc cánh đầy đủ thành con trưởng thành.', 'The nymphs molt several times and grow full wings as adults.') }
            ],
            wrongFeedback: q('Con lần theo trình tự tự nhiên: đẻ trứng trước, bố chăm rồi trứng nở, con non rơi xuống nước săn mồi rồi mới lột xác mọc cánh.',
              'Follow the natural sequence: laying eggs first, father tending, hatching, nymphs dropping into water, then molting into winged adults.'),
            explain: q('Cà cuống cái đẻ trứng trên cọng cây → bố tưới và canh nhiều ngày → trứng mở nắp nở con non → con non rơi xuống nước săn mồi → lột xác nhiều lần thành con trưởng thành có cánh.',
              'The female lays eggs on a stem → father wets and guards for days → egg caps open → nymphs drop into water to hunt → molt several times into winged adults.')
          },
          {
            id: 'b8cg-p6', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử có 4 ao nhiều cỏ nước ở bảng trên. Cà cuống ưa nước sâu không quá 50 cm và ruộng kế bên phun thuốc không quá 1 đợt mỗi vụ. Ao nào hợp nhất?',
              'Suppose 4 ponds with plenty of water plants are listed above. Giant water bugs favour water up to 50 cm deep and at most 1 spray per season nearby. Which pond fits best?'),
            figure: FIG_P6,
            options: [
              opt('Ao A, vì nước sâu 35 cm nông nhất dù ruộng bên phun 5 đợt thuốc.',
                'Pond A, since 35 cm is shallowest even with 5 sprays nearby.',
                'Ao A đạt độ sâu nhưng ruộng kế bên phun tới 5 đợt thuốc sâu, vượt xa mức an toàn 1 đợt.',
                'Pond A meets depth, but 5 pesticide sprays nearby far exceed the 1-spray limit.'),
              opt('Ao B, vì nước sâu 38 cm dưới 50 cm và ruộng bên có 0 đợt phun thuốc.',
                'Pond B, since 38 cm is under 50 cm and nearby fields have 0 sprays.',
                'Ao B thỏa cả hai điều kiện: nước nông dưới 50 cm và số đợt phun thuốc bằng 0.',
                'Pond B meets both rules: shallow water under 50 cm and 0 pesticide sprays.', true),
              opt('Ao C, vì ruộng bên có 0 đợt phun thuốc dù nước sâu tới 160 cm.',
                'Pond C, since nearby fields have 0 sprays even though water is 160 cm deep.',
                'Ao C sạch thuốc sâu nhưng nước sâu 160 cm, vượt quá mức ưa thích dưới 50 cm.',
                'Pond C is spray-free, yet 160 cm is much deeper than the 50 cm limit.'),
              opt('Ao D, vì nước sâu 150 cm rộng rãi và ruộng bên chỉ phun 4 đợt thuốc.',
                'Pond D, since 150 cm is roomy and nearby fields spray 4 times.',
                'Ao D vi phạm cả hai tiêu chí: nước quá sâu và ruộng bên phun thuốc quá nhiều.',
                'Pond D fails both rules: water is too deep and sprays are too frequent.')
            ],
            explain: q('Chỉ ao B đạt đồng thời cả hai tiêu chí: sâu 38 cm (không quá 50 cm) và 0 đợt phun thuốc (không quá 1 đợt).',
              'Only Pond B meets both rules at once: 38 cm deep (up to 50 cm) and 0 sprays (at most 1).')
          }
        ]
      },
      apply: {
        intro: q('Hai câu dưới đây là tình huống giả sử quanh đồng lúa và cách thử nghiệm ánh đèn; câu cuối mời con viết lời khuyên thuyết phục bạn.',
          'The next two questions are supposed rice-field and lighting scenarios; the last invites you to write advice to persuade a friend.'),
        questions: [
          {
            id: 'b8cg-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử đường sát đồng lúa vẫn phải có đèn cho người đi ban đêm. Cách lắp đèn nào vừa sáng đường vừa ít hại cà cuống nhất?', 'Suppose a road beside rice fields still needs lights for people at night. Which way of lighting it harms giant water bugs least?'),
              figure: FIG_A1,
            options: [
                opt('Thay bằng đèn sáng gấp đôi để cà cuống nhìn rõ đường bay về ruộng', 'Fit lamps twice as bright so that the bugs can see their way back',
                  'Đèn sáng hơn thì cà cuống bị hút tới ít đi hay nhiều thêm?', 'Do brighter lamps draw in fewer bugs or more?'),
                opt('Xoay đèn chiếu thẳng ra ruộng để cà cuống quen dần với ánh sáng', 'Turn the lamps to shine over the field so the bugs get used to light',
                  'Chiếu thẳng ra ruộng thì ánh đèn tới chỗ cà cuống ở nhiều hơn hay ít hơn?', 'Shining over the field, does more or less light reach where the bugs live?'),
                opt('Che chụp để đèn chỉ rọi xuống đường, và giảm sáng lúc khuya vắng', 'Shield the lamps to light only the road, and dim them late at night',
                  'Người đi vẫn thấy đường mà ánh sáng ít lọt ra ruộng, nên ít cà cuống bị hút tới.', 'People still see the road while less light spills over the field, so fewer bugs are drawn in.', true),
                opt('Bật đèn suốt ngày đêm để cà cuống không còn phân biệt được giờ bay', 'Keep the lamps on day and night so the bugs cannot tell when to fly',
                  'Bật thêm ban ngày có làm ánh đèn ban đêm bớt hút cà cuống không?', 'Would extra daytime light make the night light any less attractive?')
              ],
              explain: q('Cà cuống bay ban đêm và bị ánh sáng hút tới. Che chụp và giảm sáng lúc vắng người giữ được đèn cho đường mà bớt ánh sáng lọt ra ruộng.', 'Giant water bugs fly at night and are drawn to light. Shields and late-night dimming keep the road lit while sending less light over the field.')
          },
          {
            id: 'b8cg-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử nhóm em muốn thử xem đèn vàng hay đèn trắng thu hút ít côn trùng nước hơn ở bờ ao. Cách làm nào cho kết quả công bằng nhất?',
              'Suppose your group wants to test whether yellow or white light attracts fewer aquatic insects by a pond. Which setup gives the fairest test?'),
            figure: FIG_A2,
            options: [
              opt('Dùng hai đèn cùng độ sáng, bật cùng giờ, đặt cùng khoảng cách tới ao, đếm rồi đổi chỗ đo lại.',
                'Use equal brightness, same hours and same distance from the pond, count, then swap spots and recount.',
                'Giữ giống nhau mọi yếu tố khác và chỉ đổi màu ánh sáng, kèm đổi vị trí giúp loại trừ sai lệch do chỗ đặt.',
                'Keeping every other factor equal and swapping positions isolates light colour fairly.', true),
              opt('Bật đèn vàng tối nay khi trời mưa rồi bật đèn trắng tối mai khi trời quang mây.',
                'Turn on the yellow bulb on a rainy night and the white bulb on a clear night tomorrow.',
                'Thời tiết hai đêm khác nhau ảnh hưởng mạnh đến việc côn trùng bay nên không so sánh công bằng được.',
                'Different weather across two nights strongly changes insect flight, making the test unfair.'),
              opt('Đặt đèn trắng sát mép nước còn đèn vàng đặt xa bờ ao hơn gấp ba lần.',
                'Place the white bulb right at the water edge and the yellow bulb three times farther away.',
                'Khoảng cách tới ao khác nhau sẽ làm đèn gần bờ hút nhiều hơn bất kể màu gì.',
                'Different distances skew the count toward whichever bulb sits closer to the water.'),
              opt('Chọn đèn trắng công suất thật mạnh và đèn vàng công suất yếu nhất để dễ thấy khác biệt.',
                'Pick a very bright white bulb and the dimmest yellow bulb to see a bigger gap.',
                'Độ sáng khác nhau khiến không biết côn trùng bị hút do màu đèn hay do độ sáng.',
                'Different brightness makes it impossible to tell colour apart from intensity.')
            ],
            explain: q('Thí nghiệm công bằng phải giữ nguyên độ sáng, thời gian, khoảng cách và chỉ thay đổi màu ánh sáng, đồng thời đổi chỗ hai đèn để kiểm tra lại.',
              'A fair test keeps brightness, hours and distance identical, changing only light colour and swapping spots to verify.')
          },
          {
            id: 'b8cg-a3', type: 'open', kind: 'explain',
            prompt: q('Một bạn nói: "Cà cuống chích đau lắm, cứ thấy con nào là đập chết luôn cho an toàn." Con sẽ giải thích ra sao để bạn đổi ý?',
              'A friend says: "Giant water bugs sting painfully, so kill every one on sight to stay safe." How would you explain so your friend changes their mind?'),
            figure: FIG_A3,
            points: [
              q('Nêu vai trò sinh vật tiêu thụ bậc cao giúp giữ cân bằng tự nhiên ở ruộng lúa.',
                'State its role as a high-level consumer keeping rice fields balanced.'),
              q('Nhắc cà cuống đang ở mức Sẽ nguy cấp (VU) theo Danh lục Đỏ Việt Nam 2023.',
                'Note it is listed Vulnerable (VU) on the 2023 Vietnam Red List.'),
              q('Chỉ rõ cách an toàn là không chạm vào hay bắt tay không, chứ không cần đập chết.',
                'Explain that staying safe simply means not touching it rather than killing it.')
            ],
            model: q('Cà cuống là sinh vật tiêu thụ bậc cao ăn sâu bọ, nòng nọc giúp giữ cân bằng tự nhiên ở ruộng lúa. Loài này đang ở mức Sẽ nguy cấp (VU) theo Danh lục Đỏ Việt Nam 2023. Muốn an toàn chỉ cần không chạm vào hay bắt tay không, không cần đập chết nó.',
              'Giant water bugs are high-level predators eating insects and tadpoles to keep rice fields balanced. They are listed Vulnerable (VU) on the 2023 Vietnam Red List. Staying safe only means not touching or grabbing them—no need to kill them.'),
            explain: q('Giải thích thuyết phục cần đủ ba ý: vai trò giữ cân bằng chuỗi thức ăn, tình trạng Sẽ nguy cấp (VU), và quy tắc an toàn là tránh chạm tay không thay vì giết hại.',
              'A persuasive reply covers three points: its food-chain balance role, its Vulnerable (VU) status, and the safe rule of not touching it instead of killing it.')
          }
        ],
        mission: q('Nhiệm vụ tại nhà (không chạm vào động vật): Đặt 2 miếng bông ẩm giống hệt nhau lên 2 đĩa. Cứ 2 giờ nhỏ 5 giọt nước lên một miếng, miếng kia để yên. Đến tối sờ thử xem miếng nào khô trước, vẽ lại và viết 2 câu so sánh miếng bông với ổ trứng cà cuống.',
          'Home mission (no touching animals): Place 2 identical damp cotton pads on 2 plates. Add 5 drops of water to one pad every 2 hours and leave the other untouched. Feel both in the evening to see which dried first, sketch them and write 2 sentences comparing the pads to a giant water bug egg clutch.')
      },
      review: {
        cards: [
          {
            id: 'b8cg-r1',
            front: q('Cà cuống sống dưới nước thì hô hấp bằng gì?', 'How does a giant water bug breathe underwater?'),
            back: q('Không có mang; nó chúc đầu xuống nước và đưa hai ống thở ở đuôi chạm mặt nước để lấy không khí.',
              'No gills; it hangs head-down and touches two tail breathing tubes to the surface for air.')
          },
          {
            id: 'b8cg-r2',
            front: q('Vì sao cà cuống đẻ trứng trên cọng cây mà bố phải leo lên tưới?', 'Why lay eggs on a stem and make the father climb up to wet them?'),
            back: q('Trứng cần không khí nên đặt trên cạn, nhưng dễ khô và bị phá nên bố phải tưới nước, che nắng và canh giữ.',
              'Eggs need air so they sit above water, yet risk drying or raids, so the father wets, shades and guards them.')
          },
          {
            id: 'b8cg-r3',
            front: q('Trứng cà cuống nở sau bao lâu và con non làm gì ngay?', 'How long until eggs hatch and what do nymphs do right away?'),
            back: q('Nở sau 6–13 ngày tùy độ ấm; con non rơi xuống nước và bắt đầu tự săn mồi ngay.',
              'They hatch in 6–13 days depending on warmth; nymphs drop into water and hunt right away.')
          },
          {
            id: 'b8cg-r4',
            front: q('Cà cuống ưa môi trường nào và đứng ở đâu trong chuỗi thức ăn?', 'What habitat does it prefer and where does it sit in the food chain?'),
            back: q('Ưa ruộng lúa nông dưới 50 cm có cỏ nước (81 %); là sinh vật tiêu thụ bậc cao ăn nòng nọc, cá con và bị chim, cá lớn ăn.',
              'Prefers shallow rice fields under 50 cm with plants (81 %); a high-level consumer eating tadpoles and tiny fish, eaten by birds and big fish.')
          },
          {
            id: 'b8cg-r5',
            front: q('Vì sao cà cuống ở mức VU và quy tắc an toàn khi gặp là gì?', 'Why is it listed VU and what is the safety rule?'),
            back: q('Giảm trên 30 % do nước bẩn, thuốc sâu, mất ao, bắt bán và đèn sáng; không bắt tay không, không ra ao đêm một mình.',
              'Down over 30 % from pollution, pesticides, lost ponds, capture and lights; never touch by hand or visit ponds alone at night.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

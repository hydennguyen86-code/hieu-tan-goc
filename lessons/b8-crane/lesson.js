/* Lesson: b8-crane — Vườn còn đó, sao sếu Tràm Chim bỏ đi? / The park is still there, so why did the cranes leave?:
 * vì sao giữ nước cao suốt mùa khô để phòng cháy rừng (một việc làm có ý tốt) lại làm cỏ năng không tạo củ,
 * nước quá sâu khiến sếu đầu đỏ không ăn, không ngủ được nên bỏ đi; mực nước là một nguyên nhân chính (không phải
 * duy nhất, vì cả đàn sếu Campuchia – Việt Nam cũng giảm từ sau 2013 và bãi kiếm ăn ngoài vườn thu hẹp);
 * đọc số đếm sếu và số đo mực nước so với mặt đất; cách phục hồi bằng hạ nước từ từ theo mùa, đốt cỏ có kiểm soát
 * do cán bộ vườn làm, trồng phục hồi cỏ năng, nuôi thả sếu; và an toàn khi thăm đồng cỏ ngập nước
 * (bài mở rộng của phần hệ sinh thái, KHTN 8).
 *
 * Nguồn tham khảo (đọc ngày 2026-12-27; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Đề án bảo tồn và phát triển sếu đầu đỏ, Đồng Tháp (Trần Triết và cộng sự),
 *   https://seudongthap.vn/images/docfile/de-an-bao-ton-04-11-lgv.pdf [trích]:
 *   trước đây sếu tới từ tháng 12 đến tháng 5 (mùa khô); ăn củ cỏ năng, cả cua, ốc, ếch nhái, côn trùng;
 *   ngủ đứng ở đồng cỏ ngập 20–30 cm, xa người; nhiều nhất 1 052 con (1988), giai đoạn 1988–1999 trung bình
 *   550 con/năm, 2000–2012 trung bình 103 con/năm, 2013–2020 trung bình 13 con/năm; 2020 không con nào; 2021 có
 *   3 con; 2022 không con nào. 1993–2004 khu A1 nước gần như luôn cao hơn mặt đất, có lúc 0,8–1 m ngay trong mùa khô;
 *   cỏ năng không tạo củ khi ngập thường xuyên. Từ 2005 trả lại nhịp mùa khô, mùa ngập, nhiều đồng cỏ phục hồi;
 *   sau đó có năm nước lại giữ cao. Kế hoạch 2022–2032 nuôi thả 100 con, mong ít nhất 50 con sống.
 * - Chiến lược quản lý nước và lửa Vườn quốc gia Tràm Chim,
 *   https://gfmc.online/wp-content/uploads/Tram-Chim-Water-and-Fire-Management-Strategy.pdf [trích]:
 *   củ năng chỉ hình thành khi mực nước ngầm hạ xuống khoảng 30–40 cm dưới mặt đất; năm 2005 thử hạ nước,
 *   cỏ năng mọc lại rất nhiều nhưng từ hạt, vì củ cũ đã chết; phải giữ mùa khô qua nhiều năm liền mới có củ lâu bền;
 *   nên hạ nước từ từ.
 * - VietnamPlus, 03/04/2026,
 *   https://www.vietnamplus.vn/hoi-sinh-he-sinh-thai-dat-ngap-nuoc-ben-vung-o-vuon-quoc-gia-tram-chim-post1102639.vnp [trích]:
 *   2016–2023 giữ nước cao quanh năm để phòng cháy, năng kim không phát triển; 2024–2026 đốt cỏ chủ động,
 *   điều tiết nước theo mùa, năng kim đang phục hồi, củ tốt (không dùng con số diện tích cụ thể do khác nguồn dưới).
 * - Báo Đồng Tháp, 23/12/2026,
 *   https://baodongthap.vn/kien-tri-voi-hanh-trinh-dua-dan-seu-tro-ve-a248561.html [trích]:
 *   khảo sát 2026 năng kim đang phục hồi (số liệu diện tích khác nguồn trên nên chỉ nêu đang phục hồi).
 *
 * Quy ước số liệu: các số đếm sếu thật đều ghi rõ năm hoặc giai đoạn; mọi số đo mực nước từng khu, tốc độ hạ nước,
 * tình huống và tên người trong trò chơi và bài tập là giả sử (ghi rõ trên màn hình). Mọi mực nước tính so với mặt đất. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-crane/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, crane = D.crane, sedge = D.sedge,
    tuber = D.tuber, gate = D.gate, flame = D.flame, checkMark = D.checkMark, crossMark = D.crossMark;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', WATER = '#7dd3fc', SOIL = '#d6b588', SOIL_DARK = '#b08968',
    AMBER = '#d97706', SLATE = '#64748b', SEDGE = '#65a30d';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|con|năm|tháng|tuần|ngày|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|cranes?|years?|months?|weeks?|days?|%)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size, anchor) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK, anchor: anchor });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SURF, w || 5); }
  function rainCloud(cx, cy, drops) {
    var s = dot(cx - 14, cy, 10, '#94a3b8') + dot(cx, cy - 4, 13, '#94a3b8') + dot(cx + 14, cy, 10, '#94a3b8') +
      rect(cx - 14, cy, 28, 10, '#94a3b8');
    for (var i = 0; i < (drops || 4); i++) {
      var dx = cx - 14 + i * (28 / Math.max(1, (drops || 4) - 1));
      s += path('M' + Math.round(dx) + ',' + (cy + 14) + ' L' + Math.round(dx - 3) + ',' + (cy + 24), SURF, 2.2, ' stroke-linecap="round"');
    }
    return s;
  }

  /* ---------- hook figure: 1988 lively marsh vs 2022 empty deep marsh -> ? ---------- */
  var figHook = card(
    rect(16, 20, 170, 148, '#e0f2fe', SLATE, 2, 10) +
    rect(18, 134, 166, 32, SOIL, null, 0, 6) +
    rect(18, 120, 166, 14, WATER, null, 0, 0, ' fill-opacity="0.7"') +
    sedge(44, 134, 34, 4) + sedge(156, 134, 34, 4) +
    crane(66, 134, 0.78, 'feed') + crane(114, 134, 0.82, 'stand') + crane(152, 134, 0.76, 'stand') +
    path('M18,120 H184', SURF, 2.5) + path('M18,134 H184', '#78350f', 2) +
    go(192, 94, 224, 94, SURF, 5) +
    rect(230, 20, 154, 148, '#e0f2fe', SLATE, 2, 10) +
    rect(232, 134, 150, 32, SOIL, null, 0, 6) +
    rect(232, 84, 150, 50, WATER, null, 0, 0, ' fill-opacity="0.7"') +
    sedge(268, 134, 36, 4) + sedge(344, 134, 36, 4) +
    path('M232,84 H382', SURF, 2.5) + path('M232,134 H382', '#78350f', 2) +
    rect(280, 28, 54, 46, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(307, 62, '?', RED, 34) +
    lab(101, 204, '1988: đông', '1988: many', INK) +
    lab(307, 204, '2022: vắng', '2022: none', BLUE),
    240
  );

  /* ---------- learning part 1: season, diet & roost, tuber depth, fire-prevention water, crane counts ---------- */
  var figSeason = card(
    rect(16, 22, 174, 148, '#fef9c3', AMBER, 2, 10) +
    dot(48, 50, 12, '#f59e0b', AMBER) +
    rect(18, 136, 170, 32, SOIL, null, 0, 6) +
    rect(18, 124, 170, 12, WATER, null, 0, 0, ' fill-opacity="0.7"') +
    sedge(52, 136, 36, 4) + sedge(158, 136, 34, 4) +
    crane(98, 136, 0.85, 'feed') + crane(146, 136, 0.85, 'stand') +
    path('M18,124 H188', SURF, 2.5) + path('M18,136 H188', '#78350f', 2) +
    rect(210, 22, 174, 148, '#dbeafe', SURF, 2, 10) +
    rainCloud(252, 46, 4) +
    rect(212, 136, 170, 32, SOIL, null, 0, 6) +
    rect(212, 92, 170, 44, WATER, null, 0, 0, ' fill-opacity="0.75"') +
    sedge(254, 136, 32, 4) + sedge(340, 136, 32, 4) +
    crane(324, 62, 0.8, 'fly') +
    path('M212,92 H382', SURF, 2.5) + path('M212,136 H382', '#78350f', 2) +
    lab(103, 208, 'tháng 12–5', 'Dec–May', AMBER) +
    lab(297, 208, 'mùa mưa ngập', 'wet season', BLUE),
    248
  );

  var figDietRoost = card(
    rect(16, 22, 174, 148, '#f0fdf4', SEDGE, 2, 10) +
    rect(18, 124, 170, 44, SOIL, null, 0, 6) +
    sedge(62, 124, 42, 5) +
    tuber(52, 142, 0.95) + tuber(76, 152, 0.95) + tuber(98, 140, 0.95) +
    crane(136, 124, 0.9, 'feed') +
    path('M18,124 H188', '#78350f', 2.5) +
    rect(210, 22, 174, 148, '#e0f2fe', SURF, 2, 10) +
    '<path d="M248,40 Q232,44 234,52 Q232,60 248,64 Q240,52 248,40 Z" fill="#1e3a8a" stroke="' + LINE + '" stroke-width="1.5"/>' +
    rect(212, 136, 170, 32, SOIL, null, 0, 6) +
    rect(212, 114, 170, 22, WATER, null, 0, 0, ' fill-opacity="0.7"') +
    sedge(252, 136, 36, 4) +
    crane(318, 136, 0.95, 'stand') +
    path('M212,114 H382', SURF, 2.5) + path('M212,136 H382', '#78350f', 2) +
    lab(103, 208, 'ăn củ năng', 'eats tubers', INK) +
    lab(297, 208, 'ngủ 20–30 cm', 'roost 20–30 cm', BLUE),
    248
  );

  var figTuberWater = card(
    rect(16, 22, 174, 148, '#e0f2fe', SURF, 2, 10) +
    rect(18, 118, 170, 50, SOIL, null, 0, 6) +
    rect(18, 66, 170, 52, WATER, null, 0, 0, ' fill-opacity="0.7"') +
    sedge(70, 118, 46, 5) + sedge(120, 118, 44, 5) +
    path('M66,118 L58,148 M74,118 L82,146 M116,118 L110,150 M124,118 L132,146', SOIL_DARK, 2) +
    path('M18,66 H188', SURF, 2.5) + path('M18,118 H188', '#78350f', 2.5) +
    crossMark(164, 44, 8) +
    rect(210, 22, 174, 148, '#fef9c3', AMBER, 2, 10) +
    rect(212, 118, 170, 50, SOIL, null, 0, 6) +
    rect(212, 148, 170, 20, WATER, null, 0, 4) +
    path('M212,148 H382', SURF, 2.5, ' stroke-dasharray="6 3"') +
    sedge(262, 118, 46, 5) + sedge(314, 118, 44, 5) +
    tuber(254, 132, 0.95) + tuber(278, 138, 0.95) + tuber(306, 132, 0.95) + tuber(328, 138, 0.95) +
    path('M212,118 H382', '#78350f', 2.5) +
    checkMark(360, 44) +
    lab(103, 208, 'ngập: mất củ', 'wet: no tuber', RED) +
    lab(297, 208, 'hạ 30–40 cm', 'drop 30–40 cm', GREEN),
    248
  );

  var figFireGoodIntent = card(
    rect(16, 22, 170, 148, '#ffedd5', AMBER, 2, 10) +
    rect(18, 136, 166, 32, SOIL, null, 0, 6) +
    sedge(52, 136, 40, 4) + sedge(146, 136, 38, 4) +
    flame(88, 134, 1.3) + flame(118, 136, 1.0) +
    path('M18,136 H184', '#78350f', 2) +
    go(190, 96, 214, 96, SURF, 4.5) +
    rect(218, 22, 166, 148, '#dbeafe', BLUE, 2, 10) +
    rect(220, 136, 162, 32, SOIL, null, 0, 6) +
    rect(220, 66, 162, 70, WATER, null, 0, 0, ' fill-opacity="0.72"') +
    gate(232, 64, 44, 72, false) +
    sedge(318, 136, 42, 5) + sedge(354, 136, 38, 4) +
    path('M220,66 H382', SURF, 2.5) + path('M220,136 H382', '#78350f', 2) +
    lab(101, 208, 'lo cháy rừng', 'wildfire fear', AMBER) +
    lab(301, 208, 'giữ 0,8–1 m', 'hold 0.8–1 m', BLUE),
    248
  );

  var figCraneBars = card(
    rect(46, 56, 64, 110, SURF, LINE, 2, 4, ' class="bar-c"') + same(78, 46, '550', BLUE, 22) +
    rect(168, 145, 64, 21, '#38bdf8', LINE, 2, 4, ' class="bar-c"') + same(200, 136, '103', BLUE, 22) +
    rect(290, 160, 64, 6, '#94a3b8', LINE, 2, 2, ' class="bar-c"') + same(322, 150, '13', RED, 22) +
    path('M24,166 H376', LINE, 2.5) +
    same(78, 198, '88–99', INK, 22) + same(200, 198, '00–12', INK, 22) + same(322, 198, '13–20', INK, 22) +
    lab(200, 228, 'sếu trung bình / năm', 'avg cranes / year', INK),
    262
  );

  /* ---------- learning part 2: slow gate, controlled burn, restore sedge ---------- */
  var figGateSlow = card(
    rect(16, 22, 174, 148, '#dbeafe', SURF, 2, 10) +
    rect(18, 136, 170, 32, SOIL, null, 0, 6) +
    rect(18, 114, 170, 22, WATER, null, 0, 0, ' fill-opacity="0.7"') +
    gate(104, 58, 52, 78, true) +
    go(56, 62, 56, 110, BLUE, 4.5) +
    path('M18,114 H188', SURF, 2.5) + path('M18,136 H188', '#78350f', 2) +
    rect(210, 22, 174, 148, '#fef9c3', AMBER, 2, 10) +
    rect(212, 124, 170, 44, SOIL, null, 0, 6) +
    sedge(258, 124, 42, 5) + sedge(318, 124, 44, 5) +
    tuber(254, 144, 0.95) + tuber(288, 150, 0.95) + tuber(322, 142, 0.95) +
    path('M212,124 H382', '#78350f', 2.5) +
    checkMark(360, 46) +
    lab(103, 208, 'hạ nước từ từ', 'lower slowly', BLUE) +
    lab(297, 208, 'đủ nhịp mùa', 'dry–wet cycle', GREEN),
    248
  );

  var figBurnSafe = card(
    rect(16, 22, 174, 148, '#ffedd5', AMBER, 2, 10) +
    rect(18, 136, 170, 32, SOIL, null, 0, 6) +
    dot(48, 86, 8, LINE) + rect(40, 96, 16, 28, BLUE, LINE, 1.5, 4) +
    path('M44,124 V136 M52,124 V136', LINE, 2.5) +
    flame(96, 134, 0.95) +
    rect(134, 122, 46, 16, WATER, SURF, 1.8, 3) +
    path('M18,136 H188', '#78350f', 2) +
    rect(210, 22, 174, 148, '#dcfce7', GREEN, 2, 10) +
    rect(212, 136, 170, 32, SOIL, null, 0, 6) +
    sedge(260, 136, 38, 5) + sedge(322, 136, 42, 5) +
    path('M212,136 H382', '#78350f', 2) +
    checkMark(360, 46) +
    lab(103, 208, 'đốt kiểm soát', 'safe burning', AMBER) +
    lab(297, 208, 'giảm cháy lớn', 'less wildfire', GREEN),
    248
  );

  var figRestoreSedge = card(
    rect(16, 22, 174, 148, '#f0fdf4', GREEN, 2, 10) +
    rect(18, 124, 170, 44, SOIL, null, 0, 6) +
    sedge(60, 124, 42, 5) + sedge(106, 124, 46, 5) + sedge(148, 124, 40, 5) +
    tuber(60, 142, 0.9) + tuber(104, 150, 0.9) + tuber(146, 142, 0.9) +
    path('M18,124 H188', '#78350f', 2) +
    rect(210, 22, 174, 148, '#e0f2fe', SURF, 2, 10) +
    rect(212, 136, 170, 32, SOIL, null, 0, 6) +
    rect(212, 122, 170, 14, WATER, null, 0, 0, ' fill-opacity="0.7"') +
    crane(274, 136, 0.88, 'stand') + crane(336, 136, 0.88, 'feed') +
    path('M212,122 H382', SURF, 2.5) + path('M212,136 H382', '#78350f', 2) +
    lab(103, 208, 'trồng cỏ năng', 'replant sedge', GREEN) +
    lab(297, 208, 'nuôi thả sếu', 'release cranes', BLUE),
    248
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 20, 152, 108, '#dbeafe', SURF, 2, 10) +
    rect(18, 94, 148, 32, SOIL, null, 0, 4) +
    gate(30, 34, 40, 60, true) + sedge(114, 94, 36, 4) +
    tuber(104, 108, 0.85) + tuber(126, 112, 0.85) +
    path('M18,94 H166', '#78350f', 2) +
    go(174, 74, 226, 74, GREEN, 5) +
    rect(232, 20, 152, 108, '#dcfce7', GREEN, 2, 10) +
    rect(234, 98, 148, 28, SOIL, null, 0, 4) +
    rect(234, 86, 148, 12, WATER, null, 0, 0, ' fill-opacity="0.7"') +
    crane(284, 98, 0.75, 'feed') + crane(342, 98, 0.75, 'stand') +
    path('M234,86 H382', SURF, 2) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'rút 30–40 cm', 'drop 30–40 cm', BLUE) +
    lab(300, 168, 'cỏ tạo củ', 'tubers form', GREEN) +
    lab(100, 228, 'hạ nước chậm', 'lower slowly', AMBER) +
    lab(300, 228, 'đốt kiểm soát', 'safe burning', BLUE),
    274
  );

  /* ---------- question figures (NO answers shown!) ---------- */
  var figC1 = card(
    rect(18, 24, 214, 140, '#dbeafe', SURF, 2, 10) +
    rect(20, 130, 210, 32, SOIL, null, 0, 6) +
    rect(20, 64, 210, 66, WATER, null, 0, 0, ' fill-opacity="0.72"') +
    gate(32, 62, 42, 68, false) +
    sedge(126, 130, 46, 5) + sedge(178, 130, 44, 5) +
    path('M20,64 H230', SURF, 2.5) + path('M20,130 H230', '#78350f', 2) +
    rect(252, 40, 128, 108, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(316, 108, '?', RED, 38) +
    lab(200, 204, 'ngập 70 cm cả mùa khô', '70 cm deep all dry season', BLUE),
    244
  );

  /* figC2: marsh at right dry level on left; one corner with thick dry grass next to walkway + ? on right */
  var figC2 = card(
    rect(16, 24, 170, 142, '#f0fdf4', GREEN, 2, 10) +
    rect(18, 122, 166, 42, SOIL, null, 0, 6) +
    sedge(66, 122, 40, 5) + sedge(128, 122, 42, 5) +
    tuber(64, 140, 0.9) + tuber(100, 146, 0.9) + tuber(132, 140, 0.9) +
    path('M18,122 H184', '#78350f', 2) +
    rect(214, 24, 170, 142, '#ffedd5', AMBER, 2, 10) +
    rect(216, 132, 166, 32, SOIL, null, 0, 6) +
    rect(218, 132, 54, 14, '#cbd5e1', SLATE, 1.5, 2) +
    path('M224,139 H266', LINE, 2, ' stroke-dasharray="6 4"') +
    path('M286,132 L276,88 M292,132 L292,84 M298,132 L308,88 M314,132 L306,92 M320,132 L322,86 M326,132 L338,90', '#b45309', 2.8, ' stroke-linecap="round"') +
    flame(304, 126, 0.72) +
    rect(322, 32, 52, 42, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(348, 62, '?', RED, 28) +
    lab(101, 208, 'đồng: đã hạ', 'marsh: dry', GREEN) +
    lab(299, 208, 'góc cỏ khô: ?', 'dry grass: ?', AMBER),
    248
  );

  var figP1 = card(
    rect(16, 24, 170, 142, '#dbeafe', SURF, 2, 10) +
    rect(18, 118, 166, 46, SOIL, null, 0, 6) +
    rect(18, 68, 166, 50, WATER, null, 0, 0, ' fill-opacity="0.7"') +
    sedge(76, 118, 42, 5) + sedge(128, 118, 44, 5) +
    path('M72,118 L66,148 M80,118 L86,146 M124,118 L118,148 M132,118 L138,146', SOIL_DARK, 2) +
    path('M18,68 H184', SURF, 2.5) + path('M18,118 H184', '#78350f', 2) +
    rect(214, 24, 170, 142, '#fef9c3', AMBER, 2, 10) +
    rect(216, 118, 166, 46, SOIL, null, 0, 6) +
    sedge(268, 118, 44, 5) + sedge(328, 118, 42, 5) +
    path('M216,118 H382', '#78350f', 2) +
    rect(272, 124, 56, 36, '#f8fafc', SLATE, 2, 6, ' stroke-dasharray="5 3"') +
    same(300, 150, '?', RED, 24) +
    lab(101, 206, 'ngập: chỉ lá', 'wet: stems', BLUE) +
    lab(299, 206, 'mùa khô: ?', 'dry season: ?', RED),
    248
  );

  /* figP2: evidence for student to deduce — park lowers water, yet wider Cambodia-Vietnam flock dropped after 2013 */
  var figP2 = card(
    rect(16, 22, 166, 144, '#e0f2fe', SURF, 2, 10) +
    rect(18, 130, 162, 34, SOIL, null, 0, 6) +
    gate(32, 62, 42, 68, true) + sedge(112, 130, 40, 5) + sedge(148, 130, 36, 4) +
    path('M18,130 H180', '#78350f', 2) +
    rect(196, 22, 188, 144, '#fef2f2', RED, 2, 10) +
    same(272, 52, '2013→', RED, 22) +
    crane(248, 146, 0.72, 'stand') + crane(298, 146, 0.72, 'stand') +
    go(354, 44, 354, 144, RED, 5.5) +
    lab(99, 208, 'trong vườn', 'inside park', BLUE) +
    lab(290, 208, 'cả vùng giảm', 'region fell', RED),
    252
  );

  var figP3 = card(
    rect(16, 26, 170, 140, '#dcfce7', GREEN, 2, 10) +
    rect(18, 124, 166, 40, SOIL, null, 0, 6) +
    sedge(68, 124, 34, 4) + sedge(122, 124, 36, 4) +
    path('M18,124 H184', '#78350f', 2) +
    go(190, 96, 210, 96, LINE, 4) +
    rect(214, 26, 170, 140, '#dbeafe', SURF, 2, 10) +
    rect(216, 118, 166, 46, SOIL, null, 0, 6) +
    rect(216, 68, 166, 50, WATER, null, 0, 0, ' fill-opacity="0.72"') +
    sedge(268, 118, 36, 4) + sedge(334, 118, 34, 4) +
    path('M216,68 H382', SURF, 2.5) + path('M216,118 H382', '#78350f', 2) +
    rect(272, 124, 56, 36, '#f8fafc', SLATE, 2, 6, ' stroke-dasharray="5 3"') +
    same(300, 150, '?', RED, 24) +
    lab(101, 204, 'năm 1: rút', 'year 1: dry', GREEN) +
    lab(299, 204, 'năm 2: ngập?', 'year 2: wet?', BLUE),
    244
  );

  /* figP4: vertical gauge to scale (1.6 px/cm): +40 cm at y=58, 0 cm ground at y=122, -35 cm at y=178 */
  var figP4 = card(
    rect(20, 26, 152, 96, '#f0f9ff', SLATE, 2, 6) +
    rect(20, 122, 152, 84, SOIL, SLATE, 2, 6) +
    rect(22, 58, 148, 64, WATER, null, 0, 0, ' fill-opacity="0.7"') +
    sedge(76, 122, 46, 5) + sedge(126, 122, 40, 4) +
    path('M22,58 H170', SURF, 3) +
    path('M20,122 H172', '#78350f', 3) +
    path('M22,178 H170', RED, 2.5, ' stroke-dasharray="6 3"') +
    path('M188,44 V194', LINE, 3.5, ' class="gauge"') +
    path('M180,58 H196', LINE, 3, ' class="tick" data-cm="40"') +
    path('M178,122 H198', '#78350f', 3, ' class="tick" data-cm="0"') +
    path('M180,178 H196', RED, 3, ' class="tick" data-cm="-35"') +
    go(212, 60, 212, 176, BLUE, 4) +
    same(230, 66, '+40 cm', BLUE, 22, 'start') +
    lab(230, 118, '0: mặt đất', '0: ground', '#78350f', 'start') +
    same(230, 186, '−35 cm', RED, 22, 'start') +
    rect(330, 28, 54, 46, '#f8fafc', SLATE, 2, 8, ' stroke-dasharray="5 3"') +
    same(357, 62, '?', RED, 32) +
    lab(200, 228, 'hạ 1,25 cm/ngày → ? ngày', 'drop 1.25 cm/day → ? days', INK),
    260
  );

  var figP5 = card(
    gate(40, 14, 32, 42, true) + crane(346, 54, 0.72, 'stand') +
    rect(22, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(56, 108, '1', BLUE, 28) +
    go(94, 100, 114, 100, LINE, 4) +
    rect(118, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(152, 108, '2', BLUE, 28) +
    go(190, 100, 210, 100, LINE, 4) +
    rect(214, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(248, 108, '3', BLUE, 28) +
    go(286, 100, 306, 100, LINE, 4) +
    rect(310, 66, 68, 68, '#dbeafe', BLUE, 3, 10) + same(344, 108, '4', BLUE, 28),
    190
  );

  var figP6 = card(
    rect(16, 16, 172, 72, '#f1f5f9', SLATE, 2, 10) + same(102, 60, 'A: +92 cm', INK, 22) +
    rect(212, 16, 172, 72, '#f1f5f9', SLATE, 2, 10) + same(298, 60, 'B: +25 cm', INK, 22) +
    rect(16, 104, 172, 72, '#f1f5f9', SLATE, 2, 10) + same(102, 148, 'C: −36 cm', INK, 22) +
    rect(212, 104, 172, 72, '#f1f5f9', SLATE, 2, 10) + same(298, 148, 'D: −5 cm', INK, 22) +
    lab(200, 216, 'mực nước so với mặt đất (?)', 'level vs ground (?)', BLUE),
    260
  );

  var figA1 = card(
    rect(16, 22, 170, 144, '#e0f2fe', SURF, 2, 10) +
    rect(18, 134, 166, 30, SOIL, null, 0, 6) +
    rect(18, 120, 166, 14, WATER, null, 0, 0, ' fill-opacity="0.7"') +
    crane(104, 134, 0.9, 'feed') +
    path('M18,120 H184', SURF, 2.5) + path('M18,134 H184', '#78350f', 2) +
    go(190, 94, 210, 94, LINE, 4) +
    rect(214, 22, 170, 144, '#dbeafe', BLUE, 2, 10) +
    rect(216, 134, 166, 30, SOIL, null, 0, 6) +
    rect(216, 74, 166, 60, WATER, null, 0, 0, ' fill-opacity="0.72"') +
    '<polygon points="246,74 294,74 286,86 254,86" fill="#b45309" stroke="' + LINE + '" stroke-width="1.5"/>' +
    rect(354, 70, 18, 64, '#64748b', LINE, 1.8, 2) +
    path('M216,74 H354', SURF, 2.5) +
    rect(272, 28, 56, 36, '#f8fafc', SLATE, 2, 6, ' stroke-dasharray="5 3"') +
    same(300, 54, '?', RED, 24) +
    lab(101, 206, 'mùa khô 18 cm', 'dry: 18 cm', GREEN) +
    lab(299, 206, 'đập sâu 1,2 m', 'dam: 1.2 m', RED),
    248
  );

  var figA2 = card(
    rect(16, 18, 172, 70, '#f1f5f9', SLATE, 2, 10) + same(102, 60, '2022–2032', INK, 22) +
    rect(212, 18, 172, 70, '#f1f5f9', SLATE, 2, 10) + lab(298, 46, 'thả 100 con', 'release 100', BLUE) +
    rect(16, 102, 172, 70, '#f1f5f9', SLATE, 2, 10) + lab(102, 130, 'mong ≥ 50', 'aim ≥ 50', GREEN) +
    rect(212, 102, 172, 70, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') + same(298, 148, '?', RED, 36) +
    lab(200, 212, 'cần làm gì song song?', 'what else is needed?', BLUE),
    252
  );

  var figA3 = card(
    '<polygon points="74,38 36,108 112,108" fill="#fef08a" stroke="' + RED + '" stroke-width="4" stroke-linejoin="round"/>' +
    path('M74,60 V84', RED, 5, ' stroke-linecap="round"') + dot(74, 96, 3.8, RED) +
    flame(74, 176, 1.2) + crossMark(74, 162, 16) +
    '<circle cx="200" cy="110" r="54" fill="#e0f2fe" stroke="' + SURF + '" stroke-width="4"/>' +
    crane(178, 138, 0.72, 'stand') +
    dot(228, 92, 7, BLUE) + rect(221, 101, 14, 24, BLUE, null, 0, 4) +
    path('M192,110 H214', SLATE, 2.5, ' stroke-dasharray="4 3"') +
    rect(282, 34, 96, 70, '#dcfce7', GREEN, 2, 10) + sedge(330, 88, 34, 4) + tuber(322, 96, 0.75) + tuber(340, 96, 0.75) +
    rect(282, 122, 96, 70, '#e0f2fe', SURF, 2, 10) + checkMark(330, 158),
    222
  );

  var altSeason = q('Bên trái mùa nắng tháng 12 đến 5 có sếu đầu đỏ đứng ăn trên đồng nông. Bên phải mùa mưa nước dâng cao, sếu bay đi.',
    'On the left, dry months Dec–May show cranes feeding in shallow marsh. On the right, rainy-season high water with a crane flying away.');
  var altDiet = q('Bên trái sếu đầu đỏ cúi ăn củ cỏ năng dưới đất. Bên phải ban đêm có trăng, sếu ngủ đứng ở đồng nước nông 20 đến 30 cm.',
    'On the left, a sarus crane digs underground sedge tubers. On the right, under a moon, a crane roosts standing in 20–30 cm water.');
  var altTuber = q('Bên trái đất ngập nước quanh năm nên dưới gốc cỏ chỉ có rễ trơn, kèm dấu gạch chéo đỏ. Bên phải mực nước ngầm hạ 30 đến 40 cm dưới đất, có nhiều củ năng nâu và dấu tích xanh.',
    'On the left, permanently flooded sedge shows bare roots with a red cross. On the right, groundwater sits 30–40 cm below ground with brown tubers and a green tick.');
  var altGate = q('Bên trái cửa cống mở hạ mực nước từ từ theo mũi tên xanh xuống. Bên phải đồng cỏ năng dưới đất có củ và dấu tích xanh.',
    'On the left, an open sluice gate lowers water slowly along a downward arrow. On the right, sedge forms underground tubers with a green tick.');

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
    id: 'b8-crane',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng hệ sinh thái. Vườn còn đó, sao sếu Tràm Chim bỏ đi?',
      'Ecosystem extension. The park is still there, so why did the cranes leave?'),
    terms: [
      q('sếu đầu đỏ', 'sarus crane'),
      q('cỏ năng (năng kim)', 'spikerush sedge'),
      q('củ năng', 'sedge tuber'),
      q('điều tiết nước theo mùa', 'seasonal water management'),
      q('đốt cỏ có kiểm soát', 'controlled burning')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Truyền Hình Đồng Tháp', verified: '2026-12-27', title: q('Tràm Chim tự chăm sóc sếu đầu đỏ', 'Caring for sarus cranes at Tram Chim (Vietnamese)'), url: 'https://www.youtube.com/watch?v=H-GMKb4RD-A' },
      { kind: 'video', lang: 'en', source: 'Vietnam Today', verified: '2026-12-27', title: q('Đàn sếu mới về Tràm Chim (tiếng Anh)', 'New sarus cranes boost Tram Chim conservation'), url: 'https://www.youtube.com/watch?v=AVtMUuCvSus' }
    ],
    steps: {
      hook: {
        scenario: q('Vườn quốc gia Tràm Chim (Đồng Tháp) năm 1988 từng đón tới 1 052 con sếu đầu đỏ. Vườn vẫn còn đó, cây cối vẫn xanh tươi, vậy mà năm 2020 và 2022 không thấy con sếu nào về.',
          'Tram Chim National Park in Dong Thap hosted up to 1,052 sarus cranes in 1988. The park is still green and standing, yet zero cranes returned in 2020 and 2022.'),
        prompt: q('Theo con, một nguyên nhân chính khiến đàn sếu vắng bóng suốt nhiều năm là gì?',
          'What is one main reason the cranes stayed away for years?'),
        figure: { svg: figHook, alt: q('Bên trái là đồng Tràm Chim năm 1988 có ba con sếu đứng ăn. Bên phải năm 2022 đồng ngập nước sâu, không còn sếu và có dấu hỏi.',
          'On the left, Tram Chim in 1988 shows three cranes feeding. On the right, 2022 shows deep water with no cranes and a question mark.') },
        options: [
          { text: q('Người ta săn bắt sếu trong vườn gần hết', 'People hunted almost all the cranes in the park') },
          { text: q('Mực nước mùa khô giữ cao làm đổi đồng', 'High dry-season water reshaped the marsh') },
          { text: q('Mùa khô nóng quá nên sếu không chịu nổi', 'The dry season grew too hot for the cranes') }
        ],
        answer: 1,
        reveal: q('Vườn vẫn còn xanh, nhưng có thời gian người ta giữ nước cao cả mùa khô để phòng cháy rừng. Ý tốt ấy vô tình đổi cả đồng cỏ, khiến sếu thiếu chỗ ăn và ngủ. Vì sao chỉ đổi mực nước lại kéo theo nhiều chuyện đến thế?',
          'The park stayed green, yet for years water was kept high all dry season to stop forest fires. That well-meant step accidentally reshaped the marsh, leaving cranes short of food and roosts. Why does changing water depth trigger such a big chain?')
      },
      explore: {
        intro: q('Các con số mực nước và tình huống dưới đây đều là giả sử (tính so với mặt đất). Con chọn câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'All water levels and scenarios below are made up (measured relative to ground). Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-crane/lab',
        tasks: [
          { id: 'b8sx-t1', auto: true, text: q('Mở Mùa khô này sếu có ăn được không? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Can cranes feed this dry season? Get 4 cases right on the first guess.') },
          { id: 'b8sx-t2', auto: true, text: q('Mở Kéo cái nào thì tới cái nào? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Change one thing—what follows? Get 4 cases right on the first guess.') },
          { id: 'b8sx-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao một cánh đồng nước nông vừa tầm chân sếu mà sếu vẫn không tìm thấy củ năng?', 'Answer for yourself, then tick: why might cranes find no sedge tubers even when this year’s water is shallow?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao đổi mực nước mùa khô lại làm sếu bỏ đi?', 'Why did high dry-season water make cranes leave?'),
            items: [
              { svg: figSeason, alt: altSeason,
                text: q('Trước đây, sếu đầu đỏ thường về Tràm Chim từ tháng 12 đến tháng 5 mùa khô để kiếm ăn.', 'Sarus cranes used to visit Tram Chim from December to May in the dry season to feed.') },
              { svg: figDietRoost, alt: altDiet,
                text: q('Sếu ăn củ cỏ năng cùng cua, ốc, ếch nhái, côn trùng, và ngủ đứng ở đồng ngập 20–30 cm, xa người.', 'Cranes eat sedge tubers plus crabs, snails, frogs and insects, roosting standing in 20–30 cm water away from people.') },
              { svg: figTuberWater, alt: altTuber,
                text: q('Cỏ năng vẫn xanh khi ngập, nhưng chỉ tạo củ khi mực nước ngầm hạ 30–40 cm dưới mặt đất.', 'Sedge stays green when flooded, yet forms tubers only when groundwater drops 30–40 cm below ground.') },
              { svg: figFireGoodIntent, alt: q('Bên trái đám cháy trên cỏ khô. Mũi tên chỉ sang bên phải cửa cống đóng kín giữ nước ngập 0,8 đến 1 m.', 'On the left, dry-grass fire. An arrow points right to a closed sluice gate holding water 0.8–1 m deep.'),
                text: q('Để phòng cháy rừng, có nhiều năm vườn giữ nước cao; giai đoạn 1993–2004 có lúc sâu 0,8–1 m ngay mùa khô.', 'To prevent forest fires, the park held high water for many years; in 1993–2004 it reached 0.8–1 m even in the dry season.') },
              { svg: figCraneBars, alt: q('Biểu đồ ba cột số sếu trung bình mỗi năm: 88 đến 99 là 550, 00 đến 12 là 103 và 13 đến 20 là 13.', 'Three-bar chart of average cranes per year: 88–99 is 550, 00–12 is 103, and 13–20 is 13.'),
                text: q('Giữ nước sâu góp phần làm đàn sếu trung bình giảm mạnh từ 550 (1988–1999) xuống 103 (2000–2012) rồi 13 con/năm (2013–2020).', 'Deep water helped drive average crane counts down from 550 (1988–1999) to 103 (2000–2012) and 13/year (2013–2020).') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Năm 2005 vườn thử hạ nước ở một khu, cỏ năng mọc lại rất nhiều.', 'In 2005 the park tried lowering water in one area, and sedge grew back thickly.') },
          { type: 'callout', kind: 'myth', text: q('Người giữ vườn cố tình làm hại sếu? Không. Họ giữ nước cao vì lo cháy rừng tràm, một ý tốt nhưng lại đổi cả hệ sinh thái.', 'Did park staff mean to harm cranes? No. They kept water high to stop forest fires—good intent that reshaped the whole marsh.') },
          {
            type: 'check',
            question: mc('b8sx-c1', 'explain',
              q('Giả sử một khu đồng không ai săn bắn, cây vẫn xanh nhờ giữ nước sâu 70 cm cả mùa khô. Vì sao đàn sếu vẫn có thể bỏ đi?',
                'Suppose nobody hunts in a marsh and plants stay green under 70 cm of water all dry season. Why might the cranes still leave?'),
              [
                [q('Cỏ năng ngập nước kéo dài nên lá xanh thối hết chỉ sau vài tuần', 'Sedge stays flooded so long that all its green stems rot in weeks'),
                  q('Đề nói cây vẫn xanh. Vậy phần nào nằm dưới đất mới không hình thành được?', 'The prompt says plants stay green. Which underground part fails to form instead?')],
                [q('Đóng cửa cống làm mất sạch cua, ốc và ếch nhái ở đồng', 'Closing the gates wipes out every crab, snail and frog'),
                  q('Cua, ốc và ếch nhái vẫn sống được trong nước. Nguồn thức ăn mùa khô chính của sếu cần gì?', 'Crabs, snails and frogs live fine in water. What does the cranes’ main dry-season food need?')],
                [q('Cỏ không tạo được củ, còn nước lại quá sâu để sếu ăn ngủ', 'Sedge forms no tubers, and water stays too deep for cranes'),
                  q('Giữ nước sâu suốt mùa khô vừa làm mất củ năng vừa khiến sếu khó ăn và ngủ.', 'Deep year-round water stops tuber growth and makes feeding and roosting too hard.'), true]
              ],
              q('Cỏ năng chỉ kết củ khi mực nước ngầm hạ 30–40 cm dưới đất, còn sếu ngủ đứng ở mức 20–30 cm. Nước sâu 70 cm cả mùa khô phá vỡ cả hai điều kiện ấy.',
                'Sedge forms tubers only at 30–40 cm below ground, while cranes roost in 20–30 cm water. Holding 70 cm all dry season breaks both conditions.'),
              { svg: figC1, alt: q('Bên trái cửa cống đóng kín giữ nước sâu 70 cm ngập cỏ xanh cả mùa khô. Bên phải là khung dấu hỏi.', 'On the left, a closed gate holds 70 cm water over green sedge all dry season. On the right is a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Làm sao đưa sếu trở về Tràm Chim?', 'How can cranes be brought back to Tram Chim?'),
            items: [
              { svg: figGateSlow, alt: altGate,
                text: q('Ban quản lí mở cống hạ nước từ từ theo mùa, trả lại nhịp mùa ngập và mùa khô tự nhiên cho đồng.', 'Managers open gates to lower water slowly by season, restoring the marsh’s natural wet and dry rhythm.') },
              { svg: figBurnSafe, alt: q('Bên trái cán bộ vườn đốt cỏ khô có kiểm soát bên cạnh rãnh nước chặn lửa. Bên phải cỏ xanh mọc lại kèm dấu tích xanh.', 'On the left, park staff run a controlled burn next to a water break. On the right, fresh green sedge grows with a green tick.'),
                text: q('Cán bộ vườn đốt cỏ có kiểm soát để bớt lớp cỏ khô dày, phòng cháy lớn mà không cần ngập sâu.', 'Park staff run controlled burns to thin thick dry grass, cutting wildfire risk without deep water.') },
              { svg: figRestoreSedge, alt: q('Bên trái các bụi cỏ năng mới trồng có củ dưới đất. Bên phải hai con sếu đứng kiếm ăn ở vùng nước nông.', 'On the left, replanted sedge clumps form underground tubers. On the right, two cranes feed in shallow water.'),
                text: q('Vườn trồng và phục hồi đồng cỏ năng, đồng thời nuôi chăm rồi thả sếu để gây dựng lại đàn.', 'The park replants and restores sedge meadows while raising and releasing cranes to rebuild the flock.') }
            ]
          },
          { type: 'callout', kind: 'real', text: q('Giai đoạn 2024–2026, nhờ điều tiết nước theo mùa và đốt cỏ chủ động, nhiều đồng cỏ năng ở Tràm Chim đang phục hồi tốt.', 'In 2024–2026, seasonal water control and planned burning helped sedge meadows at Tram Chim recover well.') },
          { type: 'callout', kind: 'myth', text: q('Chỉ cần không ai săn bắt là sếu tự về đông? Chưa đủ. Sếu còn cần đồng cỏ năng có củ và vùng nước nông yên tĩnh.', 'Will cranes automatically flock back if nobody hunts? Not enough. They also need tuber-rich sedge and quiet shallow water.') },
          {
            type: 'check',
            question: mc('b8sx-c2', 'real-world',
              q('Giả sử mực nước đã hạ đúng mức để cỏ năng tạo củ, nhưng một góc vườn có lớp cỏ khô dày sát lối tham quan, rất dễ cháy. Vườn nên làm gì?',
                'Suppose water is lowered right for sedge tubers, yet one park corner has thick dry grass beside a walkway with high fire risk. What should the park do?'),
              [
                [q('Để cán bộ dọn hoặc đốt có kiểm soát góc ấy, giữ nguyên nước khu khác', 'Have staff clear or safely burn that corner and keep other zones as is'),
                  q('Xử lí riêng góc cỏ khô giúp giảm cháy mà không phá nhịp mùa khô của cả đồng.', 'Treating just that corner cuts fire risk without breaking the dry season elsewhere.'), true],
                [q('Đóng kín cửa cống cho nước dâng ngập sâu trở lại cả khu vườn ngay lập tức', 'Shut the sluice gates to flood the whole wetland deeply again right away'),
                  q('Cho ngập sâu lại cả khu sẽ ảnh hưởng thế nào tới mùa củ năng ở các phần đồng còn lại?', 'How would re-flooding the whole area affect sedge tubers across the rest of the marsh?')],
                [q('Cứ để nguyên lớp cỏ khô dày sát lối đi vì cỏ khô cũng thuộc tự nhiên', 'Leave the thick dry grass along the walkway since dry grass is natural'),
                  q('Để lớp cỏ khô dày ngay sát lối đi có người qua lại thì nguy cơ bùng cháy lớn sẽ ra sao?', 'What happens to big fire risk if thick dry grass sits right next to a busy walkway?')],
                [q('Nhờ khách tham quan đi ngang đốt bớt đám cỏ khô ấy cho nhanh gọn', 'Ask visiting tourists passing by to help burn that dry grass quickly'),
                  q('Lửa trên cỏ khô bén rất nhanh. Khách tham quan có được tập huấn để kiểm soát lửa không?', 'Dry grass catches fire fast. Are park visitors trained to control a field burn?')]
              ],
              q('Chỗ nào dễ cháy thì cán bộ vườn dọn hoặc đốt có kiểm soát riêng góc đó. Các phần đồng còn lại vẫn giữ mực nước thấp để cỏ năng kết củ.',
                'Park staff clear or safely burn only the fire-prone corner. The rest of the marsh keeps low dry-season water so sedge forms tubers.'),
              { svg: figC2, alt: q('Bên trái đồng cỏ đã hạ nước đúng mức có củ năng. Bên phải một góc có lối đi cạnh đám cỏ khô dày dễ cháy kèm dấu hỏi.', 'On the left, marsh lowered to the right dry level with tubers. On the right, a walkway next to thick dry grass with fire risk and a question mark.') })
          },
          { type: 'callout', kind: 'warning', text: q('Con không tự đốt cỏ hay nghịch lửa ở đồng vì lửa bén rất nhanh. Việc đốt cỏ có kiểm soát chỉ do cán bộ vườn làm.', 'Never burn grass or play with fire in fields as fire spreads fast. Only trained park staff run controlled burns.') },
          { type: 'callout', kind: 'warning', text: q('Không lội xuống đồng nước, không lại gần hay cho sếu ăn. Con chỉ ngắm chim từ xa trên lối an toàn cùng người lớn.', 'Never wade into the marsh, approach or feed cranes. Watch birds only from afar on safe walkways with an adult.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Sơ đồ tóm tắt: mở cống hạ nước chậm, rút 30 đến 40 cm dưới đất giúp cỏ tạo củ, kết hợp đốt kiểm soát để đón sếu về.', 'Summary diagram: open gate lowering water slowly to 30–40 cm below ground so tubers form, paired with safe burning to welcome cranes.') },
        keyPoints: [
          { svg: figDietRoost, alt: altDiet, text: q('Sếu ăn củ năng, ngủ đứng nơi ngập nông 20–30 cm.', 'Cranes eat sedge tubers and roost in 20–30 cm water.') },
          { svg: figTuberWater, alt: altTuber, text: q('Cỏ năng cần nước ngầm hạ 30–40 cm dưới đất mới tạo củ.', 'Sedge needs water 30–40 cm below ground to form tubers.') },
          { svg: figFireGoodIntent, alt: q('Đám cháy cỏ khô nối sang cửa cống giữ nước cao phòng cháy.', 'Dry-grass fire linked to a shut gate holding high water.'), text: q('Giữ nước sâu chống cháy lại vô tình đổi cả hệ sinh thái.', 'Deep fire-control water accidentally reshapes the whole ecosystem.') },
          { svg: figGateSlow, alt: altGate, text: q('Trả nhịp nước theo mùa, đốt cỏ an toàn, phục hồi cỏ năng.', 'Restore seasonal water, burn safely and revive sedge meadows.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Bài này mở rộng bài Hệ sinh thái: đổi mực nước làm cỏ năng mất củ, kéo theo đàn sếu bỏ đi.', 'This extends Ecosystem: changing water depth stops sedge tubers, which drives cranes away.') },
          { lesson: 'b8-ecological-factors', note: q('Mực nước là nhân tố vô sinh quyết định cỏ năng có tạo củ được không và sếu có ngủ được không.', 'Water depth is an abiotic factor deciding whether sedge forms tubers and cranes can roost.') },
          { lesson: 'b8-populations-communities', note: q('Số sếu về Tràm Chim giảm mạnh cho thấy một quần thể quý rất nhạy khi sinh cảnh trong quần xã đổi.', 'Falling Tram Chim crane counts show how sensitive a rare population is when its community’s habitat shifts.') }
        ]
      },
      practice: {
        questions: [
          mc('b8sx-p1', 'connect',
            q('Nối với bài Môi trường và các nhân tố sinh thái. Cỏ năng vẫn mọc xanh khi đất ngập nước quanh năm, nhưng không tạo củ. Điều này nói lên gì về giới hạn sinh thái?',
              'Link to Ecological factors. Sedge stays green in year-round flooded soil, yet makes no tubers. What does this show about ecological limits?'),
            [
              [q('Cây còn xanh nghĩa là nước ngập đã đạt đúng mức cực thuận của cỏ', 'Green stems mean year-round flooding already sits at the optimum'),
                q('Nếu đã ở mức cực thuận thì cỏ có bỏ lỡ hẳn bước tạo củ dự trữ cho mùa sau không?', 'If conditions were truly optimal, would sedge fail to form tubers for next season?')],
              [q('Sống được chưa chắc kết củ, vì tạo củ cần mức nước hạ riêng', 'Surviving is not enough; making tubers needs its own low water'),
                q('Cỏ vẫn sống khi ngập, nhưng muốn kết củ thì mực nước ngầm phải hạ xuống dưới mặt đất.', 'Sedge survives flooding, yet forming tubers requires groundwater to drop below the surface.'), true],
              [q('Mực nước không ảnh hưởng gì, cỏ chỉ cần nhiều ánh nắng', 'Water depth does not matter; sedge only needs bright sun'),
                q('Ánh nắng vẫn đủ mà cỏ không tạo củ khi ngập suốt. Vậy yếu tố nào đã thay đổi?', 'Sunlight stayed strong while flooded sedge made no tubers. Which factor actually changed?')],
              [q('Ngập nước quanh năm đã vượt giới hạn chịu đựng nên cỏ chết ngay', 'Year-round water passes the survival limit so sedge dies at once'),
                q('Đề nói cỏ năng vẫn mọc xanh quanh năm. Vậy cỏ đã chết hay vẫn sống được?', 'The prompt says sedge still stays green all year. Did it die, or is it still surviving?')]
            ],
            q('Giống cây vải ở nơi ấm quanh năm vẫn xanh lá nhưng khó ra hoa. Với cỏ năng, điều kiện sống được rộng hơn điều kiện tạo củ.',
              'This mirrors lychee trees staying leafy without flowering in year-round warmth. For sedge, the survival range is wider than the tuber-forming range.'),
            { svg: figP1, alt: q('Bên trái cỏ năng ngập nước có lá xanh nhưng rễ dưới đất không có củ. Bên phải cỏ năng mùa khô có ô dấu hỏi dưới đất.', 'On the left, flooded green sedge has bare roots with no tubers. On the right, dry-season sedge has a question mark box underground.') }),
          mc('b8sx-p2', 'find-error',
            q('Đàn sếu cả vùng Campuchia – Việt Nam cũng giảm từ sau 2013. Lan vẫn nói: “Giữ nước cao là nguyên nhân duy nhất; hạ nước trong vườn là sếu đông lại ngay.” Lan nhầm ở đâu?',
              'The Cambodia–Vietnam crane flock also shrank after 2013. Still, Lan says: “High water is the only cause; lowering park water brings cranes right back.” Where is Lan wrong?'),
            [
              [q('Mực nước trong vườn không ảnh hưởng tới củ năng hay sếu', 'Park water levels do not affect sedge tubers or cranes'),
                q('Giữ nước sâu suốt mùa khô làm đổi điều gì ở cỏ năng và chỗ ngủ của sếu?', 'What did deep dry-season water change for sedge tubers and crane roosts?')],
              [q('Phải đóng cống giữ nước sâu quanh năm thì sếu mới về', 'Parks must hold deep water all year for cranes'),
                q('Khi vườn giữ nước sâu quanh năm trước đây, số sếu về Tràm Chim tăng lên hay giảm đi?', 'When the park kept deep water all year before, did crane numbers go up or drop?')],
              [q('Chỉ cần thả sếu nuôi mà không cần phục hồi cỏ năng', 'Releasing cranes works without restoring sedge'),
                q('Thả sếu về một cánh đồng chưa có củ năng thì đàn sếu lấy gì ăn trong mùa khô?', 'If cranes are released into a marsh without sedge tubers, what will they eat in the dry season?')],
              [q('Đó chỉ là một nguyên nhân, đàn cả vùng cũng đã giảm', 'That is one main cause; the regional flock fell too'),
                q('Hạ nước giúp phục hồi đồng cỏ, nhưng đàn ngoài vườn cũng giảm nên chưa đủ ngay.', 'Lowering water revives the marsh, yet the wider flock shrank so water alone is not enough.'), true]
            ],
            q('Mực nước mùa khô chỉ là một nguyên nhân chính, không phải duy nhất. Bãi ăn ngoài vườn thu hẹp và cả đàn Campuchia – Việt Nam giảm sau 2013 nên cần nhiều cách làm cùng lúc.',
              'Dry-season water is one main cause, not the only one. Outer feeding grounds shrank and the Cambodia–Vietnam flock fell after 2013, so several actions are needed.'),
            { svg: figP2, alt: q('Bên trái cửa cống mở hạ nước trong vườn. Bên phải đàn sếu cả vùng Campuchia và Việt Nam có mũi tên đỏ đi xuống từ sau 2013.', 'On the left, an open gate lowers water inside the park. On the right, the Cambodia–Vietnam crane flock shows a red downward arrow after 2013.') }),
          mc('b8sx-p3', 'what-if',
            q('Sau nhiều năm ngập, năm đầu vườn hạ nước thấy cỏ năng mọc xanh trở lại, nhưng đều mọc từ hạt vì củ cũ đã chết. Nếu năm sau lại giữ ngập suốt mùa khô, nguồn củ năng sẽ ra sao?',
              'After years of flooding, one dry season brings green sedge back, yet all of it grew from seed because old tubers died. If the park floods all next dry season, what happens to tubers?'),
            [
              [q('Chưa có lớp củ bền, vì cỏ mọc từ hạt cần nhiều mùa khô', 'No lasting tubers yet, as seed-grown sedge needs dry years'),
                q('Cỏ non từ hạt cần nhiều mùa khô liên tiếp mới kịp tạo lớp củ ổn định.', 'Young sedge from seed needs several consecutive dry seasons to build lasting tubers.'), true],
              [q('Củ cũ dưới bùn đã sống lại hết nên sếu có đủ thức ăn', 'Old tubers in the mud revived, giving cranes enough food'),
                q('Đề vừa cho biết các củ năng cũ dưới bùn đã ra sao sau nhiều năm ngập?', 'What did the prompt say happened to the old buried tubers after years of flooding?')],
              [q('Lá đã xanh sẵn nên dù ngập năm sau củ vẫn lớn gấp đôi', 'Green stems alone make tubers double in size if flooded'),
                q('Lá cỏ xanh trên mặt nước có giúp tạo củ khi mực nước ngầm không rút xuống dưới đất không?', 'Do green stems alone make tubers if groundwater never drops below the soil?')],
              [q('Càng giữ ngập suốt mùa khô thì cỏ càng tạo ra nhiều củ mới', 'Holding deep water all dry season makes sedge grow new tubers'),
                q('Cỏ năng tạo củ khi mực nước ngầm hạ xuống dưới mặt đất hay khi nước ngập cao?', 'Does sedge form tubers when groundwater drops below soil or when water stays high?')]
            ],
            q('Củ cũ đã chết trong nhiều năm ngập nên đám cỏ năm đầu chưa có nguồn củ dự trữ. Đóng cống ngập lại ngay năm sau sẽ cắt đứt quá trình tạo củ bền.',
              'Old tubers died during flooded years, so year-one sedge has no stored tuber bank yet. Re-flooding the very next year cuts off lasting tuber growth.'),
            { svg: figP3, alt: q('Năm 1 đất rút nước có cỏ non mọc xanh, mũi tên sang năm 2 đồng lại ngập nước sâu kèm ô dấu hỏi dưới đất.', 'Year 1 shows dry soil with young green sedge; an arrow leads to year 2 with deep water again and a question mark underground.') }),
          {
            id: 'b8sx-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử đầu mùa khô nước cao hơn mặt đất 40 cm, vườn cần hạ xuống 35 cm dưới mặt đất để cỏ năng tạo củ. Nếu mỗi ngày hạ 1,25 cm thì cần bao nhiêu ngày?',
              'Suppose early dry-season water sits 40 cm above ground and must drop to 35 cm below ground for sedge tubers. If it drops 1.25 cm each day, how many days are needed?'),
            figure: { svg: figP4, alt: q('Thước đo mực nước có vạch 0 ở mặt đất, mực nước đầu mùa khô ở cộng 40 cm, mức cần hạ ở âm 35 cm, mũi tên đi xuống kèm dấu hỏi ngày.', 'A water-level gauge with 0 at ground level, early dry-season water at +40 cm, target level at −35 cm, a downward arrow and a question mark for days.') },
            answer: 60, tolerance: 0, unit: q('ngày', 'days'),
            commonErrors: [
              { value: 32, feedback: q('32 ngày mới hạ nước xuống ngang mặt đất (0 cm). Mực nước còn cần hạ thêm tới đâu dưới mặt đất?', '32 days only brings water down to ground level (0 cm). How much farther below ground must it drop?') },
              { value: 28, feedback: q('28 ngày chỉ đủ hạ đoạn 35 cm dưới mặt đất. Còn lớp nước 40 cm đang ngập trên mặt đất thì sao?', '28 days only covers the 35 cm below ground. What about the 40 cm standing above ground?') },
              { value: 4, feedback: q('Mực nước đi từ trên mặt đất (40 cm) xuống dưới mặt đất (35 cm), hai đoạn này nằm cùng phía hay hai phía của vạch 0?', 'Water drops from 40 cm above ground to 35 cm below ground—are those on the same side or opposite sides of 0?') },
              { value: 75, feedback: q('75 cm là tổng độ sâu mực nước cần hạ. Nếu mỗi ngày chỉ hạ 1,25 cm thì cần mấy ngày?', '75 cm is the total depth to lower. If water drops 1.25 cm each day, how many days does that take?') }
            ],
            wrongFeedback: q('Từ trên mặt đất xuống dưới mặt đất, con đã gộp đủ cả hai đoạn qua vạch 0 rồi chia theo tốc độ mỗi ngày chưa?', 'Have you combined both stretches across 0 cm from above to below ground, then divided by the daily drop?'),
            hint: q('Nhìn thước đo: từ +40 cm tới vạch 0 cm, rồi từ vạch 0 cm xuống −35 cm, mực nước phải đi qua tất cả bao nhiêu xăng-ti-mét?', 'Look at the gauge: from +40 cm to 0 cm, then from 0 cm to −35 cm, how many centimetres must the water move in total?'),
            explain: q('Từ 40 cm trên mặt đất xuống 35 cm dưới mặt đất, mực nước cần hạ tổng cộng 40 + 35 = 75 cm. Mỗi ngày hạ 1,25 cm nên cần 75 : 1,25 = 60 ngày.',
              'From 40 cm above ground to 35 cm below ground, water drops 40 + 35 = 75 cm in total. At 1.25 cm per day, that takes 75 / 1.25 = 60 days.')
          },
          {
            id: 'b8sx-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp bốn bước phục hồi đồng cỏ năng để đón sếu ở Tràm Chim theo đúng thứ tự thời gian.',
              'Put these four Tram Chim wetland restoration steps in the right time order to welcome cranes back.'),
            figure: { svg: figP5, alt: q('Bốn ô đánh số 1, 2, 3, 4 nối mũi tên, phía trên ô 1 có cửa cống mở và phía trên ô 4 có con sếu đầu đỏ.', 'Four boxes numbered 1, 2, 3, 4 linked by arrows, with an open sluice gate above box 1 and a sarus crane above box 4.') },
            items: [
              { text: q('Mở cống hạ nước từ từ đầu mùa khô để lớp cỏ dày không còn chìm dưới nước', 'Open gates to lower water slowly so the thick grass mat rises above water') },
              { text: q('Cán bộ vườn đốt có kiểm soát lớp cỏ khô vừa lộ ra để dọn mặt đất và phòng cháy lớn', 'Park staff carefully burn the newly exposed dry grass to clear ground and cut wildfire risk') },
              { text: q('Trồng thêm cỏ năng trên đất vừa dọn và giữ nhịp khô – ngập nhiều năm cho ra củ bền', 'Replant sedge on the cleared ground and keep dry–wet seasons for years so lasting tubers form') },
              { text: q('Kiểm tra thấy củ năng dưới đất đã nhiều rồi mới thả đàn sếu nuôi về đồng kiếm ăn', 'Confirm sedge tubers are plentiful underground before releasing raised cranes to feed') }
            ],
            wrongFeedback: q('Con xem bước nào phải làm xong trước thì mặt đất và nguồn thức ăn mới sẵn sàng cho bước sau.', 'Check which step must finish first so the ground and food supply are ready for the next step.'),
            hint: q('Có đốt được lớp cỏ dày khi nó đang chìm dưới nước không, và có nên thả sếu trước khi có củ năng không?', 'Can grass burn while submerged, and should cranes be released before sedge tubers grow?'),
            explain: q('Hạ nước trước để lớp cỏ lộ ra thì cán bộ vườn mới đốt dọn được mặt đất. Sau đó trồng cỏ, giữ nhiều mùa khô cho đủ củ rồi mới thả sếu.',
              'Lower water first so exposed grass can be safely burned to clear the soil. Only after replanting sedge and growing lasting tubers should raised cranes be released.')
          },
          mc('b8sx-p6', 'real-world',
            q('Bảng đo mực nước so với mặt đất ở bốn khu (giả sử) cuối mùa khô: khu A +92 cm, khu B +25 cm, khu C −36 cm, khu D −5 cm. Khu nào thuận lợi nhất để cỏ năng tạo củ?',
              'Dry-season water levels relative to ground in four plots (suppose): plot A +92 cm, plot B +25 cm, plot C −36 cm, plot D −5 cm. Which plot best fits sedge tuber growth?'),
            [
              [q('Khu A, vì nước +92 cm giữ đồng ngập suốt năm', 'Plot A, since +92 cm keeps the marsh flooded'),
                q('Cỏ năng có tạo củ khi nước nằm trên mặt đất tới +92 cm không?', 'Does sedge form tubers when water sits +92 cm above the soil?')],
              [q('Khu B, vì nước nông +25 cm vừa đúng tầm chân sếu ngủ', 'Plot B, since +25 cm shallow water fits roosting cranes'),
                q('Mức +25 cm trên mặt đất hợp cho sếu ngủ đứng, nhưng cỏ năng cần nước ngầm ở đâu để tạo củ?', 'Water at +25 cm above ground suits roosting, yet where must groundwater sit for tubers to form?')],
              [q('Khu C, vì mực nước ngầm hạ xuống −36 cm dưới đất', 'Plot C, since groundwater drops −36 cm below soil'),
                q('Mức −36 cm nằm đúng khoảng 30–40 cm dưới mặt đất giúp cỏ năng tạo củ.', 'At −36 cm, groundwater sits right in the 30–40 cm below-ground range for tuber formation.'), true],
              [q('Khu D, vì mực nước vừa chớm xuống −5 cm dưới đất', 'Plot D, since water just dipped −5 cm below ground'),
                q('Mực nước mới hạ −5 cm dưới đất đã đủ sâu vào khoảng 30–40 cm mà cỏ năng cần chưa?', 'Has water at −5 cm below ground dropped deep enough into the 30–40 cm range sedge needs?')]
            ],
            q('Dấu trừ chỉ mực nước nằm dưới mặt đất, dấu cộng là ngập trên mặt đất. Khu A và B vẫn đang ngập, khu D mới chớm hạ nên chỉ khu C đạt mức cần thiết.',
              'A minus sign means below ground and a plus sign means flooded above ground. Plots A and B stay flooded and plot D barely dipped, leaving only plot C in range.'),
            { svg: figP6, alt: q('Bốn ô ghi mực nước so với mặt đất: A là cộng 92 cm, B là cộng 25 cm, C là âm 36 cm, D là âm 5 cm, kèm dấu hỏi.', 'Four boxes of water levels relative to ground: A +92 cm, B +25 cm, C −36 cm, D −5 cm, with a question mark.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống vận dụng từ chuyện Tràm Chim. Các số đo đầm mới và tên người đều là giả sử.',
          'Three real-world situations based on Tram Chim. New marsh readings and names are made up.'),
        questions: [
          mc('b8sx-a1', 'real-world',
            q('Giả sử một đầm nước rút nông 18 cm mùa khô cho chim tìm mồi. Nay nơi đó định đắp đập giữ nước sâu 1,2 m quanh năm cho thuyền du lịch chạy. Bài học Tràm Chim cảnh báo điều gì?',
              'Suppose a marsh drops to 18 cm in the dry season so wading birds can feed. Planners want a dam holding 1.2 m of water all year for tour boats. What does Tram Chim warn about?'),
            [
              [q('Giữ nước sâu quanh năm tốt hơn vì chim thích bơi', 'Deep water all year is better since birds swim'),
                q('Chim tìm mồi ở bãi nông 18 cm có lặn sâu 1,2 m để kiếm ăn được không?', 'Can birds built to wade in 18 cm shallow water dive 1.2 m deep for food?')],
              [q('Không săn bắn thì giữ nước 1,2 m chẳng hại chim', 'With no hunting, 1.2 m water does not hurt birds'),
                q('Ở Tràm Chim, nước giữ sâu đã làm sếu mất những gì, dù vườn vẫn được bảo vệ?', 'At Tram Chim, what did deep water take away from the cranes, even though the park was protected?')],
              [q('Trồng thêm cây ven bờ là đàn chim vẫn ở lại yên', 'Planting trees on the bank keeps the birds staying'),
                q('Cây trên bờ có tạo lại bãi bùn nông 18 cm dưới lòng đầm cho chim kiếm ăn không?', 'Do trees on the bank bring back the 18 cm shallow feeding flats under the water?')],
              [q('Mất nhịp mùa khô làm hỏng bãi ăn, khiến chim đi', 'Losing dry-season drops ruins food, birds leave'),
                q('Du lịch có ích cho người, nhưng xoá nhịp mùa khô lại phá vỡ sinh cảnh kiếm ăn của chim.', 'Tourism may help people, yet erasing the dry-season drop destroys the birds’ feeding habitat.'), true]
            ],
            q('Giống chuyện giữ nước chống cháy ở Tràm Chim, một việc làm có ý tốt vẫn có thể đổi cả hệ sinh thái. Muốn làm du lịch bền thì phải giữ nhịp nước theo mùa của đầm.',
              'Like fire-control flooding at Tram Chim, a well-meant project can still reshape a whole ecosystem. Sustainable tourism must respect the marsh’s seasonal water rhythm.'),
            { svg: figA1, alt: q('Bên trái mùa khô nước nông 18 cm có chim đứng kiếm ăn. Bên phải đắp đập giữ nước sâu 1,2 m có thuyền nổi và dấu hỏi.', 'On the left, dry-season 18 cm water with a feeding bird. On the right, a dam holds 1.2 m deep water with a boat and a question mark.') }),
          mc('b8sx-a2', 'real-world',
            q('Kế hoạch 2022–2032 ở Đồng Tháp dự định nuôi thả 100 con sếu, mong ít nhất 50 con sống ổn định. Để kế hoạch đạt mục tiêu này, việc nào cần làm song song trước và trong khi thả?',
              'Dong Thap’s 2022–2032 plan aims to raise and release 100 cranes, hoping at least 50 survive. To reach that goal, what must happen before and alongside releases?'),
            [
              [q('Thả thật nhanh cả 100 con ngay trong năm đầu để sớm có đàn đông', 'Release all 100 cranes in the first year to build a big flock fast'),
                q('Nếu thả gấp cả 100 con khi đồng cỏ năng chưa kịp tạo củ thì đàn sếu ăn gì?', 'If all 100 cranes are released before sedge forms tubers, what will they eat?')],
              [q('Phục hồi nhịp nước, đồng cỏ năng và giữ bãi ăn quanh vườn cùng lúc', 'Restore seasonal water, sedge tubers and nearby feeding spots together'),
                q('Thả sếu chỉ bền khi đồng cỏ năng có củ và vùng kiếm ăn quanh vườn cũng phục hồi.', 'Releasing cranes only lasts when sedge tubers and nearby feeding grounds recover too.'), true],
              [q('Đóng kín cửa cống giữ nước sâu để bảo vệ 100 con sếu khỏi cháy rừng', 'Keep sluice gates shut with deep water to shield the 100 cranes from fire'),
                q('Giữ nước sâu quanh năm từng làm cỏ năng và chỗ ngủ của sếu ra sao?', 'What did deep year-round water do to sedge tubers and crane roosts before?')],
              [q('Chỉ cần rải thóc mỗi ngày trong vườn để 50 con sếu khỏi bay đi xa', 'Just scatter grain daily in the park so 50 cranes never fly far away'),
                q('Rải thóc có thay được cả đồng cỏ năng tự nhiên để sếu tự kiếm ăn lâu dài không?', 'Can scattering grain replace a natural sedge wetland for wild cranes long-term?')]
            ],
            q('Nuôi thả chỉ bù phần đàn bị thiếu chứ không thay được nơi ăn, chỗ ngủ tự nhiên. Muốn ít nhất 50 trong 100 con trụ lại lâu dài, sinh cảnh phải sẵn sàng trước.',
              'Captive releases rebuild numbers but cannot replace natural food and roosts. For at least 50 of 100 cranes to settle long-term, the habitat must be ready first.'),
            { svg: figA2, alt: q('Bốn ô về kế hoạch: 2022 đến 2032, thả 100 con, mong ít nhất 50 con sống và ô dấu hỏi cần làm gì song song.', 'Four boxes for the plan: 2022–2032, release 100, aim for at least 50, and a question mark box asking what else is needed.') }),
          {
            id: 'b8sx-a3', type: 'open', kind: 'explain',
            prompt: q('Thăm Tràm Chim cùng gia đình, em họ rủ: “Lội xuống đồng lại gần cho sếu ăn đi, về quê tự đốt cỏ thử nhé?” Con dặn em thế nào và kể ngắn cách vườn đang đón sếu về?',
              'Visiting Tram Chim with family, your cousin says: “Let’s wade in to feed the cranes up close, and try burning grass at home!” What do you tell your cousin, and how is the park helping cranes return?'),
            figure: { svg: figA3, alt: q('Biển cảnh báo và hình cấm tự đốt lửa, vòng tròn đứng xem sếu từ xa, cùng hình cỏ năng có củ và dấu tích xanh.', 'A warning sign with a crossed-out flame, an icon for watching cranes from afar, and sedge with tubers plus a green tick.') },
            points: [
              q('Không lội xuống đồng, không lại gần hay cho sếu ăn; xem từ xa cùng người lớn.', 'Do not wade in, approach or feed cranes; watch from afar with adults.'),
              q('Không tự đốt cỏ vì dễ gây cháy lan; việc đốt có kiểm soát do cán bộ vườn làm.', 'Never burn grass yourself as fire spreads fast; only park staff do controlled burns.'),
              q('Vườn đang hạ nước từ từ theo mùa, phục hồi cỏ năng, đốt cỏ có kiểm soát và thả sếu.', 'The park lowers water slowly by season, restores sedge, burns safely and releases cranes.')
            ],
            model: q('Em ơi, đừng lội xuống đồng nước, cũng đừng lại gần hay cho sếu ăn, kẻo nguy hiểm và làm sếu sợ; mình đứng xa ngắm cùng bố mẹ thôi. Càng không tự đốt cỏ nhé, việc đó chỉ cán bộ vườn làm. Vườn đang hạ nước theo mùa, phục hồi cỏ năng và nuôi thả để đón sếu về.',
              'Hey, don’t wade into the marsh or get close to feed the cranes—it’s unsafe and scares them; let’s watch from afar with our parents. Never burn grass yourself—only park staff do controlled burns. The park is restoring seasonal water, sedge and releasing cranes.'),
            explain: q('Tránh lội đồng, không lại gần cho sếu ăn và không tự đốt cỏ giúp con an toàn và đàn chim yên ổn. Vườn đang phục hồi nhịp nước, cỏ năng và thả sếu từng bước.',
              'Staying out of the marsh, watching from afar and never burning grass keeps you safe and birds calm. The park is restoring seasonal water, sedge and releasing cranes step by step.')
          }
        ],
        mission: q('Cùng người lớn trồng hai chậu nhỏ có cỏ hoặc hành lá giống nhau trong 1–2 tuần: một chậu tưới ẩm vừa phải, một chậu ngâm ngập nước liên tục. Ghi lại lá và rễ khác nhau thế nào. Sau khi ghi xong, đổ hết nước đọng đi để khỏi có lăng quăng.',
          'With an adult, grow two small pots of grass or spring onions for 1–2 weeks: water one lightly and keep the other flooded. Record how the leaves and roots differ. Afterwards, pour away all standing water so mosquito larvae cannot breed.')
      },
      review: {
        cards: [
          { id: 'b8sx-r1', front: q('Sếu đầu đỏ thường về Tràm Chim mùa nào, ăn gì và ngủ ở đâu?', 'When do sarus cranes visit Tram Chim, what do they eat and where do they roost?'),
            back: q('Trước đây sếu về từ tháng 12 đến tháng 5 (mùa khô), ăn củ cỏ năng cùng cua, ốc, ếch nhái, côn trùng, và ngủ đứng ở đồng cỏ ngập nông 20–30 cm, xa người.', 'They used to visit from December to May (dry season), eating sedge tubers plus crabs, snails, frogs and insects, and roosting standing in 20–30 cm shallow water away from people.') },
          { id: 'b8sx-r2', front: q('Cỏ năng cần điều kiện mực nước thế nào mới tạo được củ lâu bền?', 'What water conditions does spikerush sedge need to form lasting tubers?'),
            back: q('Củ năng chỉ hình thành khi mực nước ngầm hạ xuống khoảng 30–40 cm dưới mặt đất, và cần duy trì nhịp mùa khô qua nhiều năm liền.', 'Tubers form only when groundwater drops about 30–40 cm below ground, and dry seasons must continue for several years to build lasting tubers.') },
          { id: 'b8sx-r3', front: q('Vì sao giữ nước cao mùa khô để chống cháy rừng lại khiến sếu bỏ đi dù ý định ban đầu là tốt?', 'Why did holding high water in the dry season to stop fires drive cranes away despite good intentions?'),
            back: q('Đất ngập quanh năm làm cỏ năng không tạo được củ, còn nước quá sâu khiến sếu không thể đi kiếm ăn và đứng ngủ.', 'Year-round flooding stopped sedge from making tubers, and deep water stopped cranes from walking to feed and standing to roost.') },
          { id: 'b8sx-r4', front: q('Vườn Tràm Chim đang làm gì để đưa sếu về, và vì sao mực nước không phải nguyên nhân duy nhất?', 'What is Tram Chim doing to welcome cranes back, and why is water depth not the only cause?'),
            back: q('Vườn hạ nước từ từ bằng cửa cống, đốt cỏ có kiểm soát do cán bộ làm, phục hồi cỏ năng và nuôi thả sếu. Mực nước chỉ là một nguyên nhân chính vì cả đàn Campuchia – Việt Nam cũng giảm từ sau 2013 và bãi ăn ngoài vườn thu hẹp.', 'The park lowers water slowly via gates, runs staff-led controlled burns, restores sedge and releases cranes. Water is only one main cause because the regional flock fell after 2013 and outer feeding grounds shrank.') },
          { id: 'b8sx-r5', front: q('Cần nhớ quy tắc an toàn nào khi đi xem chim ở đồng ngập và với việc đốt cỏ?', 'What safety rules apply when visiting crane wetlands and regarding grass fires?'),
            back: q('Không tự đốt cỏ, không lội xuống đồng nước, không lại gần hay cho sếu ăn; chỉ xem chim từ xa cùng người lớn.', 'Never burn grass yourself, never wade into the marsh, and never approach or feed cranes; watch birds only from afar with an adult.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

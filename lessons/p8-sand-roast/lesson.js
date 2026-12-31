/* Lesson: p8-sand-roast — Bắp rang cát: sao vùi hạt trong cát nóng thì chín đều mà ít cháy? /
 * Sand-roasted corn: why do kernels buried in hot sand cook evenly with little burning?
 * Ý chính vật lí (bài mở rộng phần Sự truyền nhiệt, KHTN 8):
 * (1) Món thật ở phường Bắc Gianh (Quảng Trị): rang bắp bằng cát biển rửa sạch, phơi khô trong nồi lớn trên bếp củi;
 *     cát nóng đều mới đổ bắp vào (mỗi mẻ khoảng nửa ki-lô-gam), đảo liên tục; bắp vàng thì đổ ra sàng tách cát,
 *     không cần dầu mỡ;
 * (2) Trên chảo không, hạt bắp tròn chỉ chạm đáy kim loại ở vài điểm nhỏ nên chỗ chạm dễ cháy, phần trên gặp không khí
 *     dẫn nhiệt kém nên còn sống;
 * (3) Vùi trong cát nóng, vô số hạt cát nhỏ áp sát khắp vỏ hạt nên truyền nhiệt từ mọi phía bằng dẫn nhiệt; đảo tay
 *     liên tục đưa cát nóng ở đáy nồi lên thay lớp cát vừa nguội quanh hạt;
 * (4) Cát nhiều hơn hạt gấp nhiều lần (có nơi khoảng 15 phần cát với 1 phần hạt) tạo thành kho năng lượng nhiệt lớn nên
 *     khi thả hạt nguội vào cát chỉ nguội bớt ít; cát rang hạt thường ở 150–250 °C tuỳ loại hạt;
 * (5) Cát KHÔNG phải chất dẫn nhiệt tốt như kim loại; cát thắng nhờ hạt nhỏ chạm nhiều chỗ, có nhiều và được đảo.
 *     Nhiệt luôn truyền từ cát nóng sang hạt nguội hơn, nên quá nóng hay để lâu hạt vẫn cháy. Cát phải thật khô vì
 *     cát ướt tốn nhiệt làm nước bay hơi, lâu nóng và dính hạt khó sàng.
 *
 * Nguồn tham khảo (ngày đọc 2026-12-27):
 * - VnExpress 27/11/2026, https://vnexpress.net/rang-bap-bang-cat-bien-5148424.html [trích]:
 *   phường Bắc Gianh, Quảng Trị; cát biển rửa sạch, phơi khô; mỗi mẻ khoảng nửa ki-lô-gam bắp; đảo liên tục để bắp
 *   chạm đều cát nóng; sàng cho cát lọt; quá nóng thì cháy, chưa đủ nóng thì dai.
 * - VnExpress 4/6/2025, https://vnexpress.net/cac-buoc-quyet-dinh-lac-rang-gion-lau-4894467.html [trích]:
 *   muối hạt hay cát sạch làm chảo nóng đều, bớt cháy chỗ hạt chạm chảo; xong thì sàng bỏ.
 * - Kora 2019, https://link.springer.com/article/10.1186/s42269-019-0199-2 [trích]:
 *   rang cát truyền nhiệt bằng dẫn nhiệt; thường ở 150–350 °C; cần đảo liên tục.
 * - Swarnakar và cộng sự 2022, https://doi.org/10.1111/jfpp.16891 [trích]:
 *   cát giữ nhiệt rồi truyền cho hạt được đảo; đảo làm hạt nóng đều; cát 220–250 °C khi làm nở hạt; sàng tách cát rồi dùng lại.
 * - Subramani và cộng sự 2023, https://doi.org/10.35219/foodtechnology.2023.1.13 [trích]:
 *   dẫn nhiệt qua hạt rắn truyền nhiệt tốt hơn khí nóng; tỉ lệ cát với hạt 15 : 1.
 * - Kiến thức chung: hạt chạm chảo ở ít điểm, cát ướt lâu nóng, tắt bếp vẫn sẫm thêm, thử nghiệm bằng tô gạo ở nhà.
 *
 * Quy ước tính toán: mọi số đo, bảng so sánh mẻ rang và nhân vật trong các câu hỏi đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-sand-roast/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, ell = D.ell,
    kernel = D.kernel, sandDots = D.sandDots, flames = D.flames, potScene = D.potScene;
  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    ORANGE = '#ea580c', GREY = '#cbd5e1', STEEL = '#64748b', POT = '#475569', WOOD = '#b45309',
    SAND = '#f5d08a', SAND_HOT = '#f59e0b', SAND_DEEP = '#d97706', SAND_WET = '#92704a',
    AIR = '#e0f2fe', SOFT = '#f1f5f9', STEAM = '#cbd5e1';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kg|g|J|phút|giây|câu|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kg|g|J|min|minutes|s|sentences|times)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 5); }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 11) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y) {
    return path('M' + (x - 8) + ',' + (y - 8) + ' L' + (x + 8) + ',' + (y + 8) + ' M' + (x + 8) + ',' + (y - 8) + ' L' + (x - 8) + ',' + (y + 8), RED, 4.2, ' stroke-linecap="round"');
  }

  /* ---------- hook figure: sand-roasting pot + waiting sieve + ? ---------- */
  var figHook = card(
    lab(200, 26, 'rang bắp bằng cát khô', 'roasting corn in dry sand', BLUE) +
    potScene({
      x: 24, y: 76, w: 204, h: 94, sandLevel: 0.80, sandCol: SAND_HOT,
      kernels: [[0.24, 0.48, 'raw'], [0.46, 0.64, 'raw'], [0.66, 0.46, 'raw'], [0.80, 0.64, 'raw']],
      spatula: true, sieve: 'base', flame: true
    }) +
    same(354, 132, '?', RED, 36) +
    lab(200, 220, 'hạt bắp sẽ ra sao?', 'how will the corn roast?', RED),
    256
  );

  /* ---------- learning part 1: bare pan contact, poor-conducting air, buried in hot sand ---------- */
  var figBarePan = card(
    lab(200, 26, 'trên chảo không', 'on a bare pan', BLUE) +
    rect(46, 66, 308, 92, AIR, null, 0, 10) +
    rect(46, 152, 308, 14, POT, INK, 2, 4) +
    kernel(200, 128, 25, 'raw') +
    dot(200, 151, 5.5, RED, INK) +
    flames(200, 190, 3) +
    lab(200, 220, 'chỉ chạm một điểm nhỏ', 'touches one tiny spot', RED),
    256
  );

  var figAirPoor = card(
    lab(200, 26, 'không khí dẫn nhiệt kém', 'air conducts heat poorly', BLUE) +
    rect(46, 66, 308, 92, AIR, null, 0, 10) +
    rect(46, 152, 308, 14, POT, INK, 2, 4) +
    kernel(200, 128, 25, 'patchy') +
    go(200, 186, 200, 156, RED, 5) +
    path('M132,126 Q132,80 176,82', STEEL, 2.8, ' stroke-dasharray="6 4"') +
    path('M268,126 Q268,80 224,82', STEEL, 2.8, ' stroke-dasharray="6 4"') +
    crossMark(140, 96) +
    crossMark(260, 96) +
    lab(200, 220, 'đáy cháy, trên chậm nóng', 'bottom burns, top cool', RED),
    256
  );

  /* Close-up kernel surrounded by countless tiny hot sand grains */
  function sandRing(cx, cy, rRing, count) {
    var s = '<g class="sand-grains" data-count="' + count + '">';
    for (var i = 0; i < count; i++) {
      var a = (i * 2 * Math.PI) / count;
      s += dot(cx + rRing * Math.cos(a), cy + rRing * Math.sin(a), 3.6, SAND_HOT, SAND_DEEP, ' stroke-width="1.2" data-grain="1"');
    }
    s += '</g>';
    return s;
  }

  var figBuried = card(
    lab(200, 26, 'vùi trong cát nóng', 'buried in hot sand', BLUE) +
    rect(56, 64, 288, 126, SAND, SAND_DEEP, 2, 12) +
    sandDots(66, 70, 268, 114, 42, SAND_DEEP) +
    sandRing(200, 126, 36, 18) +
    kernel(200, 126, 24, 'gold') +
    go(132, 126, 160, 126, RED, 4) +
    go(268, 126, 240, 126, RED, 4) +
    go(200, 72, 200, 94, RED, 4) +
    go(200, 180, 200, 158, RED, 4) +
    lab(200, 220, 'chạm nhiều điểm mọi phía', 'touches from every side', GREEN),
    256
  );

  /* ---------- learning part 2: heat transfer direction, stirring, large sand store ---------- */
  var figTransfer = card(
    lab(200, 26, 'chiều truyền nhiệt', 'direction of heat flow', BLUE) +
    rect(34, 76, 124, 96, SAND_HOT, WOOD, 2.2, 12) +
    sandDots(44, 84, 104, 80, 26, '#92400e') +
    go(168, 124, 236, 124, RED, 6) +
    kernel(306, 124, 30, 'raw') +
    lab(200, 220, 'từ cát nóng sang bắp', 'from hot sand to corn', RED),
    256
  );

  var figStir = card(
    lab(200, 26, 'đảo tay liên tục', 'stirring nonstop', BLUE) +
    potScene({
      x: 82, y: 74, w: 236, h: 98, sandLevel: 0.78, sandCol: SAND, hotBottom: true,
      kernels: [[0.24, 0.50, 'gold'], [0.46, 0.66, 'gold'], [0.64, 0.48, 'gold'], [0.80, 0.62, 'gold']],
      stir: true, spatula: true, flame: true
    }) +
    lab(200, 220, 'trộn cát nóng đáy lên', 'mixes hot bottom sand', ORANGE),
    256
  );

  var figStore = card(
    lab(200, 26, 'tỉ lệ có nơi 15 : 1', 'in places 15 : 1', BLUE) +
    potScene({ x: 34, y: 72, w: 178, h: 108, sandLevel: 0.88, sandCol: SAND_HOT, kernels: [] }) +
    rect(256, 126, 108, 54, SOFT, POT, 2.4, 10) +
    kernel(284, 152, 10, 'raw') + kernel(310, 156, 10, 'raw') + kernel(336, 152, 10, 'raw') +
    kernel(297, 138, 10, 'raw') + kernel(323, 138, 10, 'raw') +
    lab(122, 220, 'nhiều cát', 'lots of sand', ORANGE) +
    lab(310, 220, 'ít bắp', 'little corn', INK),
    256
  );

  /* ---------- learning part 3: iron vs sand conduction, dry vs wet sand, overheating ---------- */
  var figSandVsMetal = card(
    lab(200, 26, 'so khả năng dẫn nhiệt', 'comparing conduction', BLUE) +
    rect(24, 92, 154, 42, STEEL, INK, 2.2, 8) +
    go(38, 106, 162, 106, ORANGE, 4.5) +
    go(38, 122, 162, 122, ORANGE, 4.5) +
    path('M200,66 V186', GREY, 2) +
    rect(222, 92, 154, 42, SAND, WOOD, 2.2, 8) +
    sandDots(230, 96, 138, 34, 24, SAND_DEEP) +
    go(234, 113, 286, 113, ORANGE, 4) +
    lab(100, 220, 'sắt: nhanh', 'iron: fast', BLUE) +
    lab(300, 220, 'cát: chậm', 'sand: slow', ORANGE),
    256
  );

  var figDryWet = card(
    lab(200, 26, 'cát khô mau nóng, dễ sàng', 'dry sand heats fast, sifts', BLUE) +
    potScene({ x: 24, y: 86, w: 152, h: 84, sandLevel: 0.72, sandCol: SAND_HOT, kernels: [], flame: true }) +
    checkMark(168, 74) +
    path('M200,64 V192', GREY, 2) +
    potScene({ x: 224, y: 86, w: 152, h: 84, sandLevel: 0.72, sandCol: SAND_WET, kernels: [], steam: true, flame: true }) +
    crossMark(368, 74) +
    lab(100, 220, 'cát khô', 'dry sand', GREEN) +
    lab(300, 220, 'cát ướt', 'wet sand', RED),
    256
  );

  var figOverheat = card(
    lab(200, 26, 'quá nóng hay để quá lâu', 'too hot or left too long', RED) +
    potScene({
      x: 78, y: 80, w: 236, h: 92, sandLevel: 0.80, sandCol: SAND_HOT,
      kernels: [[0.24, 0.48, 'dark'], [0.46, 0.64, 'dark'], [0.66, 0.48, 'dark'], [0.80, 0.64, 'dark']],
      thermo: 'high', flame: true
    }) +
    lab(200, 220, 'hạt bắp vẫn bị cháy', 'corn still scorches', RED),
    256
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(14, 18, 174, 128, SAND, SAND_DEEP, 2, 12) +
    sandRing(101, 82, 32, 16) +
    kernel(101, 82, 20, 'gold') +
    go(40, 82, 64, 82, RED, 3.8) +
    go(162, 82, 138, 82, RED, 3.8) +
    path('M200,14 V150', GREY, 2) +
    potScene({
      x: 218, y: 34, w: 162, h: 96, sandLevel: 0.76, sandCol: SAND_HOT,
      kernels: [[0.28, 0.56, 'gold'], [0.54, 0.64, 'gold'], [0.76, 0.52, 'gold']],
      stir: true, flame: false
    }) +
    lab(100, 176, 'chạm mọi phía', 'hits all sides', ORANGE) +
    lab(300, 176, 'đảo liên tục', 'stir nonstop', BLUE) +
    lab(100, 228, 'nhiều cát khô', 'lots dry sand', GREEN) +
    lab(300, 228, 'người lớn làm', 'adults only', RED),
    274
  );

  /* ---------- question figures (NO answers leaked!) ---------- */
  var figC1 = card(
    lab(200, 26, 'so hai mẻ rang cùng bếp', 'compare two batches', BLUE) +
    potScene({
      x: 18, y: 74, w: 152, h: 94, sandLevel: 0,
      kernels: [[0.24, 0.84, 'patchy'], [0.50, 0.84, 'patchy'], [0.76, 0.84, 'patchy']],
      flame: true
    }) +
    same(200, 126, '?', RED, 34) +
    potScene({
      x: 230, y: 74, w: 152, h: 94, sandLevel: 0.82, sandCol: SAND_HOT,
      kernels: [[0.26, 0.48, 'gold'], [0.52, 0.64, 'gold'], [0.76, 0.50, 'gold']],
      flame: true
    }) +
    lab(100, 220, 'A: chảo không', 'A: bare pan', RED) +
    lab(300, 220, 'B: cát nóng', 'B: hot sand', GREEN),
    256
  );

  var figC2 = card(
    lab(200, 26, 'hai nồi cùng 190 °C?', 'both pots at 190 °C?', BLUE) +
    potScene({
      x: 18, y: 74, w: 152, h: 98, sandLevel: 0.28, sandCol: SAND,
      kernels: [[0.28, 0.74, 'raw'], [0.52, 0.78, 'raw'], [0.74, 0.74, 'raw']]
    }) +
    same(200, 126, '?', RED, 34) +
    potScene({
      x: 230, y: 74, w: 152, h: 98, sandLevel: 0.86, sandCol: SAND_HOT,
      kernels: [[0.28, 0.48, 'raw'], [0.52, 0.62, 'raw'], [0.74, 0.50, 'raw']]
    }) +
    lab(100, 220, 'A: 2 kg cát', 'A: 2 kg sand', BLUE) +
    lab(300, 220, 'B: 8 kg cát', 'B: 8 kg sand', ORANGE),
    256
  );

  /* figP1: connect with How heat travels — neutral diagram without conduction labels or arrows */
  var figP1 = card(
    lab(200, 26, 'từ đáy nồi tới giữa hạt', 'pot bottom to kernel core', BLUE) +
    potScene({
      x: 34, y: 74, w: 236, h: 96, sandLevel: 0.84, sandCol: SAND_HOT,
      kernels: [[0.50, 0.50, 'raw']], kr: 18, flame: true
    }) +
    same(344, 128, '?', RED, 36) +
    lab(200, 220, 'theo thứ tự và cách nào?', 'what order and what way?', RED),
    256
  );

  var figP2 = card(
    lab(200, 26, 'bạn Bin: cát dẫn hơn sắt?', 'Bin: sand beats iron?', RED) +
    rect(22, 92, 140, 48, STEEL, INK, 2.2, 8) +
    same(200, 126, '?', RED, 34) +
    rect(238, 92, 140, 48, SAND, WOOD, 2.2, 8) +
    sandDots(246, 98, 124, 36, 22, SAND_DEEP) +
    lab(100, 220, 'chảo sắt', 'iron pan', INK) +
    lab(300, 220, 'cát biển', 'sea sand', ORANGE),
    256
  );

  /* figP3: fine sand (tiny grains) vs egg-sized pebbles (much larger than corn kernels!) */
  var figP3 = card(
    lab(200, 26, 'thay cát mịn bằng sỏi to', 'swap sand for big pebbles', BLUE) +
    rect(18, 72, 152, 108, SAND, WOOD, 2, 10) +
    sandDots(24, 78, 140, 96, 36, SAND_DEEP) +
    kernel(68, 118, 10, 'raw') + kernel(120, 134, 10, 'raw') +
    same(200, 128, '?', RED, 34) +
    rect(230, 72, 152, 108, AIR, WOOD, 2, 10) +
    ell(268, 104, 24, 18, '#94a3b8', LINE, 2, ' class="pebble" data-r="24"') +
    ell(336, 106, 25, 19, '#94a3b8', LINE, 2, ' class="pebble" data-r="25"') +
    ell(272, 150, 25, 18, '#94a3b8', LINE, 2, ' class="pebble" data-r="25"') +
    ell(340, 150, 24, 18, '#94a3b8', LINE, 2, ' class="pebble" data-r="24"') +
    kernel(304, 126, 9, 'raw') + kernel(302, 92, 9, 'raw') +
    lab(100, 220, 'cát mịn', 'fine sand', ORANGE) +
    lab(300, 220, 'sỏi to?', 'pebbles?', RED),
    256
  );

  /* figP4: prints ONLY givens (6 kg, 220 °C, 96 000 J), NEVER 200, 20, 240, 100 or 4 800 */
  var figP4 = card(
    lab(200, 26, 'số liệu giả sử', 'assumed numbers', BLUE) +
    potScene({
      x: 24, y: 78, w: 174, h: 92, sandLevel: 0.84, sandCol: SAND_HOT,
      kernels: [[0.28, 0.50, 'raw'], [0.54, 0.64, 'raw'], [0.76, 0.48, 'raw']],
      flame: false
    }) +
    rect(68, 176, 86, 10, STEAM, STEEL, 1.5, 4) +
    lab(296, 80, '6 kg cát', '6 kg sand', BLUE) +
    same(296, 132, '220 °C', ORANGE, 22) +
    lab(296, 166, '96 000 J', '96,000 J', RED) +
    lab(200, 220, 'cát còn bao nhiêu °C?', 'sand temp left in °C?', RED),
    256
  );

  var figP5 = card(
    rect(14, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(41, 102, '1', BLUE, 26) +
    go(72, 93, 88, 93, LINE, 4) +
    rect(92, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(119, 102, '2', BLUE, 26) +
    go(150, 93, 166, 93, LINE, 4) +
    rect(170, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(197, 102, '3', BLUE, 26) +
    go(228, 93, 244, 93, LINE, 4) +
    rect(248, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(275, 102, '4', BLUE, 26) +
    go(306, 93, 322, 93, LINE, 4) +
    rect(326, 66, 54, 54, '#dbeafe', BLUE, 3, 10) + same(353, 102, '5', BLUE, 26),
    190
  );

  /* figP6: neutral table of 4 assumed roasting batches.
   * Numbers (12) have ZERO overlap with p4 numbers (800, 6, 220, 96000, 200, 20, 240, 100). */
  var P6_ROWS = [
    ['A', 'dry', 'khô', 'dry', '12', 'gấp 12', '12 times', 'still', 'để yên', 'no stir'],
    ['B', 'wet', 'ướt', 'wet', '12', 'gấp 12', '12 times', 'stir', 'đảo đều', 'stirred'],
    ['C', 'dry', 'khô', 'dry', '12', 'gấp 12', '12 times', 'stir', 'đảo đều', 'stirred'],
    ['D', 'dry', 'khô', 'dry', 'equal', 'bằng bắp', 'equal', 'stir', 'đảo đều', 'stirred']
  ];
  var figP6 = card(
    lab(200, 26, '4 mẻ rang (giả sử)', '4 batches (assumed)', BLUE) +
    lab(96, 76, 'cát', 'sand', INK) +
    lab(198, 76, 'cát : bắp', 'sand : corn', INK) +
    lab(326, 76, 'đảo tay', 'stirring', INK) +
    P6_ROWS.map(function (r, i) {
      var y0 = 116 + i * 64;
      return rect(12, y0, 376, 58, '#ffffff', '#94a3b8', 2, 8,
        ' class="trow" data-batch="' + r[0] + '" data-sand="' + r[1] + '" data-ratio="' + r[4] + '" data-stir="' + r[7] + '"') +
        same(34, y0 + 36, r[0], INK, 22) +
        lab(96, y0 + 24, r[2], r[3], BLUE) +
        lab(198, y0 + 24, r[5], r[6], BLUE) +
        lab(326, y0 + 24, r[8], r[9], BLUE);
    }).join(''),
    382
  );

  var figA1 = card(
    lab(200, 26, 'đáy sém, mặt còn sống', 'bottom scorched, top raw', RED) +
    potScene({
      x: 34, y: 74, w: 236, h: 98, sandLevel: 0.78, sandCol: SAND, hotBottom: true,
      kernels: [[0.24, 0.84, 'patchy'], [0.54, 0.84, 'patchy'], [0.36, 0.34, 'raw'], [0.74, 0.36, 'raw']],
      flame: true
    }) +
    same(344, 128, '?', RED, 36) +
    lab(200, 220, 'nên xử lí thế nào?', 'what should be done?', RED),
    256
  );

  var figA2 = card(
    lab(200, 26, 'rang đậu không có cát', 'roasting without sand', BLUE) +
    rect(20, 62, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(105, 85, 'cát sân bẩn', 'yard sand', INK) +
    rect(210, 62, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(295, 85, 'chảo lửa to', 'high flame', INK) +
    rect(20, 130, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(105, 153, 'bột mì khô', 'dry flour', INK) +
    rect(210, 130, 170, 56, '#ffffff', '#94a3b8', 2, 10) +
    lab(295, 153, 'muối hạt', 'coarse salt', INK) +
    lab(200, 220, 'chọn cách nào hợp lí?', 'which way works best?', RED),
    256
  );

  /* figA3: completely neutral drawing for open question (NO green, NO blue, NO purple, NO answer!) */
  var figA3 = card(
    lab(200, 26, 'chảo sắt hay nồi cát?', 'iron pan or sand pot?', INK) +
    rect(22, 150, 144, 12, STEEL, INK, 2, 4) +
    kernel(68, 138, 12, 'neutral') +
    kernel(120, 138, 12, 'neutral') +
    same(200, 128, '?', RED, 34) +
    potScene({
      x: 234, y: 74, w: 144, h: 90, sandLevel: 0.78, neutral: true,
      kernels: [[0.32, 0.54, 'neutral'], [0.68, 0.58, 'neutral']]
    }) +
    lab(200, 220, 'sao cát lại đều hơn?', 'why is sand evener?', INK),
    256
  );

  var altBuried = q('Hạt bắp nằm giữa lớp cát mịn nóng, vô số hạt cát nhỏ áp sát khắp vòng ngoài hạt với bốn mũi tên đỏ chỉ nhiệt truyền vào từ bốn phía.',
    'A corn kernel buried in hot fine sand, surrounded closely by tiny sand grains with four red arrows showing heat entering from all sides.');
  var altStir = q('Nồi cát nóng đặt trên bếp lửa có xẻng gỗ và mũi tên đảo vòng đưa lớp cát nóng ở đáy nồi lên trên trộn đều cùng các hạt bắp.',
    'A pot of hot sand over a flame with a wooden spatula and curved arrows showing stirring bringing hot bottom sand up around the kernels.');
  var altStore = q('Bên trái là nồi lớn chứa rất nhiều cát nóng, bên phải là bát nhỏ chứa ít hạt bắp, minh hoạ tỉ lệ cát lớn hơn bắp gấp nhiều lần.',
    'On the left, a large pot full of hot sand; on the right, a small bowl of corn kernels, showing far more sand than corn.');
  var altDryWet = q('Bên trái là nồi cát khô nóng đều có dấu tích xanh. Bên phải là nồi cát ướt đang bốc hơi trắng có dấu gạch đỏ.',
    'On the left, a pot of dry hot sand with a green check. On the right, a pot of wet sand giving off steam with a red cross.');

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
    id: 'p8-sand-roast',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Sự truyền nhiệt. Hạt cát nhỏ góp sức thế nào để bắp chín vàng mà không cần dầu mỡ?',
      'An extension of How heat travels. How do tiny hot sand grains roast corn golden without any oil?'),
    terms: [
      q('dẫn nhiệt', 'conduction'),
      q('năng lượng nhiệt', 'thermal energy'),
      q('nhiệt độ', 'temperature'),
      q('vật toả nhiệt', 'object giving off heat'),
      q('vật nhận nhiệt', 'object taking in heat'),
      q('chất dẫn nhiệt kém', 'poor conductor of heat')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hương Vị Đồng Quê', verified: '2026-12-30', title: q('Đậu phộng rang cát ở Bến Tre', 'Sand-roasted peanuts in Ben Tre (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=9Ye4sIoF5EM' },
      { kind: 'video', lang: 'en', source: 'StreetFood Bee', verified: '2026-12-30', title: q('Rang đậu phộng trong cát ở Bangladesh (tên tiếng Anh)', 'How to roast peanuts in sand, Bangladesh'), url: 'https://www.youtube.com/watch?v=pSsX66be7jY' }
    ],
    steps: {
      hook: {
        scenario: q('Ở phường Bắc Gianh (Quảng Trị), người ta rang mỗi mẻ khoảng nửa ki-lô-gam bắp cùng cát biển sạch đã phơi khô trong nồi lớn trên bếp củi, không cần dầu mỡ.',
          'In Bac Gianh ward (Quang Tri), people roast about half a kilogram of corn per batch in clean, sun-dried sea sand inside a big pot over a wood fire, with no oil at all.'),
        prompt: q('Nghe tới rang bắp bằng cát, nhiều bạn thấy lạ. Con đoán khi đảo đều bắp vùi trong cát khô nóng rồi sàng ra, hạt bắp thế nào?',
          'Roasting corn in sand sounds unusual. When corn is stirred buried in hot dry sand and then sifted, what do you guess happens to the kernels?'),
        figure: {
          svg: figHook,
          alt: q('Nồi lớn chứa cát nóng và các hạt bắp vùi bên trong đặt trên bếp lửa, bên cạnh có chiếc sàng và dấu hỏi đỏ.',
            'A large pot of hot sand with corn kernels buried inside over a flame, a waiting sieve beside it, and a red question mark.')
        },
        options: [
          { text: q('Bị cát khô bám dính chặt vào vỏ nên không tách ra được', 'Dry sand sticks tightly to every kernel and cannot be separated') },
          { text: q('Chín vàng đều, ít bị cháy sém và hạt cát lọt qua khe sàng', 'Roasts evenly golden with little scorching, and sand falls through the sieve') },
          { text: q('Cháy đen nhanh hơn rang chảo không vì cát nóng trực tiếp đốt hạt', 'Turns black faster than in a dry pan because sand burns the kernels') }
        ],
        answer: 1,
        reveal: q('Hạt bắp chín vàng đều, ít cháy, còn cát khô nhỏ lọt sạch qua khe sàng. Không cần dầu mỡ, bắp vẫn giòn thơm. Nhưng điều gì giúp những hạt cát nhỏ làm bắp chín đều hơn cả đặt thẳng lên chảo kim loại, và vì sao phải dùng rất nhiều cát?',
          'The kernels roast evenly golden with little burning, and the fine dry sand falls right through the sieve. With no oil at all, the corn turns crisp. Yet what lets tiny sand grains cook corn more evenly than a bare metal pan, and why use so much sand?')
      },
      explore: {
        intro: q('Hai trò dưới đây dùng một mẻ bắp giả sử đang rang trong cát để con đoán độ chín đều và đọc dấu hiệu khi rang. Con đoán trước rồi hình mới hiện kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'Both games use an assumed batch of sand-roasted corn so you can predict evenness and read roasting clues. Guess first before the picture updates. Only your first guess of each case counts.'),
        widget: 'p8-sand-roast/lab',
        tasks: [
          { id: 'p8sr-t1', auto: true, text: q('Mở Rang thế này thì sao? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What happens to the roast? Get 4 cases right on the first guess.') },
          { id: 'p8sr-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue tell? Get 4 cases right on the first guess.') },
          { id: 'p8sr-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: muốn mẻ bắp chín đều trong cát nóng, ta cần chú ý điều gì về lượng cát, độ khô và cách đảo?', 'Answer for yourself, then tick: for corn to roast evenly in hot sand, what matters about sand amount, dryness, and stirring?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Nhiệt vào hạt trên chảo không và trong cát nóng', 'Heat entering kernels on a bare pan vs in hot sand'),
            items: [
              {
                svg: figBarePan,
                alt: q('Một hạt bắp tròn nằm trên đáy chảo kim loại không có cát, chỉ chạm đáy chảo ở đúng một chấm đỏ nhỏ.',
                  'A round corn kernel resting on a bare metal pan bottom, touching the metal at just one tiny red spot.'),
                text: q('Đặt trên chảo không, hạt bắp tròn chỉ chạm đáy kim loại ở một điểm nhỏ; phía trên là không khí.',
                  'On a bare pan, a round kernel touches the metal at one tiny spot; air surrounds the top.')
              },
              {
                svg: figAirPoor,
                alt: q('Hạt bắp trên chảo không có mũi tên đỏ dồn nhiệt vào điểm đáy làm sém đen, còn hai đường đứt qua không khí bị gạch chéo.',
                  'A kernel on a bare pan with a red arrow heating the scorched bottom spot, while dashed paths through air are crossed out.'),
                text: q('Không khí là chất dẫn nhiệt kém nên nhiệt khó vòng lên phía trên hạt, còn chỗ chạm đáy rất nóng.',
                  'Air is a poor conductor of heat, so warmth barely reaches the top while the bottom spot overheats.')
              },
              {
                svg: figBuried,
                alt: altBuried,
                text: q('Vùi trong cát nóng, vô số hạt cát nhỏ áp sát khắp mặt vỏ hạt, truyền nhiệt từ nhiều hướng.',
                  'Buried in hot sand, countless tiny hot grains press all over the skin, sending heat from every side.')
              }
            ]
          },
          {
            type: 'callout', kind: 'real',
            text: q('Ở phường Bắc Gianh (Quảng Trị), mỗi mẻ rang khoảng nửa ki-lô-gam bắp trong cát biển. Cát rang hạt nói chung nóng khoảng 150–250 °C.',
              'In Bac Gianh ward (Quang Tri), people roast about half a kilogram of corn per batch in hot sea sand. Sand for roasting grain is generally around 150–250 °C.')
          },
          {
            type: 'check',
            question: mc('p8sr-c1', 'explain',
              q('Giả sử cùng bếp, đều đảo tay: mẻ A rang chảo không thì cháy đốm một bên, bên kia còn sống; mẻ B vùi cát nóng thì vàng đều. Vì sao có khác biệt này?',
                'Suppose both batches use the same stove and hand stirring: batch A on a bare pan burns in spots while staying raw; batch B in hot sand turns evenly golden. Why?'),
              [
                [q('Hạt cát tự sinh thêm nhiệt mới nên mẻ B chín nhanh hơn chảo sắt', 'Sand grains create extra new heat so batch B cooks faster than iron'),
                  q('Hạt cát lấy nhiệt từ đâu ra trước khi đổ bắp vào nồi? Cát có tự cháy như củi không?', 'Where did the sand get its heat before the corn went in? Does sand burn like firewood?')],
                [q('Hạt ở mẻ B chạm cát nóng khắp vỏ, còn mẻ A chỉ chạm chảo vài điểm', 'Batch B kernels meet hot sand all over, while A meets the pan in spots'),
                  q('Cát mịn áp sát khắp vỏ nên truyền nhiệt từ mọi phía, còn chảo không chỉ chạm vài chỗ nhỏ.', 'Fine sand hugs the whole skin to conduct heat all around, while a bare pan touches only tiny spots.'), true],
                [q('Đáy chảo kim loại ở mẻ A dẫn nhiệt kém hơn cát nên làm hạt còn sống', 'The metal pan in A conducts heat worse than sand, leaving corn raw'),
                  q('Con thử nhớ lại giữa kim loại như sắt và đá cát, thứ nào dẫn nhiệt nhanh hơn?', 'Think back: between a metal like iron and sand grains, which one conducts heat faster?')],
                [q('Cát nóng chắn hết lửa dưới bếp khiến mẻ B không bao giờ bị cháy', 'Hot sand blocks all stove heat so batch B can never get scorched'),
                  q('Nếu để nồi cát quá nóng hay quên nhấc bắp ra thật lâu thì hạt bắp trong cát có bị khét không?', 'If the sand gets far too hot or kernels stay buried too long, can they still burn?')]
              ],
              q('Trên chảo không, hạt tròn chỉ chạm đáy kim loại ở vài điểm nhỏ nên chỗ chạm dễ cháy, phía trên gặp không khí dẫn nhiệt kém. Vùi trong cát nóng, vô số hạt cát chạm khắp vỏ nên nhiệt truyền đều hơn.',
                'On a bare pan, round kernels touch metal at only a few spots that burn while poor-conducting air sits above. Buried in hot sand, countless grains touch the whole skin so heat enters evenly.'),
              {
                svg: figC1,
                alt: q('Bên trái là mẻ A rang trên chảo không có hạt bị sém đáy; bên phải là mẻ B vùi kín trong cát nóng vàng đều; ở giữa có dấu hỏi đỏ.',
                  'Left: batch A on a bare pan with scorched bottoms; right: batch B buried in hot sand turning golden; red question mark between.')
              })
          },
          {
            type: 'chain',
            title: q('Cát như kho năng lượng nhiệt và cần đảo liên tục', 'Sand as a thermal energy store that needs steady stirring'),
            items: [
              {
                svg: figTransfer,
                alt: q('Khối cát nóng màu cam bên trái có mũi tên đỏ truyền năng lượng nhiệt sang hạt bắp nguội bên phải.',
                  'Orange hot sand on the left with a red arrow transferring thermal energy to a cool corn kernel on the right.'),
                text: q('Nhiệt luôn truyền từ vật toả nhiệt (cát nóng) sang vật nhận nhiệt (bắp) tới khi bằng nhiệt độ.',
                  'Heat always flows from the hotter sand to the cooler corn until both reach the same temperature.')
              },
              {
                svg: figStir,
                alt: altStir,
                text: q('Cát truyền nhiệt chậm nên phải đảo tay, đưa cát nóng đáy nồi lên thay lớp cát vừa nguội.',
                  'Sand conducts slowly, so hand stirring brings hot bottom sand up to replace cooled sand around the kernels.')
              },
              {
                svg: figStore,
                alt: altStore,
                text: q('Cát dùng nhiều gấp bội bắp (có nơi tỉ lệ 15 : 1), tạo thành kho năng lượng nhiệt lớn.',
                  'Using far more sand than corn (in places a 15 : 1 ratio) builds a large store of thermal energy.')
              }
            ]
          },
          {
            type: 'check',
            question: mc('p8sr-c2', 'explain',
              q('Giả sử hai nồi cát 190 °C cùng thả 0,5 kg bắp: nồi A có 2 kg cát nên nguội hẳn, bắp dai; nồi B có 8 kg vẫn rất nóng. Vì sao?',
                'Suppose two 190 °C sand pots each get 0.5 kg of corn: pot A with 2 kg cools right down leaving chewy corn, while pot B with 8 kg stays nearly as hot. Why?'),
              [
                [q('Nồi B nhiều cát hơn nên tự sinh ra thêm nhiệt để bù lại cho bắp', 'Pot B holds more sand, so it creates extra heat to repay the corn'),
                  q('Cả hai nồi đều dùng cùng loại cát biển. Thêm nhiều cát hơn có biến cát thành bếp tự đốt không?', 'Both pots hold the same sea sand. Does adding more sand turn it into a stove making heat?')],
                [q('Cát trong nồi B là loại dẫn nhiệt tốt hơn nên giữ nhiệt độ cao hơn', 'The sand in pot B conducts heat better, so it keeps a higher level'),
                  q('Hai nồi đựng cùng một thứ cát ở cùng 190 °C. Khác biệt duy nhất giữa nồi A và nồi B là gì?', 'Both pots hold the same kind of sand at 190 °C. What is the only difference between pot A and pot B?')],
                [q('Cùng nhường nhiệt, nồi B nhiều cát nên mỗi phần cát nguội ít hơn', 'Sharing the same heat, pot B has more sand so each part cools less'),
                  q('Cùng truyền một phần nhiệt sang bắp, nồi có nhiều cát chia đều cho nhiều hạt hơn nên ít tụt nhiệt độ.', 'Giving the same heat to corn, more sand splits the loss across more grains so its temperature drops less.'), true],
                [q('Nồi A ít cát nên nhiệt từ bắp nguội truyền ngược sang làm nguội cát', 'Pot A has little sand, so cold flows from the corn to chill the sand'),
                  q('Nhiệt luôn đi từ vật nóng hơn sang vật nguội hơn, chứ không có "cái lạnh" truyền ngược lại.', 'Heat always moves from hotter to cooler objects; no "cold" ever flows backward.')]
              ],
              q('Hai mẻ bắp giống nhau cùng nhận nhiệt từ cát. Nồi A chỉ có 2 kg cát nên mỗi ki-lô-gam phải nhường nhiều nhiệt và tụt nhiệt độ mạnh; nồi B có 8 kg cát nên mỗi ki-lô-gam chỉ nhường ít và nguội đi rất ít.',
                'Both corn batches take heat from the sand. Pot A has only 2 kg of sand so each kilogram gives up a lot and cools sharply; pot B has 8 kg so each kilogram gives up little and stays nearly as hot.'),
              {
                svg: figC2,
                alt: q('Hai nồi cát cùng 190 °C: nồi A bên trái ít cát (2 kg), nồi B bên phải đầy cát (8 kg), ở giữa có dấu hỏi đỏ.',
                  'Two 190 °C pots: pot A on the left with little sand (2 kg), pot B on the right full of sand (8 kg), red question mark between.')
              })
          },
          {
            type: 'chain',
            title: q('Cát dẫn nhiệt kém hơn kim loại và cát phải thật khô', 'Sand conducts less well than metal, and sand must be dry'),
            items: [
              {
                svg: figSandVsMetal,
                alt: q('Bên trái là thanh sắt có hai mũi tên cam dài chạy xuyên qua; bên phải là lớp cát có một mũi tên cam ngắn đi chậm.',
                  'Left: an iron bar with two long orange arrows speeding through; right: sand grains with one short orange arrow moving slowly.'),
                text: q('Cát không phải chất dẫn nhiệt tốt như kim loại; cát hiệu quả nhờ hạt nhỏ, có nhiều và được đảo.',
                  'Sand is not a good conductor like metal; it works well through tiny grains, large volume, and stirring.')
              },
              {
                svg: figDryWet,
                alt: altDryWet,
                text: q('Cát rang phải thật khô: cát ướt tốn nhiệt làm nước bay hơi, lâu nóng, lại dính hạt khó sàng.',
                  'Roasting sand must be dry: wet sand wastes heat evaporating water, warms slowly, and sticks to corn.')
              },
              {
                svg: figOverheat,
                alt: q('Nồi cát quá nóng trên bếp lửa có nhiệt kế lên cao và các hạt bắp bên trong đã sẫm cháy.',
                  'An overheated pot of sand on a flame with a high thermometer and darkened scorched kernels inside.'),
                text: q('Cát còn nóng thì vẫn truyền nhiệt vào hạt; cát quá nóng hay để quá lâu thì bắp vẫn cháy.',
                  'While sand stays hotter, heat keeps entering the corn; overheating or leaving kernels too long still burns them.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Cát giúp bắp chín nhanh vì cát tự sinh ra nhiệt? Không. Bếp làm nóng cát trước, rồi cát truyền lại năng lượng nhiệt cho hạt bắp.',
              'Does sand roast corn by making its own heat? No. The stove heats the sand first, and the sand passes that thermal energy to the kernels.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Cho cát vào nồi chỉ để hạt khỏi dính đáy chảo? Chưa đủ. Cát còn áp sát quanh hạt, truyền nhiệt đều mọi phía và giữ ổn định nhiệt độ.',
              'Is sand added only to keep kernels from sticking? Not just that. Sand surrounds every kernel, passes heat from all sides, and steadies temperature.')
          },
          {
            type: 'callout', kind: 'myth',
            text: q('Cát càng nóng thì bắp càng ngon? Không hẳn. Cát quá nóng làm vỏ cháy trước khi ruột kịp chín, còn chưa đủ nóng thì bắp bị dai.',
              'Is hotter sand always better for corn? Not so. Overheated sand burns the skin before the inside cooks, while sand too cool leaves kernels chewy.')
          },
          {
            type: 'callout', kind: 'model',
            text: q('Mọi số đo, bảng so sánh mẻ rang và nhân vật trong các câu hỏi dưới đây đều là giả sử, coi như không hao phí nhiệt.',
              'All measurements, batch tables, and characters in the questions below are made up, assuming no heat loss.')
          },
          {
            type: 'callout', kind: 'warning',
            text: q('Cát rang nóng hơn nước sôi nhiều và giữ nóng rất lâu. Chỉ người lớn rang; con đứng xa, không chạm nồi hay cát vừa đổ ra.',
              'Roasting sand is far hotter than boiling water and stays hot long. Only adults roast; stand back and never touch the pot or freshly poured sand.')
          }
        ]
      },
      summary: {
        figure: {
          svg: figSummary,
          alt: q('Bên trái là hạt bắp vùi giữa vòng cát nóng nhận nhiệt từ mọi phía. Bên phải là nồi cát khô được đảo đều, kèm bốn ý cần nhớ.',
            'Left: a kernel ringed by hot sand receiving heat from all sides. Right: a pot of dry sand stirred evenly, with four key takeaways.')
        },
        keyPoints: [
          { svg: figBuried, alt: altBuried, text: q('Cát mịn áp sát khắp vỏ, truyền nhiệt đều bằng dẫn nhiệt.', 'Fine sand touches all sides, passing heat evenly by conduction.') },
          { svg: figStir, alt: altStir, text: q('Cát dẫn nhiệt kém nên phải đảo đều từ đáy lên.', 'Sand conducts poorly, so steady stirring mixes bottom heat upward.') },
          { svg: figStore, alt: altStore, text: q('Lượng cát lớn như kho năng lượng nhiệt, ít nguội khi thả bắp.', 'Lots of sand stores thermal energy, cooling little when corn enters.') },
          { svg: figDryWet, alt: altDryWet, text: q('Cát phải thật khô; quá nóng hay để lâu bắp vẫn cháy.', 'Sand must be dry; too hot or too long still scorches.') }
        ],
        links: [
          { lesson: 'p8-heat-transfer', note: q('Nhiệt từ đáy nồi qua cát vào vỏ hạt chủ yếu bằng dẫn nhiệt; không khí quanh hạt trên chảo không dẫn nhiệt kém.', 'Heat moves from pot bottom through sand into kernels mainly by conduction; air around bare-pan kernels conducts poorly.') },
          { lesson: 'p8-thermal-energy', note: q('Nồi cát nóng nhiều gấp nhiều lần bắp là kho năng lượng nhiệt lớn nên khi nhường nhiệt cho bắp chỉ nguội bớt ít.', 'A big pot of hot sand holds a large store of thermal energy, so it cools only slightly when giving heat to corn.') }
        ]
      },
      practice: {
        questions: [
          mc('p8sr-p1', 'connect',
            q('Nối với bài Sự truyền nhiệt. Khi vùi bắp trong nồi cát đang đun trên bếp, nhiệt đi từ đáy nồi tới giữa hạt bắp theo thứ tự nào và chủ yếu bằng cách nào?',
              'Link to How heat travels. When corn is buried in a heated pot of sand, in what order and by which main way does heat reach the kernel centre?'),
            [
              [q('Đáy nồi → hạt cát → vỏ hạt → giữa hạt, chủ yếu bằng dẫn nhiệt', 'Pot bottom → sand grains → skin → centre, mainly by conduction'),
                q('Các vật rắn áp sát nối tiếp nhau từ đáy nồi qua cát vào vỏ rồi vào ruột hạt nhờ dẫn nhiệt.', 'Solid parts touch in sequence from pot bottom through sand into the skin and core by conduction.'), true],
              [q('Đáy nồi → không khí → vỏ hạt → giữa hạt, chủ yếu bằng đối lưu', 'Pot bottom → air → kernel skin → centre, mainly by convection'),
                q('Hạt bắp đang nằm vùi kín giữa lớp cát rắn chứ có trôi nổi trong luồng khí nóng đâu.', 'The kernel is buried tightly in solid sand grains rather than floating in a rising air current.')],
              [q('Giữa hạt → vỏ hạt → hạt cát → đáy nồi, chủ yếu bằng dẫn nhiệt', 'Kernel centre → skin → sand grains → bottom, mainly conduction'),
                q('Đáy nồi đang ở trên bếp lửa, còn giữa hạt bắp mới đổ vào đang nguội. Nhiệt đi theo chiều nào?', 'The pot bottom sits over fire while the fresh kernel centre is cool. Which way does heat travel?')],
              [q('Đáy nồi → hạt cát → giữa hạt → vỏ hạt, chủ yếu bằng bức xạ nhiệt', 'Pot bottom → sand → centre → skin, mainly by thermal radiation'),
                q('Nhiệt từ hạt cát bên ngoài có đi xuyên thẳng vào giữa hạt trước khi chạm lớp vỏ bên ngoài không?', 'Can heat from outside sand grains enter the kernel centre before passing through the outer skin?')]
            ],
            q('Nhiệt truyền từ chỗ nóng sang chỗ nguội qua các chất rắn tiếp xúc trực tiếp: đáy nồi truyền cho hạt cát, hạt cát truyền vào vỏ hạt rồi vào giữa hạt, chủ yếu bằng dẫn nhiệt.',
              'Heat flows from hot to cool through touching solids: pot bottom to sand grains, sand to kernel skin, then into the kernel centre, mainly by conduction.'),
            {
              svg: figP1,
              alt: q('Mặt cắt nồi cát nóng trên bếp lửa có một hạt bắp nằm vùi ở giữa và dấu hỏi đỏ bên phải.',
                'Cross-section of a heated pot of sand with a corn kernel buried in the middle and a red question mark on the right.')
            }),
          mc('p8sr-p2', 'find-error',
            q('Giả sử bạn Bin nói: “Cát dẫn nhiệt tốt hơn cả sắt nên vùi bắp trong cát nóng thì bắp mới chín nhanh và đều.” Bạn Bin nhầm ở điểm nào?',
              'Suppose Bin says: “Sand conducts heat even better than iron, so corn buried in hot sand cooks fast and evenly.” Where is Bin wrong?'),
            [
              [q('Sắt và cát truyền nhiệt nhanh y hệt nhau vì cả hai đều là chất rắn', 'Iron and sand conduct equally fast because both of them are solids'),
                q('Cùng là chất rắn nhưng thìa sắt và thìa gỗ hay hạt đá có dẫn nhiệt nhanh như nhau không?', 'Metals, wood, and stone are all solids, yet do they all conduct heat equally fast?')],
              [q('Cát không truyền nhiệt vào hạt bắp mà chỉ cản bớt hơi nóng từ bếp', 'Sand passes no heat to corn and only blocks hot flames from below'),
                q('Nếu cát không hề truyền nhiệt vào hạt bắp thì lấy đâu ra năng lượng làm hạt bắp chín vàng?', 'If sand passed no heat to the corn at all, where would the energy to roast the kernels come from?')],
              [q('Bắp rang trong cát thực ra chín nhờ hơi nước bốc lên từ lớp cát khô', 'Sand-roasted corn actually cooks by steam rising out of dry sand'),
                q('Cát rang đã được phơi thật khô trước khi đun nóng. Cát khô có tạo ra hơi nước không?', 'Roasting sand is thoroughly dried before heating. Can dry sand produce steam?')],
              [q('Sắt dẫn nhiệt tốt hơn cát; rang cát đều nhờ vô số hạt chạm khắp vỏ', 'Iron conducts better than sand; tiny grains touch all around corn'),
                q('Kim loại như sắt dẫn nhiệt tốt hơn cát nhiều; cát thắng nhờ vô số hạt nhỏ áp sát và được đảo.', 'Metals like iron conduct far better than sand; sand wins via countless small grains stirred all around.'), true]
            ],
            q('Sắt là kim loại nên dẫn nhiệt tốt hơn cát nhiều. Rang cát chín đều không phải vì cát dẫn nhiệt giỏi hơn sắt, mà vì vô số hạt cát nhỏ chạm khắp vỏ hạt, có nhiều và được đảo liên tục.',
              'Iron is a metal and conducts far better than sand. Sand roasts evenly not because it out-conducts iron, but because countless tiny grains surround every kernel, store plenty of heat, and are stirred.'),
            {
              svg: figP2,
              alt: q('Bên trái là tấm sắt chảo, bên phải là hộp hạt cát biển, ở giữa có dấu hỏi đỏ hỏi bạn Bin nhầm ở đâu.',
                'Left: iron pan plate; right: box of sea sand; red question mark between asking where Bin is wrong.')
            }),
          mc('p8sr-p3', 'what-if',
            q('Giả sử thay toàn bộ cát biển mịn bằng sỏi to bằng quả trứng, cùng khối lượng và cùng nhiệt độ, vẫn đảo tay đều. Hạt bắp chín ra sao?',
              'Suppose all the fine sea sand is replaced by egg-sized pebbles of the same mass and temperature, still stirred steadily. How does the corn roast?'),
            [
              [q('Chín đều hơn hẳn vì viên sỏi to nặng nên giữ nhiệt độ cao hơn cát', 'Cooks far more evenly because big heavy pebbles hold higher heat'),
                q('Đề bài nói tổng khối lượng và nhiệt độ ban đầu của sỏi y hệt cát. Viên sỏi to có ôm sát hạt bắp nhỏ không?', 'Total mass and temperature match the sand. Can egg-sized stones hug tiny corn kernels closely?')],
              [q('Chín kém đều hơn vì ít điểm chạm, nhiều khe không khí quanh hạt', 'Cooks less evenly due to fewer contact spots and large air gaps'),
                q('Sỏi to chừa ra nhiều khe hở đầy không khí dẫn nhiệt kém nên hạt bắp nhận nhiệt không đều.', 'Big pebbles leave large air gaps that conduct poorly, so the kernels heat unevenly.'), true],
              [q('Chín đều y như cát mịn vì khối lượng đá và nhiệt độ đều giống nhau', 'Cooks just as evenly since total stone mass and temperature match'),
                q('Con nhìn hình so cỡ hạt bắp với viên sỏi to: diện tích vỏ hạt chạm trực tiếp vào đá có còn nhiều như cát mịn không?', 'Compare kernel size to big pebbles: does the kernel skin still touch solid stone all around as with fine sand?')],
              [q('Hạt bắp hoàn toàn không nóng lên chút nào vì sỏi không truyền nhiệt', 'Kernels never warm up at all because pebbles cannot conduct heat'),
                q('Viên sỏi đang rất nóng chạm vào hạt bắp nguội thì nhiệt có truyền qua chỗ chạm không?', 'When a very hot pebble touches a cool kernel, does heat still flow through the contact spot?')]
            ],
            q('Sỏi to bằng quả trứng tạo ra những khe hở lớn chứa không khí dẫn nhiệt kém. Hạt bắp chỉ chạm sỏi ở vài điểm giống như trên chảo không nên chín kém đều hơn hẳn cát mịn.',
              'Egg-sized pebbles leave large gaps filled with poor-conducting air. Kernels touch stone at only a few spots, much like on a bare pan, so they roast far less evenly than in fine sand.'),
            {
              svg: figP3,
              alt: q('Bên trái là hạt cát mịn áp kín quanh hai hạt bắp nhỏ; bên phải là bốn viên sỏi to chừa khe không khí lớn quanh hai hạt bắp, ở giữa có dấu hỏi đỏ.',
                'Left: fine sand packed tightly around two small corn kernels; right: four large pebbles leaving big air gaps around two kernels, red question mark between.')
            }),
          {
            id: 'p8sr-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử 1 kg cát nguội 1 °C toả 800 J. Nồi có 6 kg cát ở 220 °C, truyền cho bắp 96 000 J (bếp đã tắt, không hao phí). Cát còn bao nhiêu °C?',
              'Suppose 1 kg of sand cooling by 1 °C releases 800 J. A pot holds 6 kg of sand at 220 °C and transfers 96,000 J to corn (stove off, no heat loss). What is the sand’s temperature in °C?'),
            figure: {
              svg: figP4,
              alt: q('Nồi chứa 6 kg cát ở 220 °C trên bếp đã tắt, truyền đi 96 000 J, hỏi cát còn bao nhiêu độ C.',
                'A pot holding 6 kg of sand at 220 °C on an off stove transferring 96,000 J, asking what sand temperature remains in °C.')
            },
            answer: 200, tolerance: 0, unit: q('°C', '°C'),
            commonErrors: [
              { value: 20, feedback: q('20 °C mới là phần nhiệt độ cát giảm bớt. Con nhớ trừ từ nhiệt độ ban đầu của cát nhé.', '20 °C is only how much the sand cooled. Subtract that drop from the sand’s starting temperature.') },
              { value: 240, feedback: q('Con đã cộng phần giảm vào nhiệt độ đầu rồi. Khi cát truyền nhiệt sang bắp thì cát nóng thêm hay nguội bớt?', 'You added the change to the starting temperature. When sand gives heat to corn, does the sand get hotter or cooler?') },
              { value: 100, feedback: q('Con mới chia cho 800 J của 1 kg cát mà quên nồi có tới 6 kg cát cùng toả nhiệt.', 'You divided only by 800 J for 1 kg of sand and missed that all 6 kg cool together.') }
            ],
            wrongFeedback: q('800 J là của 1 kg cát. Vậy khi cả nồi cát cùng nguội 1 °C thì toả ra bao nhiêu jun?', '800 J is for 1 kg of sand. So how many joules does the whole pot release when it cools by 1 °C?'),
            hint: q('Cả nồi cát cùng nguội đi một số độ như nhau. Khi truyền nhiệt cho bắp, nhiệt độ cát tăng hay giảm?', 'All the sand in the pot cools by the same number of degrees. When giving heat to corn, does its temperature rise or drop?'),
            explain: q('Cả nồi 6 kg cát giảm 1 °C toả ra 800 · 6 = 4 800 J. Truyền 96 000 J thì cát nguội đi 96 000 : 4 800 = 20 °C, nên còn 220 − 20 = 200 °C.',
              'All 6 kg of sand cooling 1 °C releases 800 · 6 = 4,800 J. Transferring 96,000 J cools it by 96,000 / 4,800 = 20 °C, leaving 220 − 20 = 200 °C.')
          },
          {
            id: 'p8sr-p5', type: 'order', kind: 'explain',
            prompt: q('Người lớn chuẩn bị rang một mẻ bắp bằng cát biển mới lấy về. Con xếp năm việc sau theo đúng thứ tự xảy ra.',
              'An adult prepares to roast a batch of corn with fresh sea sand. Put these five steps in the order they happen.'),
            figure: {
              svg: figP5,
              alt: q('Năm ô đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên theo hàng ngang.',
                'Five boxes numbered 1, 2, 3, 4, 5 joined by arrows in a row.')
            },
            items: [
              { text: q('Rửa sạch cát biển rồi phơi cho thật khô', 'Wash the sea sand clean and dry it completely') },
              { text: q('Rang riêng cát khô trong nồi lớn cho nóng đều', 'Heat the dry sand alone in a large pot until evenly hot') },
              { text: q('Đổ hạt bắp vào vùi giữa cát nóng, đảo tay liên tục', 'Pour corn kernels into the hot sand and stir continuously') },
              { text: q('Bắp chín vàng thì nhấc nồi khỏi bếp, đổ hỗn hợp ra sàng', 'Once golden, lift the pot off the stove and pour onto a sieve') },
              { text: q('Lắc sàng cho cát nhỏ lọt xuống hết, giữ hạt bắp ở lại', 'Shake the sieve so fine sand falls through while corn stays') }
            ],
            wrongFeedback: q('Con tưởng tượng từ lúc cát còn mới mang về cho tới khi cầm bát bắp sạch cát: bước nào phải xong trước thì bước sau mới làm được?', 'Picture going from raw sand to a clean bowl of roasted corn: which step must finish before the next one can begin?'),
            hint: q('Cát chưa rửa khô hay chưa rang nóng thì đã đổ bắp vào đảo được chưa?', 'Can you pour corn in to roast before the sand is washed, dried, and heated?'),
            explain: q('Phải rửa và phơi khô cát trước, rồi rang riêng cho cát nóng đều mới đổ bắp vào đảo liên tục. Khi bắp vàng thì nhấc nồi đổ ra sàng và lắc để tách cát khỏi bắp.',
              'Wash and dry the sand first, then heat it alone before adding corn and stirring nonstop. Once golden, lift the pot onto a sieve and shake to separate sand from corn.')
          },
          mc('p8sr-p6', 'real-world',
            q('Bảng ghi bốn mẻ rang bắp giả sử trên cùng một bếp, cùng nhiệt độ cát ban đầu. Mẻ nào dễ chín vàng đều nhất?',
              'The table shows four assumed corn batches on the same stove with the same starting sand temperature. Which batch cooks most evenly?'),
            [
              [q('Mẻ A vì cát khô gấp 12 lần bắp nên không cần mất công đảo', 'Batch A since 12 times dry sand needs no effort to stir'),
                q('Cát dẫn nhiệt kém nên nếu để yên không đảo, lớp cát sát đáy và lớp cát trên mặt sẽ ra sao?', 'Sand conducts poorly, so if left unstirred, how do the bottom and top sand layers compare?')],
              [q('Mẻ B vì cát gấp 12 lần bắp và có nước giúp hạt không bị cháy', 'Batch B since 12 times sand with water stops scorching'),
                q('Nước trong cát ướt sẽ hút nhiệt để bay hơi và làm cát dính bết vào vỏ bắp. Vậy hạt có dễ chín đều và sạch cát không?', 'Water in wet sand takes heat to evaporate and makes sand stick to kernels. Will it roast evenly and sift cleanly?')],
              [q('Mẻ C vì cát khô, lượng gấp 12 lần bắp và được đảo đều tay', 'Batch C since sand is dry, 12 times corn, stirred well'),
                q('Cát khô nóng nhanh, lượng nhiều giữ nhiệt ổn định và đảo đều giúp mọi hạt nhận nhiệt đồng đều.', 'Dry sand heats cleanly, a large ratio steadies temperature, and stirring heats every kernel evenly.'), true],
              [q('Mẻ D vì cát khô bằng lượng bắp nên nóng nhanh và dễ đảo hơn', 'Batch D since equal dry sand warms fast and stirs easily'),
                q('Lượng cát chỉ bằng lượng bắp thì khi thả bắp nguội vào, nhiệt độ của cát sẽ thay đổi nhiều hay ít?', 'With only as much sand as corn, will the sand’s temperature drop a lot or a little when cool corn goes in?')]
            ],
            q('Mẻ chín đều nhất cần đủ cả ba điều kiện: cát khô, lượng cát nhiều gấp nhiều lần bắp (gấp 12 lần) và đảo liên tục. Mẻ A không đảo, mẻ B cát ướt, mẻ D quá ít cát; chỉ mẻ C đạt cả ba.',
              'Even roasting needs all three conditions: dry sand, far more sand than corn (12 times), and steady stirring. Batch A is unstirred, B uses wet sand, D has too little sand; only batch C meets all three.'),
            {
              svg: figP6,
              alt: q('Bảng bốn mẻ rang giả sử gồm trạng thái cát, tỉ lệ cát với bắp và cách đảo: A khô gấp 12 để yên; B ướt gấp 12 đảo đều; C khô gấp 12 đảo đều; D khô bằng bắp đảo đều.',
                'Table of four assumed batches listing sand state, sand-to-corn ratio, and stirring: A dry 12 times no stir; B wet 12 times stirred; C dry 12 times stirred; D dry equal stirred.')
            })
        ]
      },
      apply: {
        intro: q('Ba tình huống rang hạt và giải thích ngoài đời. Mọi nhân vật và tình huống đều là giả sử.',
          'Three real-life grain-roasting situations. All characters and cases are made up.'),
        questions: [
          mc('p8sr-a1', 'real-world',
            q('Giả sử khi người lớn rang bắp bằng cát, hạt gần đáy nồi bắt đầu sém còn hạt gần mặt cát vẫn sống. Cách xử lí nào hợp lí nhất?',
              'Suppose while an adult roasts corn in sand, kernels near the pot bottom start scorching while top kernels stay raw. What is the best fix?'),
            [
              [q('Đảo đều từ đáy nồi lên để trộn cát nóng và hạ bớt lửa', 'Stir from the bottom up to mix hot sand and lower heat'),
                q('Đảo từ đáy lên trộn cát quá nóng lên trên, còn hạ lửa ngăn đáy nồi tiếp tục cháy sém.', 'Stirring from the bottom lifts overly hot sand upward, while lowering heat stops further scorching.'), true],
              [q('Tăng lửa mạnh hơn nữa để lớp hạt phía trên chín kịp theo', 'Turn the stove higher so the top kernels catch up fast'),
                q('Tăng lửa làm đáy nồi nóng vọt thêm trước khi nhiệt kịp lên tới mặt cát. Hạt sát đáy lúc ấy sẽ ra sao?', 'Turning up the stove overheats the bottom long before heat creeps to the top. What happens to bottom kernels?')],
              [q('Múc bớt nửa số cát ra ngoài để hạt trên mặt hạ sát đáy', 'Scoop out half the sand so top kernels sit near bottom'),
                q('Bớt đi một nửa cát làm hạt chạm đáy nồi nhiều hơn và kho nhiệt nhỏ đi. Như thế có giảm cháy không?', 'Removing half the sand puts kernels closer to the hot bottom and shrinks the thermal store. Does that stop burning?')],
              [q('Rưới thêm nước lạnh vào nồi cát để cát đáy bớt quá nóng', 'Splash cold water into the sand so the bottom cools down'),
                q('Rưới nước vào nồi cát nóng làm bắn hơi nóng rất nguy hiểm, lại biến cát thành cát ướt dính bết vào bắp.', 'Splashing water into hot sand shoots dangerous steam and turns the sand wet and sticky on the corn.')]
            ],
            q('Đáy sém mà mặt sống là dấu hiệu lửa đang mạnh và lớp cát nóng dồn ở đáy chưa được trộn lên. Người lớn cần hạ bớt lửa và đảo đều từ đáy nồi lên.',
              'Scorched bottom kernels with raw top ones mean the flame is too high and hot bottom sand is not mixed upward. An adult should lower the heat and stir steadily from the bottom up.'),
            {
              svg: figA1,
              alt: q('Nồi cát trên bếp lửa có lớp đáy cam nóng với hai hạt bắp bị sém, còn hai hạt gần mặt cát vẫn nhạt màu, kèm dấu hỏi đỏ.',
                'A pot of sand over fire with an orange hot bottom scorching two lower kernels while two upper kernels stay pale, with a red question mark.')
            }),
          mc('p8sr-a2', 'real-world',
            q('Giả sử nhà An muốn rang đậu phộng chín đều, ít cháy mà không có cát biển sạch. Cách nào sau đây hợp lí và an toàn nhất?',
              'Suppose An’s family wants to roast peanuts evenly with little burning, without clean sea sand. Which method is best and safest?'),
            [
              [q('Lấy cát xây dựng ngoài sân đổ thẳng vào nồi rang, khỏi rửa', 'Take unwashed building sand from the yard straight into the pot'),
                q('Cát xây dựng ngoài sân chưa rửa có nhiều bụi bẩn, tạp chất, dùng trực tiếp cho đồ ăn có sạch không?', 'Unwashed yard building sand holds dirt and debris; is that clean to put straight with food?')],
              [q('Đổ đậu lên chảo sắt không rồi bật lửa thật to để đậu chín nhanh', 'Pour peanuts onto a bare iron pan and turn the flame high up'),
                q('Chảo không chỉ chạm hạt đậu vài điểm, lại thêm lửa thật to thì vỏ đậu dễ cháy hay chín đều?', 'A bare pan touches peanuts only at tiny spots; add a high flame and will they burn or cook evenly?')],
              [q('Dùng bột mì khô thay cho cát nóng để bọc kín xung quanh hạt đậu', 'Use dry wheat flour instead of hot sand to coat every peanut'),
                q('Bột mì là chất hữu cơ đặt lên nồi nóng rất dễ cháy khét, lại bám bụi chặt vào hạt không sàng sạch được.', 'Flour burns easily in a hot pot and coats the peanuts in fine dust that will not sift off cleanly.')],
              [q('Người lớn dùng muối hạt khô rang nóng, cho đậu vào đảo đều tay', 'An adult heats dry coarse salt, adds peanuts, and stirs evenly'),
                q('Muối hạt khô sạch, chịu nhiệt tốt, ôm sát quanh hạt đậu như cát mịn rồi sàng tách dễ dàng.', 'Dry coarse salt is food-safe, withstands roasting heat, wraps peanuts like fine sand, and sifts cleanly.'), true]
            ],
            q('Khi không có cát sạch, người lớn có thể thay bằng muối hạt khô: hạt muối nhỏ truyền nhiệt đều từ mọi phía, không bị cháy khét như bột mì, sạch để dùng với thực phẩm và dễ sàng tách.',
              'Without clean sand, an adult can use dry coarse salt: small salt crystals surround peanuts to pass heat evenly, do not burn like flour, are food-safe, and sift out cleanly.'),
            {
              svg: figA2,
              alt: q('Bốn ô trung tính về cách rang đậu phộng không có cát: cát sân bẩn, chảo lửa to, bột mì khô và muối hạt.',
                'Four neutral boxes for roasting peanuts without sand: yard sand, high flame, dry flour, and coarse salt.')
            }),
          {
            id: 'p8sr-a3', type: 'open', kind: 'explain',
            prompt: q('Bạn con hỏi: “Cát dẫn nhiệt kém hơn sắt, sao rang bắp trong cát lại chín đều hơn đặt thẳng lên chảo sắt?” Con trả lời bạn thế nào?',
              'Your friend asks: “Sand conducts heat worse than iron, so why does roasting corn in sand cook more evenly than directly on an iron pan?” How do you reply?'),
            figure: {
              svg: figA3,
              alt: q('Hình vẽ trung tính màu xám: bên trái là hai hạt bắp trên chảo phẳng, bên phải là hai hạt bắp vùi trong nồi cát, ở giữa có dấu hỏi đỏ.',
                'Neutral grey drawing: left shows two kernels on a flat pan, right shows two kernels buried in a pot of sand, red question mark between.')
            },
            points: [
              q('Chảo sắt chỉ chạm hạt ở vài điểm nên dễ cháy, phần trên gặp không khí dẫn nhiệt kém.', 'On bare iron, kernels touch in spots and scorch, while poor-conducting air sits above.'),
              q('Vùi trong cát, vô số hạt cát nhỏ nóng áp sát khắp vỏ nên truyền nhiệt từ mọi phía.', 'Buried in sand, countless tiny hot grains touch all over and pass heat from all sides.'),
              q('Lượng cát lớn giữ nhiệt độ đều, đảo tay thay cát nguội bằng cát nóng ở đáy nồi.', 'Lots of sand holds temperature steady, and stirring swaps cool sand for hot sand.')
            ],
            model: q('Đúng là sắt dẫn nhiệt tốt hơn cát. Nhưng đặt trên chảo không, hạt tròn chỉ chạm đáy một vài điểm nên dễ cháy chỗ chạm, phía trên lại là không khí dẫn nhiệt kém. Vùi trong nhiều cát nóng và đảo đều, vô số hạt cát chạm khắp vỏ nên nhiệt vào đều mọi phía.',
              'Iron does conduct better than sand. Yet on a bare pan, round kernels touch at only a few spots that scorch, while poor-conducting air surrounds the top. Buried in lots of hot stirred sand, countless grains touch all sides so heat enters evenly.'),
            explain: q('Cát thắng chảo không nhờ diện tích tiếp xúc lớn quanh cả hạt, lượng cát lớn giữ ổn định nhiệt độ và thao tác đảo liên tục đưa cát nóng tới quanh hạt.',
              'Hot sand beats a bare pan through countless contact points all around each kernel, a large thermal store steadying temperature, and continuous stirring.')
          }
        ],
        mission: q('Khi có người lớn ở nhà, con lấy hai cái muỗng inox giống nhau vừa lấy trong ngăn mát tủ lạnh ra. Một muỗng vùi kín trong tô gạo khô ở nhiệt độ phòng, muỗng kia gác lên hai chiếc đũa cho không khí bao quanh. Sau 3 phút, con sờ xem muỗng nào bớt lạnh hơn, vẽ các chỗ chạm quanh mỗi muỗng rồi viết 2 câu giải thích.',
          'With an adult at home, take two identical steel spoons straight from the fridge. Bury one spoon completely in a bowl of room-temperature dry rice, and rest the other on two chopsticks surrounded by air. After 3 minutes, touch both to see which warmed faster, draw the contact spots around each spoon, and write 2 sentences to explain.')
      },
      review: {
        cards: [
          {
            id: 'p8sr-r1',
            front: q('Vì sao rang bắp trên chảo không thì hạt dễ cháy một chỗ mà bên kia còn sống?', 'Why do kernels roasted on a bare pan scorch in spots while staying raw elsewhere?'),
            back: q('Hạt tròn chỉ chạm đáy chảo ở vài điểm nhỏ nên chỗ chạm quá nóng, còn phần trên quanh hạt là không khí dẫn nhiệt kém.', 'Round kernels touch the pan at only a few spots that overheat, while poor-conducting air surrounds the rest.')
          },
          {
            id: 'p8sr-r2',
            front: q('Cát không dẫn nhiệt tốt như sắt, vậy vì sao vùi trong cát nóng bắp lại chín đều?', 'Sand conducts heat worse than iron, so why does corn buried in hot sand cook evenly?'),
            back: q('Vô số hạt cát nhỏ áp sát khắp vỏ hạt nên truyền nhiệt từ mọi phía bằng dẫn nhiệt, và đảo tay liên tục đưa cát nóng tới quanh hạt.', 'Countless tiny grains press all around each kernel to conduct heat from every side, while stirring keeps bringing hot sand around them.')
          },
          {
            id: 'p8sr-r3',
            front: q('Vì sao người ta dùng lượng cát nhiều gấp nhiều lần bắp khi rang?', 'Why do people use far more sand than corn when roasting?'),
            back: q('Nhiều cát tạo thành kho năng lượng nhiệt lớn: khi thả bắp nguội vào, cát nhường nhiệt cho bắp mà chỉ nguội bớt ít, giữ nhiệt độ khá đều.', 'Lots of sand acts as a large thermal energy store: when cool corn enters, the sand gives off heat while cooling only slightly.')
          },
          {
            id: 'p8sr-r4',
            front: q('Vì sao cát dùng để rang bắp phải được rửa sạch và phơi thật khô?', 'Why must roasting sand be washed clean and dried completely?'),
            back: q('Cát ướt tốn nhiệt để làm nước bay hơi nên rất lâu nóng, lại dính vào vỏ hạt bắp và khó lọt qua khe sàng.', 'Wet sand wastes heat evaporating water so it warms slowly, sticks to the kernels, and will not sift cleanly.')
          },
          {
            id: 'p8sr-r5',
            front: q('Cần nhớ điều gì để giữ an toàn khi người lớn rang hạt bằng cát nóng?', 'What safety rule must you follow when an adult roasts grain in hot sand?'),
            back: q('Cát rang nóng hơn nước sôi nhiều và giữ nóng rất lâu; chỉ người lớn rang, con đứng xa và không chạm nồi hay cát vừa đổ ra.', 'Roasting sand is far hotter than boiling water and stays hot long; only adults roast, while you stand back and never touch the pot or freshly poured sand.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Lesson: p8-sewing-machine — Máy may: kim xuống rồi rút lên, sao chỉ vẫn ở lại trong vải? /
 * The sewing machine: the needle goes back up, so why does the thread stay?:
 * cảnh thật: bà nội ngồi sửa cái quần cho con; khâu tay đẩy cả cây kim qua bên kia vải rồi luồn
 * ngược lại; máy may thì kim đâm xuống rồi rút lên ngay lỗ cũ, tạch tạch tạch, mà đường chỉ vẫn
 * nằm chắc trong vải; kim máy may có lỗ xỏ chỉ gần mũi nhọn; dưới tấm kim loại có cuộn chỉ thứ
 * hai quấn trong suốt; mỏ cong bên dưới móc lấy chỉ trên cho ôm quanh chỉ dưới nên hai sợi giữ
 * nhau trong lòng vải; chân vịt đè vải nằm yên, hàng răng bên dưới nhích vải đi sau mỗi mũi; bàn
 * đạp hay động cơ làm trục quay tròn, tay quay và thanh nối đổi chuyển động quay thành lên xuống;
 * số thật: máy may nhanh nhất 900 mũi/phút (15 mũi/giây); số in trên kim bằng 100 lần đường kính
 * thân kim tính bằng mm (kim số 80 có thân dày 0,8 mm).
 * Mở rộng phần Áp suất và Tác dụng của lực (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-mk-why: p8mk-c1 p8mk-p1 p8mk-p2 p8mk-p3 p8mk-a1
 * - p8-mk-act: p8mk-c2 p8mk-p4 p8mk-p5 p8mk-p6 p8mk-a2 p8mk-a3
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Bernina, sách hướng dẫn máy 325, 2025,
 *   https://www.bernina.com/bernina/media/Support/Sewing_Quilting_Embroidery/3_Serie/BERNINA_325_Gen_2/Documents/EN/1097895_00A_04_web_manual_B325_2025-01_EN.pdf [trích]:
 *   nhanh nhất 900 mũi mỗi phút (15 mũi/giây); vải dày dùng kim số 100 tới 120. Bài không nêu tên hãng.
 * - Schmetz, bảng chữ cái về kim, 2024,
 *   https://schmetz.com/mm/media/web/7_tochtergesellschaften/bilder_18/schmetz/pdfs_4/nadel_abc/Schmetz_Nadel_ABC_EN_2024.pdf [trích]:
 *   số kim bằng 100 lần đường kính thân kim tính bằng mm (kim 80 là 0,8 mm, kim 90 là 0,9 mm). Bài không nêu tên hãng.
 * - ISO 4815:1980,
 *   https://cdn.standards.iteh.ai/samples/10792/78cd21a88def490ba2040ddf66b53c10/ISO-4815-1980.pdf [trích]:
 *   kim Nm 80 có thân 0,8 mm; chân vịt ép khoảng 18 N; mũi thử dài 3 mm.
 * - How It Works, https://www.youtube.com/watch?v=iMmRb0ZcaZM [đọc trọn lời thoại, VI, xác minh 2027-01-01]:
 *   lỗ kim ở mũi, vòng chỉ phồng ra, mỏ móc, suốt chỉ, hai đĩa kẹp giữ độ căng, bàn răng đẩy vải.
 * - Veritasium, https://www.youtube.com/watch?v=RQYuyHNLPTQ [đọc lời thoại phần đầu và phần giữa, EN, xác minh 2027-01-01]:
 *   mô hình to cho thấy mũi móc xích và mũi khoá hai sợi, răng đẩy vải, rãnh trên kim. Nhắc con coi khoảng 12 phút đầu.
 *
 * Quy ước số liệu: máy mẫu 500 mũi/phút × 2 mm và 6 ca trò 1, kim cùn vải jean ở p8mk-c1,
 * 5 đường răng đẩy vs 5 đường kéo tay ở p8mk-c2, 20 N trên 4 cm² vs 2 N trên 0,01 cm² ở p8mk-p1,
 * 600 mũi/phút × 2,5 mm trên 3 m ở p8mk-p4, bảng 4 cách chỉnh máy A–D ở p8mk-p6,
 * hai máy trái/phải ở p8mk-a1 và 5 miếng mũi 2 mm vs 4 mm ở p8mk-a2 đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['p8-sewing-machine/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, poly = D.poly,
    fabric = D.fabric, needle = D.needle, foot = D.foot, feedDogs = D.feedDogs, bobbin = D.bobbin, hookBlade = D.hookBlade;

  var INK = '#0f172a', BORDER = '#64748b', BG = '#f8fafc', LINE = '#334155',
    FABRIC1 = '#fef3c7', FABRIC2 = '#fde68a', FABRIC_S = '#d97706',
    NEEDLE = '#94a3b8', NEEDLE_S = '#475569',
    TOP_T = '#dc2626', BOT_T = '#1d4ed8', HOOK = '#ea580c',
    FOOT = '#475569', FEED = '#92400e',
    RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm²|mm|cm|m|N\/cm²|N|mũi|phút|giây|đường|miếng|lỗ|câu|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm²|mm|cm|m|N\/cm²|N|stitches?|min|s|seams?|strips?|holes?|cases?|times?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BORDER, w || 4); }

  /* ---------- hook figure: needle goes down & up same hole + ? ---------- */
  var figHook = card(
    rect(16, 20, 178, 146, BG, BORDER, 1.8, 10) +
    fabric(28, 92, 154) +
    needle(104, 30, 126, true) +
    path('M96,36 V110 Q104,118 112,110', TOP_T, 2.6) +
    go(132, 46, 132, 82, BORDER, 3) +
    go(148, 82, 148, 46, BORDER, 3) +
    go(198, 94, 224, 94, BORDER, 4) +
    rect(232, 28, 152, 130, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(308, 108, '?', RED, 40) +
    lab(105, 202, 'xuống rồi lên', 'down then up', LINE) +
    lab(304, 202, 'chỉ ở lại?', 'why stay?', RED),
    242
  );

  /* ---------- learning part 1: eye near tip, bobbin + hook, foot + feed, crank ---------- */
  var figEye = card(
    rect(16, 22, 168, 146, BG, BORDER, 1.8, 10) +
    needle(100, 34, 146, false) +
    path('M76,46 Q92,46 100,46', TOP_T, 2.6) +
    path('M200,18 V172', '#cbd5e1', 2) +
    rect(216, 22, 168, 146, BG, BORDER, 1.8, 10) +
    needle(300, 34, 146, true) +
    path('M292,40 V132 Q300,136 308,132', TOP_T, 2.6) +
    lab(100, 212, 'tay: ở đuôi', 'hand: tail', LINE) +
    lab(300, 212, 'máy: gần mũi', 'machine: tip', RED),
    252
  );

  var figBobbin = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    fabric(54, 46, 292) +
    needle(152, 28, 92, true) +
    path('M146,32 V82 Q166,120 218,120 Q242,120 242,102', TOP_T, 2.8) +
    bobbin(218, 118, 22) +
    hookBlade(218, 118) +
    path('M218,96 Q190,62 152,58', BOT_T, 2.6) +
    lab(200, 212, 'mỏ móc cho hai sợi ôm nhau', 'hook loops two threads together', HOOK),
    252
  );

  var figFeed = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    fabric(48, 76, 304) +
    foot(156, 76) +
    feedDogs(144, 102, 6) +
    go(238, 126, 316, 126, BORDER, 4) +
    lab(200, 212, 'chân vịt đè, răng đẩy vải', 'foot holds, teeth feed', FEED),
    252
  );

  var figDrive = card(
    rect(16, 22, 368, 146, BG, BORDER, 1.8, 10) +
    dot(114, 94, 42, '#e2e8f0', LINE, 2.4) +
    dot(114, 94, 8, LINE) +
    path('M148,74 L244,74 L244,126', LINE, 4) +
    needle(282, 40, 142, true) +
    go(322, 60, 322, 122, BORDER, 3.5) +
    go(342, 122, 342, 60, BORDER, 3.5) +
    lab(200, 212, 'quay thành lên xuống', 'rotation to up-down', BLUE),
    252
  );

  /* ---------- learning part 2: real numbers (figRealNum) ---------- */
  /* figRealNum: box 1 y=62 h=58 text y=86; box 2 y=132 h=58 text y=154; height 208 */
  var figRealNum = card(
    lab(200, 32, 'Số đo máy may gia đình', 'Real home-machine numbers', BLUE) +
    rect(14, 62, 372, 58, '#fef3c7', FABRIC_S, 2, 10) +
    lab(200, 86, 'Nhanh nhất: 900 mũi/phút', 'Top speed: 900 stitches/min', AMBER) +
    rect(14, 132, 372, 58, '#e0f2fe', '#0284c7', 2, 10) +
    lab(200, 154, 'Kim số 80: thân dày 0,8 mm', 'Size 80 needle: 0.8 mm thick', BLUE),
    208
  );

  /* ---------- summary map ---------- */
  var figSummary = card(
    rect(16, 18, 168, 108, BG, BORDER, 1.8, 10) +
    fabric(28, 56, 144) + needle(100, 26, 98, true) +
    rect(216, 18, 168, 108, BG, BORDER, 1.8, 10) +
    bobbin(300, 74, 24) + hookBlade(300, 74) +
    path('M200,138 V264', '#cbd5e1', 2) +
    lab(100, 168, 'lỗ gần mũi', 'eye near tip', RED) +
    lab(300, 168, 'hai sợi ôm', 'two lock', HOOK) +
    lab(100, 228, '900/phút', '900/min', AMBER) +
    lab(300, 228, '80 = 0,8 mm', '80 = 0.8 mm', BLUE),
    274
  );

  /* ---------- question figures (NEUTRAL, ONE ? at end) ---------- */
  /* figC1: blunt worn needle on thick denim fabric + ? */
  var figC1 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    rect(30, 104, 186, 40, '#93c5fd', '#1d4ed8', 1.8, 4) +
    rect(114, 34, 18, 66, NEEDLE, NEEDLE_S, 1.8, 8) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'sao kim mòn khó đâm?', 'why is a dull tip hard?', BLUE),
    248
  );

  /* figC2: feed dogs vs hand pull + ? */
  var figC2 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    fabric(28, 46, 86) + feedDogs(38, 72, 4) +
    fabric(130, 46, 86) + path('M146,84 H202', LINE, 3) +
    lab(62, 154, 'răng đẩy', 'feed dogs', FEED) +
    lab(182, 154, 'kéo tay', 'hand pull', LINE) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'cách thử nào chắc nhất?', 'which test is fairest?', BLUE),
    248
  );

  /* figP1 (connect): presser foot (20 N / 4 cm²) vs needle tip (2 N / 0,01 cm²) + ? */
  var figP1 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    fabric(28, 88, 190) +
    foot(74, 88) +
    needle(176, 30, 96, true) +
    lab(74, 154, '20 N', '20 N', FOOT) +
    lab(176, 154, '2 N', '2 N', RED) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'bên nào áp suất lớn hơn?', 'which has higher pressure?', BLUE),
    248
  );

  /* figP2 (find-error): very tight top thread pulling fabric + ? */
  var figP2 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    fabric(30, 84, 186) +
    path('M36,78 Q74,64 114,78 Q154,64 206,78', TOP_T, 3.2) +
    path('M36,102 H206', BOT_T, 2.6, ' stroke-dasharray="8 6"') +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'càng căng càng chắc không?', 'is tighter always stronger?', RED),
    248
  );

  /* figP3 (what-if): empty bobbin underneath while needle runs + ? */
  var figP3 = card(
    rect(16, 22, 214, 144, BG, BORDER, 1.8, 10) +
    fabric(30, 62, 186) +
    needle(120, 28, 86, true) +
    path('M114,34 V78', TOP_T, 2.5) +
    dot(120, 124, 20, '#ffffff', LINE, 2) +
    dot(120, 124, 6, '#e2e8f0', LINE, 1.4) +
    rect(246, 36, 136, 114, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 208, 'hết chỉ dưới thì ra sao?', 'what if bobbin runs dry?', RED),
    248
  );

  /* figP4 (numeric): 600/min, 2,5 mm, 3 m -> ? s, ZERO answers/intermediates */
  var figP4 = card(
    rect(8, 18, 120, 66, '#e0f2fe', '#0284c7', 2, 10) +
    lab(68, 46, '600/ph', '600/min', BLUE) +
    rect(140, 18, 120, 66, '#fef3c7', FABRIC_S, 2, 10) +
    lab(200, 46, '2,5 mm', '2.5 mm', AMBER) +
    rect(272, 18, 120, 66, '#dcfce7', GREEN, 2, 10) +
    lab(332, 46, 'dài 3 m', '3 m long', GREEN) +
    rect(104, 100, 192, 64, BG, BORDER, 2, 10, ' stroke-dasharray="6 4"') +
    lab(200, 128, '? giây', '? seconds', RED) +
    lab(200, 204, 'may xong mất mấy giây?', 'how many seconds to sew?', RED),
    242
  );

  /* figP5 (order): ONLY five empty numbered boxes joined by arrows */
  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  /* figP6 (table): 4 supposed settings A-D, ALL rows neutral white */
  var figP6 = (function () {
    var rows = [
      ['A', '0.7', '0,7 mm', '0.7 mm', '3.5', '3,5 mm', '3.5 mm'],
      ['B', '1.1', '1,1 mm', '1.1 mm', '2', '2,0 mm', '2.0 mm'],
      ['C', '1', '1,0 mm', '1.0 mm', '3.5', '3,5 mm', '3.5 mm'],
      ['D', '0.8', '0,8 mm', '0.8 mm', '2.5', '2,5 mm', '2.5 mm']
    ];
    var s = lab(52, 28, 'Cách', 'Mode', INK) +
      lab(176, 28, 'Thân kim', 'Needle', BLUE) +
      lab(318, 28, 'Độ dài mũi', 'Stitch', AMBER) +
      path('M4,62 H396', BORDER, 2);
    rows.forEach(function (r, i) {
      var y0 = 66 + 64 * i;
      s += rect(4, y0, 392, 60, '#ffffff', '#94a3b8', 1.4, 6,
        ' class="trow" data-mode="' + r[0] + '" data-needle="' + r[1] + '" data-stitch="' + r[4] + '"') +
        same(52, y0 + 26, r[0], INK) +
        S.t(176, y0 + 26, nbVi(r[2]), nbEn(r[3]), { size: 22, weight: 800, fill: INK }) +
        S.t(318, y0 + 26, nbVi(r[5]), nbEn(r[6]), { size: 22, weight: 800, fill: INK });
    });
    return card(s + lab(200, 350, 'chỉnh cách nào cho jean?', 'which fits thick denim?', BLUE), 390);
  })();

  /* figA1: left bent needle skipping vs right straight needle + ? */
  var figA1 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    fabric(28, 86, 84) +
    path('M70,30 L70,58 L82,98', NEEDLE_S, 4) +
    fabric(130, 86, 84) +
    needle(172, 30, 102, true) +
    lab(70, 154, 'trái', 'left', RED) +
    lab(172, 154, 'phải', 'right', GREEN) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'nghi gì và kiểm sao?', 'what to suspect and test?', BLUE),
    248
  );

  /* figA2: 2 mm stitch vs 4 mm stitch + ? */
  var figA2 = card(
    rect(16, 22, 214, 106, BG, BORDER, 1.8, 10) +
    fabric(28, 60, 84) + path('M36,72 H104', TOP_T, 2.8, ' stroke-dasharray="6 4"') +
    fabric(130, 60, 84) + path('M138,72 H206', TOP_T, 2.8, ' stroke-dasharray="14 6"') +
    lab(62, 154, 'cỡ 2 mm', '2 mm', BLUE) +
    lab(182, 154, 'cỡ 4 mm', '4 mm', AMBER) +
    rect(246, 22, 136, 106, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 88, '?', RED, 38) +
    lab(200, 208, 'so hai cỡ mũi sao đều?', 'how to compare fairly?', BLUE),
    248
  );

  /* figA3 (open): STRICTLY NEUTRAL greys + red ? only */
  var figA3 = card(
    rect(20, 28, 208, 128, '#f8fafc', '#64748b', 2, 10) +
    rect(34, 96, 180, 22, '#e2e8f0', '#64748b', 1.8, 3) +
    poly('116,38 124,38 124,90 120,104 116,90', '#94a3b8', '#475569', 1.6) +
    rect(144, 78, 52, 22, '#cbd5e1', '#475569', 1.8, 8) +
    rect(246, 36, 136, 114, '#f8fafc', '#64748b', 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', '#dc2626', 38) +
    lab(200, 194, 'con làm gì và nói gì?', 'what do you do and say?', '#0f172a'),
    234
  );

  var altEye = q('Bên trái là kim khâu tay có lỗ xỏ chỉ đỏ ở đuôi; bên phải là kim máy may có lỗ xỏ chỉ đỏ ngay gần mũi nhọn.',
    'Left: hand-sewing needle with red thread at the tail; right: machine needle with red thread near the pointed tip.');
  var altBobbin = q('Kim máy may đưa sợi chỉ đỏ xuống qua hai lớp vải vàng; bên dưới có suốt tròn quấn chỉ xanh dương và mỏ móc cam nối hai sợi.',
    'Machine needle carrying red top thread through two yellow fabric strips toward a blue-thread bobbin and orange hook below.');
  var altFeed = q('Chân vịt xám đậm đè lên hai lớp vải vàng nhạt, hàng răng cưa nâu bên dưới nhích vải theo mũi tên xám.',
    'Dark-grey presser foot pressing two light-yellow cloth layers while brown sawtooth feed dogs beneath push the cloth forward.');
  var altDrive = q('Bánh quay tròn bên trái nối trục sang tay quay và thanh nối làm cây kim bên phải đi lên xuống.',
    'Rotating wheel on the left linked to a shaft and crank driving the needle up and down on the right.');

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
    id: 'p8-sewing-machine',
    version: 1,
    minutes: 30,
    summary: q('Mở rộng Áp suất và Đòn bẩy: kim máy may rút lên ngay lỗ cũ, sao chỉ vẫn ở lại?',
      'Extension of Pressure & Levers: a sewing needle pulls straight back up, so why does thread stay?'),
    terms: [
      q('lực', 'force'),
      q('áp lực', 'pressing force'),
      q('diện tích bị ép', 'area pressed'),
      q('áp suất', 'pressure'),
      q('ma sát', 'friction'),
      q('lực kéo', 'pulling force'),
      q('chuyển động quay', 'rotational motion')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'How It Works', verified: '2027-01-01', title: q('Mở máy may ra coi bên trong', 'Inside a sewing machine (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=iMmRb0ZcaZM' },
      { kind: 'video', lang: 'en', source: 'Veritasium', verified: '2027-01-01', title: q('Mô hình máy may khổng lồ (tiếng Anh, coi 12 phút đầu)', 'A giant sewing machine model (watch the first 12 minutes)'), url: 'https://www.youtube.com/watch?v=RQYuyHNLPTQ' }
    ],
    steps: {
      hook: {
        scenario: q('Bà nội ngồi sửa cái quần cho con. Khâu tay thì bà phải đẩy cả cây kim qua hẳn bên kia vải rồi luồn ngược lại. Còn máy may thì kim cứ đâm xuống rồi rút lên ngay lỗ cũ, tạch tạch tạch, mà đường chỉ vẫn nằm chắc trong vải.',
          'Your grandmother is mending your trousers. By hand she pushes the whole needle through the cloth and back. On the sewing machine the needle stabs down and pulls right back up the same hole, yet the seam stays tight.'),
        prompt: q('Kim rút lên ngay lỗ cũ, sao sợi chỉ không tuột lên theo mà vẫn ở lại trong vải?',
          'The needle pulls straight back up—why does the thread stay in the cloth instead of coming out?'),
        figure: { svg: figHook, alt: q('Kim máy may đâm xuống rồi rút lên qua hai lớp vải vàng nhạt cùng sợi chỉ đỏ, cạnh ô dấu hỏi.', 'A sewing needle plunging down and back up through two yellow fabric layers with red thread, beside a question mark.') },
        options: [
          { text: q('Vì mũi kim xoay đúng một vòng dưới vải nên sợi chỉ tự thắt một nút ngay tại đó', 'Because the needle spins once under the cloth, so the thread ties a knot there by itself') },
          { text: q('Vì bên dưới có thêm sợi chỉ thứ hai ôm lấy chỉ trên để hai sợi giữ nhau lại', 'Because a second thread underneath catches the top thread so both lock together') },
          { text: q('Vì vải có nhiều sợi nhỏ ép sát lại nên kẹp cứng sợi chỉ khi cây kim rút lên', 'Because the many tiny fibres of the cloth squeeze shut and clamp the thread in place') }
        ],
        answer: 1,
        reveal: q('Bên dưới tấm kim loại có giấu một cuộn chỉ thứ hai quấn trong cái suốt. Khi kim đưa chỉ trên xuống, một cái mỏ cong móc lấy nó và cho ôm quanh chỉ dưới, nên hai sợi giữ chặt nhau ngay trong vải.',
          'Hidden below the metal plate sits a second thread wound on a bobbin. As the needle pushes top thread down, a curved hook wraps it around the lower thread so both lock inside the cloth.')
      },
      explore: {
        intro: q('Máy mẫu 500 mũi mỗi phút, mỗi mũi 2 mm (nên mỗi phút may được 1 m) và 6 ca trò 1 đều là giả sử. Con chọn câu, đoán trước rồi mới thấy kết quả; mỗi câu chỉ tính lần đoán đầu.',
          'The 500 stitches/min × 2 mm model (1 m per minute) and all 6 cases in game 1 are supposed models. Pick a case, guess first, then see the result; only your first guess counts.'),
        widget: 'p8-sewing-machine/lab',
        tasks: [
          { id: 'p8mk-t1', auto: true, text: q('Mở Đường may dài hơn hay ngắn hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Longer seam or shorter? Get 4 cases right on the first guess.') },
          { id: 'p8mk-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8mk-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, đổi yếu tố nào làm đường may mỗi phút dài hơn, ngắn hơn hay vẫn 1 m?', 'Answer for yourself, then tick: in game 1, which changes make the 1-minute seam longer, shorter, or still 1 m?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao kim rút lên mà đường chỉ vẫn nằm chắc trong vải?', 'Why does the thread stay locked when the needle pulls up?'),
            items: [
              { svg: figEye, alt: altEye,
                text: q('Kim khâu tay có lỗ ở đuôi, còn kim máy may có lỗ xỏ chỉ nằm ngay gần mũi nhọn.', 'Hand needles put the eye at the tail, whereas machine needles put the eye near the tip.') },
              { svg: figBobbin, alt: altBobbin,
                text: q('Dưới tấm kim loại có suốt chỉ thứ hai; mỏ cong móc chỉ trên cho hai sợi ôm giữ nhau.', 'A second bobbin thread hides underneath; a curved hook lets both threads loop and hold each other.') },
              { svg: figFeed, alt: altFeed,
                text: q('Chân vịt đè vải nằm yên, còn hàng răng bên dưới nhích vải đi một đoạn sau mỗi mũi.', 'The presser foot holds cloth steady while feed dogs beneath nudge the fabric forward each stitch.') },
              { svg: figDrive, alt: altDrive,
                text: q('Bàn đạp hay động cơ làm trục quay tròn; tay quay và thanh nối đổi thành chuyển động lên xuống.', 'A pedal or motor turns a shaft; a crank and link turn rotational motion into up-and-down travel.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Kim máy may chui hẳn qua vải như khâu tay? Không: đuôi kim luôn gắn chặt vào trục máy ở phía trên.', 'Does the needle pass all the way through cloth? No: its top end stays clamped to the machine above.') },
          { type: 'callout', kind: 'myth', text: q('Máy may chỉ dùng một sợi chỉ trên? Không: bên dưới còn có sợi chỉ thứ hai quấn trong cái suốt.', 'Does a sewing machine use just one thread? No: a second thread sits wound on a bobbin underneath.') },
          {
            type: 'check',
            question: mc('p8mk-c1', 'explain',
              q('Giả sử bà may vải jean dày bằng cây kim cũ đã mòn, mũi tròn vo; máy kêu bụp bụp, kim khó xuyên dù bà đạp mạnh như mọi ngày. Vì sao?',
                'Suppose grandmother sews thick denim with a worn needle whose tip is blunt; the machine thumps and barely pierces despite the same pedal push. Why?'),
              [
                [q('Vì cây kim cũ mòn ngắn hẳn đi vài xăng-ti-mét nên không còn chạm tới vải', 'Because the worn needle shrank by several centimetres and can no longer reach the fabric'),
                  q('Đề nói máy kêu bụp bụp, tức là kim có chạm tới vải không? Vậy kim này khác kim mới ở chỗ nào?', 'The machine thuds, so does the needle reach the cloth? Then how is it different from a new one?')],
                [q('Vì mũi mòn làm diện tích chạm vải rộng ra, cùng lực đó nên áp suất lên vải nhỏ đi', 'Because a blunt tip widens the pressed area, so the same force gives much smaller pressure'),
                  q('Cùng lực ép nhưng diện tích bị ép ở mũi tròn lớn hơn mũi nhọn nhiều, nên áp suất giảm mạnh và khó đâm xuyên.', 'With the same force, a wider blunt tip gives a much lower pressure, making it hard to pierce thick denim.'), true],
                [q('Vì kim cũ dùng lâu bị nhiễm từ nên hít chặt lấy vải jean làm vải không nhúc nhích được', 'Because an old steel needle turns magnetic and sticks tightly onto cotton denim fabric'),
                  q('Vải jean làm từ sợi bông. Nam châm có hút được sợi bông không?', 'Denim is made of cotton. Can a magnet pull on cotton?')],
                [q('Vì mũi kim tròn làm sợi chỉ trên bị tuột khỏi lỗ kim nên máy tự động giảm lực đâm xuống', 'Because a blunt tip lets the thread slip out, making the machine automatically reduce its push'),
                  q('Đề cho biết bà vẫn đạp mạnh y như mọi ngày. Cùng lực đó, mũi tròn khác mũi nhọn ở chỗ nào?', 'Grandmother pushed just as hard as usual. With equal force, how does a blunt tip differ from a sharp one?')]
              ],
              q('Khi mũi kim mòn tròn vo, diện tích bị ép lên mặt vải rộng ra nhiều. Với cùng một áp lực, diện tích tăng khiến áp suất giảm mạnh nên kim khó đâm xuyên vải jean dày.',
                'A blunt tip presses over a much wider area of cloth. For the same pressing force, a larger area sharply lowers the pressure, so the needle struggles to pierce thick denim.'),
              { svg: figC1, alt: q('Cây kim xám có đầu mòn tròn ép lên tấm vải jean xanh dày, cạnh ô dấu hỏi.', 'A grey needle with a rounded blunt tip pressing onto thick blue denim, beside a question mark.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật trên máy may gia đình', 'Two real numbers on a home sewing machine'),
            items: [
              { svg: figRealNum, alt: q('Hai thẻ số đo thật: máy may gia đình nhanh nhất 900 mũi mỗi phút; kim số 80 có thân dày 0,8 mm.', 'Two real measurement tiles: home machines reach 900 stitches/min; a size 80 needle has a 0.8 mm shaft.'),
                text: q('Máy may gia đình nhanh nhất 900 mũi mỗi phút, tức 15 mũi chỉ trong một giây.', 'Home sewing machines reach 900 stitches per minute—that is 15 stitches in a single second.') },
              { svg: figEye, alt: altEye,
                text: q('Số in trên kim bằng 100 lần đường kính thân kim (mm): kim số 80 có thân dày 0,8 mm.', 'The needle number is 100 times its shaft width in mm: a size 80 needle is 0.8 mm thick.') }
            ]
          },
          {
            type: 'check',
            question: mc('p8mk-c2', 'real-world',
              q('Giả sử nhóm con muốn biết để hàng răng đẩy vải thì các mũi có đều hơn kéo vải bằng tay không. Cách thử nào chắc nhất?',
                'Suppose your group wants to test if feed dogs make stitches more even than pulling cloth by hand. Which test is most reliable?'),
              [
                [q('Giữ nguyên máy, vải, chỉ; may 5 đường răng đẩy và 5 đường kéo tay, đo đều 20 mũi mỗi đường', 'Keep machine, cloth and thread fixed; sew 5 feed-dog and 5 hand seams, measuring 20 stitches'),
                  q('Giữ nguyên mọi điều kiện khác và đo đều 20 mũi trên mỗi trong 5 đường mỗi cách cho phép so công bằng độ đều của mũi.', 'Holding every other factor constant and measuring 20 stitches across 5 seams per method cleanly compares stitch evenness.'), true],
                [q('Nhìn đúng một đường kéo bằng tay thấy vài mũi hơi lệch nhau là ghi ngay kết luận chắc chắn', 'Glance at one hand-pulled seam with a few uneven stitches and write down a firm conclusion at once'),
                  q('Chỉ coi một đường kéo tay mà chưa so với đường răng đẩy trên nhiều lần thử thì đã đủ chắc chưa?', 'Can one seam without comparing multiple seams from both methods prove a reliable conclusion?')],
                [q('Cho đường răng đẩy may trên vải bông cứng, còn đường kéo bằng tay thì may trên vải thun co giãn', 'Sew the feed-dog seams on stiff cotton and sew the hand-pulled seams on stretchy knit fabric'),
                  q('Vải thun co giãn khác hẳn vải bông cứng. Mũi lệch hơn là do kéo tay hay do đổi loại vải?', 'Stretchy fabric behaves differently from stiff cotton. Could you tell if hand-pulling or fabric caused the difference?')],
                [q('Hỏi một cô thợ may gần nhà xem cô thích dùng hàng răng đẩy hay thích tự kéo vải bằng tay hơn', 'Ask a nearby tailor whether she prefers using the feed dogs or pulling fabric through by hand'),
                  q('Sở thích của một người có thay cho việc tự đo trực tiếp độ dài các mũi may trên hai nhóm đường không?', 'Does one person’s preference replace directly measuring stitch lengths across both sets of seams?')]
              ],
              q('Cách chắc nhất là dùng cùng máy, vải, chỉ và tốc độ; nhờ người lớn may 5 đường để hàng răng đẩy và 5 đường hạ răng kéo tay, rồi đo 20 mũi trên mỗi đường để so độ đều.',
                'The fairest test keeps machine, cloth, thread and speed fixed, has an adult sew 5 feed-dog seams and 5 hand-pulled seams, and measures 20 stitches per seam.'),
              { svg: figC2, alt: q('Hai mảnh vải: bên trái có hàng răng đẩy, bên phải ghi kéo tay; bên phải là ô dấu hỏi.', 'Two fabric strips labelled feed dogs on left and hand pull on right, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Trẻ không tự chạy máy; tay luôn để xa kim; thay kim hay xỏ chỉ thì người lớn tắt máy trước.', 'Children do not run the machine alone; keep fingers far from the needle; adults switch power off before threading or changing needles.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Khung tóm tắt: lỗ gần mũi kim, hai sợi ôm nhau dưới suốt, nhanh nhất 900 mũi/phút và kim số 80 dày 0,8 mm.', 'Summary map: eye near tip, two threads interlocking, 900 stitches/min top speed, size 80 equals 0.8 mm.') },
        keyPoints: [
          { svg: figEye, alt: altEye, text: q('Kim máy có lỗ gần mũi để đưa chỉ xuống dưới vải.', 'Machine needles place the eye near the tip to carry thread below.') },
          { svg: figBobbin, alt: altBobbin, text: q('Mỏ cong móc chỉ trên ôm lấy chỉ dưới trong suốt.', 'A curved hook loops top thread around the lower bobbin thread.') },
          { svg: figFeed, alt: altFeed, text: q('Chân vịt đè vải yên; hàng răng nhích vải đi từng mũi.', 'The presser foot holds cloth steady; feed dogs step it forward.') },
          { svg: figDrive, alt: altDrive, text: q('Tay quay và thanh nối đổi chuyển động quay thành lên xuống.', 'A crank and link turn rotational motion into up-and-down motion.') },
          { svg: figRealNum, alt: altEye, text: q('Nhanh nhất 900 mũi/phút; kim số 80 có thân dày 0,8 mm.', 'Top speed reaches 900 stitches/min; size 80 is 0.8 mm thick.') }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Nối với bài Áp suất: mũi kim nhỏ tạo áp suất rất lớn dù lực ép không lớn.', 'Links to Pressure: a tiny needle tip makes huge pressure even from a modest force.') },
          { lesson: 'p8-lever', note: q('Nối với bài Đòn bẩy: bàn đạp, tay quay và thanh nối truyền lực làm kim lên xuống.', 'Links to Levers: pedals, cranks and links pass forces to drive the needle up and down.') }
        ]
      },
      practice: {
        questions: [
          mc('p8mk-p1', 'connect',
            q('Nối bài Áp suất. Giả sử chân vịt ép vải lực 20 N trên 4 cm², còn mũi kim ép lực 2 N trên 0,01 cm². Cái nào gây áp suất lớn hơn, vì sao?',
              'Link to Pressure. Suppose the presser foot pushes with 20 N on 4 cm², while the needle tip pushes with 2 N on 0.01 cm². Which gives bigger pressure, and why?'),
            [
              [q('Chân vịt gây áp suất lớn hơn vì lực 20 N của chân vịt gấp 10 lần lực 2 N của kim', 'The presser foot gives bigger pressure because 20 N is 10 times bigger than 2 N'),
                q('Áp suất có chỉ phụ thuộc vào lực ép hay còn phải chia cho diện tích bị ép nữa?', 'Does pressure depend on force alone, or must you divide force by the pressed area too?')],
              [q('Hai bên gây áp suất bằng nhau vì chân vịt và cây kim cùng ép xuống trên một mảnh vải', 'Both create equal pressure because the foot and needle press onto the exact same cloth'),
                q('Hai bên ép lực khác nhau, trên hai diện tích cũng khác nhau. Con tính thử lực trên mỗi 1 cm² của từng bên xem?', 'The forces differ and so do the areas. Can you work out the force on each 1 cm² for both?')],
              [q('Mũi kim gây áp suất lớn hơn: 200 N/cm² so với 5 N/cm², do diện tích chạm nhỏ hơn rất nhiều', 'The needle tip gives bigger pressure: 200 N/cm² versus 5 N/cm², thanks to its tiny area'),
                q('Mũi kim ép lực nhỏ hơn (2 N) nhưng dồn vào diện tích cực nhỏ (0,01 cm²), nên áp suất đạt 200 N/cm², gấp 40 lần chân vịt.', 'Though the tip uses just 2 N, its tiny 0.01 cm² area gives 200 N/cm²—40 times the foot’s 5 N/cm².'), true],
              [q('Không so được vì chân vịt ép giữ vải nằm yên còn cây kim chỉ chạy lên xuống trong không khí', 'They cannot be compared because the foot rests still while the needle moves up and down'),
                q('Ngay lúc mũi kim chạm vải, đề đã cho rõ cả lực ép và diện tích bị ép của hai bộ phận rồi nhé?', 'At the moment of contact, both force and pressed area are given for each part—try dividing them?')]
            ],
            q('Áp suất của chân vịt là 20 : 4 = 5 N/cm², còn áp suất ở mũi kim là 2 : 0,01 = 200 N/cm². Mũi kim có lực nhỏ hơn nhưng diện tích bị ép nhỏ hơn rất nhiều nên áp suất lớn hơn.',
              'The foot gives 20 / 4 = 5 N/cm², while the needle tip gives 2 / 0.01 = 200 N/cm². Despite a smaller force, the tip’s tiny area creates much higher pressure.'),
            { svg: figP1, alt: q('Chân vịt ghi 20 N và mũi kim ghi 2 N cùng ép xuống hai lớp vải vàng nhạt, cạnh ô dấu hỏi.', 'A presser foot labelled 20 N and a needle tip labelled 2 N pressing two yellow cloth strips, beside a question mark.') }),
          mc('p8mk-p2', 'find-error',
            q('Giả sử khi chỉnh máy, bạn Tín nói: “Vặn cho chỉ trên thật căng, càng căng thì đường may càng chắc.” Bạn Tín nhầm ở đâu?',
              'Suppose while adjusting a machine, Tin says: “Tighten the top thread as hard as possible—the tighter it is, the stronger the seam.” Where is Tin wrong?'),
            [
              [q('Chỉ trên căng thì kim đâm xuống yếu đi, nên đường may chỉ ăn vô lớp vải trên', 'A tight top thread weakens the needle, so stitches only catch the upper cloth layer'),
                q('Cái vặn độ căng chỉ nằm trên đường đi của sợi chỉ. Nó có chạm tới cây kim hay trục máy không?', 'The tension dial only sits on the thread’s path. Does it touch the needle or the shaft?')],
              [q('Chỉ trên căng thì vải bị đẩy đi nhanh hơn, nên các mũi may thưa ra và mau sứt', 'A tight top thread makes cloth feed faster, so stitches spread out and soon give way'),
                q('Vải đi nhanh hay chậm là nhờ bộ phận nào nằm dưới vải? Bộ phận đó có dính với sợi chỉ trên không?', 'Which part under the cloth sets how far it moves? Is that part joined to the top thread?')],
              [q('Chỉ trên phải thật lỏng mới đúng, vì sợi chỉ càng chùng thì càng khó bị kéo đứt', 'The top thread should be very loose, since a slack thread is much harder to snap'),
                q('Chỉ trên lỏng quá thì mặt dưới vải sẽ có những vòng chỉ thừa. Đường may như vậy có chặt không?', 'A very loose top thread leaves spare loops under the cloth. Would that seam be tight?')],
              [q('Chỉ trên quá căng làm nhăn vải và dễ đứt chỉ; hai sợi phải căng đều để chỗ móc nằm giữa vải', 'Too tight puckers cloth and snaps thread; both threads must match to lock inside'),
                q('Khi hai sợi căng vừa bằng nhau, chỗ móc mới nằm gọn giữa vải; kéo chỉ trên quá căng chỉ làm nhăn vải và dễ đứt chỉ.', 'Matched tension hides the lock neatly inside the cloth; excessive top tension puckers fabric and breaks the thread.'), true]
            ],
            q('Đường may chắc khi chỉ trên và chỉ dưới căng vừa bằng nhau để chỗ móc nằm gọn trong lòng vải. Vặn chỉ trên căng quá sẽ kéo chỗ móc lên mặt trên, làm vải nhăn và chỉ dễ đứt.',
              'A strong seam needs balanced top and bottom tension so the lock sits inside the fabric. Over-tight top thread pulls the lock to the top, puckers the cloth and breaks easily.'),
            { svg: figP2, alt: q('Sợi chỉ đỏ phía trên kéo căng làm nhăn hai lớp vải vàng nhạt phía trên sợi chỉ xanh dương, cạnh ô dấu hỏi.', 'A tight red top thread puckering two yellow cloth strips above a blue lower thread, beside a question mark.') }),
          mc('p8mk-p3', 'what-if',
            q('Giả sử đang may thì cuộn chỉ dưới hết sạch mà bà không để ý, máy vẫn chạy tiếp. Đoạn may sau đó ra sao, vì sao?',
              'Suppose the bottom bobbin thread runs completely empty mid-seam without grandmother noticing, and the machine keeps running. What happens next, and why?'),
            [
              [q('Vẫn thành đường may chắc y như cũ vì sợi chỉ trên tự thắt nút lại với nhau sau mỗi mũi', 'It still forms a tight seam because the top thread ties knots with itself on every stitch'),
                q('Con nhớ lại: kim đi xuống rồi đi lên ở mấy cái lỗ? Vậy thứ gì giữ sợi chỉ lại?', 'Think back: does the needle go down and up through one hole or two? So what holds the thread?')],
              [q('Có lỗ kim nhưng không thành mũi, kéo nhẹ là chỉ trên tuột ra vì không còn chỉ dưới để ôm', 'Needle holes appear with no stitches; a light tug pulls top thread out since nothing locks it'),
                q('Không còn sợi chỉ dưới để mỏ móc cho hai sợi ôm nhau, nên chỉ trên tuột hẳn khỏi các lỗ kim khi kéo nhẹ.', 'With no bobbin thread to wrap around, the top thread cannot lock and pulls straight out of the needle holes.'), true],
              [q('Hai lớp vải bị ép dính chặt vào nhau nhờ sức nặng của chân vịt dù không còn sợi chỉ nào', 'The two cloth layers fuse together under the presser foot even without any thread left'),
                q('Chân vịt chỉ đè vải nằm yên khi may chứ có dán dính hai lớp vải lại được không?', 'The presser foot only holds fabric flat while sewing—can it glue two layers of cloth together?')],
              [q('Cây kim lập tức đứng yên không đâm xuống nữa ngay khoảnh khắc sợi chỉ dưới vừa hết sạch', 'The needle stops plunging immediately the instant the last bit of bottom thread runs out'),
                q('Đề nói máy vẫn chạy tiếp. Cây kim có biết cuộn chỉ dưới còn hay hết không?', 'The machine keeps running. Can the needle tell whether the lower thread has run out?')]
            ],
            q('Đoạn vải đó chỉ có hàng lỗ kim mà không tạo thành mũi may; kéo nhẹ sợi chỉ trên là tuột hết ra, vì không còn sợi chỉ dưới cho nó ôm giữ lại.',
              'That section only gets a row of needle holes with no locked stitches; gently pulling the top thread slips it right out because no lower thread remains to catch it.'),
            { svg: figP3, alt: q('Kim đưa chỉ đỏ qua vải nhưng cái suốt tròn bên dưới trống rỗng không còn chỉ xanh, cạnh ô dấu hỏi.', 'A needle pushing red thread through fabric above an empty white bobbin with no blue thread, beside a question mark.') }),
          {
            id: 'p8mk-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử máy chạy đều 600 mũi mỗi phút, mỗi mũi dài 2,5 mm. May một đường dài 3 m mất bao nhiêu giây?',
              'Suppose a machine runs steadily at 600 stitches per minute with 2.5 mm stitches. How many seconds does a 3 m seam take?'),
            figure: { svg: figP4, alt: q('Ba ô dữ kiện giả sử: 600 mũi/phút, 2,5 mm mỗi mũi, dài 3 m và ô dấu hỏi số giây.', 'Three supposed tiles: 600/min, 2.5 mm per stitch, 3 m long, plus a question mark box for seconds.') },
            answer: 120, tolerance: 0, unit: q('giây', 'seconds'),
            commonErrors: [
              { value: 2, feedback: q('Con tính đúng thời gian theo phút rồi. Đề hỏi mất bao nhiêu giây nhé?', 'You found the right time in minutes. How many seconds does the question ask for?') },
              { value: 1200, feedback: q('Đó mới là tổng số mũi may cho cả đoạn 3 m. Với 600 mũi mỗi phút thì mất bao nhiêu giây?', 'That is the total number of stitches in 3 m. At 600 stitches per minute, how many seconds is that?') },
              { value: 12, feedback: q('Con đổi 3 m ra mi-li-mét thử lại nhé: 1 m bằng 1 000 mm chứ không phải 100 mm đâu?', 'Check converting 3 m to millimetres: 1 m equals 1 000 mm, not 100 mm?') }
            ],
            wrongFeedback: q('Cả đường may có bao nhiêu mũi? Máy làm chừng đó mũi trong bao lâu?', 'How many stitches does the whole seam need? How long does the machine take to make them?'),
            hint: q('Mỗi mét có 1 000 mm; biết tổng số mũi và 600 mũi mỗi phút, con tính ra phút rồi đổi sang giây?', 'Each metre has 1 000 mm; from total stitches and 600 stitches per minute, find minutes then seconds?'),
            explain: q('Đổi 3 m = 3 000 mm. Số mũi cần may là 3 000 : 2,5 = 1 200 mũi. Thời gian may là 1 200 : 600 = 2 phút = 120 giây.',
              'Convert 3 m = 3 000 mm. Stitches needed: 3 000 / 2.5 = 1 200 stitches. Time taken: 1 200 / 600 = 2 minutes = 120 seconds.')
          },
          {
            id: 'p8mk-p5', type: 'order', kind: 'explain',
            prompt: q('Con xếp năm chặng của một mũi may theo đúng thứ tự từ lúc kim bắt đầu đâm xuống tới khi mũi siết chặt.',
              'Put these five stages of one machine stitch in the right order, from the needle plunging to the stitch tightening.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Kim đâm qua vải, mang chỉ trên xuống', 'The needle pierces the cloth, bringing top thread down') },
              { text: q('Kim nhích lên một chút, chỉ phồng thành cái vòng nhỏ', 'The needle rises slightly so thread bulges into a small loop') },
              { text: q('Mỏ cong móc lấy cái vòng', 'The curved hook catches that loop') },
              { text: q('Vòng chỉ trên trùm qua cuộn chỉ dưới', 'The top thread loop wraps around the lower bobbin') },
              { text: q('Chỉ trên được giật lên, mũi may siết chặt', 'Top thread pulls back up, tightening the stitch') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Kim đâm xuống mang chỉ trên qua vải, nhích lên tạo vòng nhỏ, mỏ cong móc lấy vòng rồi trùm qua cuộn chỉ dưới, sau cùng chỉ trên giật lên siết chặt mũi may.',
              'The needle carries top thread down, rises slightly to form a loop, the hook catches and wraps it around the bobbin, and pulling top thread up tightens the stitch.')
          },
          mc('p8mk-p6', 'real-world',
            q('Bảng bốn cách chỉnh máy giả sử (thân kim 0,7 tới 1,1 mm, mũi dài 2 tới 3,5 mm). May jean dày cần thân kim ít nhất 1 mm và mũi ít nhất 3 mm. Chọn cách nào?',
              'The table shows four supposed settings (needle 0.7 to 1.1 mm, stitch 2 to 3.5 mm). Thick denim needs a needle at least 1 mm and stitch at least 3 mm. Which fits?'),
            [
              [q('Cách A, vì độ dài mũi đạt 3,5 mm rất phù hợp cho lớp vải dày', 'Mode A, because the 3.5 mm stitch length suits thick denim well'),
                q('Cách A đạt độ dài mũi rồi. Còn cột thân kim của cách A thì sao?', 'Mode A’s stitch is long enough. What about its needle column?')],
              [q('Cách B, vì thân kim dày nhất bảng tới 1,1 mm nên rất cứng cáp', 'Mode B, because 1.1 mm is the thickest, sturdiest needle in the table'),
                q('Cách B đạt thân kim rồi. Còn cột độ dài mũi của cách B thì sao?', 'Mode B’s needle is thick enough. What about its stitch column?')],
              [q('Cách C, vì thân kim 1 mm và mũi 3,5 mm đạt cả hai mức yêu cầu', 'Mode C, because a 1 mm needle and 3.5 mm stitch meet both limits'),
                q('Cách C đạt cả hai điều kiện: thân kim 1 mm và mũi dài 3,5 mm.', 'Mode C meets both limits: a 1 mm needle and a 3.5 mm stitch.'), true],
              [q('Cách D, vì thân kim 0,8 mm và độ dài mũi 2,5 mm nằm ở mức vừa', 'Mode D, because a 0.8 mm needle and 2.5 mm stitch sit in the middle'),
                q('Con so cả hai cột của cách D với hai điều kiện của đề. Có cột nào đạt không?', 'Check both columns for Mode D against the two limits. Does either one pass?')]
            ],
            q('Cần thân kim ít nhất 1 mm và mũi ít nhất 3 mm. Cách A kim quá mảnh (0,7 mm), cách B mũi quá ngắn (2 mm), cách D thiếu cả hai; chỉ cách C (1 mm; 3,5 mm) đạt đủ.', 'You need a needle of at least 1 mm and a stitch of at least 3 mm. Mode A’s needle is too thin (0.7 mm), Mode B’s stitch is too short (2 mm), Mode D misses both; only Mode C (1 mm; 3.5 mm) fits.'),
            { svg: figP6, alt: q('Bảng bốn cách chỉnh máy giả sử: A 0,7 mm, 3,5 mm; B 1,1 mm, 2 mm; C 1 mm, 3,5 mm; D 0,8 mm, 2,5 mm.', 'Table of four supposed settings: A 0.7 mm, 3.5 mm; B 1.1 mm, 2 mm; C 1 mm, 3.5 mm; D 0.8 mm, 2.5 mm.') })
        ]
      },
      apply: {
        intro: q('Ba tình huống giả sử về máy bỏ mũi, so độ bền đường may theo độ dài mũi, và giữ an toàn khi em nhỏ lại gần máy đang chạy.',
          'Three supposed cases on skipped stitches, comparing seam strength by stitch length, and keeping a sibling safe near a running machine.'),
        questions: [
          mc('p8mk-a1', 'real-world',
            q('Giả sử tiệm có hai máy cùng loại, vải, chỉ; máy trái cứ vài mũi lại bỏ một mũi, máy phải thì không; soi thấy kim máy trái hơi cong. Nghi gì, kiểm sao?',
              'Suppose two identical machines sew the same cloth and thread; left skips stitches while right does not; left’s needle looks slightly bent. Suspect and test?'),
            [
              [q('Nghi kim cong làm mỏ móc hụt vòng chỉ; tắt máy, thay kim thẳng cùng số rồi may 5 đường kiểm lại', 'Suspect bent needle misses the hook; switch off, fit a straight needle and retest 5 seams'),
                q('Kim lệch vị trí khiến mỏ cong dễ móc hụt vòng chỉ; thay đúng cây kim thẳng cùng số, giữ nguyên mọi thứ khác và so lại 5 đường sẽ kiểm chứng rõ.', 'A bent needle shifts the loop away from the hook; swapping only to a straight same-size needle across 5 seams tests this cleanly.'), true],
              [q('Nghi máy trái bị thiếu dầu bôi trơn ở bàn đạp; tra thêm dầu vào bàn đạp rồi đạp nhanh hơn xem sao', 'Suspect the left pedal lacks oil; oil the foot pedal and press much faster to see if skips stop'),
                q('Hai máy đều may chạy bình thường khi đạp. Đề nêu điểm khác nào giữa hai máy?', 'Both machines run when pedalled. What one difference between them does the question give?')],
              [q('Nghi cuộn chỉ trên của máy trái đổi màu bị trơn; thay vải mỏng khác rồi may thử đúng một đoạn ngắn', 'Suspect the left top thread is slippery; switch to thinner fabric and test just one short line'),
                q('Hai máy dùng cùng vải và cùng chỉ, chỉ khác cây kim hơi cong. Đổi sang vải khác thì còn so công bằng được không?', 'Both machines used the same cloth and thread; only the needle is bent. Changing fabric ruins a fair check!')],
              [q('Nghi hàng răng đẩy vải bên máy trái đẩy quá nhanh; dùng tay kéo mạnh vải sang bên máy phải cho đều', 'Suspect the left feed dogs push too fast; yank the fabric hard by hand to match the right machine'),
                q('Bỏ mũi thì vải đi sai hay chỉ không được móc? Con nhìn lại điểm khác nhau giữa hai máy nhé?', 'Is a skipped stitch a cloth problem or a thread not being caught? What differs between the machines?')]
            ],
            q('Kim hơi cong làm vòng chỉ lệch chỗ nên mỏ cong móc hụt, gây bỏ mũi. Thợ tắt máy, thay cây kim thẳng cùng số, giữ nguyên mọi thứ khác, may lại 5 đường như cũ rồi đếm số mũi bỏ so với máy phải.',
              'A bent needle shifts the thread loop so the hook misses it and skips stitches. Switch off, fit a straight needle of the same size keeping all else fixed, sew 5 seams and compare skipped stitches with the right machine.'),
            { svg: figA1, alt: q('Hai máy cạnh nhau: bên trái có cây kim hơi cong, bên phải kim thẳng đứng; ô dấu hỏi bên phải.', 'Two machines side by side: left shows a slightly bent needle, right a straight needle; question mark box on right.') }),
          mc('p8mk-a2', 'real-world',
            q('Giả sử nhóm con muốn biết trên đường may dài 18 cm, mũi 2 mm hay 4 mm thì chắc hơn. Cách so nào công bằng nhất?',
              'Suppose your group tests whether 2 mm or 4 mm stitches make a stronger 18 cm seam. Which comparison is fairest?'),
            [
              [q('May mũi 2 mm bằng chỉ dày trên vải jean, còn mũi 4 mm may bằng chỉ mảnh trên vải mỏng rồi kéo thử', 'Sew 2 mm stitches with thick thread on denim, and 4 mm with thin thread on light cloth, then pull'),
                q('Vừa đổi cỡ mũi vừa đổi luôn cả vải lẫn chỉ rồi. Đường may chắc hơn là do cỡ mũi hay do chỉ dày hơn?', 'You changed cloth and thread alongside stitch length. How could you tell which change made the seam stronger?')],
              [q('May mỗi loại đúng một mảnh nhỏ rồi nhờ hai bạn khác nhau dùng tay giật mạnh xem mảnh nào bung trước', 'Sew just one strip of each type and ask two different friends to yank them by hand to see which opens'),
                q('Sức giật của hai bạn khác nhau và mỗi loại chỉ thử một mảnh thì kết quả có công bằng và chắc chắn không?', 'Two friends pull with different forces, and one strip per type is too small—how can you measure pulling force fairly?')],
              [q('May đường mũi 2 mm dài 20 cm, còn đường mũi 4 mm chỉ dài 8 cm rồi treo cùng một chai nước lên cả hai', 'Sew a 20 cm seam at 2 mm and an 8 cm seam at 4 mm, then hang the same bottle from both'),
                q('Độ dài hai đường may khác xa nhau rồi. Muốn so riêng tác dụng của cỡ mũi thì độ dài đường may phải ra sao?', 'The seam lengths differ wildly. To isolate stitch length, shouldn’t both seam lengths be identical?')],
              [q('Cùng vải, chỉ, dài 18 cm, chỉ khác cỡ mũi; thử 5 miếng mỗi loại, treo thêm chai nước tới khi hở', 'Same cloth, thread and 18 cm length, only stitch differs; test 5 strips each, adding water weight'),
                q('Giữ cố định vải, chỉ và độ dài đường may trên 5 miếng mỗi loại rồi tăng dần lực kéo bằng chai nước cho phép so công bằng.', 'Holding cloth, thread and seam length fixed across 5 strips per type while gradually adding load cleanly compares seam strength.'), true]
            ],
            q('Để so công bằng, dùng cùng loại vải, cùng chỉ và đường may dài bằng nhau, chỉ khác độ dài mũi (2 mm và 4 mm); làm 5 miếng mỗi loại, treo chai nước thêm dần tới khi đường may hở.',
              'For a fair test, keep fabric, thread and seam length identical, varying only stitch length (2 mm vs 4 mm); test 5 strips each, adding water bottles gradually until the seam opens.'),
            { svg: figA2, alt: q('Hai mảnh vải: bên trái ghi 2 mm với nét chỉ ngắn dày, bên phải ghi 4 mm với nét chỉ dài thưa; ô dấu hỏi bên phải.', 'Two fabric strips: left labelled 2 mm with short stitches, right labelled 4 mm with long stitches; question mark box on right.') }),
          {
            id: 'p8mk-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ thấy vải chạy chậm, thò tay sát cây kim đang chạy để đẩy giúp bà. Con làm gì và nói gì với em?',
              'Your younger sibling sees cloth moving slowly and reaches right beside the moving needle to push it for grandmother. What do you do and say?'),
            figure: { svg: figA3, alt: q('Khung trung tính màu xám vẽ mũi kim trên tấm vải và bàn tay đang đưa sát lại, cạnh ô dấu hỏi màu đỏ.', 'A neutral grey frame showing a needle over fabric with a hand reaching close beside a red question mark.') },
            points: [
              q('Kêu bà ngưng máy ngay và kéo tay em ra xa cây kim.', 'Call grandmother to stop the machine and pull your sibling’s hand away.'),
              q('Giải thích kim lên xuống rất mau, mắt nhìn không kịp nên rất nguy hiểm.', 'Explain the needle moves too fast for the eye, so fingers can easily get hurt.'),
              q('Nói hàng răng tự đẩy vải; muốn phụ thì xếp vải, lượm chỉ khi máy đã tắt.', 'Say feed dogs move cloth; help by folding cloth or picking threads once switched off.')
            ],
            model: q('Con kêu bà ngưng máy ngay rồi kéo tay em ra xa. Con nói với em: cây kim lên xuống nhanh lắm, mắt nhìn không kịp đâu, đụng vào rất nguy hiểm; bên dưới có hàng răng tự đẩy vải rồi nên không cần đẩy giúp. Em muốn phụ bà thì đợi máy tắt rồi xếp vải hay lượm chỉ nhé.',
              'I call grandmother to stop and pull my sibling’s hand back. I explain the needle moves too fast for eyes to follow and can hurt fingers, and feed dogs already move the cloth. If you want to help, wait until the machine is off to fold cloth or pick up threads.'),
            explain: q('Cần đủ ba ý: kêu bà ngưng máy và kéo tay em ra; giải thích kim chạy rất mau, mắt không kịp thấy và hàng răng đã tự đẩy vải; gợi ý việc phụ an toàn như xếp vải, lượm chỉ khi máy đã tắt.',
              'Cover three points: stop the machine and pull the hand back, explain the needle is too fast and feed dogs move the cloth, and suggest safe tasks once powered off.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không cần máy may, không cần kim): lấy hai sợi dây giày hai màu và miếng bìa người lớn đã đục sẵn 6 lỗ thẳng hàng; đẩy vòng dây đỏ qua từng lỗ, luồn dây xanh qua các vòng ở mặt sau, kéo vừa tay; rồi rút dây xanh ra và kéo thử dây đỏ; kẻ bảng hai cột "có dây xanh" và "không có dây xanh"; viết 2 câu nói con thấy gì.',
          'At-home task (no machine, no needle): take two differently coloured shoelaces and a cardboard strip with 6 holes pre-punched by an adult; push a red loop through each hole, thread the blue lace through the back loops and snug gently; then pull the blue lace out and tug the red lace; make a two-column table "with blue lace" and "without blue lace"; write 2 sentences on what you saw.')
      },
      review: {
        cards: [
          { id: 'p8mk-r1', front: q('Lỗ xỏ chỉ của kim máy may nằm ở đâu, khác gì với kim khâu tay?', 'Where is the eye on a sewing-machine needle compared with a hand needle?'),
            back: q('Kim khâu tay có lỗ ở đuôi, còn kim máy may có lỗ ngay gần mũi nhọn để đưa chỉ xuống dưới vải mà không cần chui hẳn qua.', 'Hand needles have the eye at the tail; machine needles put it near the tip to push thread under cloth without passing through.') },
          { id: 'p8mk-r2', front: q('Vì sao kim rút lên ngay lỗ cũ mà sợi chỉ vẫn nằm chắc trong vải?', 'Why does the thread stay locked in cloth when the needle pulls straight back up?'),
            back: q('Bên dưới có cuộn chỉ thứ hai trong suốt; mỏ cong móc lấy chỉ trên và cho nó ôm quanh chỉ dưới để hai sợi giữ chặt nhau.', 'A second thread sits in a bobbin below; a curved hook wraps top thread around the lower thread so both lock together.') },
          { id: 'p8mk-r3', front: q('Chân vịt và hàng răng cưa bên dưới làm nhiệm vụ gì khi máy chạy?', 'What jobs do the presser foot and feed dogs do while sewing?'),
            back: q('Chân vịt đè vải nằm yên sát mặt bàn máy, còn hàng răng bên dưới nhích vải đi một đoạn sau mỗi mũi may.', 'The presser foot holds fabric flat against the plate while feed dogs beneath nudge the cloth forward after each stitch.') },
          { id: 'p8mk-r4', front: q('Số in trên kim máy may cho biết điều gì và tốc độ máy gia đình nhanh tới mức nào?', 'What does the number on a needle mean, and how fast can a home machine sew?'),
            back: q('Số in trên kim bằng 100 lần đường kính thân kim (mm), nên kim số 80 dày 0,8 mm; máy gia đình nhanh nhất khoảng 900 mũi mỗi phút.', 'The needle number is 100 times its shaft diameter in mm (size 80 is 0.8 mm); home machines reach about 900 stitches per minute.') },
          { id: 'p8mk-r5', front: q('Cần nhớ quy tắc an toàn nào khi ở gần máy may?', 'What safety rules matter around a sewing machine?'),
            back: q('Trẻ không tự chạy máy, luôn giữ tay xa cây kim đang chạy; khi thay kim hay xỏ chỉ thì người lớn phải tắt máy trước.', 'Children never run the machine alone and keep hands far from the needle; adults always switch power off before changing needles or threading.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

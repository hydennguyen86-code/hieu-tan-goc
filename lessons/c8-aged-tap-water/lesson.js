/* Lesson: c8-aged-tap-water — Nước máy nuôi cá: sao phải để qua đêm? /
 * Tap water for fish: why let it stand overnight?
 * Bài mở rộng phần Dung dịch và Tốc độ phản ứng (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-nq-why: c8nq-c1 c8nq-p1 c8nq-p2 c8nq-p3 c8nq-a1
 * - c8-nq-act: c8nq-c2 c8nq-p4 c8nq-p5 c8nq-p6 c8nq-a2 c8nq-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * liên kết web đầy đủ nằm trong PROMPT-NC-NEON-KHTN8-169.md):
 * - QCVN 01-1:2018/BYT [trích]: chlorine dư tự do trong nước sạch sinh hoạt từ 0,2 tới 1,0 mg/L.
 * - Merck Veterinary Manual [trích]: chlorine và chloramine hại cá từ mức 0,02 mg/L;
 *   phải thử cả chlorine tự do lẫn chlorine tổng; nước nuôi cá không được còn chlorine.
 * - PMC4433738 [trích]: nước có 0,2 tới 0,8 mg/L, sau 24 giờ để trong phòng giảm 62%,
 *   để tủ lạnh giảm 51%, vì trong phòng ấm hơn và sáng hơn; bình không nắp mất mau hơn.
 * - Thử nghiệm của AJ deLange [trích]: để yên khoảng 27 giờ chlorine còn một nửa,
 *   chloramine khoảng 83 giờ; bơm đảo nước thì chlorine khoảng 4,5 giờ còn một nửa; thay đổi nhiều theo nguồn nước.
 * - Texas A&M AgriLife [trích]: sục khí tốt có thể rút còn khoảng 24 giờ; chloramine phải dùng thuốc khử.
 * - Thủy Sinh Kiệt Artemia (YouTube, id c-uRoPdNcto) [xem, tiếng Việt]
 * - Big Als Pets (YouTube, id VyrzjxMaArA) [xem, tiếng Anh]
 *
 * Quy ước số liệu & lưu ý: không nói chắc "một đêm là đủ" vì thời gian tuỳ nguồn nước, thùng và cách để;
 * không nhắc tên hay khuyên mua sản phẩm thương mại; mọi số liệu trong câu hỏi (trừ số đo thật ở p1)
 * và Phòng thử đều ghi rõ giả sử. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    BUCKET = '#cbd5e1', BUCKET_ST = '#475569',
    WATER = '#bae6fd', WATER_ST = '#0284c7',
    CL = '#86efac', CL_ST = '#15803d',
    FISH = '#f97316', FISH_ST = '#c2410c',
    PINK_DARK = '#ec4899', PINK_PALE = '#fce7f3';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg\/L|mg|lít|giờ|°C|câu|ngày|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mg\/L|mg|L|h|°C|sentences?|days?|times?)(?![a-z])/g, '$1\u00a0$2');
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

  function clDot(cx, cy) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="3.6" fill="' + CL + '" stroke="' + CL_ST + '" stroke-width="1.2"/>';
  }
  function fish(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="6" fill="' + FISH + '" stroke="' + FISH_ST + '" stroke-width="1.2"/>' +
      '<polygon points="' + (cx - 10) + ',' + cy + ' ' + (cx - 18) + ',' + (cy - 5) + ' ' + (cx - 18) + ',' + (cy + 5) + '" fill="' + FISH + '" stroke="' + FISH_ST + '" stroke-width="1.1"/>';
  }
  function bucket(cx, yTop, topW, botW, h, opts) {
    var o = opts || {}, tx = cx - topW / 2, bx = cx - botW / 2, bot = yTop + h;
    var s = '<polygon points="' + tx + ',' + yTop + ' ' + (tx + topW) + ',' + yTop + ' ' + (bx + botW) + ',' + bot + ' ' + bx + ',' + bot + '" fill="' + BUCKET + '" stroke="' + BUCKET_ST + '" stroke-width="1.8"/>';
    var wy = yTop + Math.round(h * 0.22);
    s += '<polygon points="' + (tx + 5) + ',' + wy + ' ' + (tx + topW - 5) + ',' + wy + ' ' + (bx + botW - 4) + ',' + (bot - 3) + ' ' + (bx + 4) + ',' + (bot - 3) + '" fill="' + WATER + '" stroke="' + WATER_ST + '" stroke-width="1.1"/>';
    if (o.lid) s += rect(tx - 4, yTop - 8, topW + 8, 8, '#64748b', INK, 1.3, 3);
    if (o.dots === 'many') s += clDot(cx - 18, wy + 16) + clDot(cx, wy + 26) + clDot(cx + 18, wy + 16) + clDot(cx - 10, wy + 34) + clDot(cx + 12, wy + 34);
    else if (o.dots === 'few') s += clDot(cx, wy + 24);
    if (o.escape) s += '<path d="M' + (cx - 14) + ',' + (wy - 2) + ' Q' + (cx - 20) + ',' + (yTop - 12) + ' ' + (cx - 12) + ',' + (yTop - 22) +
      ' M' + (cx + 14) + ',' + (wy - 2) + ' Q' + (cx + 20) + ',' + (yTop - 12) + ' ' + (cx + 12) + ',' + (yTop - 22) + '" fill="none" stroke="' + CL_ST + '" stroke-width="2" stroke-dasharray="4,3"/>';
    if (o.bubbles) s += '<circle cx="' + (cx - 6) + '" cy="' + (wy + 28) + '" r="3" fill="#ffffff"/><circle cx="' + (cx + 6) + '" cy="' + (wy + 16) + '" r="3.5" fill="#ffffff"/>';
    return s;
  }
  function strip(x, y, dark) {
    return rect(x, y, 14, 42, '#ffffff', SLATE, 1.3, 3) +
      rect(x + 2, y + 28, 10, 10, dark ? PINK_DARK : PINK_PALE, SLATE, 1, 2);
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    bucket(112, 34, 114, 92, 76, { dots: 'many', escape: true }) +
    rect(218, 40, 154, 70, WATER, BUCKET_ST, 1.8, 6) +
    fish(272, 74) + fish(328, 68) +
    lab(200, 148, 'nước trong, sao phải chờ?', 'clear water—why wait first?', RED, 22) +
    same(200, 196, '?', RED, 26),
    220
  );

  var figEscape = card(
    bucket(106, 36, 116, 94, 72, { dots: 'many' }) +
    go(176, 72, 224, 72, AMBER, 3) +
    bucket(294, 36, 116, 94, 72, { dots: 'few', escape: true }) +
    lab(100, 148, 'mới: nhiều Cl', 'fresh: more', BLUE, 22) +
    lab(300, 148, 'mở: bay ra', 'open: escapes', GREEN, 22),
    186
  );

  var figFishGill = card(
    rect(28, 22, 166, 86, WATER, BUCKET_ST, 1.6, 8) +
    fish(112, 66) + clDot(78, 52) + clDot(144, 78) +
    rect(214, 22, 158, 86, '#f8fafc', SLATE, 1.5, 8) +
    strip(262, 44, true) + strip(308, 44, false) +
    lab(110, 148, 'mang cá mỏng', 'thin fish gills', RED, 22) +
    lab(294, 148, 'que thử màu', 'test strips', AMBER, 22),
    186
  );

  var figRealNum = card(
    lab(200, 26, 'Mức chlorine trong nước máy', 'Tap-water chlorine levels', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Quy chuẩn: 0,2–1,0 mg/L', 'Standard: 0.2–1.0 mg/L', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 154, 'Hại cá từ: 0,02 mg/L', 'Harms fish: 0.02 mg/L', AMBER, 22),
    208
  );

  var figSummary = card(
    bucket(106, 32, 108, 88, 68, { dots: 'few', escape: true }) +
    rect(224, 34, 148, 66, WATER, BUCKET_ST, 1.6, 6) + fish(296, 66) +
    path('M200,114 V224', '#cbd5e1', 2) +
    lab(98, 148, 'diệt khuẩn', 'safe pipes', BLUE, 22) +
    lab(302, 148, 'hại mang cá', 'harms gills', RED, 22) +
    lab(98, 198, 'mở: bay dần', 'open: drops', GREEN, 22) +
    lab(302, 198, 'thử bằng que', 'use a strip', AMBER, 22),
    236
  );

  var figC1 = card(
    bucket(106, 56, 152, 128, 52, { dots: 'few', escape: true }) +
    bucket(294, 24, 62, 56, 84, { dots: 'many', escape: true }) +
    lab(100, 142, 'thau rộng', 'wide tub', BLUE, 22) +
    lab(300, 142, 'can miệng nhỏ', 'narrow jug', AMBER, 22) +
    lab(200, 194, 'sao thau còn ít hơn hẳn?', 'why far less in tub?', RED, 22),
    228
  );

  var figC2 = card(
    bucket(106, 36, 114, 92, 72, { bubbles: true, escape: true }) +
    bucket(294, 36, 114, 92, 72, { escape: true }) +
    lab(106, 142, 'có sục khí', 'with air pump', BLUE, 22) +
    lab(294, 142, 'để yên', 'standing still', AMBER, 22) +
    lab(200, 194, 'cách kiểm nào chắc nhất?', 'which check is best?', RED, 22),
    228
  );

  var figP1 = card(
    bucket(106, 36, 110, 90, 70, { dots: 'few', escape: true }) +
    rect(226, 22, 136, 88, '#e0f2fe', WATER_ST, 1.8, 8) +
    bucket(294, 42, 86, 70, 58, { dots: 'many' }) +
    lab(100, 142, 'phòng: -62%', 'room: -62%', AMBER, 22) +
    lab(300, 142, 'tủ lạnh: -51%', 'fridge: -51%', BLUE, 22) +
    lab(200, 194, 'sao tủ lạnh mất chậm hơn?', 'why slower in fridge?', RED, 22),
    228
  );

  var figP2 = card(
    rect(12, 18, 376, 130, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Phơi bay hết chlorine rồi', 'Air out all chlorine and', INK, 22) +
    lab(200, 102, 'để dành cả tuần mà uống!', 'store a week to drink!', BLUE, 22) +
    lab(200, 184, 'Bạn Ngân sai ở đâu?', 'Where is Ngan wrong?', RED, 22),
    224
  );

  var figP3 = card(
    bucket(112, 36, 112, 92, 72, { dots: 'many' }) +
    go(178, 72, 220, 72, AMBER, 3) +
    rect(228, 40, 146, 68, WATER, BUCKET_ST, 1.8, 6) + fish(302, 74) +
    lab(200, 142, 'đổi sang chloramine · 1 đêm', 'switch to chloramine · 1 night', BLUE, 22) +
    lab(200, 194, 'chuyện gì dễ xảy ra với cá?', 'what likely happens to fish?', RED, 22),
    228
  );

  var figP4 = card(
    rect(10, 16, 380, 148, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, 'Đầu: 0,8 mg/L · đích 0,1', 'Start: 0.8 · goal: 0.1', INK, 22) +
    lab(200, 110, 'Cứ 8 giờ còn một nửa', 'Halves every 8 hours', BLUE, 22) +
    lab(200, 194, 'cần bao nhiêu giờ?', 'how many hours needed?', RED, 22),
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
      ['A', '0', '0', '8'],
      ['B', '0,4', '0.4', '1'],
      ['C', '0', '0', '1'],
      ['D', '0,2', '0.2', '6']
    ];
    var s = lab(56, 28, 'Thùng', 'Tub', SLATE, 22) +
      lab(176, 28, 'Cl (mg/lít)', 'Cl (mg/L)', SLATE, 22) +
      lab(324, 28, 'Chênh °C', 'Diff °C', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-tub="' + r[0] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        lab(176, y0 + 24, r[1], r[2], INK, 22) +
        same(324, y0 + 24, r[3], INK, 22);
    });
    return card(s + lab(200, 352, '0 mg/lít · ≤ 2 °C: ?', '0 mg/L · ≤ 2 °C: ?', RED, 22), 392);
  })();

  var figA1 = card(
    bucket(98, 38, 108, 88, 70, { dots: 'few' }) + strip(160, 56, false) +
    bucket(276, 38, 108, 88, 70, { lid: true, dots: 'many' }) + strip(340, 56, true) +
    lab(100, 142, 'trái: nắp hở', 'left: open', BLUE, 22) +
    lab(300, 142, 'phải: nắp kín', 'right: lid', AMBER, 22) +
    lab(200, 194, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    228
  );

  var figA2 = card(
    bucket(106, 40, 110, 90, 68, { escape: true }) +
    '<circle cx="152" cy="24" r="10" fill="#fde047" stroke="#ca8a04" stroke-width="1.6"/>' +
    bucket(294, 40, 110, 90, 68, { escape: true }) +
    rect(230, 16, 128, 14, '#94a3b8', SLATE, 1.2, 4) +
    lab(106, 142, 'ngoài nắng', 'in sunlight', AMBER, 22) +
    lab(294, 142, 'trong bóng mát', 'in the shade', BLUE, 22) +
    lab(200, 194, 'so sao cho công bằng?', 'how to compare fairly?', RED, 22),
    228
  );

  var figA3 = card(
    rect(10, 18, 380, 132, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Chờ chi lâu, đổ cả chai', 'Why wait? Pour the whole', INK, 22) +
    lab(200, 104, 'thuốc khử vô hồ luôn đi!', 'bottle into the tank!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altBucket = q('Thùng xám đựng nước máy xanh nhạt có chấm chlorine xanh lá và cá cam trong hồ.', 'Grey bucket with light blue tap water, green chlorine dots, and orange fish in a tank.');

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
    id: 'c8-aged-tap-water',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Dung dịch & Tốc độ phản ứng: nước máy trong veo, sao nuôi cá phải để qua đêm?',
      'Solutions & reaction-rate extension: tap water looks clear, so why let it stand for fish?'
    ),
    terms: [
      q('dung dịch', 'solution'),
      q('chất tan', 'solute'),
      q('nồng độ (mg/L)', 'concentration (mg/L)'),
      q('tốc độ', 'rate'),
      q('nhiệt độ', 'temperature'),
      q('diện tích tiếp xúc', 'surface area'),
      q('phản ứng hoá học', 'chemical reaction')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Thủy Sinh Kiệt Artemia', verified: '2026-12-31', title: q('Xử lí nước máy trước khi nuôi cá', 'Preparing tap water for fish (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=c-uRoPdNcto' },
      { kind: 'video', lang: 'en', source: 'Big Als Pets', verified: '2026-12-31', title: q('Nước máy có an toàn cho hồ cá không? (tiếng Anh)', 'Is tap water safe for your aquarium?'), url: 'https://www.youtube.com/watch?v=VyrzjxMaArA' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Chiều thứ bảy, cậu Tư chuẩn bị thay nước hồ cá bảy màu. Cậu không cắm vòi thẳng vô hồ mà hứng nước máy ra thùng lớn, mở nắp để đó tới chiều mai. Con thắc mắc: nước máy trong veo, cả nhà vẫn nấu cơm hằng ngày mà sao cá không xài liền được?',
          'On Saturday afternoon, Uncle Tu gets ready to change his guppy tank water. Instead of running the hose straight in, he fills a large open bucket to sit until tomorrow. Tap water looks clear and the family cooks with it—why can’t fish use it right away?'
        ),
        prompt: q(
          'Vì sao nước máy trong veo vẫn không nên châm thẳng vào hồ cá mà hay phải để thoáng trước?',
          'Why shouldn’t clear tap water go straight into a fish tank without standing open first?'
        ),
        figure: { svg: figHook, alt: q('Thùng nước máy có chấm chlorine xanh lá đang bay lên bên cạnh hồ cá cam, hỏi sao phải chờ.', 'Tap-water bucket with rising green chlorine dots next to a fish tank, asking why wait.') },
        options: [
          { text: q('Nước máy mới mở vòi còn lẫn nhiều cát mịn nên phải để qua đêm cho cát lắng hết xuống đáy thùng', 'Fresh tap water still holds fine sand that needs overnight settling to sink to the bucket bottom') },
          { text: q('Nước máy có chút chlorine diệt khuẩn làm hại mang cá; để thoáng giúp nó giảm dần', 'Tap water holds disinfecting chlorine that harms fish gills; letting it stand lowers it') },
          { text: q('Nước máy từ đường ống bị mất hết chất khoáng nên phải để ngoài trời qua đêm cho gió thổi thêm muối', 'Piped water lacks minerals so it must sit overnight for breezes to blow more salts into the water') }
        ],
        answer: 1,
        reveal: q(
          'Nhà máy nước pha chút chlorine (clo) để diệt vi khuẩn trên đường ống; mức đó an toàn cho người nhưng đủ làm hại mang cá mỏng nên cần để thoáng cho giảm bớt.',
          'Water plants add a trace of chlorine to kill pipe bacteria; safe for people yet harmful to thin fish gills, so standing open helps lower it.'
        )
      },

      explore: {
        intro: q(
          'Thùng mẫu giả sử: 40 lít nước máy có 0,8 mg/L, mở nắp để yên trong nhà 12 giờ thì còn 0,4 mg/L. Đoán trước rồi xem.',
          'Supposed baseline: 40 L tap water at 0.8 mg/L, open bucket indoors 12 h leaves 0.4 mg/L. Guess first.'
        ),
        widget: 'c8-aged-tap-water/lab',
        tasks: [
          { id: 'c8nq-t1', auto: true, text: q('Mở Chlorine còn nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Is more or less chlorine left? Get 4 cases right on the first guess.') },
          { id: 'c8nq-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8nq-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong trò 1, hai ca nào chlorine còn gần như cũ, và vì sao?', 'Answer, then tick: in game 1, which two cases leave about the same chlorine, and why?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chlorine trong nước máy và mang cá', 'Chlorine in tap water and fish gills'),
            items: [
              { svg: figRealNum, alt: q('Quy chuẩn nước sạch: chlorine tự do 0,2 tới 1,0 mg/L; hại cá từ 0,02 mg/L.', 'Water standard: 0.2 to 1.0 mg/L free chlorine; harms fish from 0.02 mg/L.'),
                text: q('Nhà máy nước giữ **nồng độ** chlorine (clo) 0,2–1,0 mg/L để diệt vi khuẩn suốt đường ống.', 'Water plants keep chlorine **concentration** at 0.2–1.0 mg/L to kill bacteria in pipes.') },
              { svg: figFishGill, alt: q('Cá cam trong hồ nước có chấm chlorine xanh lá bên cạnh hai que thử màu hồng đậm và nhạt.', 'Orange fish in water with green chlorine dots beside dark and pale pink test strips.'),
                text: q('Nước chảy liên tục qua mang cá rất mỏng nên **chất tan** này hại cá từ 0,02 mg/L.', 'Water flows nonstop over thin gills, so this **solute** harms fish from 0.02 mg/L.') },
              { svg: figEscape, alt: q('Thùng nước mới hứng nhiều chấm chlorine, để thoáng một thời gian chlorine bay lên còn ít chấm.', 'Fresh bucket with many chlorine dots; left open, chlorine escapes leaving few dots.'),
                text: q('Chlorine tan tạo **dung dịch**; để thoáng thì nó thoát dần ra khí và phản ứng bớt.', 'Chlorine dissolves into a **solution**; left open, it escapes into air and reacts away.') },
              { svg: figEscape, alt: altBucket,
                text: q('Thời gian chờ tuỳ nguồn nước và thùng đựng; phải đo bằng que thử chứ không đoán mò.', 'Waiting time varies by source and bucket; always verify with a test strip, never guess.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Nước trong veo là cá sống được ngay? Không: chlorine tan không màu nên nước vẫn trong mà vẫn hại mang cá.', 'Is clear water instantly safe for fish? No: dissolved chlorine is colourless yet still harms fish gills.') },
          {
            type: 'check',
            question: mc('c8nq-c1', 'explain',
              q('Giả sử chia 10 lít nước máy ra thau rộng nông và can cao miệng nhỏ, cả hai mở nắp. Sáng mai thau còn ít chlorine hơn hẳn. Vì sao?',
                'Suppose 10 L of tap water is split between a wide shallow tub and a tall narrow jug, both open. By morning the tub has far less chlorine. Why?'),
              [
                [q('Nhựa của thau rộng thấm hút chlorine trực tiếp vào thành thau tốt hơn nhựa can', 'Wide tub plastic absorbs dissolved chlorine straight into its walls better than jug plastic'),
                  q('Thau và can đều bằng nhựa kín, không hút chlorine. Vậy hai chỗ đựng khác nhau ở điều gì?', 'Both are sealed plastic that does not soak up chlorine. So how do the two containers differ?')],
                [q('Mặt nước tiếp xúc với không khí rộng hơn nên chlorine thoát ra mau hơn nhiều', 'The water surface exposed to air is much wider, so chlorine escapes far faster'),
                  q('Diện tích tiếp xúc mặt thoáng ở thau rộng hơn can miệng nhỏ nên tốc độ thoát chlorine lớn hơn.', 'Greater surface area touching air in the wide tub speeds up how fast chlorine escapes.'), true],
                [q('Nước trong thau nông bị nặng hơn nên đẩy hết chlorine nổi vọt lên mặt trên', 'Water in the shallow tub is heavier and pushes every bit of chlorine upward'),
                  q('Nước ở hai nơi cùng một vòi nên khối lượng riêng như nhau — điều gì giúp khí thoát ra ngoài nhanh hơn?', 'Both hold the same tap water—what physical feature speeds gas escaping into air?')],
                [q('Can cao có đáy sâu hơn nên ánh sáng không chiếu xuống đáy làm chlorine tan thêm', 'The tall jug is deeper so light cannot reach the bottom and chlorine dissolves more'),
                  q('Ánh sáng có tạo thêm chlorine không? So lại hình dạng hai chỗ đựng: phần nào của nước gặp không khí?', 'Does light make extra chlorine? Compare the two shapes again: which part of the water meets the air?')]
              ],
              q('Thau rộng và nông có diện tích tiếp xúc giữa mặt nước và không khí lớn hơn hẳn can cao miệng nhỏ, nên tốc độ chlorine thoát ra ngoài không khí nhanh hơn nhiều.',
                'The wide shallow tub gives a much larger water-to-air surface area than the narrow-necked jug, so chlorine escapes into the air at a much higher rate.'),
              { svg: figC1, alt: q('Thau rộng nông bên trái ít chấm chlorine, can cao miệng nhỏ bên phải nhiều chấm, hỏi vì sao.', 'Wide shallow tub on left with few dots vs narrow tall jug on right with many dots, asking why.') })
          },
          {
            type: 'chain',
            title: q('Chloramine và cách kiểm tra chắc chắn', 'Chloramine and checking reliably'),
            items: [
              { svg: figFishGill, alt: altBucket,
                text: q('Một số nhà máy dùng chloramine (chlorine kết hợp ammonia), bền hơn để giữ sạch ống lâu.', 'Some water plants use chloramine (chlorine plus ammonia), which lasts longer in pipes.') },
              { svg: figEscape, alt: altBucket,
                text: q('Chlorine bay ra và **phản ứng hoá học** trong nước; mỗi nguồn nước mất với **tốc độ** khác.', 'Chlorine escapes and **reacts chemically** in water; each source loses it at its own **rate**.') },
              { svg: figFishGill, alt: altBucket,
                text: q('Để chắc nước an toàn cho cá, cần thử cả que chlorine tự do lẫn que chlorine tổng.', 'To be sure water is fish-safe, test with both free-chlorine and total-chlorine strips.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ngửi không thấy mùi là chắc chắn hết chlorine? Không: mũi không nhận ra lượng nhỏ đủ hại cá; phải dùng que thử.', 'No smell means zero chlorine? No: your nose misses tiny amounts that harm fish; use a test strip.') },
          {
            type: 'check',
            question: mc('c8nq-c2', 'real-world',
              q('Giả sử nhóm con muốn biết sục khí có làm chlorine mất mau hơn không. Cách kiểm nào chắc nhất?',
                'Suppose your group wants to test whether bubbling air removes chlorine faster. Which check is best?'),
              [
                [q('Hai thùng giống nhau, cùng nước, đặt cạnh nhau; một sục khí, cứ 2 giờ thử que', 'Two identical buckets, same water, side by side; bubble only one, test both every 2 h'),
                  q('Giữ giống thùng, nước và chỗ đặt, chỉ đổi việc sục khí rồi đo que đều đặn cả hai mới chắc chắn.', 'Matching buckets, water, and place while bubbling only one and testing both every 2 h isolates the effect.'), true],
                [q('Chỉ hứng một thùng có bật máy sục khí rồi sáng hôm sau lấy que thử kiểm tra một lần', 'Fill only one bucket with an air pump running and dip a test strip once next morning'),
                  q('Không có thùng để yên không sục khí đứng cạnh để đối chiếu thì sao biết sục khí có nhanh hơn?', 'Without an unbubbled bucket beside it to compare against, how can you tell if bubbling was faster?')],
                [q('Thùng có sục khí đem đặt ngoài sân nắng còn thùng không sục khí thì để trong nhà mát', 'Put the bubbled bucket out in the sunny yard and keep the still bucket indoors in shade'),
                  q('Đổi luôn cả nắng và nhiệt độ giữa hai thùng thì sao tách riêng tác dụng của máy sục khí?', 'Changing sunlight and temperature between buckets mixes weather effects with bubbling.')],
                [q('Đặt hai thùng cạnh nhau, một sục khí rồi cúi xuống ngửi xem thùng nào bớt mùi hắc hơn', 'Set two buckets side by side, bubble one, and sniff to judge which smells less sharp'),
                  q('Mũi người có đo chính xác được mức chlorine thấp tới 0,02 mg/L như que thử không?', 'Can a human nose accurately detect chlorine down to 0.02 mg/L like a test strip?')]
              ],
              q('Muốn kiểm chắc chắn, cần dùng hai thùng giống nhau, hứng cùng nước, đặt cạnh nhau; chỉ một thùng bật sục khí và cứ mỗi 2 giờ dùng que thử đo cả hai thùng để so sánh.',
                'Use two identical buckets with the same water side by side; run an air pump in only one and test both with strips every 2 h to compare.'),
              { svg: figC2, alt: q('Hai thùng nước đặt cạnh nhau: thùng trái có bọt sục khí, thùng phải để yên, hỏi cách kiểm chắc nhất.', 'Two buckets side by side: left with air bubbles, right still, asking which check is best.') })
          },
          { type: 'callout', kind: 'warning', text: q('Nước máy đạt chuẩn an toàn cho người; không tự pha, nếm thuốc tẩy hay thuốc khử; thùng nước hở cần người lớn canh tránh em nhỏ ngã.', 'Standard tap water is safe for people; never mix or taste bleach or dechlorinator; adults must watch open water buckets so toddlers cannot fall in.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: chlorine diệt khuẩn ống, hại mang cá, để thoáng bay dần, kiểm bằng que thử.', 'Summary of four points: keeps pipes safe, harms fish gills, escapes when open, verify with strip.') },
        keyPoints: [
          { svg: figRealNum, alt: altBucket,
            text: q('Nước máy có 0,2–1,0 mg/L chlorine, nhưng 0,02 mg/L đã hại cá.', 'Tap water holds 0.2–1.0 mg/L chlorine, yet 0.02 mg/L harms fish.') },
          { svg: figEscape, alt: altBucket,
            text: q('Để thoáng giúp chlorine thoát dần; không có mốc một đêm cố định.', 'Standing open lets chlorine escape; there is no fixed overnight rule.') },
          { svg: figFishGill, alt: altBucket,
            text: q('Chloramine bền hơn chlorine nên cần kiểm cả que tự do và tổng.', 'Chloramine lasts longer, so test both free and total chlorine.') },
          { svg: figSummary, alt: altBucket,
            text: q('Nước trong hay không mùi chưa chắc hết chlorine; phải thử que.', 'Clear or odourless water may still hold chlorine; always test.') }
        ],
        links: [
          { lesson: 'c8-solutions', note: q('Nối Dung dịch: chlorine là chất tan không màu trong nước máy với nồng độ đo bằng mg/L.', 'Links to Solutions: chlorine is a colourless solute in tap water measured in mg/L.') },
          { lesson: 'c8-reaction-rate', note: q('Nối Tốc độ phản ứng: diện tích tiếp xúc, khuấy đảo và nhiệt độ làm đổi tốc độ mất chlorine.', 'Links to Reaction rate: surface area, stirring, and temperature change how fast chlorine drops.') }
        ]
      },

      practice: {
        questions: [
          mc('c8nq-p1', 'connect',
            q('Nối Tốc độ phản ứng: số đo thật cho thấy sau một ngày đêm, nước để trong phòng mất 62% chlorine còn để trong tủ lạnh chỉ mất 51%. Vì sao tủ lạnh chậm hơn?',
              'Link to Reaction rate: real data show after one full day, room-temperature water loses 62% of its chlorine versus 51% in a fridge. Why is the fridge slower?'),
            [
              [q('Trong tủ lạnh nước bị đông thành đá ngay lập tức nên chlorine bị kẹt cứng bên trong', 'Inside the fridge water freezes solid at once so chlorine gets locked inside'),
                q('Ngăn mát tủ lạnh nước vẫn ở thể lỏng — yếu tố nào trong tủ lạnh làm tốc độ phản ứng và bay hơi chậm lại?', 'Fridge water stays liquid—what conditions inside a fridge slow down reactions and escape?')],
              [q('Không khí trong tủ lạnh chứa sẵn khí chlorine nên ngăn không cho chlorine từ nước bay ra', 'Fridge air already holds chlorine gas that blocks chlorine from leaving the water'),
                q('Tủ lạnh đựng thức ăn chứ không có nguồn khí chlorine. Trong tủ khác trong phòng ở những điều gì?', 'A fridge holds food, not chlorine gas. In what ways does it differ from a room?')],
              [q('Vì trong tủ lạnh mát hơn và tối hơn nên chlorine thoát ra ngoài và phản ứng chậm hơn', 'The fridge is colder and darker, so chlorine escapes and reacts more slowly'),
                q('Nhiệt độ thấp hơn và thiếu ánh sáng đều làm chậm tốc độ phản ứng hoá học và tốc độ thoát khí.', 'Lower temperature and darkness both slow chemical reactions and gas escape.'), true],
              [q('Thành cốc trong tủ lạnh co lại làm mặt nước hẹp đi một nửa so với để ngoài phòng', 'The cup shrinks in the fridge, cutting the water surface in half compared to the room'),
                q('Cốc có co nhỏ lại tới một nửa trong tủ lạnh không? Tìm điều khác đáng kể hơn giữa hai nơi.', 'Does a cup really shrink by half in a fridge? Look for a bigger difference between the two places.')]
            ],
            q('Theo số đo thật, phòng ấm hơn và sáng hơn tủ lạnh. Trong tủ lạnh nhiệt độ thấp và tối nên cả tốc độ thoát khí lẫn tốc độ phản ứng làm mất chlorine đều chậm hơn (51% so với 62%).',
              'Rooms are warmer and brighter than fridges. Cooler, darker fridge conditions slow both gas escape and chemical reactions, cutting one-day loss from 62% to 51%.'),
            { svg: figP1, alt: q('Nước để trong phòng mất 62% chlorine, nước trong tủ lạnh mất 51%, hỏi vì sao chậm hơn.', 'Water in room loses 62% chlorine vs 51% in fridge, asking why the fridge is slower.') }),
          mc('c8nq-p2', 'find-error',
            q('Bạn Ngân nói: "Chlorine hại cá, vậy nước máy độc; nhà mình phơi hết nước cho bay sạch chlorine rồi để dành cả tuần mà uống." Ngân sai ở đâu?',
              'Ngan says: "Chlorine harms fish so tap water is toxic; let’s air out all chlorine and store water a week to drink." Where is Ngan wrong?'),
            [
              [q('Phơi nước ngoài nắng cả tuần sẽ làm nước máy tự sinh thêm nhiều chlorine hơn nữa', 'Airing tap water for a week causes the water to generate even more chlorine'),
                q('Để thoáng làm chlorine giảm đi chứ không tăng — điều gì dễ xảy ra với nước uống khi hết chlorine và để cả tuần?', 'Standing lowers chlorine—what happens to stored drinking water once chlorine is gone for a week?')],
              [q('Chlorine trong nước máy không bao giờ bay hơi được dù có phơi ngoài trời cả tháng', 'Chlorine in tap water can never evaporate even if aired outdoors for a month'),
                q('Chlorine tự do vẫn thoát dần ra khí — nhưng nước máy đạt chuẩn có độc với người không?', 'Free chlorine does escape—yet is standard tap water toxic to people?')],
              [q('Cá chịu được nồng độ chlorine cao hơn người rất nhiều nên nước uống vẫn phải thêm chlorine', 'Fish tolerate far higher chlorine than people so drinking water needs extra chlorine'),
                q('Mang cá nhạy từ 0,02 mg/L còn người uống nước máy đạt chuẩn 0,2–1,0 mg/L — Ngân nhầm hai ý nào?', 'Fish gills react at 0.02 mg/L while people safely use 0.2–1.0 mg/L—what two errors did Ngan make?')],
              [q('Nước máy đạt chuẩn an toàn cho người; hết chlorine để cả tuần thì vi khuẩn dễ mọc', 'Standard tap water is safe for people; stored a week with no chlorine, bacteria grow'),
                q('Mức chlorine chuẩn diệt khuẩn an toàn cho người; làm mất hết rồi cất cả tuần khiến vi khuẩn dễ sinh sôi.', 'Regulated chlorine is safe for humans; stripping it and storing water a week lets bacteria multiply.'), true]
            ],
            q('Nước máy đạt quy chuẩn an toàn cho người (mang cá nhạy hơn nhiều). Nếu phơi bay hết chlorine rồi trữ nước uống cả tuần thì không còn chất bảo vệ, vi khuẩn rất dễ phát triển.',
              'Regulated tap water is safe for people (fish gills are far more sensitive). Stripping all chlorine and storing water for a week leaves it unprotected so bacteria can grow.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Ngân đòi phơi hết chlorine để dành cả tuần uống, hỏi Ngân sai ở đâu.', 'Box quoting Ngan wanting to air out chlorine and store water a week to drink, asking where Ngan is wrong.') }),
          mc('c8nq-p3', 'what-if',
            q('Giả sử nhà máy nước đổi từ chlorine sang chloramine, nhưng cậu Tư vẫn chỉ để nước qua một đêm như cũ. Chuyện gì dễ xảy ra với cá, vì sao?',
              'Suppose the water plant switches from chlorine to chloramine, yet Uncle Tu still only lets water stand overnight. What likely happens to the fish and why?'),
            [
              [q('Cá dễ bị hại mang vì chloramine bền hơn, để qua một đêm vẫn chưa mất hết', 'Fish gills risk harm because chloramine is more stable and stays after one night'),
                q('Chloramine bền hơn chlorine nhiều nên để thoáng một đêm không đủ loại bỏ, vẫn còn gây hại cho mang cá.', 'Chloramine is far more persistent than chlorine, so one overnight wait leaves enough to harm fish gills.'), true],
              [q('Cá khoẻ mạnh hơn vì chloramine bay hơi nhanh gấp đôi chlorine chỉ sau vài giờ', 'Fish stay healthier because chloramine evaporates twice as fast as chlorine in hours'),
                q('Trong bài nêu chloramine bền hơn hay mau bay hơi hơn chlorine tự do?', 'Did the lesson say chloramine lasts longer or evaporates faster than free chlorine?')],
              [q('Không có chuyện gì vì chloramine chỉ diệt vi khuẩn chứ hoàn toàn không hại cá', 'Nothing happens because chloramine kills bacteria without harming fish at all'),
                q('Cả chlorine lẫn chloramine đều hại mang cá từ mức rất nhỏ — để qua một đêm có đủ không?', 'Both chlorine and chloramine harm fish gills at tiny levels—is one night enough?')],
              [q('Nước đổi thành màu xanh đậm ngay sau một đêm làm cá không nhìn thấy thức ăn', 'The water turns dark green overnight so the fish cannot see their food'),
                q('Chloramine không màu — rủi ro thật sự cho đàn cá khi châm nước còn chloramine là gì?', 'Chloramine is colourless—what is the real danger to fish when chloramine remains?')]
            ],
            q('Đàn cá dễ bị tổn thương mang. Vì chloramine bền hơn chlorine rất nhiều, chỉ để nước qua một đêm không làm nó mất đi đủ mức an toàn cho cá.',
              'The fish risk gill damage. Because chloramine is much more stable than chlorine, letting water stand overnight does not remove enough of it for fish safety.'),
            { svg: figP3, alt: q('Thùng nước chloramine để một đêm rồi đổ vào hồ cá cam, hỏi chuyện gì dễ xảy ra với cá.', 'Bucket of chloramine water left one night then poured into fish tank, asking what likely happens.') }),
          {
            id: 'c8nq-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử nước mới hứng có 0,8 mg chlorine mỗi lít; để thoáng thì cứ sau 8 giờ chỉ còn một nửa so với đầu chặng ấy. Bao nhiêu giờ thì còn 0,1 mg/L?',
              'Suppose fresh tap water holds 0.8 mg/L of chlorine and halves every 8 h when left open. How many hours until only 0.1 mg/L remains?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi đầu 0,8 mg/L, đích 0,1 mg/L, cứ 8 giờ còn một nửa, hỏi cần mấy giờ.', 'Box showing 0.8 mg/L start, 0.1 mg/L goal, halves every 8 h, asking how many hours.') },
            answer: 24, tolerance: 0, unit: q('giờ', 'h'),
            commonErrors: [
              { value: 16, feedback: q('Sau 16 giờ (hai lần giảm một nửa) nước mới còn 0,2 mg/L — cần thêm mấy lần nữa mới xuống 0,1?', 'After 16 h (two halvings) 0.2 mg/L is still left—how many more halvings to reach 0.1?') },
              { value: 14, feedback: q('Mỗi chặng 8 giờ nồng độ giảm một nửa chứ không giảm đều 0,4 mg/L mỗi lần — con thử chia đôi từng bước xem?', 'Each 8 h cuts the remaining level in half rather than subtracting 0.4 mg/L each time—try halving step by step?') },
              { value: 64, feedback: q('0,8 chia 0,1 bằng 8 là gấp mấy lần, chứ không phải số lần chia đôi — cần chia đôi mấy lần để từ 0,8 xuống 0,1?', '0.8 divided by 0.1 is 8, not the number of halvings—how many times do you halve 0.8 to reach 0.1?') }
            ],
            wrongFeedback: q('Chưa khớp. Con kẻ bảng hai cột: số giờ đã qua và chlorine còn lại. Mỗi dòng ghi số nào?', 'Not matching yet. Draw two columns, hours passed and chlorine left. What goes on each line?'),
            hint: q('Sau chặng 8 giờ đầu còn bao nhiêu? Chặng kế bắt đầu từ chính số nào?', 'How much is left after the first 8 hours? Which number does the next stage start from?'),
            explain: q('Chia đôi từng chặng 8 giờ: 0,8 -> 0,4 -> 0,2 -> 0,1 mg/L, gồm 3 lần. Tổng thời gian: 3 × 8 = 24 giờ.',
              'Halving each 8 h step: 0.8 -> 0.4 -> 0.2 -> 0.1 mg/L takes 3 steps. Total time: 3 × 8 = 24 h.')
          },
          {
            id: 'c8nq-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng của một lần thay nước hồ cá an toàn.',
              'Put the 5 stages of a safe aquarium water change in the right order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Hứng nước máy vào thùng sạch', 'Fill a clean bucket with tap water') },
              { text: q('Mở nắp để yên một ngày', 'Leave the lid off for a day') },
              { text: q('Nhúng que thử, que báo không còn chlorine', 'Dip a test strip confirming no chlorine remains') },
              { text: q('Múc bớt nước cũ trong hồ ra', 'Scoop out part of the old tank water') },
              { text: q('Châm từ từ nước trong thùng vào hồ', 'Slowly pour the bucket water into the tank') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Với mỗi việc, con hỏi: phải xong việc gì trước thì mới làm được việc này?', 'Not the right order yet. For each step, ask: what must be done first before you can do it?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Hứng nước vào thùng -> mở nắp để yên một ngày -> thử que không còn chlorine -> múc bớt nước cũ -> châm từ từ nước mới.',
              'Fill bucket -> leave open a day -> confirm zero chlorine by strip -> scoop out old water -> pour in new water slowly.')
          },
          mc('c8nq-p6', 'real-world',
            q('Bảng bốn thùng nước giả sử (chênh nhiệt độ 1 tới 8 °C): cần không còn chlorine (0 mg/L) và chênh nhiệt độ so với hồ không quá 2 °C. Chọn thùng nào?',
              'Table of four supposed buckets (1 to 8 °C difference): need zero chlorine (0 mg/L) and at most a 2 °C difference from the tank. Which bucket?'),
            [
              [q('Thùng A, vì đã hết sạch chlorine ở mức 0 mg/L', 'Bucket A, because chlorine is completely gone at 0 mg/L'),
                q('Thùng A hết chlorine (0 mg/L), nhưng chênh tới 8 °C có nằm trong mức không quá 2 °C không?', 'Bucket A has 0 mg/L chlorine, yet is an 8 °C gap within at most 2 °C?')],
              [q('Thùng B, vì nhiệt độ chỉ chênh 1 °C rất gần nước hồ', 'Bucket B, because a 1 °C gap closely matches the tank'),
                q('Thùng B chênh 1 °C đạt, nhưng vẫn còn 0,4 mg/L chlorine có an toàn cho cá không?', 'Bucket B passes the 1 °C gap, yet is 0.4 mg/L chlorine safe for fish?')],
              [q('Thùng C, vì chlorine 0 mg/L và nhiệt độ chỉ chênh 1 °C', 'Bucket C, because it has 0 mg/L chlorine and a 1 °C gap'),
                q('Thùng C đạt cả hai điều kiện: 0 mg/L chlorine và chênh nhiệt độ 1 °C (≤ 2 °C).', 'Bucket C meets both rules: 0 mg/L chlorine and a 1 °C difference (≤ 2 °C).'), true],
              [q('Thùng D, vì chỉ còn 0,2 mg/L chlorine là mức nhỏ', 'Bucket D, because 0.2 mg/L chlorine is a small level'),
                q('So cả 0,2 mg/L lẫn 6 °C của Thùng D với hai yêu cầu xem có đạt mức nào không?', 'Check both 0.2 mg/L and 6 °C for Bucket D—does it pass either rule?')]
            ],
            q('Chỉ Thùng C đạt cả hai điều kiện: 0 mg/L chlorine và chênh nhiệt độ 1 °C (≤ 2 °C). Thùng A chênh nhiệt quá lớn (8 °C), B còn chlorine (0,4 mg/L), D không đạt cả hai.',
              'Only Bucket C passes both rules: 0 mg/L chlorine and 1 °C difference (≤ 2 °C). A has too big a temperature gap (8 °C), B still has chlorine (0.4 mg/L), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn thùng giả sử: A 0 và 8 °C; B 0,4 và 1 °C; C 0 và 1 °C; D 0,2 và 6 °C.', 'Table of four supposed buckets: A 0 & 8; B 0.4 & 1; C 0 & 1; D 0.2 & 6.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử khi chuẩn bị nước hồ cá: hai thùng qua đêm khác màu que thử, so phơi nắng với bóng mát và lời em nhỏ đòi đổ cả chai thuốc.',
          'Three supposed aquarium cases: two overnight buckets with different strip colours, sun versus shade, and a child wanting to pour a whole bottle.'
        ),
        questions: [
          mc('c8nq-a1', 'real-world',
            q('Giả sử hai thùng cùng cỡ, hứng cùng vòi cùng lúc, để cạnh nhau một đêm; thùng phải đậy nắp kín. Sáng ra que thùng trái gần như trắng, que thùng phải hồng đậm. Nghi gì, kiểm sao?', 'Two same buckets are filled together and left overnight; the right one has a tight lid. By morning the left strip is nearly white, the right dark pink. What do you suspect, and how do you test it?'),
            [
              [q('Nghi vòi nước lúc rót vào thùng phải mạnh hơn; chỉ cần khuấy thùng phải rồi đổ vào hồ', 'Suspect tap flow was stronger for the right bucket; just stir it and pour into the tank'),
                q('Đề nêu rõ hai thùng hứng cùng lúc và thùng phải đậy nắp kín — có nên đổ nước hồng đậm vào hồ không?', 'Both filled together and the right had a sealed lid—should you ever pour pink-testing water into the tank?')],
              [q('Nghi nắp kín giữ chlorine lại; hứng mẻ mới, đổi nắp sang thùng trái rồi sáng mai thử cả hai', 'Suspect the sealed lid trapped chlorine; fill a new batch, swap lid to the left, retest both'),
                q('Đậy nắp kín cản chlorine thoát ra khí; hứng mẻ mới rồi đổi nắp sang thùng trái sẽ kiểm chứng ngay.', 'A tight lid blocks chlorine escape; filling a fresh batch and swapping the lid to the left bucket proves it.'), true],
              [q('Nghi thùng phải bị dính màu hồng từ trước; bỏ que thử đi và ngửi bằng mũi để kiểm tra', 'Suspect the right bucket held pink dye; discard strips and use your nose instead'),
                q('Mũi người có đo được mức chlorine nhỏ không? Bỏ que thử thì còn gì để so hai thùng?', 'Can a nose measure tiny chlorine levels? Without strips, what is left to compare the two buckets?')],
              [q('Nghi thùng trái bị rò rỉ nước qua đáy nên chlorine chảy hết; đổ thêm nước máy vào thùng trái', 'Suspect the left bucket leaked chlorine out the bottom; top up the left bucket with tap water'),
                q('Hai thùng cùng cỡ và không bị rò — điểm khác nhau duy nhất đã nêu rõ giữa hai thùng là gì?', 'Neither bucket leaked—what single clear difference was stated between the two buckets?')]
            ],
            q('Nắp đậy kín ở thùng phải ngăn chlorine thoát ra không khí. Kiểm bằng cách tối nay hứng mẻ mới cùng vòi, đổi nắp sang đậy thùng trái rồi sáng mai thử que cả hai thùng.',
              'The tight lid on the right bucket trapped chlorine inside. Test by filling a new batch tonight, moving the lid to the left bucket, and strip-testing both in the morning.'),
            { svg: figA1, alt: q('Thùng trái mở nắp que trắng, thùng phải đậy nắp kín que hồng đậm, hỏi nghi gì kiểm sao.', 'Left open bucket with pale strip, right lidded bucket with dark pink strip, asking what to suspect and test.') }),
          mc('c8nq-a2', 'real-world',
            q('Giả sử nhóm con muốn biết để ngoài nắng có làm chlorine mất mau hơn để trong bóng mát không. So thế nào cho công bằng?',
              'Suppose your group wants to test whether sunlight removes chlorine faster than shade. How do you compare fairly?'),
            [
              [q('Thùng ngoài nắng mở nắp rộng, còn thùng trong bóng mát đậy nắp kín cho khỏi bụi', 'Leave the sunny bucket open and cover the shaded bucket with a tight lid to block dust'),
                q('Đổi luôn cả việc đậy nắp giữa hai thùng thì sao biết khác biệt là do nắng hay do nắp?', 'Changing lid cover mixes lid effects with the effect of sunlight.')],
              [q('Thùng ngoài nắng chỉ hứng 5 lít nước nông, còn thùng bóng mát hứng đầy 30 lít', 'Fill the sunny bucket with only 5 L and fill the shaded bucket with 30 L'),
                q('Khác nhau cả thể tích và độ sâu nước thì có so công bằng được tác dụng của nắng không?', 'Different volumes and depths prevent a fair comparison of sunlight alone.')],
              [q('Đặt một thùng ngoài nắng rồi sáng hôm sau thử que xem nước đã hết chlorine chưa', 'Put one bucket in sunlight and dip a test strip next morning to check if chlorine is gone'),
                q('Không có thùng đặt trong bóng mát để so ở cùng mốc giờ thì sao biết nắng có nhanh hơn không?', 'Without a shaded control bucket tested at the same hours, how can you tell if sun is faster?')],
              [q('Cùng loại thùng, lượng nước, hứng cùng lúc, mở nắp; khác chỗ để, thử que cùng giờ vài ngày', 'Same buckets, volume, fill time, both open; vary only sun vs shade, strip-test same hours over days'),
                q('Giữ cố định thùng, nước, giờ hứng và mở nắp, chỉ đổi chỗ đặt nắng hay mát rồi đo que cùng giờ mới công bằng.', 'Holding bucket, volume, fill time, and open top constant while testing both at the same hours is fair.'), true]
            ],
            q('Muốn so công bằng, dùng hai thùng giống nhau, cùng lượng nước, hứng cùng lúc, cùng mở nắp; chỉ khác một thùng ngoài nắng và một thùng trong mát, thử que cả hai ở cùng giờ qua vài ngày.',
              'Use identical buckets, volume, fill time, and open tops; place one in sun and one in shade, strip-testing both at matching hours over several days.'),
            { svg: figA2, alt: q('Thùng trái đặt dưới mặt trời, thùng phải đặt dưới mái che mát, hỏi so sao cho công bằng.', 'Left bucket under sun, right bucket under shade roof, asking how to compare fairly.') }),
          {
            id: 'c8nq-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Chờ chi cho lâu, đổ nguyên chai thuốc khử chlorine vô hồ là xong!" Con trả lời em thế nào?',
              'A younger child says: "Why wait so long? Pour the whole bottle of dechlorinator into the tank!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi đổ cả chai thuốc khử chlorine vào hồ, hỏi con trả lời sao.', 'Neutral frame quoting a child wanting to pour a whole bottle of dechlorinator into the tank, asking how you reply.') },
            points: [
              q('Thuốc phải đong đúng lượng trên nhãn; đổ quá nhiều cũng hại cá.', 'Dechlorinator must follow label dosage; pouring too much also harms fish.'),
              q('Để người lớn đong thuốc, con không tự pha hoá chất.', 'Have an adult measure the chemical rather than mixing it yourself.'),
              q('Pha vào thùng nước mới, thử que hết chlorine rồi mới châm vào hồ.', 'Treat the new bucket first, verify with a strip, then pour into the tank.')
            ],
            model: q(
              'Đừng đổ cả chai em ơi! Thuốc khử chlorine phải dùng đúng lượng ghi trên nhãn, đổ nhiều quá cũng làm hại cá. Mình nhờ người lớn đong thuốc pha vào thùng nước mới, thử que thấy hết chlorine rồi mới châm từ từ vô hồ.',
              'Don’t pour the whole bottle! Dechlorinator must follow the label dose—too much harms fish too. Ask an adult to measure it into the new bucket, check with a test strip, and then pour it in slowly.'
            ),
            explain: q('Câu trả lời tốt nêu đủ ba ý: thuốc phải đúng liều trên nhãn vì đổ quá nhiều cũng hại cá; để người lớn đong; pha vào thùng nước mới và thử que trước khi châm vào hồ.',
              'A strong reply covers three points: follow the label dose because excess harms fish, have an adult measure it, and treat and strip-test the bucket before adding to the tank.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: hứng hai li nước máy giống nhau, một li đậy đĩa, một li để hở, đặt cùng chỗ; ngửi và ngó sau 0, 2, 4, 8 giờ (không uống nước đã để), ghi mùi hắc nhiều, ít hay hết và có bọt khí bám thành li không; viết 2 câu nói hai li khác nhau ra sao và vì sao mũi con chưa đủ để kết luận.',
          'At-home task: fill two identical glasses with tap water, cover one with a saucer and leave one open side by side; sniff and look at 0, 2, 4, and 8 h (do not drink the standing water), logging sharp smell and wall bubbles; write 2 sentences on how the glasses differed and why your nose alone cannot prove chlorine is gone.'
        )
      },

      review: {
        cards: [
          { id: 'c8nq-r1', front: q('Vì sao nhà máy nước cho chlorine vào nước máy, và vì sao nó hại cá?', 'Why do water plants add chlorine, and why does it harm fish?'),
            back: q('Chlorine (0,2–1,0 mg/L) diệt vi khuẩn trên đường ống, an toàn cho người; nhưng mang cá rất mỏng nên bị hại từ 0,02 mg/L.', 'Chlorine (0.2–1.0 mg/L) kills pipe bacteria safely for people, but thin fish gills are harmed from 0.02 mg/L.') },
          { id: 'c8nq-r2', front: q('Vì sao không nên tin chắc "để qua một đêm là hết sạch chlorine"?', 'Why shouldn’t we assume "one overnight wait removes all chlorine"?'),
            back: q('Tốc độ mất chlorine tuỳ nguồn nước, độ rộng thùng, nhiệt độ và có chloramine hay không; phải kiểm bằng que thử.', 'Chlorine loss varies with water source, bucket width, temperature, and chloramine; always check with test strips.') },
          { id: 'c8nq-r3', front: q('Chloramine khác chlorine tự do ở điểm quan trọng nào khi nuôi cá?', 'How does chloramine differ from free chlorine for fishkeeping?'),
            back: q('Chloramine bền hơn nhiều, không tự mất hết sau một đêm; phải thử cả que chlorine tổng và xử lí đúng cách.', 'Chloramine is far more persistent and stays overnight; test total chlorine and treat properly.') },
          { id: 'c8nq-r4', front: q('Những yếu tố nào làm chlorine thoát ra khỏi nước nhanh hơn?', 'What factors make chlorine leave water faster?'),
            back: q('Mở nắp, tăng diện tích tiếp xúc mặt thoáng, sục khí đảo nước, nhiệt độ ấm và ánh sáng giúp chlorine giảm nhanh hơn.', 'Leaving lids off, wider surface area, air bubbling, warmer temperature, and light speed up chlorine loss.') },
          { id: 'c8nq-r5', front: q('Cần giữ quy tắc an toàn nào với thuốc khử chlorine và thùng nước để dành?', 'What safety rules apply to dechlorinator and standing water buckets?'),
            back: q('Không tự pha hay nếm thuốc tẩy, thuốc khử; để người lớn đong đúng liều và canh thùng nước hở tránh em nhỏ ngã vào.', 'Never mix or taste bleach or dechlorinator; have adults measure doses and watch open buckets around toddlers.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

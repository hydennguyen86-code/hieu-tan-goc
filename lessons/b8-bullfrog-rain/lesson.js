/* Lesson: b8-bullfrog-rain — Ễnh ương: sao mưa xong là kêu inh ỏi? /
 * Chubby frogs: why so loud right after the rain?
 * Bài mở rộng phần Môi trường và các nhân tố sinh thái (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-eu-why: b8eu-c1 b8eu-p1 b8eu-p2 b8eu-p3 b8eu-a1
 * - b8-eu-act: b8eu-c2 b8eu-p4 b8eu-p5 b8eu-p6 b8eu-a2 b8eu-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Đại học Putra Malaysia 1997, https://psasir.upm.edu.my/id/eprint/8628/1/FSAS_1997_13_A.pdf [trích]:
 *   mùa sinh sản đi theo lượng mưa; khoảng 5 713 trứng mỗi ổ; nở sau 20,5 giờ; 27 ngày thành con non; hơn 90% trứng nở nhưng rất ít con lớn tới lúc lên bờ.
 * - Salamandra 1978, https://salamandra-journal.org/images/salamandra/articles/1978/14-2/SAL-1978-14-2-49.pdf [trích]:
 *   nuôi ở nước 26 °C thì 15 ngày sau khi đẻ đã bắt đầu thành ễnh ương con; con đực kêu to đêm đẻ trứng; trứng nổi trên mặt nước.
 * - Amphibians India, https://archive.org/stream/AmphibiansIndia/Amphibians%20India_djvu.txt [trích]:
 *   vùi mình dưới đất bằng chân sau; mưa đầu mùa thì chui ra, con đực nổi trên nước, phồng mình kêu; không chăm trứng.
 * - PestSmart Úc, https://pestsmart.org.au/wp-content/uploads/sites/3/2020/06/Kaloula_pulchra_220410.pdf [trích]:
 *   ban ngày và lúc khô thì núp dưới đá, lá, hang; sau mưa lớn gặp rất nhiều ở vũng nước và mương.
 * - Facts thú vị, https://www.youtube.com/watch?v=5yBIO0o-8BI [xem, tiếng Việt]:
 *   ễnh ương kêu như bò sau mưa; ban ngày núp dưới lá khô hay hốc đất; ăn kiến và mối.
 * - Ezra, https://www.youtube.com/watch?v=ISqUtff_eH0 [xem, tiếng Anh]:
 *   mưa làm đầy ao, vũng; con đực kêu gọi con cái; mỗi loài một tiếng kêu.
 *
 * Quy ước số liệu: mọi số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * chuyện cá tràn từ mương vào vũng (a1) là suy luận, chưa có nguồn đo riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', AMBER = '#d97706',
    LINE = '#334155', SLATE = '#64748b', BROWN = '#92400e', STRIPE = '#f59e0b',
    SAC = '#fef08a', WATER = '#bae6fd', WATER_ST = '#0284c7', SOIL = '#a16207',
    FISH = '#64748b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|°C|giờ|ngày|phút|tháng|đêm|câu|con|ổ|trứng|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|°C|h|days?|min|months?|nights?|sentences?|frogs?|clutches?|eggs?|times?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function ell(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function frog(cx, cy, sc, opts) {
    var o = opts || {};
    var rx = 16 * sc, ry = 12 * sc;
    var s = ell(cx - rx * 0.65, cy + ry * 0.65, 5.5 * sc, 3.6 * sc, BROWN, INK, 1.1) +
      ell(cx + rx * 0.65, cy + ry * 0.65, 5.5 * sc, 3.6 * sc, BROWN, INK, 1.1) +
      ell(cx, cy, rx, ry, BROWN, INK, 1.4) +
      path('M' + (cx - rx * 0.7) + ',' + (cy - ry * 0.2) + ' Q' + cx + ',' + (cy - ry * 0.65) + ' ' + (cx + rx * 0.7) + ',' + (cy - ry * 0.2), STRIPE, 2.6 * sc) +
      path('M' + (cx - rx * 0.7) + ',' + (cy + ry * 0.25) + ' Q' + cx + ',' + (cy + ry * 0.55) + ' ' + (cx + rx * 0.7) + ',' + (cy + ry * 0.25), STRIPE, 2.2 * sc) +
      circ(cx - rx * 0.42, cy - ry * 0.58, 2.8 * sc, '#ffffff', INK, 1) +
      circ(cx + rx * 0.42, cy - ry * 0.58, 2.8 * sc, '#ffffff', INK, 1) +
      circ(cx - rx * 0.42, cy - ry * 0.58, 1.3 * sc, INK) +
      circ(cx + rx * 0.42, cy - ry * 0.58, 1.3 * sc, INK);
    if (o.sac) s += circ(cx, cy + ry * 0.8, 9.5 * sc, SAC, AMBER, 1.5);
    return s;
  }

  function fish(cx, cy, sc) {
    return ell(cx, cy, 12 * sc, 6 * sc, FISH, INK, 1.2) +
      path('M' + (cx + 10 * sc) + ',' + cy + ' L' + (cx + 18 * sc) + ',' + (cy - 5 * sc) + ' L' + (cx + 18 * sc) + ',' + (cy + 5 * sc) + ' Z', INK, 1.1, FISH);
  }

  function rain(xs, y0) {
    var s = '';
    xs.forEach(function (x) { s += path('M' + x + ',' + y0 + ' L' + (x - 4) + ',' + (y0 + 14), '#2563eb', 2.4); });
    return s;
  }

  function puddleScene(opts) {
    var o = opts || {};
    var s = rect(14, 14, 372, 108, '#f8fafc', '#cbd5e1', 1.4, 10) +
      rect(14, 88, 372, 34, SOIL, INK, 1.2, 6);
    if (o.rain) s += rain([88, 132, 176, 220, 264, 308], 22);
    if (o.puddle) s += ell(200, 96, 112, 20, WATER, WATER_ST, 1.8);
    if (o.buried) {
      s += ell(200, 104, 24, 13, '#451a03', INK, 1.3) + frog(200, 104, 0.72, {});
    }
    if (o.frogs) {
      s += frog(152, 86, 0.85, { sac: true }) + frog(238, 86, 0.85, { sac: true });
    }
    if (o.eggs) {
      [[170, 94], [182, 98], [194, 92], [206, 98], [218, 94], [228, 98]].forEach(function (pt) {
        s += circ(pt[0], pt[1], 3, INK, '#94a3b8', 1.2);
      });
    }
    if (o.tadpoles) {
      [[156, 94], [194, 98], [232, 94]].forEach(function (pt) {
        s += circ(pt[0], pt[1], 3.5, INK) + path('M' + (pt[0] + 3.5) + ',' + pt[1] + ' Q' + (pt[0] + 10) + ',' + (pt[1] - 4) + ' ' + (pt[0] + 15) + ',' + pt[1], INK, 1.6);
      });
    }
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    puddleScene({ rain: true, puddle: true, frogs: true }) +
    lab(200, 152, 'sao mưa xong kêu đông vậy?', 'why so loud after rain?', RED, 22) +
    same(200, 198, '?', RED, 26),
    222
  );

  var figDry = card(
    puddleScene({ buried: true }) +
    lab(200, 154, 'mùa khô: núp dưới đất ẩm', 'dry season: buried in soil', BROWN, 22),
    194
  );

  var figCall = card(
    puddleScene({ rain: true, puddle: true, frogs: true, eggs: true }) +
    lab(200, 154, 'con đực kêu, trứng nổi', 'males call, eggs in water', BLUE, 22),
    194
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật (Malaysia)', 'Measured figures', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 86, '~5 700 trứng; nở ~20 giờ', '~5 700 eggs; hatch ~20 h', AMBER, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, '~27 ngày lên bờ (bể: 15)', '~27 d to land (tank: 15)', BLUE, 22),
    208
  );

  var figSummary = card(
    puddleScene({ rain: true, puddle: true, frogs: true }) +
    path('M200,126 V226', '#cbd5e1', 2) +
    lab(104, 150, 'da ẩm, núp', 'moist skin', BROWN, 22) +
    lab(296, 150, 'túi kêu gọi', 'vocal sac', BLUE, 22) +
    lab(104, 200, 'trứng ở nước', 'eggs in water', AMBER, 22) +
    lab(296, 200, 'có người lớn', 'with adults', RED, 22),
    240
  );

  var figC1 = card(
    rect(10, 16, 180, 88, '#ffffff', LINE, 1.5, 8) +
    rect(210, 16, 180, 88, '#ffffff', LINE, 1.5, 8) +
    ell(100, 60, 66, 22, WATER, WATER_ST, 1.5) +
    ell(300, 60, 66, 22, WATER, WATER_ST, 1.5) +
    lab(100, 132, 'ao cá: 2 ổ', 'fish pond: 2', SLATE, 22) +
    lab(300, 132, 'vũng mưa: 28', 'puddle: 28', BLUE, 22) +
    lab(200, 178, 'vũng mưa có lợi gì hơn?', 'why favour the puddle?', RED, 22),
    218
  );

  var figC2 = card(
    puddleScene({ rain: true, puddle: true, frogs: true }) +
    lab(200, 152, 'so năm nay với năm ngoái', 'compare this year vs last', BLUE, 22) +
    lab(200, 196, 'cách đếm nào hợp nhất?', 'which survey works best?', RED, 22),
    234
  );

  var figP1 = card(
    rect(10, 18, 180, 118, '#ffffff', LINE, 1.6, 8) +
    rect(210, 18, 180, 118, '#ffffff', LINE, 1.6, 8) +
    lab(100, 48, '28 °C, khô', '28 °C, dry', SLATE, 22) +
    lab(100, 102, 'nghe 1 con', '1 frog heard', INK, 22) +
    lab(300, 48, 'mưa 60 mm', '60 mm rain', BLUE, 22) +
    lab(300, 102, 'nghe 80 con', '80 frogs heard', INK, 22) +
    lab(200, 172, 'nhân tố nào, nhóm nào?', 'which factor and group?', RED, 22),
    212
  );

  var figP2 = card(
    rect(10, 18, 380, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Ễnh ương kêu để gọi mưa,', 'Frogs call to bring rain,', INK, 22) +
    lab(200, 104, 'bắt về cho kêu sẽ có mưa!', 'keep them to make rain!', INK, 22) +
    lab(200, 186, 'Bạn Quân nhầm ở chỗ nào?', 'Where is Quan wrong?', RED, 22),
    228
  );

  var figP3 = card(
    rect(14, 16, 372, 104, '#f8fafc', '#cbd5e1', 1.4, 10) +
    rect(14, 86, 372, 34, SOIL, INK, 1.2, 6) +
    circ(342, 40, 14, '#facc15', AMBER, 1.6) +
    ell(200, 96, 52, 9, '#e2e8f0', LINE, 1.4) +
    lab(200, 152, 'nắng gắt, cạn sau 10 ngày', 'hot sun, dry in 10 days', AMBER, 22) +
    lab(200, 198, 'nòng nọc sẽ ra sao?', 'what happens to tadpoles?', RED, 22),
    236
  );

  var figP4 = card(
    rect(8, 16, 384, 152, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '5 000 trứng -> 90% nở', '5 000 eggs -> 90% hatch', INK, 22) +
    lab(200, 112, '2% nòng nọc lên bờ', '2% of tadpoles land', BLUE, 22) +
    lab(200, 196, 'bao nhiêu ễnh ương con?', 'how many froglets?', RED, 22),
    238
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
      ['A', '90', '25'],
      ['B', '12', '0'],
      ['C', '40', '0'],
      ['D', '21', '6']
    ];
    var s = lab(52, 28, 'Vũng', 'Pool', SLATE, 22) +
      lab(182, 28, 'Ngày nước', 'Water days', SLATE, 22) +
      lab(320, 28, 'Số cá', 'Fish', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-pool="' + r[0] + '" data-days="' + r[1] + '" data-fish="' + r[2] + '"') +
        same(52, y0 + 24, r[0], INK, 22) +
        same(182, y0 + 24, r[1], INK, 22) +
        same(320, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≥ 30 ngày và 0 cá: ?', '≥ 30 days & 0 fish: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(10, 16, 180, 88, '#ffffff', LINE, 1.5, 8) +
    rect(210, 16, 180, 88, '#ffffff', LINE, 1.5, 8) +
    ell(100, 60, 62, 20, WATER, WATER_ST, 1.5) +
    circ(84, 60, 3, INK) + circ(104, 58, 3, INK) + circ(120, 62, 3, INK) +
    ell(300, 60, 62, 20, WATER, WATER_ST, 1.5) +
    lab(100, 132, 'trái: đầy', 'left: full', BLUE, 22) +
    lab(300, 132, 'phải: trống', 'right: empty', RED, 22) +
    lab(200, 178, 'mương tràn qua; nghi gì?', 'ditch overflowed; why?', RED, 22),
    218
  );

  var figA2 = card(
    rect(14, 24, 172, 108, '#ffffff', LINE, 1.8, 8) +
    rect(214, 24, 172, 108, '#ffffff', LINE, 1.8, 8) +
    lab(100, 84, 'đêm khô', 'dry night', INK, 22) +
    lab(300, 84, 'đêm mưa', 'rain night', INK, 22) +
    lab(200, 182, 'so 2 tháng sao công bằng?', 'compare 2 months fairly?', RED, 22),
    226
  );

  var figA3 = card(
    rect(8, 18, 384, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Ồn quá ngủ không được,', 'Too loud to sleep,', INK, 22) +
    lab(200, 104, 'mai lấp hết vũng sau hè!', 'fill every puddle tomorrow!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altPuddle = q('Vũng nước mưa màu xanh dương trên dải đất nâu có ễnh ương lưng nâu hai sọc vàng cam phồng túi kêu vàng nhạt dưới cằm.', 'Blue rainwater puddle on brown soil with brown chubby frogs showing orange-yellow side stripes and pale-yellow throat sacs.');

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
    id: 'b8-bullfrog-rain',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Môi trường và các nhân tố sinh thái: vì sao mùa nắng vắng bóng ễnh ương mà mưa đầu mùa vừa dứt lại kêu rền sau hè?',
      'Extension on Ecological factors: why do chubby frogs vanish all dry season yet chorus loudly right after the first rains?'
    ),
    terms: [
      q('nhân tố sinh thái', 'ecological factor'),
      q('nhân tố vô sinh', 'abiotic factor'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('độ ẩm', 'moisture'),
      q('môi trường sống', 'habitat'),
      q('sinh sản', 'reproduction'),
      q('quần thể', 'population'),
      q('kích thước quần thể', 'population size')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Facts thú vị', verified: '2026-12-31', title: q('Vì sao ễnh ương kêu như bò sau mưa?', 'Why does the chubby frog bellow after rain? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=5yBIO0o-8BI' },
      { kind: 'video', lang: 'en', source: 'Ezra', verified: '2026-12-31', title: q('Vì sao ếch kêu nhiều hơn sau mưa? (tiếng Anh)', 'Why do frogs croak more after rain?'), url: 'https://www.youtube.com/watch?v=ISqUtff_eH0' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Đám mưa đầu mùa trút xuống Cao Lãnh từ chiều. Mưa vừa dứt, ngoài mương sau hè rền lên "ềnh oàng, ềnh oàng" như bò rống. Con rọi đèn ra coi, thấy mấy con ếch tròn quay nổi trên vũng nước, cằm phồng như trái banh. Con thắc mắc: cả mùa nắng tụi nó trốn đâu mà giờ kéo ra đông dữ vậy?',
          'The first seasonal downpour hits Cao Lanh in the afternoon. Once it stops, the backyard ditch booms with loud calls. Shining a torch, you see plump frogs floating on a puddle with balloon-like throats and wonder where they hid all dry season.'
        ),
        prompt: q(
          'Vì sao sau trận mưa đầu mùa, ễnh ương lại kéo nhau ra vũng nước và kêu inh ỏi như vậy?',
          'Why do chubby frogs gather at puddles and call so loudly right after the first big rain?'
        ),
        figure: {
          svg: figHook,
          alt: q('Vũng nước mưa màu xanh trên đất nâu có hai con ễnh ương lưng nâu sọc vàng cam đang phồng túi kêu và dấu hỏi.', 'Blue rainwater puddle on brown soil with two striped brown chubby frogs inflating throat sacs and a question mark.')
        },
        options: [
          { text: q('Mưa làm kiến, mối bay ra nhiều nên ễnh ương kéo tới ăn và kêu báo nhau có mồi', 'Rain brings out ants and termites, so the frogs gather to eat and call others to the food') },
          { text: q('Có nước đọng mới đẻ trứng được nên con đực ra kêu cho con cái biết chỗ tìm tới', 'Standing water lets them lay eggs, so males call to guide females in') },
          { text: q('Nước mưa ngập hết hang nên ễnh ương phải chạy lên mặt đất, sợ quá mà kêu ầm lên', 'Rain floods their burrows, so the frogs run up to the surface and call out loudly in alarm') }
        ],
        answer: 1,
        reveal: q(
          'Ễnh ương cần có nước đọng mới đẻ trứng được; khi vũng nước hình thành, con đực nổi trên mặt nước phồng túi kêu để con cái biết chỗ tìm tới.',
          'Chubby frogs need standing water to lay eggs; once puddles form, males float and inflate their vocal sacs so females know where to find them.'
        )
      },

      explore: {
        intro: q(
          'Đêm mẫu giả sử: đầu mùa mưa, vừa mưa 30 mm, nghe được 40 con. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline night: early wet season, 30 mm rain, 40 frogs calling. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'b8-bullfrog-rain/lab',
        tasks: [
          { id: 'b8eu-t1', auto: true, text: q('Mở Đêm nay kêu nhiều hơn hay ít hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More or fewer frogs tonight? Get 4 cases right on the first guess.') },
          { id: 'b8eu-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8eu-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu đêm vừa đoán, những đêm làm số con kêu thay đổi có chung điều gì?', 'Answer for yourself, then tick: in the six nights, what do the ones that changed the calling have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cả mùa khô ễnh ương ở đâu và mưa xong chúng làm gì?', 'Where do chubby frogs stay in dry weather and what happens after rain?'),
            items: [
              { svg: figDry, alt: q('Con ễnh ương lưng nâu sọc vàng cam vùi mình trong hốc đất nâu vào mùa khô.', 'Brown striped chubby frog buried inside a brown soil burrow during dry weather.'),
                text: q('Da ễnh ương mỏng và ẩm, gặp nắng khô mất nước rất nhanh nên mùa khô nó vùi mình dưới đất.', 'Its thin moist skin loses water fast in dry sun, so it stays buried in soil during dry weather.') },
              { svg: figDry, alt: q('Ễnh ương núp chỗ râm ẩm trong môi trường sống quen thuộc quanh vườn.', 'Chubby frog sheltering in a damp shady spot within its backyard habitat.'),
                text: q('Chúng vẫn ở ngay **môi trường sống** quanh vườn, núp dưới lá khô hay hốc đất ẩm nên ít ai thấy.', 'They remain in the local **habitat**, hiding under damp leaves or burrows where few people notice them.') },
              { svg: figCall, alt: altPuddle,
                text: q('Tới mùa **sinh sản**, con đực nổi trên nước, phồng túi kêu dưới cằm phát tiếng rền gọi con cái.', 'During **reproduction**, males float on water and puff their throat sacs to call females.') },
              { svg: figCall, alt: altPuddle,
                text: q('Ễnh ương đẻ lớp trứng không vỏ cứng nổi trên nước; trứng nở ra nòng nọc bơi lội trong vũng.', 'Females lay shell-less floating eggs on water; the eggs hatch into tadpoles that swim in the pool.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ễnh ương từ trên trời rơi xuống theo mưa? Không: chúng vẫn ở quanh đó, chỉ vùi mình dưới đất nên ít ai thấy.', 'Do chubby frogs fall from the sky with rain? No: they live nearby, hidden underground until wet.') },
          {
            type: 'check',
            question: mc('b8eu-c1', 'explain',
              q('Giả sử ễnh ương có thể đẻ ở ao cá quanh năm hoặc vũng mưa sau hè; ao có 2 ổ trứng, vũng có 28 ổ. Vũng mưa có lợi gì hơn?',
                'Suppose frogs can lay in a year-round fish pond or a backyard rain puddle; counts show 2 clutches in the pond and 28 in the puddle. What favours the puddle?'),
              [
                [q('Nước mưa mới đọng sạch hơn nước ao nên trứng ít bị hư hơn trong những ngày đầu', 'Fresh rain water is cleaner than pond water, so fewer eggs go bad in the first days'),
                  q('Nước sạch hơn cũng là một ý. Nhưng trong ao còn ai đang sống mà vũng mới đọng chưa có?', 'Cleaner water is a fair idea. But who lives in the pond that a new puddle does not have?')],
                [q('Vũng nước mưa mới đọng chưa có cá nên trứng và nòng nọc ít bị ăn thịt hơn', 'Fresh rain puddles have no fish yet, keeping eggs and tadpoles safer'),
                  q('Vũng mới hình thành sau mưa không có sẵn cá săn mồi, giúp trứng và nòng nọc an toàn hơn nhiều so với ao cá.', 'Freshly formed rain puddles lack predatory fish, keeping eggs and tadpoles much safer than in a fish pond.'), true],
                [q('Vũng nước cạn nên nắng làm ấm nhanh, trứng ở đó nở sớm hơn trứng trong ao', 'A puddle is shallow and warms up fast in the sun, so eggs hatch sooner than in the pond'),
                  q('Ấm hơn thì có thể nở sớm hơn vài giờ. Nhưng trứng và nòng nọc còn gặp mối nguy nào ở ao?', 'Warmth may save a few hours. But what other danger do eggs and tadpoles face in the pond?')],
                [q('Ao rộng nên con đực và con cái khó tìm thấy nhau, vũng nhỏ thì gặp nhau dễ hơn', 'The pond is wide, so males and females miss each other, while a small puddle is easier'),
                  q('Tiếng kêu vang cả xóm thì ao rộng có làm chúng lạc nhau không? Nghĩ tới lúc trứng đã đẻ xong.', 'The call carries across the hamlet, so would a wide pond matter? Think about after the eggs are laid.')]
              ],
              q('Vũng nước mưa mới đọng sau hè chưa có cá, nên trứng và nòng nọc tránh được kẻ săn mồi. Ao cá đầy nước quanh năm nhưng có nhiều cá sẵn sàng ăn trứng và nòng nọc.',
                'A fresh rain puddle has no fish yet, sparing eggs and tadpoles from predators. A permanent fish pond stays full all year but contains fish that readily eat eggs and tadpoles.'),
              { svg: figC1, alt: q('So sánh ao cá có 2 ổ trứng và vũng nước mưa có 28 ổ trứng, hỏi vũng mưa có lợi gì hơn.', 'Comparison of a fish pond with 2 egg clutches and a rain puddle with 28 clutches, asking why the puddle is favoured.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ ổ trứng ễnh ương', 'Measured figures from real clutches'),
            items: [
              { svg: figRealNum, alt: q('Số đo thật ở Malaysia: khoảng 5 700 trứng mỗi ổ, nở sau khoảng 20 giờ.', 'Measured figures from Malaysia: about 5 700 eggs per clutch, hatching in ~20 h.'),
                text: q('Đo ở Malaysia: mỗi ổ có khoảng 5 700 trứng, nở thành nòng nọc chỉ sau khoảng 20 giờ.', 'Measured in Malaysia: one clutch holds ~5 700 eggs and hatches in about 20 h.') },
              { svg: figRealNum, alt: q('Khoảng 27 ngày thành ễnh ương con ngoài tự nhiên, còn trong bể ấm có nơi chỉ 15 ngày.', 'About 27 days to froglet outdoors, or as fast as 15 days in a warm tank.'),
                text: q('Khoảng 27 ngày thì thành ễnh ương con lên bờ; nuôi trong bể ấm có nơi chỉ mất 15 ngày.', 'It takes ~27 days to become a froglet outdoors, or just 15 days in a warm tank.') },
              { svg: figCall, alt: altPuddle,
                text: q('Từng nhóm sống chung quanh vườn tạo thành một **quần thể** có **kích thước quần thể** thay đổi theo mùa.', 'Frogs living together in the area form a **population** whose **population size** shifts by season.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Vũng nào có trứng cũng nở thành ễnh ương hết? Không: hơn 90% trứng nở nhưng rất ít con lớn tới lúc lên bờ.', 'Does every egg become a froglet? No: over 90% hatch, yet very few survive to leave the water.') },
          {
            type: 'check',
            question: mc('b8eu-c2', 'real-world',
              q('Giả sử nhóm con muốn biết năm nay ễnh ương quanh xóm nhiều hay ít hơn năm ngoái. Làm cách nào hợp nhất?',
                'Suppose your group wants to know if more or fewer chubby frogs live nearby this year than last year. Which method works best?'),
              [
                [q('Đếm vào buổi trưa ở cùng mấy chỗ mỗi tháng một lần, vì lúc đó sáng dễ thấy', 'Count at noon at the same spots once a month, as daylight makes them easy to see'),
                  q('Giữa trưa nắng ễnh ương đang ở đâu — lúc nào chúng mới ra nhiều và dễ ghi nhận nhất?', 'Where do chubby frogs hide at hot midday—when do they actually come out?')],
                [q('Lấy số đếm đêm mưa năm ngoái so với số đếm đêm khô năm nay, cùng một chỗ đứng', 'Compare last year on a rainy night with this year on a dry night, from the same spot'),
                  q('Một đêm mưa và một đêm khô khác hẳn thời tiết — so hai con số đó có công bằng không?', 'A rainy night and a dry night differ in weather—is comparing those two counts fair?')],
                [q('Hỏi thật nhiều người trong xóm coi năm nay nghe ồn hơn năm ngoái hay không', 'Ask many neighbours whether this year sounds noisier than last year or not'),
                  q('Hỏi nhiều người thì đỡ sót. Nhưng ai nhớ đúng được tiếng ồn của một năm trước?', 'Asking many helps. But who can remember exactly how loud it was a year ago?')],
                [q('Sau mỗi trận mưa lớn đầu mùa, đứng cùng mấy chỗ và cùng giờ tối đếm 5 phút', 'Count for 5 min at the same spots and evening hour after early heavy rains'),
                  q('Giữ cố định thời điểm đầu mùa mưa, cùng địa điểm, cùng giờ tối và cùng 5 phút giúp số đếm hai năm so được với nhau.', 'Keeping early-rain timing, spots, evening hour, and 5-min duration fixed makes both years comparable.'), true]
              ],
              q('Để so số lượng giữa hai năm, cần giữ giống nhau các điều kiện: cùng sau trận mưa lớn đầu mùa, cùng mấy vị trí, cùng giờ buổi tối và cùng đếm trong 5 phút.',
                'To compare two years fairly, keep conditions fixed: right after early heavy rains, at the same spots, at the same evening hour, counting for 5 min each time.'),
              { svg: figC2, alt: q('Vũng nước sau mưa có ễnh ương kêu, hỏi cách đếm nào hợp nhất để so hai năm.', 'Rain puddle with calling frogs, asking which survey method best compares two years.') })
          },
          { type: 'callout', kind: 'warning', text: q('Tối ra coi ễnh ương đi cùng người lớn, mang ủng, rọi đèn tránh rắn và mương sâu; không bắt hay dụi mắt vì da có chất nhờn, về rửa tay.', 'At night go with adults, wear boots and a torch for snakes and ditches; never grab frogs or rub eyes due to sticky mucus; wash hands.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: da ẩm núp mùa khô, túi kêu gọi bạn, trứng nở trong nước và đi cùng người lớn.', 'Summary of four points: moist skin hides when dry, male vocal sac, eggs in water, go with adults.') },
        keyPoints: [
          { svg: figDry, alt: q('Ễnh ương vùi mình trong đất vào mùa khô.', 'Chubby frog buried in soil during dry weather.'),
            text: q('Da mỏng ẩm nên mùa khô ễnh ương vùi mình dưới đất.', 'Thin moist skin makes chubby frogs stay buried when dry.') },
          { svg: figCall, alt: altPuddle,
            text: q('Con đực phồng túi kêu gọi con cái tới đẻ trứng.', 'Males puff vocal sacs to call females to lay eggs.') },
          { svg: figRealNum, alt: q('Một ổ khoảng 5 700 trứng, nở sau 20 giờ, 27 ngày lên bờ.', 'One clutch has ~5 700 eggs, hatching in 20 h, froglets in 27 days.'),
            text: q('Ổ khoảng 5 700 trứng, nở 20 giờ, 27 ngày lên bờ.', 'Clutches hold ~5 700 eggs, hatch in 20 h, land in 27 days.') },
          { svg: figHook, alt: altPuddle,
            text: q('Tối coi ễnh ương đi với người lớn, không bắt, rửa tay.', 'Watch at night with adults, never grab them, wash hands.') }
        ],
        links: [
          { lesson: 'b8-ecological-factors', note: q('Nối Môi trường và các nhân tố sinh thái: phân biệt nhân tố vô sinh như mưa, độ ẩm với nhân tố hữu sinh.', 'Links to Ecological factors: tell abiotic factors like rain and moisture from biotic factors.') },
          { lesson: 'b8-populations-communities', note: q('Nối Quần thể sinh vật và quần xã sinh vật: theo dõi kích thước quần thể ễnh ương qua các mùa mưa.', 'Links to Populations and communities: track chubby frog population size across rainy seasons.') }
        ]
      },

      practice: {
        questions: [
          mc('b8eu-p1', 'connect',
            q('Nối Nhân tố sinh thái: giả sử hai đêm cùng ấm 28 °C, tối như nhau; đêm trước trời khô nghe 1 con, đêm sau mưa 60 mm nghe 80 con. Nhân tố nào gây khác biệt, thuộc nhóm nào?',
              'Link to Ecological factors: suppose two nights share 28 °C and darkness; dry night has 1 frog calling, next night after 60 mm rain has 80. Which factor and group?'),
            [
              [q('Lượng mưa và độ ẩm; thuộc nhóm nhân tố vô sinh', 'Rainfall and moisture; an abiotic ecological factor'),
                q('Nhiệt độ và ánh sáng giống nhau, chỉ khác lượng mưa 60 mm và độ ẩm — đây là nhân tố vô sinh.', 'Temperature and light matched, only 60 mm rain and moisture changed—an abiotic factor.'), true],
              [q('Lượng mưa và độ ẩm; thuộc nhóm nhân tố hữu sinh', 'Rainfall and moisture; a biotic ecological factor'),
                q('Lượng mưa và độ ẩm có phải là sinh vật sống không mà xếp vào nhóm nhân tố hữu sinh?', 'Are rainfall and moisture living organisms that belong in the biotic group?')],
              [q('Nhiệt độ 28 °C buổi tối; thuộc nhóm nhân tố vô sinh', 'Evening temperature of 28 °C; an abiotic factor'),
                q('Đề đã cho cả hai đêm đều ấm đúng 28 °C — yếu tố giống hệt nhau có tạo ra chênh lệch 1 và 80 con không?', 'Both nights were 28 °C—can an unchanged factor explain the jump from 1 to 80 frogs?')],
              [q('Số lượng cá trong mương; thuộc nhóm nhân tố hữu sinh', 'Number of fish in the ditch; a biotic factor'),
                q('Đề không hề đổi số cá giữa hai đêm mà chỉ đổi giữa trời khô và mưa 60 mm — yếu tố nào đổi?', 'Fish numbers were not changed between the two nights—what actually changed from dry to 60 mm rain?')]
            ],
            q('Hai đêm cùng 28 °C và cùng tối, chỉ khác nhau ở lượng mưa 60 mm làm tăng độ ẩm và tạo vũng nước. Lượng mưa và độ ẩm thuộc nhóm nhân tố vô sinh.',
              'Both nights shared 28 °C and darkness; only 60 mm of rain raising moisture differed. Rainfall and moisture are abiotic ecological factors.'),
            { svg: figP1, alt: q('Hai khung so sánh: đêm 28 độ khô nghe 1 con và đêm 28 độ mưa 60 mm nghe 80 con, hỏi nhân tố nào và nhóm nào.', 'Two boxes comparing dry 28 °C night with 1 frog vs 60 mm rain 28 °C night with 80 frogs, asking factor and group.') }),
          mc('b8eu-p2', 'find-error',
            q('Bạn Quân nói: "Ễnh ương kêu là để gọi mưa, vậy muốn có mưa thì cứ bắt vài con về cho nó kêu". Bạn Quân nhầm chỗ nào?',
              'Quan says: "Chubby frogs call to bring rain, so just catch a few to make it rain!" Where is Quan wrong?'),
            [
              [q('Ễnh ương nghe được tiếng sấm ở xa nên kêu theo, vì vậy nó báo mưa chứ không gọi mưa', 'Frogs hear faraway thunder and call back, so they announce the rain rather than bring it'),
                q('Ý này nghe có lí. Nhưng trong câu chuyện, tiếng kêu nổi lên lúc nào so với cơn mưa?', 'That sounds sensible. But in the story, when did the calls begin compared with the rain?')],
              [q('Vài con kêu thì chưa đủ to, phải cả đàn cùng kêu một lúc thì mới có mưa được', 'A few frogs are not loud enough; a whole group must call together before rain can come'),
                q('Mưa từ đâu ra? Tiếng động lớn dưới đất có đổi được mây trên trời không?', 'Where does rain come from? Can loud sound on the ground change the clouds above?')],
              [q('Mưa tới trước tạo nước đọng rồi con đực mới kêu gọi con cái, chứ ễnh ương không gọi được mưa', 'Rain forms puddles first and then males call females; frogs cannot summon rain'),
                q('Bạn Quân đảo ngược nguyên nhân và kết quả: chính mưa tạo vũng nước mới khiến ễnh ương ra kêu gọi bạn.', 'Quan flipped cause and effect: rain creates puddles first, prompting males to call females.'), true],
              [q('Bắt về nhà thì ễnh ương sợ nên không kêu nữa, phải để ngoài mương thì mới gọi được mưa', 'At home the frogs are scared and go silent; they must stay in the ditch to bring the rain'),
                q('Thử nghĩ mùa khô: ễnh ương vẫn ở ngoài vườn đó, vậy trời có mưa không?', 'Think of the dry season: the frogs are still in the garden, so does it rain?')]
            ],
            q('Bạn Quân đã đảo ngược nguyên nhân và kết quả. Mưa lớn tới trước tạo độ ẩm và vũng nước, sau đó ễnh ương đực mới chui ra kêu gọi con cái tới sinh sản chứ không hề gọi được mưa.',
              'Quan reversed cause and effect. Rain arrives first, creating moisture and puddles, and then male frogs emerge to call females to breed—they cannot summon rain.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Quân nói ễnh ương kêu để gọi mưa nên bắt về cho kêu, hỏi bạn Quân nhầm chỗ nào.', 'Frame quoting Quan saying frogs call to bring rain so catching them makes rain, asking where Quan is wrong.') }),
          mc('b8eu-p3', 'what-if',
            q('Giả sử mưa to một trận rồi nắng gắt liên tục, vũng nước cạn sạch sau 10 ngày. Lứa nòng nọc trong vũng sẽ ra sao, vì sao?',
              'Suppose one heavy rain is followed by hot sun and the puddle dries completely after 10 days. What happens to the tadpoles, and why?'),
            [
              [q('Nòng nọc lớn nhanh hơn khi nước cạn dần nên kịp lên bờ đúng ngày thứ 10', 'Tadpoles grow faster as the water shrinks, so they reach land by day 10'),
                q('Nước cạn có thể làm nòng nọc lớn nhanh hơn chút. Nhưng nơi nhanh nhất từng đo được là mấy ngày?', 'Shrinking water may speed things a little. But what was the fastest time ever measured?')],
              [q('Lứa nòng nọc sẽ chết vì sau 10 ngày chưa kịp thành ễnh ương con lên bờ được', 'The tadpoles will die because 10 days is too short to become land-ready froglets'),
                q('Nòng nọc sống trong nước và cần khoảng 27 ngày (ít nhất 15 ngày ở bể ấm) mới thành ễnh ương con, nên vũng cạn sau 10 ngày sẽ làm chúng chết.', 'Tadpoles live in water and need ~27 days (at least 15 in warm tanks) to leave water, so drying in 10 days kills them.'), true],
              [q('Nòng nọc vùi mình trong bùn như ễnh ương lớn, chờ trận mưa sau rồi bơi tiếp', 'The tadpoles bury themselves in mud like adults and swim again after the next rain'),
                q('Con trưởng thành mới vùi mình dưới đất ẩm; nòng nọc sống trong nước có chịu được vũng cạn khô không?', 'Adults burrow in damp soil, not water-dwelling tadpoles—can tadpoles survive a dried puddle?')],
              [q('Nòng nọc tự trườn qua bùn ướt sang vũng nước khác còn sâu hơn ở gần đó', 'The tadpoles wriggle over the wet mud to another, deeper puddle that lies nearby'),
                q('Nòng nọc có chân chưa? Nắng gắt mấy ngày liền thì bùn giữa hai vũng còn ướt không?', 'Do tadpoles have legs yet? After days of strong sun, is the mud between puddles still wet?')]
            ],
            q('Ngoài tự nhiên nòng nọc cần khoảng 27 ngày (trong bể ấm cũng ít nhất 15 ngày) mới thành ễnh ương con lên bờ. Vũng nước cạn sạch sau 10 ngày khiến lứa nòng nọc chết vì chưa kịp lên bờ.',
              'Outdoors, tadpoles need ~27 days (at least 15 days even in warm tanks) to become land-ready froglets. If the puddle dries in 10 days, the tadpoles die before they can leave water.'),
            { svg: figP3, alt: q('Vũng nước bị nắng gắt làm cạn sau 10 ngày, hỏi lứa nòng nọc sẽ ra sao.', 'Puddle dried out under hot sun after 10 days, asking what happens to the tadpoles.') }),
          {
            id: 'b8eu-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử một ổ có 5 000 trứng; 90% số trứng nở thành nòng nọc; trong số nòng nọc, chỉ 2% lớn được thành ễnh ương con lên bờ. Có bao nhiêu ễnh ương con lên bờ?',
              'Suppose one clutch has 5 000 eggs; 90% hatch into tadpoles; of those tadpoles, only 2% grow into froglets leaving water. How many froglets leave water?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 5 000 trứng, 90% nở thành nòng nọc và 2% nòng nọc lên bờ, hỏi bao nhiêu ễnh ương con.', 'Box showing 5 000 eggs, 90% hatching, and 2% of tadpoles reaching land, asking how many froglets.') },
            answer: 90, tolerance: 0, unit: q('con', 'frogs'),
            commonErrors: [
              { value: 100, feedback: q('Con lấy luôn 2% của 5 000 trứng rồi: có phải cả 5 000 trứng đều nở thành nòng nọc không?', 'You took 2% directly of 5 000 eggs—did all 5 000 eggs hatch into tadpoles first?') },
              { value: 4500, feedback: q('4 500 mới là số nòng nọc nở ra; trong số đó chỉ 2% lên bờ được thì còn bao nhiêu con?', '4 500 is just the hatched tadpoles; if only 2% of them reach land, how many froglets is that?') },
              { value: 4600, feedback: q('Con đang cộng gộp hai phần trăm lại rồi: bước hai chỉ lấy 2% của số nòng nọc đã nở chứ không cộng thêm nhé?', 'You added the two percentages together; step two takes 2% of the hatched tadpoles, right?') }
            ],
            wrongFeedback: q('Tính thành hai bước: trước hết 90% của 5 000 trứng là mấy con nòng nọc, rồi 2% của số nòng nọc đó là mấy con?', 'Do it in two steps: first find 90% of 5 000 eggs for tadpoles, then 2% of that number—what do you get?'),
            hint: q('Lấy 5 000 nhân 90% được số nòng nọc, sau đó nhân tiếp với 2% thì ra bao nhiêu con?', 'Multiply 5 000 by 90% to get tadpoles, then multiply that result by 2%—how many frogs is that?'),
            explain: q('Số nòng nọc nở ra là 5 000 × 90% = 4 500 con. Số ễnh ương con lên bờ là 4 500 × 2% = 90 con.',
              'Hatched tadpoles: 5 000 × 90% = 4 500. Froglets leaving water: 4 500 × 2% = 90 frogs.')
          },
          {
            id: 'b8eu-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng của một mùa sinh sản ở ễnh ương.',
              'Put the 5 stages of a chubby frog breeding season in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Mưa lớn làm đất ướt, nước đọng thành vũng', 'Heavy rain wets the soil and forms puddles') },
              { text: q('Ễnh ương chui lên khỏi chỗ núp', 'Chubby frogs emerge from their shelters') },
              { text: q('Con đực nổi trên vũng nước, phồng túi kêu', 'Males float on puddles and puff vocal sacs') },
              { text: q('Con cái tìm tới và đẻ một lớp trứng nổi', 'Females arrive and lay a floating egg layer') },
              { text: q('Nòng nọc nở ra, lớn lên trong vũng', 'Tadpoles hatch and grow inside the puddle') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Mưa lớn đọng vũng -> ễnh ương chui lên -> con đực nổi trên nước phồng túi kêu -> con cái tới đẻ trứng nổi -> nòng nọc nở và lớn trong vũng.',
              'Heavy rain forms puddles -> frogs emerge -> males float and call -> females lay floating eggs -> tadpoles hatch and grow.')
          },
          mc('b8eu-p6', 'real-world',
            q('Bảng bốn vũng nước giả sử: nòng nọc cần vũng còn nước ít nhất 30 ngày và không có cá. Chọn vũng nào?',
              'Table of four supposed puddles: tadpoles need water for at least 30 days and zero fish. Which puddle fits?'),
            [
              [q('Vũng A, vì còn nước tới 90 ngày là lâu nhất trong bốn vũng', 'Puddle A, holding water for 90 days, the longest listed'),
                q('Vũng A còn nước lâu nhưng đang có 25 con cá thì có đạt yêu cầu không có cá không?', 'Puddle A lasts longest, yet does having 25 fish pass the zero-fish rule?')],
              [q('Vũng B, vì có 0 con cá nên nòng nọc không lo bị cá ăn', 'Puddle B, having 0 fish so tadpoles face no fish predators'),
                q('Vũng B không có cá nhưng chỉ còn nước 12 ngày có đạt ít nhất 30 ngày không?', 'Puddle B has 0 fish, yet do 12 water days meet the 30-day minimum?')],
              [q('Vũng C, còn nước 40 ngày và có 0 con cá, đạt cả hai mức', 'Puddle C, holding water 40 days with 0 fish, passing both'),
                q('Vũng C đạt đồng thời hai điều kiện: còn nước 40 ngày (≥ 30) và 0 con cá.', 'Puddle C meets both conditions: 40 water days (≥ 30) and 0 fish.'), true],
              [q('Vũng D, còn nước 21 ngày và chỉ có 6 con cá, mức trung bình', 'Puddle D, holding water 21 days with only 6 fish in between'),
                q('So 21 ngày với 30 ngày và 6 con cá với 0 con cá xem vũng D có đạt điều kiện nào không?', 'Compare 21 days with 30 days and 6 fish with 0 fish—does Puddle D pass either?')]
            ],
            q('Chỉ vũng C đạt cả hai điều kiện: còn nước 40 ngày (≥ 30 ngày) và 0 con cá. Vũng A có 25 cá, vũng B cạn sớm (12 ngày), vũng D trượt cả hai.',
              'Only Puddle C passes both rules: 40 water days (≥ 30 days) and 0 fish. Puddle A has 25 fish, B dries too fast (12 days), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn vũng nước giả sử: A 90 ngày và 25 cá; B 12 và 0; C 40 và 0; D 21 và 6.', 'Table of four supposed puddles: A 90 days and 25 fish; B 12 and 0; C 40 and 0; D 21 and 6.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về hai vũng nước sau mưa, cách so hai tháng ghi âm tiếng kêu và lời em nhỏ đòi lấp hết vũng sau hè.',
          'Three supposed cases on two rain puddles, comparing two months of frog recordings, and a sibling wanting to fill every backyard puddle.'
        ),
        questions: [
          mc('b8eu-a1', 'real-world',
            q('Giả sử hai vũng mưa sát nhau, cùng sâu, cùng có trứng; một tuần sau vũng trái đầy nòng nọc, vũng phải trống trơn mà nước vẫn đầy; mương cạnh vũng phải mới tràn qua. Nghi gì và kiểm sao?',
              'Suppose two equal rain puddles both have eggs; a week later the left is full of tadpoles, the right is empty yet still full of water; a nearby ditch overflowed into the right. Suspect and test?'),
            [
              [q('Nghi cá từ mương tràn vào ăn hết; người lớn kéo vợt mỗi vũng 5 lần ghi loài bắt được, mùa sau chắn lưới so lại', 'Suspect ditch fish; adults dip-net each puddle 5 times to log species, then screen one next year'),
                q('Kéo vợt kiểm trực tiếp xem vũng phải có cá không và mùa sau chắn lưới so hai vũng sẽ kiểm chứng đúng nguyên nhân.', 'Netting both puddles checks directly for fish, and screening one puddle next season verifies the cause.'), true],
              [q('Nghi vũng phải bị nắng chiếu nhiều hơn nên nước nóng; đo nhiệt độ hai vũng vào buổi trưa mỗi ngày', 'Suspect the right puddle gets more sun and heats up; measure both temperatures at noon each day'),
                q('Đo nhiệt độ là việc nên làm. Nhưng hai vũng sát nhau, còn chuyện gì mới xảy ra riêng ở vũng phải?', 'Measuring is a good step. But they lie side by side, so what happened only at the right puddle?')],
              [q('Nghi trứng ở vũng phải bị hư từ đầu nên không nở; mùa sau đếm lại số trứng ở cả hai vũng', 'Suspect the eggs on the right were bad and never hatched; count the eggs in both puddles next season'),
                q('Cũng có thể trứng hư. Nhưng đề còn cho một chuyện chỉ xảy ra ở vũng phải, đó là chuyện gì?', 'Bad eggs are possible. But the question tells of one event only at the right puddle: which one?')],
              [q('Nghi nước mương làm nòng nọc trôi sang vũng trái; đếm nòng nọc vũng trái coi có tăng gấp đôi không', 'Suspect the ditch water washed tadpoles into the left puddle; count whether the left has doubled'),
                q('Ý trôi đi cũng đáng nghĩ. Nhưng nước tràn chỉ cuốn đi thôi sao, nó có đem thứ gì vào không?', 'Being washed away is worth a thought. But does flood water only carry off, or also bring things in?')]
            ],
            q('Con mương tràn qua rất có thể đã đưa cá vào vũng phải ăn hết trứng và nòng nọc. Người lớn kéo vợt mỗi vũng 5 lần ghi lại loài bắt được để kiểm chứng, và mùa sau chắn lưới một vũng để so sánh.',
              'The overflowing ditch likely washed fish into the right puddle to eat the eggs and tadpoles. Adults can dip-net both puddles 5 times to log species, then screen one puddle next season to compare.'),
            { svg: figA1, alt: q('Hai vũng nước sát nhau: trái đầy nòng nọc, phải trống sau khi mương tràn qua, hỏi nghi gì và kiểm sao.', 'Two adjacent puddles: left full of tadpoles, right empty after ditch overflow, asking what to suspect and test.') }),
          mc('b8eu-a2', 'real-world',
            q('Giả sử nhóm bạn muốn kiểm xem ễnh ương kêu nhiều là nhờ mưa hay chỉ nhờ đêm ấm; họ ghi âm mỗi đêm suốt 2 tháng ở cùng một chỗ. So sao cho công bằng?',
              'Suppose a group tests whether louder frog choruses depend on rain or just warm nights by recording nightly at one spot for 2 months. How to compare fairly?'),
            [
              [q('Lấy 5 đêm mưa nóng nhất so với 5 đêm khô lạnh nhất trong cả 2 tháng để thấy rõ chênh lệch', 'Compare the 5 warmest rainy nights against the 5 coldest dry nights across the 2 months'),
                q('Đổi cả mưa lẫn nhiệt độ thì sao phân biệt được tiếng kêu tăng là nhờ mưa hay nhờ đêm ấm?', 'Changing both rain and temperature hides whether rain or warmth caused the louder chorus.')],
              [q('Chỉ chọn đúng 1 đêm mưa và 1 đêm khô có nhiều tiếng ồn nhất rồi kết luận luôn cho cả mùa', 'Pick just 1 rainy night and 1 dry night with loud sound and conclude for the whole season'),
                q('Chỉ so 1 cặp đêm duy nhất rất dễ gặp ngẫu nhiên — cần chọn nhiều đêm có nhiệt độ thế nào?', 'One pair of nights can easily be a fluke—how should you match temperature across many nights?')],
              [q('Đổi sang máy ghi âm tốt hơn ở tháng thứ hai để nghe rõ tiếng ễnh ương vào các đêm mưa hơn', 'Switch to a better recorder in month two so frog calls sound clearer on rainy nights'),
                q('Máy tốt hơn nghe rõ hơn thật. Nhưng số tiếng kêu tăng là do mưa hay do máy?', 'A better recorder does hear more. But is the rise due to rain or due to the machine?')],
              [q('Chọn nhiều đêm nhiệt độ gần bằng nhau, chỉ khác có mưa hay không; cùng giờ, cùng máy để so', 'Pick many nights of nearly equal warmth that differ only in rain; keep the same hour and recorder'),
                q('Giữ nhiệt độ gần bằng nhau, cùng giờ, cùng máy và so nhiều đêm mỗi loại mới tách riêng được ảnh hưởng của mưa.', 'Matching temperature, hour, and recorder across many nights of each type isolates the effect of rain fairly.'), true]
            ],
            q('Để so công bằng giữa mưa và đêm ấm, chọn nhiều cặp đêm có nhiệt độ gần bằng nhau, chỉ khác có mưa hay không, giữ cùng vị trí, cùng giờ và cùng máy ghi âm.',
              'For a fair comparison, select many nights with nearly equal temperatures that differ only in rainfall, keeping the same spot, hour, and recorder.'),
            { svg: figA2, alt: q('Hai khung trung tính đêm khô và đêm mưa, hỏi cách so hai tháng ghi âm cho công bằng.', 'Two neutral frames for dry night and rain night, asking how to compare two months of recordings fairly.') }),
          {
            id: 'b8eu-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Ồn quá ngủ không được, mai lấp hết mấy vũng nước sau hè cho tụi nó đi chỗ khác!". Con trả lời em thế nào?',
              'A younger sibling says: "It’s too loud to sleep—let’s fill every backyard puddle tomorrow to drive them away!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi lấp hết vũng nước sau hè vì ồn, hỏi con trả lời sao.', 'Neutral frame quoting sibling wanting to fill every backyard puddle due to noise, asking how you reply.') },
            points: [
              q('Nêu mặt có lợi: ễnh ương ăn kiến và mối, giúp vườn bớt sâu bọ.', 'Share the benefit: chubby frogs eat ants and termites around the yard.'),
              q('Nêu mặt cần lưu ý: vũng đọng sát nhà cũng có thể sinh lăng quăng, muỗi.', 'Share the concern: stagnant puddles right by the house can breed mosquito larvae.'),
              q('Đề xuất hợp lí: hỏi người lớn xem vũng nào nên giữ ngoài vườn, vũng nào nên lấp.', 'Suggest asking adults which yard puddles to keep and which near-house ones to fill.')
            ],
            model: q(
              'Khoan lấp hết em ơi! Ễnh ương kêu vài đêm mưa thôi nhưng chúng ăn kiến với mối giúp vườn mình đỡ sâu bọ. Tuy vậy, vũng nước đọng sát nhà cũng dễ có lăng quăng sinh muỗi. Mai mình hỏi ba mẹ xem vũng nào sát cửa cần lấp, còn chỗ xa ngoài vườn thì chừa lại nhé.',
              'Hold on before filling them all! Chubby frogs only chorus on rainy nights and they eat ants and termites in our yard. Still, puddles right next to the house can breed mosquito larvae. Let’s ask our parents tomorrow which near-door puddles to fill and which outer ones to keep.'
            ),
            explain: q('Câu trả lời tốt nhìn cả hai phía: ễnh ương ăn kiến, mối có ích, nhưng vũng sát nhà có thể sinh lăng quăng; vì vậy nên hỏi người lớn chọn vũng nào giữ, vũng nào lấp.',
              'A balanced reply weighs both sides: chubby frogs help by eating ants and termites, yet stagnant puddles near the house can breed mosquito larvae, so ask adults which to keep or fill.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: chọn 3 đêm khác nhau (có đêm mưa, có đêm khô), ngồi trong nhà lúc cùng một giờ, nghe 5 phút và ghi vào sổ: trời mưa hay khô, nóng hay mát, nghe được mấy kiểu tiếng kêu, ồn cỡ nào từ 0 tới 3; viết 2 câu nói con thấy gì và còn điều gì chưa chắc.',
          'At-home task: pick 3 different nights (both rainy and dry), sit indoors at the same hour, listen for 5 min, and log: rainy or dry, warm or cool, how many call types you hear, and loudness from 0 to 3; write 2 sentences on what you noticed and what remains uncertain.'
        )
      },

      review: {
        cards: [
          { id: 'b8eu-r1', front: q('Cả mùa khô ễnh ương trốn ở đâu và vì sao phải trốn?', 'Where do chubby frogs hide in the dry season and why?'),
            back: q('Chúng vùi mình dưới đất hoặc núp dưới lá ẩm vì da mỏng, ẩm, để ngoài nắng khô sẽ mất nước rất nhanh.', 'They burrow in soil or hide under damp leaves because their thin moist skin loses water fast in dry sun.') },
          { id: 'b8eu-r2', front: q('Con nào phát tiếng kêu inh ỏi sau mưa và kêu để làm gì?', 'Which frogs make the loud calls after rain, and why?'),
            back: q('Con đực nổi trên vũng nước, phồng túi kêu dưới cằm phát tiếng rền để con cái biết chỗ tới đẻ trứng.', 'Males float on puddles and inflate their throat vocal sacs so females know where to come lay eggs.') },
          { id: 'b8eu-r3', front: q('Số đo thật cho thấy một ổ trứng ễnh ương có khoảng bao nhiêu trứng và lớn mất bao lâu?', 'What do measured figures show for clutch size and development time?'),
            back: q('Ở Malaysia khoảng 5 700 trứng mỗi ổ, nở sau khoảng 20 giờ, khoảng 27 ngày thành con non (bể ấm có nơi 15 ngày).', 'In Malaysia ~5 700 eggs per clutch, hatching in ~20 h, taking ~27 days to froglet (15 days in warm tanks).') },
          { id: 'b8eu-r4', front: q('Vì sao nói ễnh ương kêu để gọi mưa là nhầm lẫn?', 'Why is saying chubby frogs call to bring rain a misconception?'),
            back: q('Mưa tới trước tạo độ ẩm và vũng nước rồi con đực mới ra kêu gọi bạn, chứ ễnh ương không làm trời mưa được.', 'Rain comes first to create moisture and puddles before males call females; frogs cannot summon rain.') },
          { id: 'b8eu-r5', front: q('Cần nhớ nguyên tắc an toàn nào khi buổi tối ra xem ễnh ương?', 'What safety rules apply when watching chubby frogs at night?'),
            back: q('Đi cùng người lớn, mang ủng, rọi đèn tránh rắn và mương sâu; không bắt, không dụi mắt vì da có chất nhờn, về rửa tay.', 'Go with adults wearing boots and a torch for snakes and ditches; never grab frogs or rub eyes; wash hands.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

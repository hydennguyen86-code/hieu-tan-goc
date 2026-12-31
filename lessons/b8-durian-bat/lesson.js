/* Lesson: b8-durian-bat — Dơi và sầu riêng: ai giúp hoa đêm thành trái? /
 * Bats and durian: who turns night flowers into fruit?
 * Bài mở rộng phần Quần xã và hệ sinh thái (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-db-why: b8db-c1 b8db-p1 b8db-p2 b8db-p3 b8db-a1
 * - b8-db-act: b8db-c2 b8db-p4 b8db-p5 b8db-p6 b8db-a2 b8db-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Bumrungsri và cộng sự (2009), Journal of Tropical Ecology, https://doi.org/10.1017/S0266467408005531 [trích]:
 *   tám cây bán hoang dã ở nam Thái Lan; hoa mở khoảng 16h–16h30, bao phấn nứt 19h30–20h, nhị rụng khoảng 1h sáng;
 *   sau hai tháng: quét phấn chéo 12,2%, tự nhiên 5,1%, chỉ côn trùng thì không có trái chín; dơi ghé 26,1 lượt/chùm/đêm.
 * - Wayo và cộng sự (2018), Journal of Tropical Ecology, https://doi.org/10.1017/s0266467418000019 [trích]:
 *   giống Monthong sau bốn tuần: quét phấn chéo 13,5%, tự nhiên 5,5%, côn trùng 3,3%, tự thụ phấn 2,0%; nơi ít dơi thì ong khoái cũng giúp được.
 * - Aziz và cộng sự (2017), Ecology and Evolution, https://doi.org/10.1002/ece3.3213 [trích]:
 *   đảo Tioman (Malaysia), máy quay ghi ít nhất chín loài ghé hoa, chỉ dơi và hoa cùng có lợi; dơi quạ giúp tăng số trái.
 * - Hoang Dã V365, https://www.youtube.com/watch?v=G6vftdm5aiQ [xem]:
 *   hoa nở một đêm, ong khoái ghé nhiều nhất nhưng dơi là kẻ thụ phấn chính; vườn Việt Nam chưa có số đo riêng.
 * - WWU Animal Behavior, https://www.youtube.com/watch?v=02-0pdr8ZKY [xem]:
 *   dơi ăn mật có mõm và lưỡi dài, bám vào hoa liếm mật, mỗi đợt ghé khoảng mười cây.
 *
 * Quy ước số liệu: mọi số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * chuyện rừng bần bị chặt làm vườn cách 8 km giảm trái (p1), mưa ba đêm (p3) và mỏ đá làm dơi bỏ hang (a1) là suy luận hợp lí, chưa có nguồn đo riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', BARK = '#92400e', CREAM = '#fef3c7', POLLEN = '#eab308',
    BAT = '#78350f', NIGHT = '#1e293b', DURIAN = '#15803d';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km|%|bông|trái|cây|đêm|tháng|phút|ngày|câu|lượt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km|%|flowers?|fruits?|trees?|nights?|months?|min|days?|sentences?|visits?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function nightBox(x, y, w, h) {
    return rect(x, y, w, h, NIGHT, LINE, 1.6, 10) +
      '<circle cx="' + (x + w - 22) + '" cy="' + (y + 20) + '" r="9" fill="#fef08a"/>' +
      '<circle cx="' + (x + w - 18) + '" cy="' + (y + 18) + '" r="8" fill="' + NIGHT + '"/>';
  }
  function cluster(cx, y) {
    return rect(cx - 56, y, 112, 10, BARK, '#78350f', 1.4, 4) +
      path('M' + (cx - 16) + ',' + (y + 10) + ' V' + (y + 28) + ' M' + cx + ',' + (y + 10) + ' V' + (y + 32) + ' M' + (cx + 16) + ',' + (y + 10) + ' V' + (y + 28), '#78350f', 2) +
      '<circle cx="' + (cx - 16) + '" cy="' + (y + 34) + '" r="9" fill="' + CREAM + '" stroke="#ca8a04" stroke-width="1.3"/>' +
      '<circle cx="' + cx + '" cy="' + (y + 38) + '" r="10" fill="' + CREAM + '" stroke="#ca8a04" stroke-width="1.3"/>' +
      '<circle cx="' + (cx + 16) + '" cy="' + (y + 34) + '" r="9" fill="' + CREAM + '" stroke="#ca8a04" stroke-width="1.3"/>' +
      '<circle cx="' + (cx - 16) + '" cy="' + (y + 42) + '" r="3" fill="' + POLLEN + '"/>' +
      '<circle cx="' + cx + '" cy="' + (y + 46) + '" r="3" fill="' + POLLEN + '"/>' +
      '<circle cx="' + (cx + 16) + '" cy="' + (y + 42) + '" r="3" fill="' + POLLEN + '"/>';
  }
  function bat(cx, cy, sc) {
    sc = sc || 1;
    var w = Math.round(28 * sc), h = Math.round(12 * sc);
    return path('M' + (cx - w) + ',' + cy + ' Q' + (cx - Math.round(w * 0.5)) + ',' + (cy - h) + ' ' + cx + ',' + cy +
      ' Q' + (cx + Math.round(w * 0.5)) + ',' + (cy - h) + ' ' + (cx + w) + ',' + cy +
      ' Q' + (cx + Math.round(w * 0.4)) + ',' + (cy + Math.round(h * 0.6)) + ' ' + cx + ',' + (cy + Math.round(h * 0.3)) +
      ' Q' + (cx - Math.round(w * 0.4)) + ',' + (cy + Math.round(h * 0.6)) + ' ' + (cx - w) + ',' + cy + ' Z', '#451a03', 1.4, BAT) +
      '<circle cx="' + cx + '" cy="' + (cy + 2) + '" r="3" fill="' + POLLEN + '"/>';
  }
  function bee(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="9" ry="5" fill="#facc15" stroke="#0f172a" stroke-width="1.4"/>' +
      path('M' + (cx - 2) + ',' + (cy - 4) + ' V' + (cy + 4) + ' M' + (cx + 3) + ',' + (cy - 4) + ' V' + (cy + 4), '#0f172a', 1.6);
  }
  function fruit(cx, cy) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="15" fill="' + DURIAN + '" stroke="#14532d" stroke-width="1.6"/>';
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    nightBox(46, 18, 308, 110) +
    cluster(152, 42) +
    bat(254, 88, 1.05) +
    lab(200, 158, 'ai giúp hoa đêm thành trái?', 'who turns night blooms to fruit?', RED, 22) +
    same(200, 204, '?', RED, 26),
    228
  );

  var figFlower = card(
    nightBox(64, 18, 272, 108) +
    cluster(200, 44) +
    lab(200, 160, 'mở cuối chiều, rụng nửa đêm', 'opens dusk, drops midnight', INK, 22),
    200
  );

  var figBat = card(
    nightBox(64, 18, 272, 108) +
    cluster(150, 44) +
    bat(242, 82, 1.05) +
    bee(278, 102) +
    lab(200, 160, 'dơi ăn mật và ong ghé đêm', 'nectar bat and bees at night', BLUE, 22),
    200
  );

  var figCoop = card(
    rect(14, 34, 152, 78, '#ffffff', '#ca8a04', 1.6, 10) +
    rect(234, 34, 152, 78, '#ffffff', GREEN, 1.6, 10) +
    lab(90, 78, 'dơi: mật', 'bat: nectar', '#92400e', 22) +
    lab(310, 78, 'cây: phấn', 'tree: pollen', GREEN, 22) +
    go(172, 62, 228, 62, BLUE, 3) +
    go(228, 86, 172, 86, GREEN, 3) +
    lab(200, 160, 'hai loài cùng có lợi', 'both species benefit', BLUE, 22),
    200
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo ở nam Thái Lan', 'Measured in southern Thailand', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, 'Dơi: ~26 lượt/chùm/đêm', 'Bats: ~26 visits/cluster', BLUE, 22) +
    rect(10, 132, 380, 58, '#ffffff', RED, 1.8, 10) +
    lab(200, 154, 'Tự nhiên ~5%; quét ~12%', 'Natural ~5%; hand ~12%', RED, 22),
    208
  );

  var figSummary = card(
    nightBox(92, 16, 216, 98) +
    cluster(164, 34) +
    bat(242, 74, 0.9) +
    path('M200,126 V232', '#cbd5e1', 2) +
    lab(100, 156, 'hoa nở đêm', 'night bloom', '#92400e', 22) +
    lab(300, 156, 'dơi chở phấn', 'bat carries', BLUE, 22) +
    lab(100, 206, 'cùng có lợi', 'cooperation', GREEN, 22) +
    lab(300, 206, 'giữ cây hoa', 'keep blooms', RED, 22),
    248
  );

  var figC1 = card(
    nightBox(22, 22, 164, 104) +
    cluster(104, 42) +
    rect(68, 56, 72, 54, '#e2e8f0', '#94a3b8', 1.6, 6, ' opacity="0.58"') +
    bee(104, 96) +
    nightBox(214, 22, 164, 104) +
    cluster(296, 42) +
    bee(296, 96) +
    lab(104, 150, 'lưới: 0 trái', 'mesh: 0 fruit', RED, 22) +
    lab(296, 150, 'trống: có trái', 'open: fruit', GREEN, 22) +
    lab(200, 204, 'vì sao cành trái không có?', 'why no fruit on left?', RED, 22),
    242
  );

  var figC2 = card(
    rect(34, 26, 332, 96, '#f8fafc', LINE, 1.6, 10) +
    fruit(96, 74) + fruit(164, 74) + fruit(232, 74) + fruit(300, 74) +
    lab(200, 154, 'cả vườn cùng 1 cây mẹ', 'all from 1 mother tree', INK, 22) +
    lab(200, 204, 'làm cách nào hợp nhất?', 'which fix works best?', RED, 22),
    242
  );

  var figP1 = card(
    rect(12, 28, 176, 92, '#ffffff', RED, 1.6, 8) +
    rect(212, 28, 176, 92, '#ffffff', LINE, 1.6, 8) +
    lab(100, 78, 'mất rừng', 'forest cut', RED, 22) +
    lab(300, 78, 'vườn 8 km', '8 km away', INK, 22) +
    lab(200, 152, 'hai năm sau trái giảm', 'fewer fruit 2 yr later', BLUE, 22) +
    lab(200, 202, 'nối hai chuyện này sao?', 'how do both connect?', RED, 22),
    240
  );

  var figP2 = card(
    rect(12, 18, 376, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Sáng nào nhị cũng rụng,', 'Stamens drop each morning,', INK, 22) +
    lab(200, 106, 'đuổi dơi sẽ nhiều trái!', 'chase bats for more fruit!', INK, 22) +
    lab(200, 188, 'Bạn Tú nhầm ở chỗ nào?', 'Where is Tu wrong?', RED, 22),
    230
  );

  var figP3 = card(
    nightBox(46, 20, 308, 104) +
    cluster(150, 44) +
    path('M230,36 L220,62 M260,36 L250,62 M290,36 L280,62 M245,74 L235,100 M275,74 L265,100', '#38bdf8', 2.4) +
    lab(200, 154, 'mưa to 3 đêm nở rộ', 'heavy rain 3 peak nights', BLUE, 22) +
    lab(200, 204, 'số trái sẽ ra sao, vì sao?', 'what happens and why?', RED, 22),
    242
  );

  var figP4 = card(
    rect(10, 18, 380, 134, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 56, '3 000 bông; 5%; giữ 40%', '3 000 blooms; 5%; keep 40%', INK, 22) +
    lab(200, 108, 'cả vườn có 8 cây', 'orchard has 8 trees', BLUE, 22) +
    lab(200, 192, 'giữ tất cả mấy trái?', 'total fruits kept?', RED, 22),
    234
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
      ['A', '3', '1'],
      ['B', '25', '6'],
      ['C', '8', '5'],
      ['D', '18', '2']
    ];
    var s = lab(56, 28, 'Vườn', 'Plot', SLATE, 22) +
      lab(170, 28, 'Hang (km)', 'Cave (km)', SLATE, 22) +
      lab(314, 28, 'Cây hoa', 'Blooms', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-plot="' + r[0] + '" data-km="' + r[1] + '" data-plants="' + r[2] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(170, y0 + 24, r[1], INK, 22) +
        same(314, y0 + 24, r[2], INK, 22);
    });
    return card(s + lab(200, 352, '≤ 10 km và ≥ 4 loài: ?', '≤ 10 km & ≥ 4 kinds: ?', RED, 22), 392);
  })();

  var figA1 = card(
    rect(12, 24, 176, 100, '#ffffff', LINE, 1.6, 8) +
    rect(212, 24, 176, 100, '#ffffff', LINE, 1.6, 8) +
    lab(100, 78, 'trái: đầy', 'left: full', RED, 22) +
    lab(300, 78, 'phải: cạn', 'right: empty', BLUE, 22) +
    lab(200, 154, 'bên trái có mỏ đá nổ mìn', 'quarry blasts near left', INK, 22) +
    lab(200, 204, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    242
  );

  var figA2 = card(
    rect(24, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    rect(220, 24, 156, 108, '#ffffff', LINE, 1.8, 8) +
    lab(102, 86, 'nhóm A', 'group A', INK, 22) +
    lab(298, 86, 'nhóm B', 'group B', INK, 22) +
    lab(200, 184, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 58, 'Dơi xấu hoắc, ghê quá,', 'Bats look scary and ugly,', INK, 22) +
    lab(200, 106, 'đuổi đi hết cho rồi!', 'chase them all away!', INK, 22) +
    lab(200, 188, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    226
  );

  var altFlower = q('Chùm hoa sầu riêng màu kem có chấm phấn vàng treo dưới cành nâu trong nền trời đêm.', 'Cream durian flower cluster with yellow pollen hanging below a brown branch at night.');
  var altBat = q('Con dơi ăn mật màu nâu xoè cánh và con ong nhỏ ghé chùm hoa sầu riêng ban đêm.', 'A brown nectar bat with spread wings and a small bee visiting durian flowers at night.');
  var altCoop = q('Hai mũi tên hai chiều giữa ô dơi có mật và ô cây có phấn: hai loài cùng có lợi.', 'Two-way arrows between bat gets nectar and tree gets pollen: both species benefit.');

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
    id: 'b8-durian-bat',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Quần xã và hệ sinh thái: hoa sầu riêng nở một đêm, ai giúp đậu trái?',
      'Extension on Communities and ecosystems: durian blooms one night—who helps set fruit?'
    ),
    terms: [
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('hệ sinh thái', 'ecosystem'),
      q('quan hệ hợp tác', 'mutualism'),
      q('nơi ở', 'habitat'),
      q('thụ phấn', 'pollination'),
      q('hạt phấn', 'pollen grain'),
      q('đầu nhụy', 'stigma')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Hoang Dã V365', verified: '2026-12-31', title: q('Hoa sầu riêng chỉ nở một đêm: ai kịp đến thụ phấn?', 'Durian flowers open for one night: who pollinates them? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=G6vftdm5aiQ' },
      { kind: 'video', lang: 'en', source: 'WWU Animal Behavior', verified: '2026-12-31', title: q('Dơi thụ phấn cho sầu riêng thế nào? (tiếng Anh)', 'How do bats pollinate durians?'), url: 'https://www.youtube.com/watch?v=02-0pdr8ZKY' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Tháng hoa, nhà cậu ở Phong Điền thơm nồng từ chạng vạng. Con ngồi võng ngó lên, thấy mấy bóng nhỏ xẹt qua dưới tán sầu riêng, đậu vô chùm hoa rồi bay liền. Sáng ra nhị rụng trắng gốc. Cậu nói: "Đêm nào tụi nó không tới, cậu phải thức cầm chổi lông đi quét phấn".',
          'In bloom season, your uncle’s orchard smells sweet at dusk. Looking up from a hammock, you see small dark shapes dart under durian branches, grab flower clusters, and fly off. Morning brings fallen stamens. Uncle says without them he must hand-brush pollen at night.'
        ),
        prompt: q('Mấy bóng nhỏ ấy là dơi ăn mật. Vì sao đêm nào tụi nó vắng mặt thì cậu lại phải thức quét phấn?', 'Those little shadows are nectar bats. Why must Uncle stay up brushing pollen on nights they stay away?'),
        figure: {
          svg: figHook,
          alt: q('Chùm hoa sầu riêng treo dưới cành trong đêm có con dơi ăn mật bay tới và dấu hỏi.', 'Durian flower cluster hanging at night with a nectar bat approaching and a question mark.')
        },
        options: [
          { text: q('Dơi bắt hết sâu bọ cắn hoa; vắng dơi thì cậu phải lấy chổi lông phủi sâu ra khỏi cánh hoa', 'Bats eat the insects that chew flowers; without them Uncle must brush the insects off the petals') },
          { text: q('Dơi liếm mật rồi vô tình chở hạt phấn sang hoa khác; vắng dơi thì người phải chở thay', 'Bats lick nectar and carry pollen to other flowers by accident; without them people must do it') },
          { text: q('Dơi đậu làm rung cành cho nhị già rụng bớt; vắng dơi thì cậu phải quét cho nhị rụng xuống', 'Landing bats shake the branch so old stamens fall; without them Uncle must sweep the stamens off') }
        ],
        answer: 1,
        reveal: q(
          'Đó là dơi ăn mật. Khi dơi thè lưỡi dài liếm mật, đầu và ngực cọ vào nhị rồi mang hạt phấn sang hoa khác giúp thụ phấn. Vắng dơi, nhà vườn thường phải thức quét phấn bằng tay.',
          'They are nectar bats. While licking nectar, pollen dusts their head and chest and transfers to other flowers. Without them, growers often hand-brush pollen at night.'
        )
      },

      explore: {
        intro: q(
          'Cành mẫu giả sử: 100 bông, để tự nhiên, hai tháng sau còn 5 trái. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline branch: 100 flowers, left natural, ~5 fruit after two months. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'b8-durian-bat/lab',
        tasks: [
          { id: 'b8db-t1', auto: true, text: q('Mở Đậu nhiều trái hơn hay ít trái hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More fruit set or fewer? Get 4 cases right on the first guess.') },
          { id: 'b8db-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8db-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm đổi số trái có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the fruit count have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Chuyện gì diễn ra quanh chùm hoa sầu riêng trong một đêm?', 'What happens around durian flower clusters in a single night?'),
            items: [
              { svg: figFlower, alt: altFlower,
                text: q('Hoa sầu riêng mở vào cuối chiều, tới nửa đêm thì nhị rụng gần hết.', 'Durian flowers open in late afternoon and drop most stamens by midnight.') },
              { svg: figFlower, alt: altFlower,
                text: q('Mỗi bông có cả nhị cho **hạt phấn** và **đầu nhụy** để nhận phấn.', 'Each flower holds stamens making **pollen grains** and a **stigma** receiving them.') },
              { svg: figBat, alt: altBat,
                text: q('Khách ban đêm gồm dơi ăn mật và ong khoái; dơi thè lưỡi liếm mật, lông cọ nhị.', 'Night visitors include nectar bats and giant honeybees; bats lick nectar, brushing stamens.') },
              { svg: figCoop, alt: altCoop,
                text: q('Dơi có mật ngọt, cây được **thụ phấn**: hai loài cùng có lợi là **quan hệ hợp tác**.', 'Bats get nectar while trees get **pollination**: both benefit in **mutualism**.') },
              { svg: figCoop, alt: altCoop,
                text: q('Dơi ăn mật quanh năm; hết mùa sầu riêng thì ghé hoa bần, hoa chuối, hoa so đũa.', 'Nectar bats feed year-round, visiting mangrove-apple, banana, and sesbania blooms off-season.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Hoa có đủ nhị nhụy thì tự lo được? Không: hoa sầu riêng vẫn cần khách ghé ban đêm mang hạt phấn.', 'Can flowers with both stamens and stigma manage alone? No: durian still needs night visitors carrying pollen.') },
          {
            type: 'check',
            question: mc('b8db-c1', 'explain',
              q('Giả sử cùng cây, cành trái bọc lưới chỉ vừa cho ong vào, cành phải để trống; ong ghé cả hai; hai tháng sau chỉ cành phải có trái. Vì sao?',
                'Suppose on one tree, the left branch wears mesh letting only bees in while the right stays open; bees visit both; after two months only the right has fruit. Why?'),
              [
                [q('Lưới giữ hơi ẩm lại quanh hoa nên hạt phấn ở cành trái bị ướt và dính cục', 'The mesh traps damp air, so pollen on the left branch gets wet and clumps'),
                  q('Lưới mắt to đủ cho con ong chui lọt thì có giữ được hơi ẩm lại không?', 'Can a mesh with holes big enough for a bee hold damp air in?')],
                [q('Lưới chặn dơi ăn mật; ong nhỏ ít chạm đầu nhụy và ít mang phấn từ cây khác', 'The mesh keeps out bats; small bees rarely brush the stigma or bring far pollen'),
                  q('Dơi ăn mật không vào được cành bọc lưới, còn ong nhỏ ít chạm đầu nhụy và ít mang phấn từ cây khác.', 'Nectar bats cannot pass the mesh, and tiny bees rarely brush stigmas or carry pollen across trees.'), true],
                [q('Ong mắc trong lưới nên cứ quanh quẩn ở một chùm, ăn hết mật mà hoa héo sớm', 'Bees stay trapped under the mesh, eat all the nectar and make the flowers wilt early'),
                  q('Cành phải ong cũng tới ăn mật. Vậy thứ gì tới được cành phải mà không tới được cành trái?', 'Bees feed on the right branch too. So what can reach the right branch but not the left?')],
                [q('Lưới che bớt nắng ban ngày nên lá ở cành trái làm ra ít chất nuôi trái non hơn', 'The mesh shades the leaves by day, so the left branch makes less food for its fruit'),
                  q('Lưới thưa thì nắng lọt gần hết. Thiếu chút nắng thì trái nhỏ đi hay mất sạch?', 'Open mesh lets most sun in. Would slightly less sun shrink the fruit or remove it all?')]
              ],
              q('Lưới mắt vừa cho ong vào nhưng chặn hẳn dơi ăn mật. Ong nhỏ nên ít chạm vào đầu nhụy và ít mang phấn từ cây khác sang, nên cành bọc lưới không giữ được trái.',
                'The mesh lets bees through but keeps nectar bats out. Small bees rarely brush the stigma or carry pollen from other trees, so the meshed branch keeps no fruit.'),
              { svg: figC1, alt: q('Cành trái bọc lưới chỉ ong vào không còn trái; cành phải để trống có trái, hỏi vì sao.', 'Left meshed branch with bees has 0 fruit; right open branch has fruit, asking why.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ nghiên cứu ở miền nam Thái Lan', 'Measured figures from southern Thailand studies'),
            items: [
              { svg: figRealNum, alt: q('Theo dõi tám cây bán hoang dã ở nam Thái Lan: dơi ghé khoảng 26 lượt mỗi chùm một đêm.', 'On eight semi-wild trees in southern Thailand, bats visited about 26 times per cluster nightly.'),
                text: q('Ở nam Thái Lan, dơi ghé mỗi chùm hoa khoảng 26 lượt một đêm.', 'In southern Thailand, bats visited each flower cluster about 26 times a night.') },
              { svg: figRealNum, alt: q('Sau hai tháng: hoa để tự nhiên còn khoảng 5 trong 100 bông giữ trái, quét phấn cây khác khoảng 12.', 'After two months: ~5 of 100 natural blooms kept fruit, versus ~12 with cross-tree hand brushing.'),
                text: q('Sau hai tháng: để tự nhiên giữ khoảng 5% trái, quét phấn cây khác khoảng 12%.', 'After two months: natural blooms kept ~5% fruit, versus ~12% brushed from another tree.') },
              { svg: figBat, alt: altBat,
                text: q('Ở giống Monthong nơi ít dơi, ong khoái vẫn có thể giúp đậu một phần trái.', 'On Monthong where bats are scarce, giant honeybees can still help set some fruit.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Con nào ghé hoa nhiều nhất thì giúp nhiều nhất? Không hẳn: phải xem khách có chạm đầu nhụy và mang phấn tốt không.', 'Does the most frequent visitor help most? Not always: it depends on touching the stigma and moving pollen.') },
          {
            type: 'check',
            question: mc('b8db-c2', 'real-world',
              q('Giả sử vườn nhà bạn toàn cây ghép từ đúng một cây mẹ, dơi tới đông mà trái vẫn thưa. Làm gì hợp nhất?',
                'Suppose an orchard has trees all grafted from one mother tree; bats visit often yet fruit stays sparse. What fix is best?'),
              [
                [q('Trồng xen thêm vài cây sầu riêng giống khác có mùa hoa nở cùng lúc trong vườn', 'Interplant another durian variety blooming at the same time'),
                  q('Trồng xen cây giống khác nở cùng lúc giúp dơi mang phấn chéo giữa các giống để tăng đậu trái.', 'Interplanting another variety blooming together lets bats cross-pollinate between trees for better fruit set.'), true],
                [q('Tưới thêm thật nhiều nước vào gốc cây đúng những đêm hoa đang nở rộ nhất', 'Water trunks heavily on peak bloom nights'),
                  q('Cậu vẫn tưới đều mỗi ngày. Trái thưa vì thiếu nước hay thiếu thứ gì khác?', 'The trees are watered daily. Is water really what this orchard lacks?')],
                [q('Bọc lưới kín từng chùm hoa suốt đêm để giữ hạt phấn khỏi rơi xuống mặt đất', 'Wrap every flower cluster tightly in mesh all night so pollen cannot fall off'),
                  q('Bọc kín rồi thì đêm đó dơi làm gì được với chùm hoa?', 'Once wrapped, what could the bats do with the flowers that night?')],
                [q('Tỉa bớt thật nhiều lá xanh trên tán để dơi nhìn thấy các chùm hoa rõ hơn', 'Prune away lots of healthy green leaves so bats can spot the flowers better'),
                  q('Đề nói dơi tới nhiều hay ít? Vậy có cần giúp dơi tìm hoa không?', 'Does the question say many bats or few? So do they need help finding flowers?')]
              ],
              q('Cả vườn ghép từ một cây mẹ nên hạt phấn giống hệt nhau. Trồng xen vài cây giống khác nở hoa cùng lúc giúp dơi mang phấn chéo qua lại, từ đó tăng tỉ lệ đậu trái.',
                'Trees grafted from one mother share identical pollen. Interplanting another variety that blooms at the same time lets visiting bats cross-pollinate and raise fruit set.'),
              { svg: figC2, alt: q('Vườn toàn cây ghép từ một cây mẹ, dơi tới đông mà trái thưa, hỏi làm cách nào hợp nhất.', 'Orchard all grafted from one mother tree with sparse fruit despite many bats, asking the best fix.') })
          },
          { type: 'callout', kind: 'warning', text: q('Không chạm dơi sống hay chết, không vào hang; thấy dơi rơi thì gọi người lớn; không trèo cây đêm hay đứng dưới cây sầu riêng mùa trái chín.', 'Never touch live or dead bats or enter bat caves; call an adult if one falls; never climb trees at night or stand under ripe durian.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: hoa nở đêm, dơi chở phấn, cùng có lợi, giữ cây hoa quanh năm.', 'Summary of four points: night bloom, bat carries pollen, cooperation, keep flowering trees.') },
        keyPoints: [
          { svg: figFlower, alt: altFlower, text: q('Hoa sầu riêng nở cuối chiều, nhị rụng gần hết lúc nửa đêm.', 'Durian flowers open at dusk and drop most stamens by midnight.') },
          { svg: figBat, alt: altBat, text: q('Dơi ăn mật cọ lông vào nhị và chở phấn giữa các cây.', 'Nectar bats brush stamens and carry pollen between durian trees.') },
          { svg: figCoop, alt: altCoop, text: q('Dơi có mật, cây đậu trái: hai loài có quan hệ hợp tác.', 'Bats get nectar, trees set fruit: a mutualistic partnership.') },
          { svg: figRealNum, alt: q('Giữ nơi ở và cây có hoa quanh năm giúp dơi ở lại.', 'Protecting habitats and year-round blooms helps bats stay.'),
            text: q('Bảo vệ nơi ở, giữ cây hoa quanh năm và không chạm dơi.', 'Protect habitats, keep year-round blooms, and never touch bats.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Nối Quần thể và quần xã: dơi ăn mật và cây sầu riêng gắn bó qua quan hệ hợp tác.', 'Links to Populations and communities: nectar bats and durian share a mutualistic link.') },
          { lesson: 'b8-ecosystem', note: q('Nối Hệ sinh thái: nguồn hoa quanh năm và nơi ở giúp quần thể dơi duy trì trong vùng.', 'Links to Ecosystems: year-round blooms and habitats sustain local bat populations.') }
        ]
      },

      practice: {
        questions: [
          mc('b8db-p1', 'connect',
            q('Nối Hệ sinh thái: giả sử cách vườn sầu riêng 8 km có rừng bần ven sông bị chặt sạch; vườn không mất cây nào mà hai năm sau trái giảm. Nối hai chuyện ấy ra sao?',
              'Link to Ecosystems: suppose a riverside mangrove forest 8 km from a durian orchard is cleared; the orchard loses no trees, yet two years later fruit drops. How do both connect?'),
            [
              [q('Rừng bần chắn gió cho vườn; mất rừng thì gió mạnh làm hoa rụng trước khi kịp mở cánh', 'The river trees sheltered the orchard; without them strong wind strips the flowers too early'),
                q('Hàng cây cách 8 km có chắn được gió cho vườn không? Còn vật gì mỗi đêm bay xa được như vậy?', 'Can trees 8 km away block wind for the orchard? What could travel that far each night?')],
              [q('Phấn cây bần bay theo gió sang vườn; mất rừng thì hoa sầu riêng thiếu phấn để đậu trái', 'Pollen from the river trees blew over; without it durian flowers lack pollen to set fruit'),
                q('Hoa sầu riêng cần phấn của loài nào? Cây bần có phải loài đó không?', 'Which species must durian pollen come from? Is the river tree that species?')],
              [q('Mất rừng bần làm dơi thiếu hoa ăn ngoài mùa sầu riêng nên dơi bỏ đi, vườn ít khách thụ phấn', 'Bats lose their off-season food and move away, so the orchard gets fewer pollinating visitors'),
                q('Rừng bần là nguồn mật ngoài mùa sầu riêng; mất rừng làm quần thể dơi giảm hoặc rời đi khiến vườn ít trái.', 'Mangroves feed nectar bats off-season; losing them reduces bats visiting the orchard during durian bloom.'), true],
              [q('Mất rừng bần thì nước sông mặn và đục hơn nên cây trong vườn sầu riêng yếu dần rồi ít ra hoa', 'Without the trees the river turns saltier and muddier, so orchard trees weaken and bloom less'),
                q('Nếu cây yếu đi thì hoa phải bớt, mà đề có nói hoa bớt không? Nghĩ xem loài nào cần cả hai nơi.', 'Weak trees would bloom less, but does the question say so? Which animal needs both places?')]
            ],
            q('Ngoài mùa sầu riêng, dơi ăn mật sống nhờ hoa của các cây khác như cây bần ven sông. Khi rừng bần bị chặt, dơi thiếu thức ăn nên giảm số lượng hoặc rời vùng, làm vườn sầu riêng ít khách thụ phấn hơn.',
              'Outside durian season, nectar bats rely on blooms like riverside mangroves. Clearing the forest cuts their food supply, reducing local bats and lowering pollination in the orchard.'),
            { svg: figP1, alt: q('Rừng bần cách 8 km bị chặt, hai năm sau vườn sầu riêng giảm trái, hỏi hai chuyện nối nhau ra sao.', 'Mangrove forest 8 km away cleared, durian fruit drops 2 years later, asking how they connect.') }),
          mc('b8db-p2', 'find-error',
            q('Bạn Tú nói: "Sáng nào nhị hoa cũng rụng đầy gốc, vậy là dơi phá hoa; giăng lưới đuổi hết dơi thì trái sẽ nhiều hơn!". Vì sao bạn Tú nhầm?',
              'Tu says: "Stamens litter the ground every morning so bats are wrecking flowers; netting out all bats will give more fruit!" Why is Tu wrong?'),
            [
              [q('Ong khoái mới là con cắn đứt nhị; phải đuổi ong đi, còn dơi thì để yên', 'Giant honeybees are the ones biting off stamens; chase the bees and leave the bats'),
                q('Nếu đêm đó không có con nào ghé, sáng ra nhị còn trên hoa không? Xem lại phần Vì sao.', 'If nothing visited that night, would stamens still be there at dawn? Check the Why part.')],
              [q('Dơi có làm rụng nhị thật, nhưng lưới giăng trong vườn thì không cản nổi dơi', 'Bats do knock the stamens off, but a net in the orchard could never stop them'),
                q('Bạn Tú nhầm vì lưới yếu, hay nhầm ngay từ chỗ đổ lỗi cho dơi?', 'Is Tu wrong about the net, or already wrong in blaming the bats?')],
              [q('Dơi chỉ phá trái chín chứ không phá hoa, nên đợi tới mùa trái chín mới cần giăng lưới', 'Bats spoil ripe fruit, not flowers, so the net is only needed in fruit season'),
                q('Mõm dài và cái lưỡi thè ra của loài dơi này hợp để ăn món gì?', 'What food do the long snout and long tongue of this bat suit?')],
              [q('Nhị rụng sau nửa đêm là tự nhiên; đuổi dơi làm mất khách thụ phấn nên trái ít đi', 'Stamens drop naturally after midnight; chasing bats removes pollinators'),
                q('Hoa chỉ nở một đêm nên nhị tự rụng lúc nửa đêm; đuổi dơi sẽ làm mất khách thụ phấn chính và giảm trái.', 'Flowers bloom one night and shed stamens naturally; keeping bats out removes key pollinators and cuts fruit.'), true]
            ],
            q('Hoa sầu riêng mở từ cuối chiều và tự rụng nhị khoảng nửa đêm, không phải do dơi phá. Nếu giăng lưới đuổi dơi thì mất khách thụ phấn chính, số trái đậu sẽ giảm mạnh chứ không tăng.',
              'Durian flowers open at dusk and naturally drop stamens around midnight rather than being wrecked by bats. Netting bats out removes key pollinators and cuts fruit set.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Tú nói nhị rụng là dơi phá hoa, đuổi dơi sẽ nhiều trái, hỏi bạn Tú nhầm ở đâu.', 'Frame quoting Tu saying fallen stamens mean bat damage and chasing bats adds fruit, asking where Tu is wrong.') }),
          mc('b8db-p3', 'what-if',
            q('Giả sử đúng 3 đêm hoa nở rộ thì mưa to từ chập tối tới gần sáng, dơi không bay ra được; cây vẫn khoẻ. Chuyện gì dễ xảy ra với số trái, vì sao?',
              'Suppose heavy rain pours from dusk to dawn on the 3 peak bloom nights so bats cannot fly out; trees stay healthy. What likely happens to fruit set, and why?'),
            [
              [q('Số trái tăng vì cây được tưới đẫm đúng lúc cần nước nhất để nuôi hoa thành trái', 'More fruit, since the trees get a good soaking just when flowers need water most'),
                q('Nước đủ rồi, nhưng để thành trái thì bông hoa còn cần nhận thứ gì trong đêm đó?', 'Water is plenty, but what else must a flower receive that night to become fruit?')],
              [q('Số trái giảm mạnh vì hoa nở một đêm mà mưa cản dơi bay và dễ rửa trôi hạt phấn', 'Far fewer fruits, as rain keeps bats in and washes pollen off one-night flowers'),
                q('Hoa chỉ mở trọn một đêm; mưa lớn suốt đêm ngăn dơi bay tới và rửa trôi phấn nên ít bông thụ phấn kịp.', 'Flowers last one night; heavy rain keeps bats grounded and washes pollen away, leaving few pollinated.'), true],
              [q('Số trái giữ nguyên y như nắng ráo vì hoa đóng cánh lại chờ hết 3 đêm mưa mới mở', 'Fruit stays unchanged because flowers close up and wait 3 rainy nights to reopen'),
                q('Hoa sầu riêng đã mở cuối chiều thì tới nửa đêm chuyện gì xảy ra với nhị hoa?', 'Once durian flowers open at dusk, what happens to their stamens by midnight?')],
              [q('Số trái gần như cũ vì ban ngày hôm sau có ong mật và bướm tới làm thay cho dơi', 'About the same fruit, since honeybees and butterflies do the job the next day'),
                q('Sáng hôm sau nhị đã rụng gần hết. Ong tới lúc ấy còn phấn để mang không?', 'By morning most stamens are gone. Is there still pollen for bees to carry then?')]
            ],
            q('Số trái dễ giảm mạnh. Hoa sầu riêng chỉ mở một đêm rồi rụng nhị; mưa to suốt 3 đêm nở rộ khiến dơi không bay ra được và nước mưa còn dễ làm trôi hạt phấn nên rất ít bông kịp thụ phấn.',
              'Fruit set likely drops sharply. Durian flowers bloom for one night only; heavy rain across 3 peak nights grounds bats and washes pollen away, leaving very few pollinated.'),
            { svg: figP3, alt: q('Trời đêm mưa to suốt 3 đêm hoa nở rộ trên chùm hoa sầu riêng, hỏi số trái ra sao và vì sao.', 'Heavy night rain during 3 peak bloom nights over durian flowers, asking what happens to fruit count and why.') }),
          {
            id: 'b8db-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử mỗi cây có 3 000 bông; cứ 100 bông có 5 bông thành trái non; người lớn chỉ giữ 40% trái non cho cây khỏi kiệt. Vườn 8 cây giữ bao nhiêu trái?',
              'Suppose each tree has 3 000 flowers; 5 of every 100 become young fruits; adults keep only 40% so trees stay strong. How many fruits are kept across 8 trees?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 3 000 bông mỗi cây, 5% thành trái non, giữ 40%, vườn 8 cây, hỏi giữ mấy trái.', 'Box showing 3 000 blooms per tree, 5% young fruit, keep 40%, 8 trees, asking total fruits kept.') },
            answer: 480, tolerance: 0, unit: q('trái', 'fruits'),
            commonErrors: [
              { value: 60, feedback: q('Con tính đúng số trái giữ lại trên 1 cây rồi; đề hỏi cả vườn có 8 cây nhé?', 'You found the right fruits kept for 1 tree; how many across all 8 trees?') },
              { value: 1200, feedback: q('Con tính tổng trái non cả vườn mà quên bước người lớn chỉ giữ lại 40% rồi?', 'That is all young fruits before thinning—remember adults keep only 40%?') },
              { value: 720, feedback: q('Con tính nhầm phần 60% bị tỉa bỏ thay vì phần 40% giữ lại trên cây nhé?', 'You computed the 60% thinned off instead of the 40% kept on the trees?') }
            ],
            wrongFeedback: q('Kiểm lại ba bước: tìm số trái non mỗi cây từ 3 000 bông, lấy 40% giữ lại, rồi nhân cho 8 cây nhé?', 'Recheck three steps: find young fruits per tree from 3 000 blooms, take 40% kept, then multiply by 8 trees?'),
            hint: q('Mỗi cây đậu mấy trái non? Giữ 40% của số đó là mấy trái một cây? Cả 8 cây nhân lên mấy?', 'How many young fruits per tree? What is 40% kept on one tree? Multiply by 8 trees?'),
            explain: q('Mỗi cây đậu 3 000 × 5 : 100 = 150 trái non. Giữ lại 40% được 150 × 40 : 100 = 60 trái mỗi cây. Cả 8 cây giữ 60 × 8 = 480 trái.',
              'Each tree sets 3 000 × 5 ÷ 100 = 150 young fruits. Keeping 40% gives 60 per tree. Across 8 trees, 60 × 8 = 480 fruits.')
          },
          {
            id: 'b8db-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng diễn ra trong một đêm giúp hoa sầu riêng thành trái non.',
              'Put the 5 stages of one night turning a durian flower into young fruit in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Hoa mở ra vào cuối chiều, đầu nhụy đã sẵn sàng nhận phấn', 'The flower opens at dusk with its stigma ready for pollen') },
              { text: q('Bao phấn nứt ra, để lộ lớp hạt phấn vàng bên ngoài', 'Anthers split open, exposing yellow pollen grains outside') },
              { text: q('Dơi chúi đầu vào hoa liếm mật, hạt phấn dính vào lông', 'A bat dips into the flower for nectar and pollen sticks to its fur') },
              { text: q('Dơi bay sang cây khác, lông dính phấn chạm vào đầu nhụy', 'The bat flies to another tree and pollen-dusted fur brushes a stigma') },
              { text: q('Bầu nhụy được thụ phấn lớn dần lên thành trái non', 'The pollinated ovary swells gradually into a young fruit') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Hoa mở, đầu nhụy sẵn sàng -> bao phấn nứt -> dơi liếm mật dính phấn -> dơi bay sang cây khác chạm đầu nhụy -> bầu nhụy lớn thành trái non.',
              'Flower opens -> anthers split -> bat feeds and picks up pollen -> bat brushes another tree’s stigma -> ovary grows into young fruit.')
          },
          mc('b8db-p6', 'real-world',
            q('Bảng bốn mảnh vườn giả sử định trồng sầu riêng: cậu cần cách hang dơi không quá 10 km và có ít nhất 4 loại cây có hoa quanh năm. Chọn mảnh nào?',
              'Table of four supposed orchard plots: Uncle needs ≤ 10 km from a bat cave and ≥ 4 other flowering plant kinds year-round. Which plot fits?'),
            [
              [q('Mảnh A, vì chỉ cách hang dơi 3 km là gần hang nhất trong bảng', 'Plot A, only 3 km from the bat cave, the closest in the table'),
                q('Mảnh A gần hang 3 km nhưng chỉ có 1 loại cây hoa có đạt mức ít nhất 4 loại không?', 'Plot A is 3 km away, yet does 1 flowering plant kind meet the 4-kind minimum?')],
              [q('Mảnh B, vì có tới 6 loại cây có hoa cho dơi ăn quanh năm', 'Plot B, having 6 kinds of flowering plants for bats year-round'),
                q('Mảnh B có 6 loại cây hoa nhưng cách hang tới 25 km có nằm trong mức không quá 10 km không?', 'Plot B has 6 plant kinds, yet is 25 km within the 10 km distance limit?')],
              [q('Mảnh C, cách hang 8 km và có 5 loại cây hoa, đạt cả hai mức', 'Plot C, 8 km from the cave with 5 plant kinds, meets both'),
                q('Mảnh C đạt đồng thời hai điều kiện: cách hang 8 km (≤ 10 km) và có 5 loại cây hoa (≥ 4).', 'Plot C passes both limits: 8 km from the cave (≤ 10 km) and 5 flowering plant kinds (≥ 4).'), true],
              [q('Mảnh D, cách hang 18 km và có 2 loại cây hoa, nằm ở mức giữa', 'Plot D, 18 km from the cave with 2 plant kinds, near the middle'),
                q('So 18 km với mốc 10 km và 2 loại với mốc 4 loại xem mảnh D có đạt điều kiện nào không?', 'Compare 18 km against 10 km and 2 kinds against 4—does Plot D pass either?')]
            ],
            q('Chỉ mảnh C đạt cả hai điều kiện: cách hang dơi 8 km (≤ 10 km) và có 5 loại cây hoa (≥ 4). Mảnh A thiếu hoa (1), mảnh B quá xa (25 km), mảnh D trượt cả hai.',
              'Only Plot C meets both criteria: 8 km from the cave (≤ 10 km) and 5 flowering kinds (≥ 4). A lacks blooms (1), B is too far (25 km), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn mảnh vườn giả sử: A 3 km và 1 loài; B 25 và 6; C 8 và 5; D 18 và 2.', 'Table of four supposed plots: A 3 km and 1 kind; B 25 and 6; C 8 and 5; D 18 and 2.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về vườn trái giảm nửa trái cạnh mỏ đá, phép thử quét phấn và lời em nhỏ về dơi.',
          'Three supposed cases on an orchard near a quarry, a hand-pollination fair test, and a sibling’s view of bats.'
        ),
        questions: [
          mc('b8db-a1', 'real-world',
            q('Giả sử hai vườn cùng giống, hoa ra đều; vườn trái giảm nửa số trái, sáng sớm mật còn đầy đế hoa (vườn phải cạn); gần vườn trái có mỏ đá mới nổ mìn. Nghi gì và kiểm sao?',
              'Suppose two identical orchards bloom equally; the left loses half its fruit with full morning nectar (right is empty), near a new blasting quarry. What to suspect and test?'),
            [
              [q('Nghi dơi rời nơi ở nên ít ghé vườn trái; đặt máy quay đếm dơi hai vườn cùng đêm và quét phấn thử vài chùm vườn trái', 'Suspect bats left their roost so fewer visit left; film bat visits at both orchards on the same nights and hand-brush test clusters on left'),
                q('Đếm lượt dơi ở hai vườn cùng đêm và quét phấn thử vài chùm kiểm trực tiếp xem thiếu khách thụ phấn hay không.', 'Counting bat visits at both orchards on identical nights plus hand-brushing test clusters directly tests pollinator loss.'), true],
              [q('Nghi cây vườn trái bị thiếu phân bón gốc; bón gấp đôi lượng phân hoá học cho cả vườn rồi chờ tới năm sau xem lại', 'Suspect the left trees lack root fertilizer; double chemical fertilizer across the whole orchard and wait until next year'),
                q('Hoa hai vườn ra đều như nhau, vậy cây có yếu không? Mật còn đầy kể điều gì?', 'Both orchards bloom equally, so are the trees weak? What does leftover nectar tell you?')],
              [q('Nghi giống sầu riêng vườn trái đậu trái kém; ghép giống mới lên hết các cây rồi vài năm sau đếm lại số trái', 'Suspect a poor variety on the left; graft a new one onto every tree and count again in a few years'),
                q('Đề nói giống hai vườn khác nhau hay cùng? Năm trước vườn trái có bị vậy không?', 'Are the two varieties different or the same? Did this happen in earlier years?')],
              [q('Nghi bụi đá bám làm hoa mau hư; rửa hoa, bón thêm phân và giăng đèn cùng lúc ở vườn trái rồi xem có khá hơn', 'Suspect rock dust on the flowers; wash them, add fertiliser and hang lights all at once, then see if it helps'),
                q('Làm ba việc cùng lúc, nếu trái nhiều lên thì con biết nhờ việc nào?', 'With three changes at once, how would you know which one helped?')]
            ],
            q('Mật còn đầy vào sáng sớm gợi ý ít dơi ghé vườn trái, rất có thể do mỏ đá nổ mìn làm dơi bỏ nơi ở. Kiểm bằng máy quay đếm lượt dơi hai vườn cùng các đêm, và nhờ người lớn quét phấn thử vài chùm vườn trái so với chùm để yên.',
              'Untouched morning nectar points to fewer visiting bats, likely driven from their roost by quarry blasts. Verify by filming bat visits at both orchards on the same nights and hand-brushing test clusters on the left.'),
            { svg: figA1, alt: q('Vườn trái mật còn đầy gần mỏ đá nổ mìn; vườn phải mật cạn, hỏi nghi gì và kiểm thế nào.', 'Left orchard has full nectar near quarry blasts; right has empty nectar, asking what to suspect and test.') }),
          mc('b8db-a2', 'real-world',
            q('Giả sử một nhóm muốn biết người lớn quét phấn bằng tay có làm đậu thêm trái không. Bày thử sao cho công bằng?',
              'Suppose a group wants to test if an adult hand-brushing pollen increases fruit set. How should they run a fair test?'),
            [
              [q('Quét phấn cho cả một vườn cây lớn khoẻ, rồi so số trái với một vườn cây nhỏ khác giống ở xã bên cạnh', 'Hand-brush a whole healthy orchard and compare fruit count with a younger orchard of another variety nearby'),
                q('Khác vườn, khác tuổi và khác giống thì làm sao biết chênh lệch số trái là do quét phấn bằng tay?', 'Different orchards, ages, and varieties hide whether hand-brushing caused the difference.')],
              [q('Quét phấn lên 50 bông vào đêm nắng ráo rồi so với 50 bông để tự nhiên ở một đêm mưa to gió lớn tuần sau', 'Brush 50 flowers on a clear night and compare with 50 natural flowers during a stormy night next week'),
                q('Khác thời tiết giữa hai đêm làm điều kiện thụ phấn tự nhiên thay đổi — phép so sánh có công bằng không?', 'Comparing a clear night with a stormy night changes natural pollination conditions unfairly.')],
              [q('Chọn đúng 1 cành duy nhất, quét phấn cho toàn bộ bông trên cành đó rồi nhìn ước lượng xem trái có nhiều hơn năm ngoái', 'Pick just 1 branch, brush all its flowers, and estimate by eye if it looks fuller than last year'),
                q('Không có cành đối chứng cùng đêm và chỉ làm trên 1 cành thì có đủ chắc chắn không?', 'With no unbrushed control on the same night and only 1 branch, can you tell reliably?')],
              [q('Cùng cây, cành cùng cỡ, cùng số bông, cùng đêm; chỉ khác quét hay không quét phấn cây khác; nhiều cây, 2 tháng sau đếm', 'Same tree, matching limbs, equal blooms, same night; vary only cross-tree brushing vs none; many trees, count after 2 months'),
                q('So sánh ngay trên cùng cây, cùng cỡ cành, cùng đêm và lặp trên nhiều cây rồi đếm sau 2 tháng là công bằng.', 'Comparing matching limbs on the same trees on the same night across many trees and counting after 2 months is fair.'), true]
            ],
            q('Cách thử công bằng là chọn trên cùng cây các cành cùng cỡ, cùng số bông, làm cùng đêm; chỉ khác có quét hay không quét phấn của cây khác; lặp trên nhiều cây và hai tháng sau đếm số trái còn lại.',
              'A fair test pairs matching limbs with equal flower counts on the same trees on the same night, varying only cross-tree hand-brushing versus none, across multiple trees and counting fruit after 2 months.'),
            { svg: figA2, alt: q('Hai khung trung tính nhóm A và nhóm B, hỏi bày thử công bằng đo hiệu quả quét phấn bằng tay ra sao.', 'Two neutral frames group A and group B, asking how to set up a fair hand-pollination test.') }),
          {
            id: 'b8db-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Dơi xấu hoắc, ghê quá, đuổi đi hết cho rồi!". Con trả lời em thế nào?',
              'A younger sibling says: "Bats look scary and ugly—let’s chase them all away!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ nói dơi xấu hoắc ghê quá đuổi đi hết cho rồi, hỏi con trả lời sao.', 'Neutral frame quoting sibling saying bats look ugly and to chase them away, asking how you reply.') },
            points: [
              q('Đừng đuổi: dơi ăn mật giúp thụ phấn cho hoa sầu riêng ban đêm để vườn đậu trái.', 'Do not chase them: nectar bats pollinate durian flowers at night so fruit sets.'),
              q('Nếu đuổi hết dơi, nhiều bông không đậu trái và nhà vườn phải thức quét phấn vất vả.', 'Chasing bats away cuts fruit set and forces growers to hand-brush blooms at night.'),
              q('Mình giữ khoảng cách, không chạm dơi hay phá nơi ở của chúng là vừa an toàn vừa có ích.', 'Keep a safe distance without touching bats or harming their habitat—safe and helpful.')
            ],
            model: q(
              'Đừng đuổi tụi nó em ơi! Dơi ăn mật nhìn lạ mắt vậy chứ là bạn của vườn sầu riêng: ban đêm dơi liếm mật rồi chở hạt phấn giúp hoa đậu trái. Đuổi hết dơi thì vườn ít trái, cậu phải thức khuya quét phấn mệt lắm; mình cứ đứng xa, không chạm vào dơi và giữ yên nơi ở cho nó là được.',
              'Don’t chase them away! Nectar bats may look strange, yet they help durian orchards by carrying pollen at night so fruit sets. Without them, fruit drops and growers must hand-brush in the dark; just stay back, never touch them, and leave their homes alone.'
            ),
            explain: q('Câu trả lời cần giải thích vai trò thụ phấn ban đêm của dơi ăn mật với vườn sầu riêng, hậu quả khi đuổi dơi, và cách ứng xử an toàn: giữ khoảng cách, không chạm dơi, không phá nơi ở.',
              'A good reply explains how nectar bats pollinate durian at night, what happens if they are driven away, and safe behaviour: keep distance, never touch bats, and protect habitats.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn chọn một cây có hoa gần nhà (chuối, bưởi, mướp, so đũa), ngồi cách 3 bước, đếm các con vật ghé hoa trong 10 phút lúc chiều và 10 phút lúc chập tối; làm 2 ngày; viết 2 câu nói giờ nào khách nào tới và vì sao; không hái hoa, không bắt con nào.',
          'At-home task: with an adult, pick a flowering plant nearby (banana, pomelo, loofah, sesbania), sit 3 steps back, count animal visitors for 10 min in late afternoon and 10 min at dusk over 2 days; write 2 sentences on which visitors come when and why; never pick blooms or catch animals.'
        )
      },

      review: {
        cards: [
          { id: 'b8db-r1', front: q('Hoa sầu riêng nở vào thời gian nào trong ngày và tới khi nào thì nhị rụng gần hết?', 'When do durian flowers open each day, and when do most stamens fall off?'),
            back: q('Hoa mở vào cuối chiều và tới khoảng nửa đêm thì nhị đã rụng gần hết.', 'Flowers open in late afternoon and drop most of their stamens by around midnight.') },
          { id: 'b8db-r2', front: q('Dơi ăn mật giúp hoa sầu riêng thụ phấn bằng cách nào?', 'How do nectar bats help pollinate durian flowers?'),
            back: q('Khi dơi thè lưỡi liếm mật, lông đầu và ngực cọ vào nhị rồi mang hạt phấn chạm đầu nhụy hoa khác.', 'While licking nectar, pollen sticks to the bat’s head and chest fur and brushes another flower’s stigma.') },
          { id: 'b8db-r3', front: q('Mối quan hệ giữa dơi ăn mật và cây sầu riêng gọi là gì và vì sao?', 'What is the relationship between nectar bats and durian trees called, and why?'),
            back: q('Là quan hệ hợp tác, vì cả hai loài cùng có lợi: dơi có mật ngọt còn cây được thụ phấn.', 'Mutualism (cooperation), because both species benefit: bats get nectar and trees get pollinated.') },
          { id: 'b8db-r4', front: q('Ngoài mùa hoa sầu riêng, dơi ăn mật sống nhờ nguồn thức ăn nào?', 'Outside durian blooming season, what food keeps nectar bats alive?'),
            back: q('Dơi ghé các loài cây có hoa nở khác mùa như hoa bần, hoa chuối, hoa so đũa để ăn mật quanh năm.', 'They visit other flowering plants such as mangrove-apple, banana, and sesbania year-round.') },
          { id: 'b8db-r5', front: q('Cần giữ quy tắc an toàn nào quanh dơi và vườn sầu riêng?', 'What safety rules should you follow around bats and durian orchards?'),
            back: q('Không chạm dơi sống hay chết, không vào hang dơi, không trèo cây đêm và không đứng dưới cây mùa trái chín.', 'Never touch live or dead bats, never enter caves, never climb trees at night, and avoid standing under ripe fruit.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

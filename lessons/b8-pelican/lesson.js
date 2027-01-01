/* Lesson: b8-pelican — Con bồ nông: cái túi dưới mỏ to vậy để làm gì? /
 * The pelican: what is that huge pouch under its bill for?
 * Mở rộng KHTN 8 — Sinh học: Hệ sinh thái và Quần thể sinh vật.
 *
 * Nguồn tham khảo (đọc ngày 2026-12-31; các mục ghi [trích] chỉ đọc đoạn trích đã kiểm chứng;
 * một số liên kết ngoài trong đề bị bộ lọc URL chặn nên chỉ ghi tên tài liệu và mã nhận diện):
 * - Animal Diversity Web, Đại học Michigan (Pelecanus philippensis) [trích]:
 *   bồ nông chân xám cần khoảng 1 000 g thức ăn mỗi ngày, chủ yếu là cá; giữ cá trong túi vừa đủ lâu để ép nước ra ở góc mỏ rồi nuốt; trời nóng há mỏ, rung túi làm mát.
 * - Audubon Magazine ("Paradise Found", Prek Toal, Campuchia) [trích]:
 *   từ khi có đội canh giữ khu làm tổ năm 2001, bồ nông chân xám tăng từ khoảng 1 400 lên 2 950 con vào năm 2010.
 * - BirdLife International (Factsheet: Spot-billed Pelican, Pelecanus philippensis) [trích]:
 *   loài gần bị đe doạ, sống ở vùng đất ngập nước, có gặp ở Việt Nam; bị ảnh hưởng khi khu làm tổ bị quấy phá, mất chỗ kiếm ăn.
 * - Video tham khảo (kiểm 2027-01-01):
 *   + Tiền Phong TV, https://www.youtube.com/watch?v=DTB6QgcYKMM [đọc lời thoại, tiếng Việt]
 *   + Animal Planet Plus, https://www.youtube.com/watch?v=sdMGF2o6O-M [đọc trọn lời thoại, tiếng Anh]
 *
 * Ghi chú: các tình huống thí nghiệm, số liệu trong câu hỏi (c1, c2, p3, p4, p6, a1, a2) và trò 1 đều là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, D = KL.widgets['b8-pelican/lab'].model.draw;
  var path = D.path, rect = D.rect, dot = D.dot, oval = D.oval,
    fish = D.fish, reeds = D.reeds, pelican = D.pelican;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    WATER = '#dbeafe', WATER_DK = '#2563eb', POUCH = '#f472b6', GRASS = '#16a34a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|g|kg|ngày|phút|giây|lượt|năm|câu|lần|hạt|hecta|buổi)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (birds?|g|kg|days?|min|s|trips?|years?|cases?|times?|buttons?|hectares?|mornings?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 4); }

  /* ===== Figures ===== */
  var figHook = card(
    rect(14, 14, 218, 160, '#f8fafc', LINE, 2, 10) +
    rect(24, 118, 198, 46, WATER, WATER_DK, 1.6, 6) +
    pelican(88, 106, 0.95, { full: true }) +
    reeds(30, 126, 22) + fish(192, 144, 0.85) +
    rect(246, 32, 138, 124, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(315, 106, '?', RED, 40) +
    lab(200, 210, 'túi da dưới mỏ để làm gì?', 'what is the pouch for?', BLUE),
    246
  );

  var figPouch = card(
    rect(14, 14, 178, 130, '#f8fafc', WATER_DK, 2, 10) +
    rect(22, 92, 162, 44, WATER, WATER_DK, 1.4, 6) +
    pelican(72, 92, 0.85, { full: true }) + fish(152, 114, 0.75) +
    rect(208, 14, 178, 130, '#fdf2f8', '#be185d', 2, 10) +
    rect(216, 92, 162, 44, WATER, WATER_DK, 1.4, 6) +
    pelican(266, 86, 0.85, { drops: true }) +
    lab(103, 178, 'múc cá, nước', 'scoops fish', WATER_DK) +
    lab(297, 178, 'ép nước, nuốt', 'drains then eats', '#be185d') +
    lab(200, 224, 'túi là vợt, không để dành', 'a net, not a pantry', BLUE),
    256
  );

  var figChain = card(
    rect(14, 18, 372, 132, '#f8fafc', LINE, 2, 10) +
    rect(28, 48, 86, 72, '#dcfce7', GREEN, 2, 8) + reeds(56, 108, 34) +
    go(118, 84, 148, 84, LINE, 3.5) +
    rect(152, 48, 86, 72, WATER, WATER_DK, 2, 8) + fish(198, 84, 1.3) +
    go(242, 84, 272, 84, LINE, 3.5) +
    rect(276, 48, 96, 72, '#fdf2f8', '#be185d', 2, 8) + pelican(306, 84, 0.55, {}) +
    lab(72, 188, 'tảo, cỏ', 'algae', GREEN) +
    lab(196, 188, 'cá nhỏ', 'small fish', WATER_DK) +
    lab(324, 188, 'bồ nông', 'pelican', '#be185d'),
    224
  );

  var figRealNum = card(
    lab(200, 26, 'Hai con số thật', 'Two real numbers', INK) +
    rect(4, 62, 392, 58, '#eff6ff', BLUE, 2, 10) +
    lab(200, 86, 'ăn mỗi ngày: ≈ 1 000 g cá', 'daily food: ~1,000 g fish', BLUE) +
    rect(4, 132, 392, 58, '#f0fdf4', GREEN, 2, 10) +
    lab(200, 154, 'Prek Toal: 1 400 → 2 950', 'Prek Toal: 1,400 → 2,950', GREEN),
    208
  );

  var figSummary = card(
    rect(16, 18, 168, 108, '#fdf2f8', LINE, 2, 10) +
    pelican(68, 76, 0.72, { drops: true }) +
    rect(216, 18, 168, 108, '#f0fdf4', LINE, 2, 10) +
    rect(226, 78, 148, 38, WATER, WATER_DK, 1.4, 6) + fish(280, 98, 0.9) + fish(330, 96, 0.9) + reeds(234, 86, 20) +
    path('M200,140 V266', '#cbd5e1', 2) +
    lab(100, 168, 'ép nước, nuốt', 'drains & eats', '#be185d') +
    lab(300, 168, 'đầm giàu cá', 'fish-rich marsh', GREEN) +
    lab(100, 228, 'rung làm mát', 'flutters to cool', BLUE) +
    lab(300, 228, 'đứng xa nhìn', 'watch from afar', RED),
    274
  );

  var figC1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(26, 114, 194, 42, WATER, WATER_DK, 1.6, 6) +
    pelican(86, 104, 0.9, { full: true, drops: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'sao cúi đầu trước khi nuốt?', 'why bow head before eating?', BLUE),
    246
  );

  var figC2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(26, 116, 194, 40, WATER, WATER_DK, 1.6, 6) +
    pelican(58, 106, 0.55, {}) + pelican(106, 106, 0.55, {}) +
    path('M148,36 V152', '#cbd5e1', 2) +
    pelican(174, 106, 0.55, {}) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so đàn và đi lẻ sao chắc?', 'how test flock vs solo?', BLUE),
    246
  );

  var figP1 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    rect(42, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(134, 62, 66, 62, '#f8fafc', LINE, 1.8, 6) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'con nào cùng vai trò?', 'which shares the same role?', BLUE),
    246
  );

  var figP2 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    dot(54, 52, 14, '#fde047', AMBER, 2) +
    pelican(96, 116, 0.9, { open: true }) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'bạn Phúc nhầm ở đâu?', 'where is Phuc wrong?', RED),
    246
  );

  var figP3 = card(
    rect(16, 20, 214, 146, '#ffffff', LINE, 2, 10) +
    dot(56, 46, 12, '#fde047', AMBER, 1.8) +
    rect(26, 94, 194, 62, '#d6c3a5', '#78350f', 2, 6) +
    reeds(52, 152, 18) + fish(140, 130, 0.75) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nước đục lâu, chim ra sao?', 'muddy water: then what?', RED),
    246
  );

  var figP4 = card(
    rect(8, 14, 186, 64, '#f8fafc', LINE, 2, 10, ' class="p4-tile"') +
    lab(101, 38, 'đàn 24 con', '24 birds', INK) +
    rect(206, 14, 186, 64, '#e0f2fe', BLUE, 2, 10, ' class="p4-tile"') +
    lab(299, 38, '30 ngày', '30 days', BLUE) +
    rect(8, 88, 186, 64, '#fef3c7', AMBER, 2, 10, ' class="p4-tile"') +
    lab(101, 112, '1 000 g/ngày', '1,000 g/day', AMBER) +
    rect(206, 88, 186, 64, '#dcfce7', GREEN, 2, 10, ' class="p4-tile"') +
    lab(299, 112, 'đổi ra kg?', 'total in kg?', GREEN) +
    rect(156, 162, 88, 44, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
    same(200, 194, '?', RED, 30) +
    lab(200, 236, 'cả đàn ăn hết bao nhiêu kg?', 'how many kg of fish total?', RED),
    274
  );

  var figP5 = (function () {
    var xs = [44, 122, 200, 278, 356];
    var s = '';
    xs.forEach(function (cx, i) {
      s += rect(cx - 27, 74, 54, 62, '#dbeafe', BLUE, 2.5, 10) + same(cx, 114, String(i + 1), BLUE, 26);
      if (i < 4) s += go(cx + 30, 105, xs[i + 1] - 30, 105, LINE, 3.5);
    });
    return card(s, 176);
  })();

  var figP6 = (function () {
    var rows = [
      ['A', '180 kg/ha', '180 kg / ha', '40 lượt', '40 trips'],
      ['B', '30 kg/ha', '30 kg / ha', '1 lượt', '1 trip'],
      ['C', '150 kg/ha', '150 kg / ha', '3 lượt', '3 trips'],
      ['D', '70 kg/ha', '70 kg / ha', '15 lượt', '15 trips']
    ];
    var s = lab(52, 28, 'Vùng', 'Site', INK) +
      lab(176, 28, 'Lượng cá', 'Fish', BLUE) +
      lab(318, 28, 'Thuyền', 'Boats', AMBER) +
      path('M4,62 H396', SLATE, 2);
    rows.forEach(function (r, i) {
      var y0 = 68 + 62 * i;
      s += rect(4, y0, 392, 58, '#ffffff', '#cbd5e1', 1.4, 6) +
        same(52, y0 + 37, r[0], INK) +
        lab(176, y0 + 24, r[1], r[2], INK) +
        lab(318, y0 + 24, r[3], r[4], INK);
    });
    return card(s + lab(200, 340, 'vùng nào đạt cả hai mức?', 'which site meets both?', BLUE), 380);
  })();

  var figA1 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(24, 114, 92, 42, WATER, WATER_DK, 1.4, 4) + pelican(56, 102, 0.55, {}) +
    path('M123,30 V156', '#cbd5e1', 2) +
    rect(130, 114, 92, 42, WATER, WATER_DK, 1.4, 4) +
    reeds(136, 120, 48) + reeds(162, 120, 52) + reeds(188, 120, 50) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'nghi gì và kiểm thế nào?', 'suspect what and test how?', BLUE),
    246
  );

  var figA2 = card(
    rect(16, 20, 214, 146, '#f8fafc', LINE, 2, 10) +
    rect(30, 96, 186, 56, WATER, WATER_DK, 1.8, 10) +
    dot(68, 118, 5, '#f59e0b', INK, 1.2) + dot(102, 126, 5, '#f59e0b', INK, 1.2) +
    dot(138, 116, 5, '#f59e0b', INK, 1.2) + dot(174, 128, 5, '#f59e0b', INK, 1.2) +
    dot(76, 62, 20, 'none', LINE, 2) + dot(168, 62, 20, 'none', LINE, 2) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 206, 'so hai cỡ vợt sao công bằng?', 'how test both nets fairly?', BLUE),
    246
  );

  var figA3 = card(
    rect(20, 24, 210, 138, '#f8fafc', LINE, 2, 10) +
    rect(28, 108, 194, 44, WATER, '#60a5fa', 1.4, 6) +
    pelican(132, 98, 0.72, {}) + pelican(176, 102, 0.65, {}) +
    rect(34, 64, 34, 44, '#fef3c7', '#92400e', 1.8, 4) +
    rect(246, 36, 136, 114, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
    same(314, 106, '?', RED, 38) +
    lab(200, 198, 'con nói gì và làm gì?', 'what do you say and do?', INK),
    238
  );

  var altPouch = q('Hai khung: bên trái bồ nông múc cá và nước làm túi phồng to; bên phải khép mỏ ép giọt nước chảy ra mép mỏ.',
    'Two frames: left pelican scooping fish and water with a full pouch; right closing its bill as water drops drain out.');
  var altChain = q('Chuỗi thức ăn ba ô nối bằng mũi tên: tảo và cỏ nước tới cá nhỏ rồi tới bồ nông.',
    'Three-box food chain joined by arrows: algae and water plants to small fish to pelican.');
  var altReal = q('Hai khung số thật: mỗi ngày ăn khoảng 1 000 g cá; đàn Prek Toal tăng từ 1 400 lên 2 950 con.',
    'Two real-number boxes: eats about 1,000 g fish daily; Prek Toal grew from 1,400 to 2,950 birds.');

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
    id: 'b8-pelican',
    version: 1,
    minutes: 30,
    summary: q('Bài mở rộng Hệ sinh thái: cái túi da dưới mỏ con bồ nông dùng làm vợt múc cá hay để dành đồ ăn, và vì sao đàn chim về lại Tràm Chim?',
      'An Ecosystem extension: is a pelican’s huge bill pouch a net or a pantry, and why did the flock return to Tram Chim?'),
    terms: [
      q('hệ sinh thái', 'ecosystem'),
      q('chuỗi thức ăn', 'food chain'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('sinh vật sản xuất', 'producer'),
      q('quần thể', 'population'),
      q('môi trường sống', 'habitat'),
      q('thích nghi', 'adaptation')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Tiền Phong TV', verified: '2027-01-01',
        title: q('Đàn bồ nông chân xám trở lại Tràm Chim sau 6 năm', 'Spot-billed pelicans return to Tram Chim after 6 years (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=DTB6QgcYKMM' },
      { kind: 'video', lang: 'en', source: 'Animal Planet Plus', verified: '2027-01-01',
        title: q('Túi mỏ bồ nông hoạt động ra sao (tiếng Anh)', 'How the Pelican Pouch Works'),
        url: 'https://www.youtube.com/watch?v=sdMGF2o6O-M' }
    ],
    steps: {
      hook: {
        scenario: q('Trên ti vi báo tin sáu con bồ nông chân xám về lại Vườn quốc gia Tràm Chim ở Đồng Tháp sau sáu năm vắng bóng. Con nào cũng có mỏ dài và túi da lủng lẳng; em nhỏ đoán nó để dành cá trong túi.',
          'TV news reports six spot-billed pelicans returning to Tram Chim National Park in Dong Thap after six years away. Each has a long bill with a dangling pouch; your little sibling guesses it stores spare fish inside.'),
        prompt: q('Có đúng là cái túi dưới mỏ con bồ nông dùng để đựng đồ ăn để dành không?',
          'Is the pelican’s bill pouch really used to store spare food for later?'),
        figure: { svg: figHook, alt: q('Con bồ nông thân xám trắng có túi tím hồng phồng trên mặt nước cạnh cá nhỏ và khung dấu hỏi.', 'Grey-white pelican with a full pinkish pouch on water beside a small fish and a question mark box.') },
        options: [
          { text: q('Đúng, nó gom đầy cá vào túi da rồi bay về gò đất cất ăn dần cả ngày', 'Yes, it packs the pouch full of fish and flies back to eat them slowly') },
          { text: q('Không, túi là cái vợt múc cá lẫn nước, ép nước ra rồi nuốt cá liền', 'No, it acts as a net to scoop fish, drain water, and swallow') },
          { text: q('Không, cái túi chỉ để chứa không khí giúp thân chim nổi nhẹ trên mặt đầm', 'No, the pouch only holds air so the big bird floats lightly on water') }
        ],
        answer: 1,
        reveal: q('Túi da co giãn hoạt động như cái vợt: bồ nông múc cả cá lẫn nước, khép mỏ ép nước chảy ra ở mép mỏ rồi ngửa cổ nuốt cá liền, không để dành.',
          'The stretchy pouch works like a scoop net: the pelican scoops fish and water, drains the water out its bill edges, and swallows the fish right away.')
      },
      explore: {
        intro: q('Đầm mẫu mỗi sáng đếm được 20 con chim nước ở trò 1 là tình huống giả sử. Con chọn một câu, đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.',
          'The 20-bird morning marsh in game 1 is a supposed model. Pick a case, guess first, then see the result. Only your first guess of each case counts.'),
        widget: 'b8-pelican/lab',
        tasks: [
          { id: 'b8xg-t1', auto: true, text: q('Mở Chim ghé nhiều hay ít? Đoán đúng ngay lần đầu ở 4 câu.', 'Open More birds visiting or fewer? Get 4 cases right on the first guess.') },
          { id: 'b8xg-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this sign tell us? Get 4 cases right on the first guess.') },
          { id: 'b8xg-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: ở trò 1, thay đổi nào làm chim ghé nhiều hơn, ít hơn hay gần như vẫn thế?', 'Answer for yourself, then tick: in game 1, which changes bring more birds, fewer, or about the same?') }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cái túi da là sự thích nghi cho đời sống bắt cá', 'The bill pouch is an adaptation for fishing'),
            items: [
              { svg: figPouch, alt: altPouch,
                text: q('Bồ nông có chân màng và túi da **thích nghi** để múc cá lẫn nước, ép nước ra rồi nuốt cá liền.', 'Pelicans have webbed feet and a pouch **adaptation** to scoop fish and water, drain water, and swallow right away.') },
              { svg: figChain, alt: altChain,
                text: q('Trời nóng, nó há mỏ rung túi làm mát; **chuỗi thức ăn** gồm tảo → cá nhỏ → bồ nông.', 'In heat, it opens its bill and flutters its pouch to cool; the **food chain** is algae → small fish → pelican.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Túi để dành cá ăn dần? Không: bồ nông ép nước chảy ra ở mép mỏ rồi ngửa cổ nuốt cá liền.', 'Does the pouch store spare fish? No: the pelican drains water out the bill edges and swallows fish at once.') },
          {
            type: 'check',
            question: mc('b8xg-c1', 'explain',
              q('Giả sử một con bồ nông vừa múc đầy túi cả nước lẫn cá, nặng hơn cả thân nó; nó chưa bay lên được mà cúi đầu một lát rồi mới nuốt. Vì sao?',
                'Suppose a pelican scoops a pouch full of water and fish heavier than its body; it cannot take off yet and bows its head before swallowing. Why?'),
              [
                [q('Nó chờ cá trong túi hết quẫy, vì cá còn quẫy thì không nuốt được', 'It waits until the fish stop thrashing, as live fish cannot be swallowed'),
                  q('Cá nhỏ thì nhẹ thôi; vậy trong túi còn thứ gì làm nó nặng hơn cả thân chim?', 'Small fish are light; what else in the pouch makes it heavier than the bird?')],
                [q('Phải ép nước ra trước, còn lại cá thì mới nuốt gọn và nhẹ để bay', 'It must drain water first so only fish stay, light enough to swallow and fly'),
                  q('Nước chiếm phần lớn khối lượng trong túi; ép nước ra hết mới giữ lại cá, nuốt gọn và đủ nhẹ để bay.', 'Water adds most of the weight; draining it leaves only fish to swallow cleanly and fly.'), true],
                [q('Nó đang cúi xuống uống hết sạch chỗ nước trong túi cho đỡ khát', 'It bows down to drink all the scooped water inside to quench its thirst'),
                  q('Nếu uống hết chừng đó nước thì thân chim có nhẹ đi để bay không?', 'If it drank all that water, would it become lighter for flying?')],
                [q('Nó đợi cái túi tiêu hoá sẵn đàn cá thành thức ăn lỏng mới nuốt xuống', 'It waits for the pouch to digest the fish into liquid food before swallowing'),
                  q('Thức ăn của chim được tiêu hoá ở đâu: ở túi dưới mỏ hay ở dạ dày?', 'Where is the food digested: in the bill pouch or in the stomach?')]
              ],
              q('Nước múc theo cá rất nặng; bồ nông phải cúi đầu ép nước chảy ra qua mép mỏ trước, chỉ giữ lại cá để nuốt gọn và đủ nhẹ cất cánh.',
                'Scooped water is very heavy; the pelican bows to drain water out the bill edges first, leaving only fish to swallow cleanly and take off.'),
              { svg: figC1, alt: q('Con bồ nông túi phồng to đang cúi đầu nhỏ giọt nước trên mặt đầm và khung dấu hỏi.', 'Pelican with a full pouch bowing its head as water drips back to the marsh beside a question mark box.') })
          },
          {
            type: 'chain',
            title: q('Hai con số thật về thức ăn và phục hồi quần thể', 'Two real numbers on food and population recovery'),
            items: [
              { svg: figRealNum, alt: altReal,
                text: q('Đại học Michigan: một con bồ nông chân xám là **sinh vật tiêu thụ**, ăn khoảng 1 000 g cá mỗi ngày.', 'University of Michigan: one spot-billed pelican is a **consumer** needing about 1,000 g of fish daily.') },
              { svg: figChain, alt: altChain,
                text: q('Prek Toal (Campuchia): nhờ canh giữ từ 2001, **quần thể** tăng từ 1 400 lên 2 950 con năm 2010.', 'Prek Toal (Cambodia): guarded since 2001, the **population** grew from 1,400 to 2,950 birds by 2010.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bồ nông nhiều thì đầm hết cá, nên đuổi đi? Không: chim ở lâu được là nhờ đầm giàu cá; đầm khoẻ có cả cá lẫn chim.', 'Chase pelicans away so fish stay? No: birds stay only where fish thrive; a healthy marsh holds both.') },
          {
            type: 'check',
            question: mc('b8xg-c2', 'real-world',
              q('Giả sử nhóm khoa học muốn biết bồ nông săn theo đàn có bắt được nhiều cá hơn săn một mình không. Cách nào chắc nhất?',
                'Suppose scientists want to know if flock-hunting pelicans catch more fish than solo hunters. Which test is clearest?'),
              [
                [q('Đếm đàn chim ở một đầm thật nhiều cá rồi đếm con đi một mình ở một đầm ít cá', 'Count a flock in a fish-rich marsh and a solo bird in a fish-poor marsh'),
                  q('Hai đầm có lượng cá khác hẳn nhau thì sao biết chênh lệch do cách săn hay do đầm?', 'If the two marshes differ in fish supply, can you tell whether hunting style caused the gap?')],
                [q('Đếm đúng một con đang đi trong đàn đúng một lần rồi rút ra kết luận ngay', 'Count just one bird inside a flock a single time and draw a conclusion'),
                  q('Chỉ quan sát một con đúng một lần có đủ đại diện và tránh may rủi không?', 'Is watching a single bird once enough to represent the group and avoid luck?')],
                [q('Đếm đàn săn vào lúc sáng sớm rồi đếm con đi một mình vào giữa trưa nắng', 'Count the hunting flock early in the morning and the solo bird at sunny noon'),
                  q('Sáng sớm và trưa nắng thì cá bơi ở độ sâu và mật độ có giống nhau không?', 'Do fish swim at the same depth and activity at early morning and sunny noon?')],
                [q('Cùng đầm, cùng sáng; đứng xa đếm nuốt cá 10 phút ở 20 con đàn và 20 con lẻ, 5 ngày', 'Same marsh and morning; count 10 min for 20 flock and 20 solo birds, 5 days'),
                  q('Giữ cùng đầm, cùng buổi sáng, cỡ mẫu 20 con mỗi nhóm và lặp 5 ngày giúp so sánh khách quan.', 'Keeping marsh and morning fixed with 20 birds per group across 5 days gives a clear comparison.'), true]
              ],
              q('Giữ nguyên cùng một đầm, cùng buổi sáng, đứng xa đếm số lần nuốt cá trong 10 phút của 20 con săn theo đàn và 20 con săn một mình trong 5 ngày mới tách riêng được ảnh hưởng của cách săn.',
                'Keeping the same marsh and morning while counting swallows in 10 min for 20 flock and 20 solo birds over 5 days isolates hunting style fairly.'),
              { svg: figC2, alt: q('Khung chia đôi: bên trái hai con bồ nông đi chung, bên phải một con đi lẻ, kèm dấu hỏi.', 'Split frame: two pelicans together on left, one solo pelican on right, beside a question mark box.') })
          },
          { type: 'callout', kind: 'warning', text: q('Coi chim nước thì đứng ở chòi hay trên bờ cùng người lớn, không ra mép nước một mình, không đuổi, không cho chim ăn.',
            'Watch waterbirds from a hide or shore with an adult; never approach the water edge alone, chase, or feed them.') }
        ]
      },
      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt: bồ nông ép nước nuốt cá, rung túi làm mát, cần đầm giàu cá và đứng xa nhìn.', 'Summary: pelicans drain water to swallow fish, flutter to cool, need rich marshes, and watch afar.') },
        keyPoints: [
          { svg: figPouch, alt: altPouch, text: q('Túi là cái vợt múc cá, ép nước ra rồi nuốt liền.', 'The pouch scoops fish, drains water, and swallows at once.') },
          { svg: figChain, alt: altChain, text: q('Chuỗi thức ăn: tảo, cỏ nước → cá nhỏ → bồ nông.', 'Food chain: algae and water plants → small fish → pelican.') },
          { svg: figRealNum, alt: altReal, text: q('Mỗi con ăn 1 000 g cá/ngày; Prek Toal tăng lên 2 950 con.', 'Eats 1,000 g fish daily; Prek Toal grew to 2,950 birds.') },
          { svg: figHook, alt: q('Đứng ở chòi cùng người lớn, không đuổi chim.', 'Watch from a hide with an adult, never chase birds.'), text: q('Coi chim từ chòi với người lớn, không đuổi hay cho ăn.', 'Watch from a hide with an adult; never chase or feed.') }
        ],
        links: [
          { lesson: 'b8-ecosystem', note: q('Nối với bài Hệ sinh thái: bồ nông là sinh vật tiêu thụ phụ thuộc vào tảo, cỏ nước và cá trong đầm.', 'Links to Ecosystem: pelicans are consumers depending on algae, water plants, and fish.') },
          { lesson: 'b8-populations-communities', note: q('Nối với bài Quần thể và quần xã: bảo vệ nơi làm tổ và nguồn cá giúp quần thể bồ nông phục hồi.', 'Links to Populations and communities: guarding nesting sites and fish lets the population recover.') }
        ]
      },
      practice: {
        questions: [
          mc('b8xg-p1', 'connect',
            q('Nối với bài Hệ sinh thái: bồ nông là sinh vật tiêu thụ ăn động vật. Loài nào dưới đây cũng có cùng vai trò đó?',
              'Link to Ecosystem: pelicans are consumers that eat animals. Which organism below shares that same role?'),
            [
              [q('Con rái cá lặn xuống kênh bắt cá nhỏ làm thức ăn nuôi con', 'An otter diving into the canal to catch small fish to feed its young'),
                q('Rái cá bắt cá ăn nên cũng là sinh vật tiêu thụ ăn động vật trong hệ sinh thái đất ngập nước.', 'Otters hunt fish, so they are also animal-eating consumers in the wetland ecosystem.'), true],
              [q('Con trâu đi dọc bờ đầm gặm cỏ xanh ăn mỗi buổi chiều', 'A water buffalo walking along the marsh bank grazing grass each afternoon'),
                q('Trâu ăn thực vật hay ăn động vật như bồ nông bắt cá?', 'Does a buffalo eat plants or animals the way pelicans eat fish?')],
              [q('Cây lục bình nổi trên mặt nước quang hợp tạo chất hữu cơ', 'Water hyacinth floating on the surface making food by photosynthesis'),
                q('Cây xanh tự tổng hợp chất hữu cơ nhờ ánh sáng là sinh vật sản xuất hay sinh vật tiêu thụ?', 'Are green plants making food from sunlight producers or consumers?')],
              [q('Đám nấm mọc trên khúc gỗ mục ẩm ven bờ đầm phân giải gỗ', 'Mushrooms growing on a damp rotting log along the marsh breaking down wood'),
                q('Nấm sống trên gỗ mục là sinh vật phân giải hay sinh vật tiêu thụ ăn động vật?', 'Are mushrooms on rotting wood decomposers or animal-eating consumers?')]
            ],
            q('Rái cá bắt cá ăn nên là sinh vật tiêu thụ ăn động vật giống bồ nông; trâu ăn thực vật, lục bình là sinh vật sản xuất, còn nấm là sinh vật phân giải.',
              'Otters hunt fish, making them animal-eating consumers like pelicans; buffaloes eat plants, water hyacinth is a producer, and mushrooms are decomposers.'),
            { svg: figP1, alt: q('Hai khung trung tính tượng trưng vai trò trong hệ sinh thái cạnh khung dấu hỏi.', 'Two neutral boxes representing ecosystem roles beside a question mark box.') }),
          mc('b8xg-p2', 'find-error',
            q('Bạn Phúc nói: “Trời nóng, con bồ nông há mỏ rung cái túi là nó đang gọi bạn tới ăn cá.” Bạn Phúc nhầm ở đâu?',
              'Phuc says: “In hot weather, a pelican opens its bill and flutters its pouch to call friends for fish.” Where is Phuc wrong?'),
            [
              [q('Nhầm vì bồ nông chỉ rung túi da khi đang lặn sâu xuống sát đáy đầm bắt cá', 'Wrong because pelicans only flutter their pouch while diving deep for fish'),
                q('Bồ nông há mỏ rung túi giữa trưa nắng trên bờ hay lúc đang lặn dưới nước?', 'Does it flutter its pouch in sunny heat on shore or while underwater?')],
              [q('Nhầm vì nó rung túi để giũ sạch hết cá con còn mắc trong kẽ mỏ ra ngoài', 'Wrong because it flutters its pouch to shake out leftover small fish'),
                q('Nếu để giũ cá con thì nó phải rung túi ngay sau khi bắt cá; vậy sao lại rung lúc trưa nắng?', 'To shake out fish it would flutter right after a catch; so why at hot noon?')],
              [q('Nhầm vì nó làm vậy để hơi nước bay bớt cho thân mát hơn, giống chó thè lưỡi thở', 'Wrong: it evaporates moisture to cool its body, much like a panting dog'),
                q('Há mỏ và rung túi làm hơi nước bay nhanh hơn giúp hạ nhiệt cơ thể, không phải gọi bạn ăn cá.', 'Opening the bill and fluttering speeds evaporation to cool down, not to call friends.'), true],
              [q('Nhầm vì bồ nông rung túi là để doạ mấy con chim khác tránh xa chỗ nó đang đứng nghỉ', 'Wrong because it flutters the pouch to scare other birds away from its spot'),
                q('Lúc trời mát mà có chim khác tới gần, nó có rung túi như lúc trưa nắng không?', 'On a cool day with other birds nearby, would it flutter as it does at hot noon?')]
            ],
            q('Trời nóng, bồ nông há mỏ và rung túi để hơi nước bay bớt làm mát cơ thể, tương tự cách con chó thè lưỡi thở, không phải gọi bạn tới ăn cá.',
              'In hot weather, opening the bill and fluttering the pouch evaporates moisture to cool the body like a panting dog, not to call friends for fish.'),
            { svg: figP2, alt: q('Con bồ nông dưới nắng trưa đang há mỏ cạnh khung dấu hỏi.', 'Pelican under a midday sun with an open bill beside a question mark box.') }),
          mc('b8xg-p3', 'what-if',
            q('Giả sử nước đầm bị đục ngầu nhiều tháng liền, nắng không xuống tới tảo và cây cỏ dưới nước. Số bồ nông ghé đầm dễ ra sao?',
              'Suppose marsh water stays muddy for months so sunlight cannot reach underwater algae and plants. How will pelican visits likely change?'),
            [
              [q('Tăng vọt lên nhiều hơn, vì nước đục khiến cá không nhìn thấy mỏ chim thò xuống', 'Surge much higher, because muddy water hides the dipping bill from fish'),
                q('Nếu tảo và cây cỏ dưới nước thiếu ánh sáng nhiều tháng thì nguồn cá có còn nhiều không?', 'If algae and water plants lack sunlight for months, will fish stay plentiful?')],
              [q('Giữ nguyên y hệt như cũ, vì bồ nông chỉ ăn cá chứ không ăn tảo hay cây cỏ nước', 'Stay exactly the same, because pelicans eat only fish and never eat algae or plants'),
                q('Bồ nông ăn cá nhỏ; vậy cá nhỏ sống nhờ ăn thứ gì?', 'Pelicans eat small fish; so what do the small fish live on?')],
              [q('Tăng nhẹ vào buổi trưa, vì nước đục mát hơn nên bồ nông khỏi cần rung túi làm mát', 'Rise slightly at noon, because muddy water is cooler so pelicans need less cooling'),
                q('Chim ở lại một cái đầm nhiều tháng là nhờ chỗ đó có thứ gì?', 'What must a marsh have for birds to stay there for months?')],
              [q('Dễ ít đi rõ rệt: tảo và cỏ nước giảm làm cá giảm, chim thiếu thức ăn nên bỏ đi', 'Likely drop sharply: fewer algae and plants mean fewer fish, so birds leave'),
                q('Thiếu nắng làm tảo và cỏ nước giảm, kéo theo cá nhỏ giảm nên bồ nông thiếu thức ăn và rời đầm.', 'Less sunlight cuts algae and plants, reducing fish so pelicans leave for food.'), true]
            ],
            q('Nước đục chắn nắng làm tảo và cỏ nước (sinh vật sản xuất) suy giảm, kéo theo cá nhỏ giảm mạnh; thiếu thức ăn nên số bồ nông ghé đầm dễ giảm và bỏ đi.',
              'Muddy water blocks sunlight, cutting algae and water plants (producers) and shrinking fish stocks, so pelicans lack food and move away.'),
            { svg: figP3, alt: q('Mặt trời chiếu xuống lớp nước đầm đục nâu có cỏ và cá mờ bên dưới, kèm dấu hỏi.', 'Sun shining on muddy brown marsh water over dim plants and fish beside a question mark box.') }),
          {
            id: 'b8xg-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử một đàn 24 con bồ nông ở lại đầm 30 ngày, mỗi con ăn 1 000 g cá mỗi ngày. Cả đàn ăn hết bao nhiêu kilôgam cá?',
              'Suppose a flock of 24 pelicans stays at a marsh for 30 days, each eating 1,000 g of fish per day. How many kilograms of fish does the flock eat?'),
            figure: { svg: figP4, alt: q('Bốn ô số liệu: đàn 24 con, ở lại 30 ngày, 1 000 g mỗi ngày, đổi ra kilôgam.', 'Four tiles: 24 birds, 30 days, 1,000 g per day, asking total in kg.') },
            answer: 720, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 720000, feedback: q('Con số này đang tính bằng đơn vị nào, và đề hỏi đơn vị nào?', 'Which unit is this number in, and which unit is asked for?') },
              { value: 24, feedback: q('Con đã tính cho mấy ngày rồi? Đàn chim ở lại bao lâu?', 'How many days did you count? How long does the flock stay?') },
              { value: 30, feedback: q('Con đã tính cho mấy con chim rồi? Đàn có bao nhiêu con?', 'How many birds did you count? How many are in the flock?') }
            ],
            wrongFeedback: q('Mỗi con ăn mấy kilôgam một ngày, rồi có những số nào làm lượng cá tăng lên nữa?', 'How many kilograms does one bird eat a day, and which other numbers make the total grow?'),
            hint: q('Thử tính riêng cho một ngày của cả đàn trước, rồi nghĩ tới số ngày.', 'Try one day for the whole flock first, then think about the number of days.'),
            explain: q('Mỗi con ăn 1 000 g = 1 kg cá mỗi ngày. Trong 30 ngày, đàn 24 con ăn hết 24 × 30 × 1 = 720 kg cá.',
              'Each bird eats 1,000 g = 1 kg of fish daily. Over 30 days, 24 birds eat 24 × 30 × 1 = 720 kg of fish.')
          },
          {
            id: 'b8xg-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 chặng sau theo đúng thứ tự một lần bắt cá của con bồ nông.',
              'Put these 5 stages in order for one fishing catch by a pelican.'),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối với nhau bằng mũi tên.', 'Five empty numbered boxes 1, 2, 3, 4, 5 joined by arrows.') },
            items: [
              { text: q('Bồ nông nhìn thấy cá gần mặt nước', 'Pelican spots fish near the water surface') },
              { text: q('Thò mỏ xuống, há ra cho túi phồng', 'Dips its bill in and opens wide to expand the pouch') },
              { text: q('Túi múc cả cá lẫn nước vào trong', 'Pouch scoops both fish and water inside') },
              { text: q('Khép mỏ, cúi đầu ép nước chảy ra', 'Closes bill and bows head to drain water out') },
              { text: q('Ngửa cổ nuốt gọn phần cá còn lại', 'Tilts head back to swallow the remaining fish') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Bồ nông thấy cá gần mặt nước, thò mỏ há rộng cho túi phồng múc cả cá lẫn nước, rồi khép mỏ cúi đầu ép nước ra trước khi ngửa cổ nuốt cá.',
              'The pelican spots fish, dips and opens its bill to scoop fish and water, drains the water out with its bill closed, then tilts back to swallow.')
          },
          mc('b8xg-p6', 'real-world',
            q('Bảng bốn vùng đất ngập nước giả sử: cá 30 tới 180 kg/ha, thuyền 1 tới 40 lượt/ngày. Nhóm bảo tồn cần ít nhất 120 kg/ha và nhiều nhất 5 lượt thuyền. Chọn vùng nào?',
              'Four supposed wetlands: fish 30 to 180 kg/ha, boats 1 to 40 trips/day. Conservationists need at least 120 kg/ha and at most 5 boat trips. Which site?'),
            [
              [q('Vùng A, vì có lượng cá lớn nhất bảng tới 180 kg mỗi hecta', 'Site A, because it has the largest fish stock in the table at 180 kg/ha'),
                q('Vùng A có 180 kg/ha, nhưng 40 lượt thuyền máy mỗi ngày có đạt mức nhiều nhất 5 lượt không?', 'Site A has 180 kg/ha, yet do 40 motorboat trips per day meet the 5-trip limit?')],
              [q('Vùng B, vì yên tĩnh nhất bảng chỉ có 1 lượt thuyền mỗi ngày', 'Site B, because it is the quietest site with only 1 boat trip per day'),
                q('Vùng B chỉ có 1 lượt thuyền, nhưng lượng cá 30 kg/ha có đạt ít nhất 120 kg/ha không?', 'Site B has just 1 boat trip, yet does 30 kg/ha reach at least 120 kg/ha?')],
              [q('Vùng C, vì có 150 kg cá/ha và chỉ 3 lượt thuyền mỗi ngày', 'Site C, with 150 kg/ha of fish and only 3 boat trips per day'),
                q('Cả hai yêu cầu đều đạt: 150 kg/ha nhiều hơn 120 và 3 lượt thuyền chưa tới 5.', 'Both needs are met: 150 kg/ha is above 120 and 3 boat trips is under 5.'), true],
              [q('Vùng D, vì cả 70 kg cá và 15 lượt thuyền đều ở mức trung bình', 'Site D, because both 70 kg/ha of fish and 15 boat trips are mid-range'),
                q('So sánh 70 với 120 kg/ha và 15 với 5 lượt thuyền: vùng D có đạt cột nào không?', 'Compare 70 against 120 kg/ha and 15 against 5 trips: does Site D pass either?')]
            ],
            q('Vùng A quá nhiều thuyền (40 lượt), vùng B quá ít cá (30 kg/ha), vùng D trượt cả hai (70 kg/ha; 15 lượt). Chỉ vùng C (150 kg/ha; 3 lượt) đạt cả hai mức.',
              'Site A has too many boats (40), Site B has too little fish (30 kg/ha), and Site D misses both (70 kg/ha, 15 trips). Only Site C (150 kg/ha, 3 trips) meets both.'),
            { svg: figP6, alt: q('Bảng bốn vùng đất ngập nước giả sử A, B, C, D với lượng cá và lượt thuyền máy mỗi ngày.', 'Table of four supposed wetlands A, B, C, D with fish stock and daily motorboat trips.') })
        ]
      },
      apply: {
        intro: q('Hai tình huống giả sử về kiểm chứng môi trường sống của chim nước và một tình huống an toàn khi đi coi chim.',
          'Two supposed wetland-testing scenarios and one real-life birdwatching safety situation.'),
        questions: [
          mc('b8xg-a1', 'real-world',
            q('Giả sử hai đầm cạnh nhau đều nhiều cá; đầm trái có bồ nông nghỉ, đầm phải không con nào đậu và cỏ mọc cao kín bờ. Nghi gì và kiểm sao?',
              'Suppose two neighbouring marshes both have plenty of fish; pelicans rest on the left marsh, none land on the right where tall grass walls the bank. Suspect what and test how?'),
            [
              [q('Nghi cỏ cao che tầm nhìn, khó cất cánh; nhân viên dọn nửa bờ phải, nửa kia giữ nguyên, đứng xa đếm 20 sáng', 'Suspect tall grass blocks view and takeoff; staff clear half the right bank, keep half, count from afar 20 mornings'),
                q('Dọn cỏ một nửa bờ đầm phải và giữ nguyên nửa kia làm đối chứng, đứng xa đếm 20 sáng sẽ kiểm rõ nguyên nhân.', 'Clearing half the right bank while keeping the other half as control and counting afar for 20 mornings tests it clearly.'), true],
              [q('Nghi nước đầm phải ấm hơn một chút; thả thêm 10 con cá mới xuống giữa đầm phải rồi đếm lại đúng một buổi sáng', 'Suspect the right marsh is slightly warmer; release 10 extra fish in the middle and recount on one single morning'),
                q('Nhìn hai bờ đầm thì thấy khác nhau rõ nhất ở chỗ nào? Thả cá có kiểm được chỗ đó không?', 'What is the clearest difference between the two banks? Does adding fish test it?')],
              [q('Nghi đầm phải thiếu chỗ đậu; cắm thêm cọc gỗ ở cả hai đầm cùng lúc rồi đứng sát mép nước đếm chim trong 2 ngày', 'Suspect too few perches on the right; add posts to both marshes at once and count from the water edge for 2 days'),
                q('Nếu cả hai đầm đều đổi thì con so với cái gì, và đứng sát mép nước thì chim có dám đậu không?', 'If both marshes change, what do you compare with, and will birds land with you at the edge?')],
              [q('Nghi chim quen đầm trái hơn; không đổi gì ở hai đầm, chờ thêm một tháng rồi đếm lại số chim ở cả hai bên', 'Suspect birds simply prefer the left marsh; change nothing, wait a month, then count both sides again'),
                q('Không đổi gì thì sau một tháng con có biết thêm vì sao chim tránh đầm phải không?', 'If nothing changes, will a month of waiting tell you why birds avoid the right marsh?')]
            ],
            q('Cỏ mọc cao kín bờ làm chim lớn khó quan sát chung quanh và khó cất cánh. Nhân viên vườn dọn cỏ một nửa bờ đầm phải, giữ nguyên nửa kia rồi đứng xa đếm chim trong 20 buổi sáng.',
              'Dense tall grass blocks a large bird’s view and takeoff. Park staff clear half the right bank, leave the other half unchanged, and count birds from afar across 20 mornings.'),
            { svg: figA1, alt: q('Hai đầm cạnh nhau: bên trái thoáng có bồ nông đậu, bên phải cỏ mọc cao kín bờ, kèm dấu hỏi.', 'Two marshes side by side: open left bank with pelicans, tall dense grass on right bank, beside a question mark.') }),
          mc('b8xg-a2', 'real-world',
            q('Giả sử lớp con muốn biết cái vợt lỗ to hay lỗ nhỏ vớt hạt nhanh hơn để hiểu cách ép nước khỏi túi. So sao cho công bằng?',
              'Suppose your class wants to know if a wide-mesh or fine-mesh strainer scoops beads faster to model pouch draining. How test fairly?'),
            [
              [q('Dùng hai thau khác cỡ, đổ 50 hạt vào thau to và 30 hạt vào thau nhỏ rồi vớt trong 1 phút để so sánh', 'Use two different tubs, put 50 buttons in the big one and 30 in the small one, and scoop for 1 min to compare'),
                q('Khác cỡ thau và khác số hạt ngay từ đầu thì sao biết vợt nào vớt nhanh hơn nhờ cỡ lỗ?', 'Different tubs and button counts from the start make it impossible to judge mesh size fairly.')],
              [q('Cùng thau nước, 50 hạt nút nhựa nổi, cùng cỡ vợt, chỉ đổi cỡ lỗ, cùng 30 giây, mỗi vợt 5 lượt, đếm hạt', 'Same tub, 50 floating plastic buttons, same strainer size, only vary mesh size, 30 s, 5 trials each, count'),
                q('Giữ giống thau, số hạt, cỡ vợt và thời gian 30 giây, chỉ đổi cỡ lỗ kèm lặp 5 lượt sẽ cho phép so công bằng.', 'Keeping tub, buttons, strainer size, and 30 s fixed while varying only mesh size for 5 trials is fair.'), true],
              [q('Vợt lỗ to dùng tay vớt nhanh trong 40 giây, vợt lỗ nhỏ vớt chậm hơn trong 20 giây rồi cộng số hạt lại', 'Scoop fast with the wide-mesh net for 40 s and slowly with the fine-mesh net for 20 s, then compare counts'),
                q('Vợt nào được vớt lâu hơn thì có lợi gì không?', 'Does the net that gets more time have an advantage?')],
              [q('Nhúng thử mỗi cái vợt xuống thau nước đúng một lần rồi nhìn bằng mắt xem nước chảy ra cái nào đẹp hơn', 'Dip each strainer into the tub of water just once and judge by eye which water stream looks nicer'),
                q('Nhìn nước chảy đẹp thì con có biết vớt được bao nhiêu hạt không?', 'Does a nice-looking stream tell you how many buttons were scooped?')]
            ],
            q('Để so công bằng, dùng cùng thau nước, cùng 50 hạt nút nhựa nổi, cùng cỡ vợt, chỉ đổi cỡ lỗ, vớt trong cùng 30 giây, mỗi vợt làm 5 lượt rồi đếm số hạt.',
              'A fair test uses the same tub, 50 floating plastic buttons, and same strainer size, changing only mesh size over 30 s for 5 trials each and counting the buttons.'),
            { svg: figA2, alt: q('Thau nước có các hạt nút nhựa nổi, phía trên là hai vòng vợt và khung dấu hỏi.', 'Tub of water with floating buttons beneath two strainer rings beside a question mark box.') }),
          {
            id: 'b8xg-a3', type: 'open', kind: 'explain',
            prompt: q('Cả nhà đi coi chim, em nhỏ muốn chạy ra sát bờ đầm la thật to cho đàn bồ nông bay lên để chụp hình. Con nói gì và làm gì?',
              'Your family goes birdwatching, and your little sibling wants to run to the marsh edge and shout to make the pelicans fly up for a photo. What do you say and do?'),
            figure: { svg: figA3, alt: q('Chòi gỗ coi chim cạnh mặt đầm có hai con bồ nông đang đậu và khung dấu hỏi.', 'Wooden birdwatching hide beside a marsh with two resting pelicans and a question mark box.') },
            points: [
              q('Giữ em lại ngay, không cho la to và không chạy ra bờ đầm trơn.', 'Hold your sibling back; no shouting and no running to the slippery edge.'),
              q('Giải thích chim bị đuổi sẽ mất sức và có thể bỏ đầm bay đi nơi khác.', 'Explain chased birds waste energy and may abandon this marsh.'),
              q('Cùng em đứng ở chòi coi chim với người lớn, dùng ống nhòm chụp từ xa.', 'Stay at the bird hide with adults and watch or photograph from afar.')
            ],
            model: q('Em đứng lại ngay, đừng chạy ra bờ đầm trơn và đừng la to nhé! Đuổi chim bay lên sẽ làm đàn bồ nông hoảng sợ, mất sức và có thể bỏ đầm bay đi luôn. Tụi mình ở yên trên chòi với ba mẹ, nhìn qua ống nhòm và chụp hình từ xa vẫn đẹp mà an toàn.',
              'Stop right there—do not run to the slippery edge or shout! Scaring the pelicans wastes their energy and could drive them away from the marsh. Let us stay at the hide with our parents, use binoculars, and take photos safely from afar.'),
            explain: q('Câu trả lời tốt giữ em khỏi bờ đầm trơn, không la đuổi chim để chim khỏi mất sức và bỏ nơi ở, rồi đứng tại chòi với người lớn.',
              'A strong answer keeps your sibling off the slippery bank, avoids scaring the birds so they do not waste energy or leave, and stays at the hide with adults.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (làm trên bàn, đổ nước lau liền): lấy 1 cái tô nước, thả 20 hạt nút nhựa hay hạt đậu; lần 1 múc bằng muỗng thường, lần 2 múc bằng cái rây lọc trà; mỗi cách 30 giây, làm 3 lượt, đếm số hạt múc được, kẻ bảng; viết 2 câu: cách nào còn lại ít nước hơn, và cái rây giống cái túi bồ nông ở chỗ nào.',
          'At-home task (on a table, wipe any spills right away): fill 1 bowl with water and drop in 20 plastic buttons or beans; round 1 scoop with a regular spoon, round 2 scoop with a tea strainer; 30 s each, 3 trials, count scooped items in a table; write 2 sentences: which leaves less water behind, and how the strainer matches a pelican’s pouch.')
      },
      review: {
        cards: [
          { id: 'b8xg-r1', front: q('Cái túi da dưới mỏ bồ nông dùng để làm gì?', 'What is a pelican’s huge bill pouch used for?'),
            back: q('Túi là cái vợt múc cả cá lẫn nước; chim khép mỏ ép nước chảy ra mép mỏ rồi ngửa cổ nuốt cá liền, không để dành.', 'It acts as a scoop net for fish and water; the bird drains water out its bill edges and swallows fish at once.') },
          { id: 'b8xg-r2', front: q('Trời nóng, bồ nông dùng cái túi da để làm mát thân ra sao?', 'How does a pelican use its pouch to cool down in hot weather?'),
            back: q('Nó há mỏ và rung rung túi da để hơi nước bay bớt nhanh hơn, giúp cơ thể hạ nhiệt.', 'It opens its bill and flutters the pouch so moisture evaporates faster and cools the body.') },
          { id: 'b8xg-r3', front: q('Hai con số thật về lượng cá ăn và phục hồi đàn bồ nông là gì?', 'What are two real numbers on pelican food intake and recovery?'),
            back: q('Mỗi con cần khoảng 1 000 g cá mỗi ngày; khu Prek Toal tăng từ 1 400 lên 2 950 con (2001–2010) nhờ canh giữ.', 'Each bird needs ~1,000 g of fish daily; Prek Toal grew from 1,400 to 2,950 birds (2001–2010) under protection.') },
          { id: 'b8xg-r4', front: q('Vì sao đầm có nhiều bồ nông ở lâu lại là dấu hiệu đầm khoẻ?', 'Why is a flock of pelicans staying long a sign of a healthy marsh?'),
            back: q('Bồ nông là sinh vật tiêu thụ cần nhiều cá mỗi ngày; chỉ đầm nước sạch, giàu tảo và cá mới nuôi nổi đàn chim lâu dài.', 'Pelicans are consumers needing lots of fish daily; only clean marshes rich in algae and fish sustain them.') },
          { id: 'b8xg-r5', front: q('Khi đi coi chim nước ở đầm, cần giữ nguyên tắc an toàn nào?', 'What safety rule applies when watching waterbirds at a marsh?'),
            back: q('Đứng ở chòi hay trên bờ cùng người lớn, không ra mép nước một mình, không la đuổi và không cho chim ăn.', 'Watch from a hide or shore with an adult; never approach the water edge alone, chase, or feed birds.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

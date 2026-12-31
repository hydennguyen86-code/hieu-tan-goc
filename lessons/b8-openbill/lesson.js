/* Lesson: b8-openbill — Cò ốc: sao cả ngàn con đổ về một ruộng lúa? /
 * Openbill storks: why do a thousand land on one field?
 * Bài mở rộng phần Quần thể và quần xã sinh vật (KHTN 8).
 *
 * Kĩ năng đo:
 * - b8-oc-why: b8oc-c1 b8oc-p1 b8oc-p2 b8oc-p3 b8oc-a1
 * - b8-oc-act: b8oc-c2 b8oc-p4 b8oc-p5 b8oc-p6 b8oc-a2 b8oc-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Sawangproh, Round & Poonswad (Iberus, 2012), https://beta.biodiversitylibrary.org/partpdf/226589 [trích]:
 *   đàn cò ở ruộng từ 6 tới 133 con; nước sâu 2,3 tới 16 cm; ruộng nhiều cò thì ốc vơi nhiều hơn;
 *   ốc giảm dần theo tuần trừ khi nước kênh đưa ốc mới vào; cò ưa ốc lớn; cách dùng mỏ mở nắp ốc, lôi thịt, bỏ vỏ.
 * - Ratanakorn et al. (BMC Veterinary Research, 2018), https://pmc.ncbi.nlm.nih.gov/articles/PMC6240270/ [trích]:
 *   một con ăn tới 123 con ốc mỗi ngày; mật độ ốc cao nhất 2,49 con/m²; ruộng có nước lại ốc bò lên, ruộng khô ốc vùi bùn.
 * - Zainul-Abidin et al. (2017), https://doi.org/10.5281/zenodo.4005270 [trích]:
 *   ở Malaysia, ốc bươu vàng chiếm 91% số con mồi ghi được.
 * - Truyền Hình Đồng Tháp, https://www.youtube.com/watch?v=ykFVpTYOMgM [xem, tiếng Việt]:
 *   cả ngàn con cò ốc về ruộng ở xã Gáo Giồng, Cao Lãnh lúc lúa sạ được 15 ngày; ngủ ở rừng tràm Gáo Giồng.
 * - KLHQ Wildlife, https://www.youtube.com/watch?v=kqoywwwbToY [xem, tiếng Anh, không lời]:
 *   cò lôi thịt ốc khỏi vỏ; khe hở mỏ chỉ có khi lớn, không dùng để kẹp ốc.
 *
 * Quy ước số liệu: mọi số trong câu hỏi, bảng 4 thửa ruộng và Phòng thử (trừ số đo thật có nguồn ở trên) đều là giả sử;
 * chuyện dây kim tuyến làm cò sợ (a1) là suy luận; khe mỏ giúp gì hai nguồn nói khác nhau nên bài chỉ nêu người ta còn bàn. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    AMBER = '#ea580c', LINE = '#334155', SLATE = '#64748b',
    WATER = '#bae6fd', WATER_ST = '#0284c7', MUD = '#92400e', MUD_BG = '#d6b48c',
    RICE = '#16a34a', PINK = '#ec4899', SNAIL = '#b45309', BEAK = '#64748b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|con|ngày|tuần|phút|buổi|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m²|storks?|snails?|days?|weeks?|min|sessions?|sentences?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function circ(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function riceTuft(x, y) {
    return path('M' + x + ',' + y + ' Q' + (x - 4) + ',' + (y - 16) + ' ' + (x - 7) + ',' + (y - 24) +
      ' M' + x + ',' + y + ' V' + (y - 26) +
      ' M' + x + ',' + y + ' Q' + (x + 4) + ',' + (y - 16) + ' ' + (x + 7) + ',' + (y - 24), RICE, 2);
  }
  function snail(cx, cy, r, empty) {
    return circ(cx, cy, r, empty ? '#fef3c7' : SNAIL, MUD, 1.3) +
      circ(cx + 1, cy, r * 0.45, 'none', MUD, 1.1);
  }
  function stork(x, y, scale) {
    var k = scale || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' +
      path('M-3,0 V22 M4,0 V22', PINK, 2.2) +
      '<ellipse cx="0" cy="-7" rx="12" ry="7" fill="#ffffff" stroke="' + INK + '" stroke-width="1.6"/>' +
      path('M-12,-5 L-18,-2 L-9,-2 Z', INK, 1.3, INK) +
      path('M8,-11 Q12,-19 13,-24', INK, 1.5) +
      circ(13, -25, 4.2, '#ffffff', INK, 1.4) +
      path('M17,-27 Q24,-29 31,-25 M17,-23 Q24,-21 31,-25', BEAK, 1.7) +
      '</g>';
  }
  function fieldBox(x, y, w, h) {
    return rect(x, y, w, h, '#f8fafc', '#cbd5e1', 1.4, 10) +
      rect(x + 8, y + h - 22, w - 16, 14, MUD_BG, MUD, 1.2, 3) +
      rect(x + 8, y + h - 36, w - 16, 14, WATER, WATER_ST, 1.1, 2);
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    fieldBox(14, 14, 372, 108) +
    riceTuft(54, 100) + riceTuft(344, 100) +
    stork(118, 76, 0.95) + stork(192, 76, 0.95) + stork(266, 76, 0.95) +
    snail(154, 96, 4.5, false) + snail(230, 96, 4.5, false) +
    lab(200, 150, 'sao tụ đông một thửa?', 'why crowd one field?', RED, 22) +
    same(200, 196, '?', RED, 26),
    220
  );

  var figBeak = card(
    fieldBox(14, 14, 372, 108) +
    stork(142, 76, 1.1) +
    snail(242, 92, 8, false) + snail(276, 94, 8, true) +
    go(200, 72, 232, 86, BLUE, 2.6) +
    lab(200, 154, 'luồn mỏ lôi thịt, bỏ vỏ', 'pulls meat, leaves shell', BLUE, 22),
    194
  );

  var figChain = card(
    fieldBox(14, 14, 372, 108) +
    riceTuft(76, 100) + go(108, 78, 152, 78, LINE, 2.6) +
    snail(188, 78, 10, false) + go(222, 78, 266, 78, LINE, 2.6) +
    stork(310, 78, 0.95) +
    lab(200, 154, 'lúa non → ốc → cò ốc', 'rice → snail → stork', GREEN, 22),
    194
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật (Thái Lan)', 'Measured (Thailand)', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 86, 'Tới 123 con ốc mỗi ngày', 'Up to 123 snails a day', AMBER, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, 'Đàn 6–133 con · 2–16 cm', 'Flock 6–133 · 2–16 cm', BLUE, 22),
    208
  );

  var figSummary = card(
    fieldBox(14, 14, 372, 104) +
    riceTuft(62, 96) + stork(144, 72, 0.9) + stork(236, 72, 0.9) + snail(190, 92, 5, false) +
    path('M200,126 V226', '#cbd5e1', 2) +
    lab(100, 150, 'nước nông', 'shallow', BLUE, 22) +
    lab(300, 150, 'lôi thịt ốc', 'pulls meat', AMBER, 22) +
    lab(100, 200, 'tới 123/ngày', '123/day', RED, 22) +
    lab(300, 200, 'đứng trên bờ', 'stay on bank', INK, 22),
    240
  );

  var figC1 = card(
    fieldBox(10, 16, 180, 92) +
    fieldBox(210, 16, 180, 92) +
    stork(66, 74, 0.72) + stork(116, 74, 0.72) + stork(154, 74, 0.72) +
    stork(292, 74, 0.72) + snail(256, 94, 5, true) + snail(334, 94, 5, true) +
    lab(100, 134, 'tuần 1: 60', 'wk 1: 60', BLUE, 22) +
    lab(300, 134, 'tuần 3: 8', 'wk 3: 8', RED, 22) +
    lab(200, 180, 'sao đàn thưa đi hẳn?', 'why did flock thin out?', RED, 22),
    220
  );

  var figC2 = card(
    fieldBox(14, 14, 372, 108) +
    stork(142, 76, 0.95) + stork(246, 76, 0.95) +
    snail(104, 96, 4.5, false) + snail(194, 96, 4.5, false) + snail(300, 96, 4.5, false) +
    lab(200, 144, 'ốc có bớt thật không?', 'are snails really fewer?', BLUE, 22) +
    lab(200, 190, 'đếm cách nào hợp nhất?', 'which count is best?', RED, 22),
    220
  );

  var figP1 = card(
    fieldBox(10, 16, 180, 92) +
    fieldBox(210, 16, 180, 92) +
    snail(60, 88, 5, false) + snail(90, 88, 5, false) + snail(120, 88, 5, false) + snail(148, 88, 5, false) +
    snail(300, 88, 5, false) +
    lab(100, 134, 'trước: 2 400', 'before: 2,400', AMBER, 22) +
    lab(300, 134, 'sau: 600', 'after: 600', BLUE, 22) +
    lab(200, 180, 'đặc trưng nào đã đổi?', 'which trait changed?', RED, 22),
    220
  );

  var figP2 = card(
    rect(10, 18, 380, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Thả thêm ốc vô ruộng', 'Add more snails to', INK, 22) +
    lab(200, 104, 'cho cò tới thiệt đông!', 'bring loads of storks!', INK, 22) +
    lab(200, 186, 'Bạn Khoa sai ở chỗ nào?', 'Where is Khoa wrong?', RED, 22),
    228
  );

  var figP3 = card(
    fieldBox(14, 16, 372, 104) +
    path('M64,104 V62 M64,62 Q48,48 64,38 Q80,48 64,62 M102,104 V66 M102,66 Q88,54 102,44 Q116,54 102,66', GREEN, 2, '#bbf7d0') +
    stork(248, 76, 0.9) +
    lab(200, 152, 'ốc cả vùng chết sạch', 'all snails wiped out', AMBER, 22) +
    lab(200, 196, 'đàn cò sẽ ra sao?', 'what happens to storks?', RED, 22),
    234
  );

  var figP4 = card(
    rect(8, 16, 384, 152, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '15 000 ốc · 40 cò', '15,000 snails, 40 birds', INK, 22) +
    lab(200, 112, '60 ốc/con/ngày · 5 ngày', '60/bird/day · 5 days', BLUE, 22) +
    lab(200, 196, 'còn lại mấy con ốc?', 'how many snails left?', RED, 22),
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
      ['A', '45', '45', '3,0', '3.0'],
      ['B', '8', '8', '0,2', '0.2'],
      ['C', '10', '10', '2,2', '2.2'],
      ['D', '30', '30', '0,6', '0.6']
    ];
    var s = lab(56, 28, 'Thửa', 'Field', SLATE, 22) +
      lab(180, 28, 'Sâu (cm)', 'Depth', SLATE, 22) +
      lab(318, 28, 'Ốc / m²', 'Snails', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-field="' + r[0] + '"') +
        same(56, y0 + 24, r[0], INK, 22) +
        same(180, y0 + 24, r[1], INK, 22) +
        lab(318, y0 + 24, r[3], r[4], INK, 22);
    });
    return card(s + lab(200, 352, '≤ 16 cm và ≥ 1,5/m²: ?', '≤ 16 cm & ≥ 1.5/m²: ?', RED, 22), 392);
  })();

  var figA1 = card(
    fieldBox(10, 16, 180, 92) +
    fieldBox(210, 16, 180, 92) +
    stork(72, 74, 0.72) + stork(132, 74, 0.72) +
    path('M224,48 Q300,60 376,48', AMBER, 2.4) +
    path('M252,52 L248,66 M298,55 L294,69 M344,52 L340,66', AMBER, 2) +
    lab(100, 134, 'trái: 50 cò', 'left: 50', BLUE, 22) +
    lab(300, 134, 'phải: 0 cò', 'right: 0', RED, 22) +
    lab(200, 180, 'nghi gì và kiểm sao?', 'suspect and test?', RED, 22),
    220
  );

  var figA2 = card(
    rect(14, 16, 172, 92, '#ffffff', LINE, 1.8, 8) +
    rect(214, 16, 172, 92, '#ffffff', LINE, 1.8, 8) +
    snail(76, 62, 6, false) + snail(122, 62, 11, false) +
    snail(276, 62, 6, true) + snail(322, 62, 11, true) +
    lab(100, 134, 'ốc sống', 'live', INK, 22) +
    lab(300, 134, 'vỏ rỗng', 'shells', INK, 22) +
    lab(200, 184, 'so cỡ sao công bằng?', 'how to compare fairly?', RED, 22),
    224
  );

  var figA3 = card(
    rect(8, 18, 384, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Nhiều quá chừng, bắt', 'So many birds, let us', INK, 22) +
    lab(200, 104, 'vài con về nuôi đi!', 'catch a few as pets!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altField = q('Ruộng lúa ngập nước nông màu xanh dương, lúa non xanh lá, ốc bươu vàng nâu và cò ốc thân trắng viền cánh đen chân hồng.', 'Shallow blue flooded rice field with green rice shoots, brown apple snails, and white openbill storks with black wing edges and pink legs.');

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
    id: 'b8-openbill',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Quần thể và quần xã: sao cả ngàn con cò ốc kéo về một thửa ruộng lúa mới sạ, và chúng ăn ốc bằng cách nào?',
      'Extension on Populations & communities: why do a thousand openbill storks land on one young rice field, and how do they eat snails?'
    ),
    terms: [
      q('quần thể', 'population'),
      q('quần xã', 'community'),
      q('mật độ', 'density'),
      q('kích thước quần thể', 'population size'),
      q('chuỗi thức ăn', 'food chain'),
      q('sinh vật tiêu thụ', 'consumer'),
      q('nhân tố hữu sinh', 'biotic factor'),
      q('loài ngoại lai', 'introduced species')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Truyền Hình Đồng Tháp', verified: '2026-12-31', title: q('Cả ngàn con cò ốc về ruộng Đồng Tháp', 'Thousands of openbill storks on a Dong Thap field (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=ykFVpTYOMgM' },
      { kind: 'video', lang: 'en', source: 'KLHQ Wildlife', verified: '2026-12-31', title: q('Cò ốc lôi ốc ra khỏi vỏ (phim không lời)', 'An Asian openbill pulls snails from their shells (no narration)'), url: 'https://www.youtube.com/watch?v=kqoywwwbToY' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Sáng sớm ở Cao Lãnh, đám ruộng mới sạ nửa tháng bỗng trắng xoá chim. Cả ngàn con cò mỏ to đi lững thững, cắm mỏ xuống nước rồi ngẩng lên nuốt. Chú Bảy chủ ruộng đứng trên bờ coi mà cười, dặn mọi người đừng đuổi.',
          'At dawn in Cao Lanh, a two-week-old rice field suddenly turns white with birds. A thousand large-billed storks wade slowly, dipping bills underwater and swallowing. The farmer smiles from the bank and asks everyone not to chase them.'
        ),
        prompt: q(
          'Ruộng lúa mênh mông, sao đàn cò ốc kéo tới đúng thửa ruộng mới ngập nước đó?',
          'Across wide open farmland, why do openbill storks gather on that freshly flooded young rice field?'
        ),
        figure: {
          svg: figHook,
          alt: q('Ba con cò ốc thân trắng viền cánh đen chân hồng đứng trong ruộng nước nông có lúa non và ốc, hỏi vì sao tụ đông.', 'Three white openbill storks with black wing edges and pink legs in a shallow flooded rice field with snails, asking why they crowd one field.')
        },
        options: [
          { text: q('Vì lúa non mới lên nửa tháng rất mềm nên cò tới ăn đọt lúa', 'Because two-week-old rice shoots are tender so storks eat them') },
          { text: q('Vì ruộng mới ngập nông có nhiều ốc bò lên, vừa tầm mỏ cò', 'Because shallow water brings snails up within bill reach') },
          { text: q('Vì chú Bảy rải lúa thóc khắp bờ ruộng để dụ cò tới ở lại', 'Because the farmer scattered grain along the bank to lure storks') }
        ],
        answer: 1,
        reveal: q(
          'Ruộng mới ngập nông có nhiều ốc bò lên khỏi bùn, mực nước vừa tầm chân lội và mỏ cò nên đàn cò kéo tới kiếm ăn.',
          'Shallow newly flooded water brings snails up from the mud at the right wading depth for storks to forage.'
        )
      },

      explore: {
        intro: q(
          'Thửa mẫu giả sử: nước sâu 6 cm, 2 con ốc mỗi m², có 40 con cò. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline: 6 cm water, 2 snails per m², 40 storks. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'b8-openbill/lab',
        tasks: [
          { id: 'b8oc-t1', auto: true, text: q('Mở Cò tới đông hơn hay thưa hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Do more or fewer storks arrive? Get 4 cases right on the first guess.') },
          { id: 'b8oc-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'b8oc-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong trò 1, hai ca nào làm cò thưa hẳn, và vì sao?', 'Answer, then tick: in game 1, which two cases thin the flock sharply, and why?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Cò ốc sống ở đâu và ăn ốc bằng cách nào?', 'Where do openbill storks live and how do they eat snails?'),
            items: [
              { svg: figBeak, alt: altField,
                text: q('Cò ốc (cò nhạn) là chim lớn quý cần giữ, sống đất ngập nước và làm tổ trên cây tràm.', 'Openbill storks are large prized wetland birds that need protection and nest in melaleuca trees.') },
              { svg: figBeak, alt: q('Cò ốc luồn đầu mỏ vào miệng vỏ ốc lôi thịt ra rồi bỏ lại vỏ nguyên.', 'Openbill stork slips its bill tip into a snail shell to pull out the meat and drop the shell.'),
                text: q('Cò lội nước nông, dò ốc bằng mỏ, luồn đầu mỏ cắt thịt ốc ra ăn rồi bỏ lại vỏ nguyên.', 'Storks wade shallow water, probe by touch, slip the bill in to cut out snail meat, and drop empty shells.') },
              { svg: figBeak, alt: altField,
                text: q('Mỏ cò trưởng thành có khe hở giữa; cò non chưa có; người ta còn bàn khe ấy giúp gì.', 'Adult bills have a middle gap that young birds lack; researchers still debate what that gap helps with.') },
              { svg: figChain, alt: q('Chuỗi thức ăn ở ruộng lúa: lúa non đến ốc bươu vàng đến cò ốc.', 'Rice field food chain: young rice to apple snail to openbill stork.'),
                text: q('Ngoài ốc, cò còn ăn cua, ếch, nhái, côn trùng lớn; trong **chuỗi thức ăn**, cò là **sinh vật tiêu thụ**.', 'Besides snails, storks eat crabs, frogs, and large insects; in the **food chain**, storks are **consumers**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cò tới ruộng để ăn lúa non? Không: cò đi giữa các hàng lúa để tìm ốc, cua và ếch nhái chứ không ăn lúa.', 'Do storks land to eat young rice? No: they walk between rice rows hunting snails, crabs, and frogs, not rice.') },
          {
            type: 'check',
            question: mc('b8oc-c1', 'explain',
              q('Giả sử tuần đầu ruộng có 60 con cò, tuần thứ ba chỉ còn 8 con; nước vẫn sâu 6 cm, không ai đuổi, đáy đầy vỏ ốc rỗng. Vì sao đàn thưa đi?',
                'Suppose the first week has 60 storks and the third week has only 8; water stays 6 cm deep, nobody chases them, and empty shells litter the mud. Why did the flock thin?'),
              [
                [q('Nước sâu 6 cm để qua ba tuần quá lạnh nên cò không chịu lội xuống ruộng nữa', 'Water at 6 cm turns too cold after three weeks so storks refuse to wade'),
                  q('Đề bài cho thấy đáy ruộng đã đầy vỏ ốc rỗng — điều gì về nguồn thức ăn đã đổi sau hai tuần?', 'The field is now littered with empty shells—what happened to the food supply over two weeks?')],
                [q('Ốc lớn dễ ăn đã vơi nhiều, tìm lâu mới gặp một con nên cò sang chỗ khác', 'Easy large snails grew scarce, taking longer to find so storks moved elsewhere'),
                  q('Nhiều vỏ ốc rỗng cho thấy ốc lớn đã vơi dần; mất nhiều công tìm mồi nên phần lớn cò chuyển sang thửa khác.', 'Empty shells show easy snails are depleted, so most storks fly off to richer feeding fields.'), true],
                [q('Cả đàn cò đã ăn no căng trong tuần đầu nên hai tuần sau chỉ ngủ trên cây', 'The whole flock ate its fill in the first week and simply slept in trees afterward'),
                  q('Chim hoang dã có thể nhịn ăn suốt hai tuần sau khi ăn no một tuần không?', 'Can wild birds skip eating for two full weeks after feeding well in week 1?')],
                [q('Cây lúa lớn cao thêm chút che khuất tầm nhìn làm cò không tìm thấy đường đáp', 'Slightly taller rice hides the ground so storks forget where the field lies'),
                  q('Vẫn còn 8 con cò đang đáp và lội ở thửa ruộng đó — sao phần lớn đàn lại bỏ đi?', 'Eight storks are still landing and wading there—why did most of the flock leave?')]
              ],
              q('Đáy ruộng đầy vỏ rỗng cho thấy ốc lớn dễ ăn đã vơi nhiều sau hai tuần. Khi phải lội tìm lâu hơn mới được một con, đa số cò bay sang thửa ruộng khác dễ kiếm ăn hơn.',
                'Empty shells show that easy large snails have become scarce after two weeks. Spending longer searching per snail pushes most storks to move to richer fields.'),
              { svg: figC1, alt: q('Ruộng tuần 1 có 60 con cò và tuần 3 còn 8 con với vỏ ốc rỗng, hỏi vì sao đàn thưa đi.', 'Field in week 1 with 60 storks and week 3 with 8 storks and empty shells, asking why the flock thinned.') })
          },
          {
            type: 'chain',
            title: q('Ốc bươu vàng và những con số đo thật ngoài ruộng', 'Apple snails and real field measurements'),
            items: [
              { svg: figChain, alt: altField,
                text: q('Ốc bươu vàng là **loài ngoại lai** gốc Nam Mỹ, lan ra ruộng nước ta và hay cắn lúa non.', 'Golden apple snail is an **introduced species** from South America that spreads in rice fields and chews young rice.') },
              { svg: figRealNum, alt: q('Số đo thật ở Thái Lan: một con cò ốc ăn tới 123 con ốc mỗi ngày; đàn 6 đến 133 con, nước 2 đến 16 cm.', 'Measured data in Thailand: one stork eats up to 123 snails a day; flocks of 6–133 birds in 2–16 cm water.'),
                text: q('Đo thật ở Thái Lan: một con ăn tới 123 ốc mỗi ngày; đàn 6–133 con ở nước 2–16 cm.', 'Measured in Thailand: one stork eats up to 123 snails daily; flocks of 6–133 wade in 2–16 cm water.') },
              { svg: figRealNum, alt: altField,
                text: q('Trong **quần xã** ruộng lúa, **quần thể** ốc và cò tác động nhau như **nhân tố hữu sinh**.', 'Inside a rice-field **community**, the snail **population** and storks interact as **biotic factors**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cò kẹp vỏ ốc vào khe mỏ để bóp bể? Không: cò dùng đầu mỏ luồn vào miệng vỏ lôi thịt ra, bỏ lại vỏ nguyên vẹn.', 'Do storks crack shells in the bill gap? No: they slide the bill tip into the opening to pull meat out, leaving shells whole.') },
          {
            type: 'check',
            question: mc('b8oc-c2', 'real-world',
              q('Giả sử nhóm con muốn biết đàn cò có thật làm ốc ở ruộng bớt đi không. Cách kiểm tra nào hợp nhất?',
                'Suppose your group wants to test whether storks truly reduce snails in a field. Which method works best?'),
              [
                [q('Đặt khung 1 m² ở 20 chỗ, đếm ốc sống trước và sau ở ruộng có cò lẫn ruộng tương tự không cò', 'Use a 1 m² frame at 20 spots before and after in stork and similar no-stork fields'),
                  q('Đếm nhiều chỗ trước–sau và đối chiếu với ruộng tương tự không có cò giúp tách riêng tác động của đàn cò.', 'Counting many spots before and after against a similar no-stork field isolates the storks’ effect.'), true],
                [q('Đi dọc bờ ruộng đếm một lần duy nhất số vỏ ốc rỗng nổi trên mặt đất rồi kết luận luôn', 'Walk the bank once to count empty snail shells on the ground and draw a conclusion'),
                  q('Chỉ đếm vỏ rỗng một lần có biết lúc đầu trong ruộng có bao nhiêu ốc sống và hiện còn bao nhiêu không?', 'Does a single count of empty shells tell you how many live snails were there before or remain now?')],
                [q('Chờ đàn cò bay đi hết rồi mới lội vào đếm ốc sống đúng một lần ở giữa ruộng', 'Wait until all storks leave, then count live snails just once in the middle of the field'),
                  q('Không có số đếm trước khi cò tới và không có ruộng đối chiếu thì lấy gì để so xem ốc bớt đi bao nhiêu?', 'Without a before count or comparison field, how can you tell how much the snail count dropped?')],
                [q('Hỏi chú chủ ruộng xem cảm giác mắt thường thấy ốc có vẻ ít đi hơn tuần trước không', 'Ask the farmer whether snails look fewer to the naked eye than they did last week'),
                  q('Cảm giác bằng mắt dễ sai lệch — làm sao có con số đo khách quan và công bằng hơn?', 'Visual impressions can mislead—how can you gather objective, fair measurements instead?')]
              ],
              q('Cách hợp nhất là đặt khung 1 m² ở 20 vị trí, đếm ốc sống trước và sau ở cả ruộng có cò lẫn ruộng tương tự không có cò để so sánh khách quan.',
                'The best test uses a 1 m² frame at 20 spots to count live snails before and after in both a stork field and a similar no-stork field.'),
              { svg: figC2, alt: q('Thửa ruộng có hai con cò và mấy con ốc, hỏi cách nào kiểm được ốc có bớt thật không.', 'A field with two storks and some snails, asking how to check whether snails really decrease.') })
          },
          { type: 'callout', kind: 'warning', text: q('Đứng trên bờ cùng người lớn, không lội hay bắt cò, không ăn ốc sống; rửa xà bông; tránh ruộng rải thuốc.', 'Watch from the bank with adults, never wade, catch birds, or eat raw snails; wash with soap; avoid sprayed fields.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: nước nông, lôi thịt ốc, tới 123 con mỗi ngày, đứng trên bờ coi.', 'Summary of four ideas: shallow water, pulls snail meat, up to 123 a day, watch from the bank.') },
        keyPoints: [
          { svg: figHook, alt: altField,
            text: q('Cò ốc tụ về ruộng ngập nông vì có nhiều ốc bò lên.', 'Openbills gather on shallow flooded fields where snails emerge.') },
          { svg: figBeak, alt: q('Cò luồn đầu mỏ cắt thịt ốc ra ăn và bỏ lại vỏ nguyên.', 'Storks slip the bill tip in to cut out meat and drop whole shells.'),
            text: q('Cò luồn đầu mỏ cắt thịt ốc ra ăn và bỏ lại vỏ nguyên.', 'Storks slip their bill tip in to pull meat out, leaving whole shells.') },
          { svg: figRealNum, alt: q('Số đo thật: tới 123 ốc mỗi ngày, đàn 6 đến 133 con, nước 2 đến 16 cm.', 'Measured: up to 123 snails a day, flocks 6–133, 2–16 cm water.'),
            text: q('Đo thật: tới 123 ốc/ngày, đàn 6–133 con ở nước 2–16 cm.', 'Measured: up to 123 snails/day, flocks of 6–133 in 2–16 cm water.') },
          { svg: figChain, alt: altField,
            text: q('Coi cò đứng trên bờ cùng người lớn, không bắt, tránh ruộng thuốc.', 'Watch from the bank with adults; never catch birds or enter sprayed fields.') }
        ],
        links: [
          { lesson: 'b8-populations-communities', note: q('Nối Quần thể và quần xã: mật độ và kích thước quần thể ốc đổi khi có sinh vật tiêu thụ.', 'Links to Populations & communities: snail density and population size shift under predation.') },
          { lesson: 'b8-ecosystem', note: q('Nối Hệ sinh thái: lúa non, ốc bươu vàng và cò ốc tạo thành mắt xích chuỗi thức ăn.', 'Links to Ecosystems: young rice, apple snails, and openbills form a field food chain.') }
        ]
      },

      practice: {
        questions: [
          mc('b8oc-p1', 'connect',
            q('Nối Quần thể: giả sử ruộng 1 000 m² có 2 400 ốc; đàn cò tới ăn 10 ngày thì còn 600 con, không rải thuốc. Đặc trưng nào đổi, còn mấy phần, do nhân tố nào?', 'Link to Populations: suppose a 1,000 m² field has 2,400 snails; after storks feed for 10 days 600 remain, no pesticide. Which trait changed, what fraction is left, and by which factor?'),
            [
              [q('Nhóm tuổi ốc đổi từ già sang non gấp 4 lần do mực nước ruộng bốc hơi nhanh', 'Snail age groups shifted 4 times younger because field water evaporated quickly'),
                q('Đề bài cho diện tích 1 000 m² và số con giảm từ 2 400 xuống 600 — tỉ số số con trên mỗi m² gọi là đặc trưng gì?', 'The prompt gives 1,000 m² and counts falling from 2,400 to 600—what trait is individuals per m²?')],
              [q('Tỉ lệ giới tính ốc giảm còn một phần tư do nhiệt độ mặt bùn tăng vào buổi trưa', 'Snail sex ratio dropped to one quarter because midday mud temperature increased'),
                q('Đề không hề nói tới đực hay cái; chia số cá thể cho diện tích thửa ruộng ra đặc trưng nào?', 'Nothing mentions males or females; dividing total individuals by area gives which population trait?')],
              [q('Mật độ giảm từ 2,4 xuống 0,6 con/m², còn một phần tư, do nhân tố hữu sinh', 'Density fell from 2.4 to 0.6 snails/m², one quarter left, via storks (biotic)'),
                q('2 400 ÷ 1 000 = 2,4 con/m² giảm còn 600 ÷ 1 000 = 0,6 con/m² (còn 1/4); đàn cò ăn ốc là nhân tố hữu sinh.', '2,400 ÷ 1,000 = 2.4 down to 0.6 snails/m² (one quarter); foraging storks act as a biotic factor.'), true],
              [q('Kích thước cơ thể mỗi con ốc nhỏ đi 4 lần do nhân tố vô sinh là ánh nắng', 'Each snail body shrank 4 times smaller due to the abiotic factor of sunlight'),
                q('Số 2 400 và 600 là số lượng cá thể trên 1 000 m², không phải chiều dài thân của từng con ốc.', '2,400 and 600 are counts of snails per 1,000 m², not the shell width of individual snails.')]
            ],
            q('Mật độ quần thể ốc giảm từ 2,4 xuống 0,6 con/m² (còn một phần tư, đồng thời kích thước quần thể cũng giảm bốn lần). Nguyên nhân là đàn cò ăn ốc — một nhân tố hữu sinh.',
              'Snail population density dropped from 2.4 to 0.6 snails/m² (one quarter left, with population size also quartered). The cause is predation by storks, a biotic factor.'),
            { svg: figP1, alt: q('Thửa ruộng trước có 2 400 ốc và sau 10 ngày còn 600 ốc, hỏi đặc trưng nào đổi.', 'Field with 2,400 snails before and 600 after 10 days, asking which population trait changed.') }),
          mc('b8oc-p2', 'find-error',
            q('Bạn Khoa nói: "Cò ăn ốc, cò càng nhiều thì lúa càng đỡ bị cắn; vậy mình thả thêm ốc vô ruộng cho cò tới thiệt đông." Khoa sai ở đâu?',
              'Khoa says: "Storks eat snails, and more storks mean less eaten rice; so let’s release more snails into the field to attract huge flocks." Where is Khoa wrong?'),
            [
              [q('Cò ốc không ăn ốc do người thả mà chỉ ăn ốc tự mọc dưới bùn', 'Openbills ignore released snails and only eat snails born in field mud'),
                q('Cò không phân biệt ốc ai thả — vấn đề lớn hơn nằm ở việc chính đàn ốc thả thêm sẽ làm gì với lúa?', 'Storks do not care who put snails there—what will those extra snails themselves do to the rice?')],
              [q('Thả thêm ốc làm nước ruộng dâng cao quá 16 cm khiến cò không lội được', 'Adding snails raises field water above 16 cm so storks cannot wade in'),
                q('Ốc thả thêm không làm nước ruộng dâng cao — tại sao người trồng lúa lại sợ ốc bươu vàng?', 'Extra snails do not flood the field—why do rice farmers worry about apple snails in the first place?')],
              [q('Cò ốc thấy nhiều ốc quá sẽ sợ mà bay đi nơi khác không dám đáp xuống', 'Too many snails frighten openbill storks so they refuse to land on the field'),
                q('Nhiều mồi thật ra kéo cò tới, nhưng trước khi cò ăn kịp thì ốc nhiều lên gây hại gì cho lúa?', 'Abundant prey actually attracts storks, yet what happens to young rice before storks can eat them?')],
              [q('Thả thêm ốc làm lúa non bị cắn nặng vì cò không ăn kịp hết ngay', 'Adding snails damages more rice because storks cannot eat them all fast'),
                q('Cò chỉ giúp giảm bớt ốc chứ không diệt sạch tức thì; thả thêm ốc hại sẽ làm lúa non bị cắn nặng hơn.', 'Storks only reduce snails rather than wiping them out instantly; releasing pests worsens crop damage.'), true]
            ],
            q('Cò không ăn sạch hết ốc ngay lập tức. Thả thêm loài ngoại lai hại lúa như ốc bươu vàng chỉ làm mật độ ốc tăng vọt, khiến lúa non bị cắn nát trước khi cò kịp ăn bớt.',
              'Storks cannot wipe out snails overnight. Releasing more apple snails only spikes pest density, destroying more young rice before storks can reduce them.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Khoa muốn thả thêm ốc để gọi cò, hỏi Khoa sai ở đâu.', 'Frame quoting Khoa wanting to add snails to attract storks, asking where Khoa is wrong.') }),
          mc('b8oc-p3', 'what-if',
            q('Giả sử cả vùng cùng rải thuốc cho ốc chết sạch trong một mùa. Đàn cò ốc làm tổ ở rừng tràm gần đó sẽ ra sao, vì sao?',
              'Suppose the entire region sprays chemicals wiping out all snails for a season. What happens to the openbill flock nesting in the nearby melaleuca forest, and why?'),
            [
              [q('Đàn cò chuyển sang ăn hạt lúa chín quanh rừng nên vẫn đông như cũ', 'The flock switches to eating ripe rice grains so its numbers stay high'),
                q('Cò ốc có ăn lúa không, hay thức ăn chính của nó là động vật nhỏ ở vùng ngập nước?', 'Do openbills eat grain, or do they rely on wetland animals like snails?')],
              [q('Đàn cò thiếu thức ăn chính, phải bay xa kiếm ăn và khó nuôi con non', 'The flock loses its main food, must fly farther, and raises fewer chicks'),
                q('Mất nguồn thức ăn ưa thích là ốc, cò phải tìm mồi khác hoặc bay xa hơn, làm việc nuôi con non khó hơn.', 'Losing its primary snail food forces longer foraging flights or other prey, reducing chick survival.'), true],
              [q('Đàn cò tăng số lượng nhanh hơn vì ruộng sạch ốc nên cò có thêm chỗ đứng', 'The flock grows faster because snail-free fields give storks extra room to stand'),
                q('Chim cần không gian đứng trống hay cần nguồn thức ăn dồi dào để sống và nuôi con?', 'Do birds need empty standing space or reliable food to survive and raise chicks?')],
              [q('Đàn cò không bị ảnh hưởng gì vì rừng tràm đủ cao để che chắn hết thuốc', 'The flock is unaffected because tall melaleuca trees block the field spray'),
                q('Cò ngủ trên cây tràm nhưng kiếm ăn ở đâu vào ban ngày?', 'Storks roost in melaleuca trees, yet where must they find food each day?')]
            ],
            q('Ốc là thức ăn ưa thích và chủ yếu của cò ốc. Nếu ốc cả vùng chết sạch, đàn cò thiếu nguồn mồi chính, phải bay xa tìm thức ăn khác (cua, ếch, côn trùng) và khó nuôi đủ con non.',
              'Snails are the storks’ main prey. Wiping out snails across the region deprives the flock of its primary food, forcing long foraging trips for other prey and hurting nesting success.'),
            { svg: figP3, alt: q('Rừng tràm và ruộng lúa cạn sạch ốc, hỏi đàn cò ốc sẽ ra sao.', 'Melaleuca forest beside a snail-free field, asking what happens to the stork flock.') }),
          {
            id: 'b8oc-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử thửa ruộng có 15 000 con ốc. Đàn cò 40 con, mỗi con ăn 60 con ốc mỗi ngày trong 5 ngày liền (không tính ốc mới). Còn lại bao nhiêu con ốc?',
              'Suppose a field has 15,000 snails. A flock of 40 storks eats 60 snails per bird daily for 5 days (no new snails). How many snails remain?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 15 000 ốc, 40 cò, 60 ốc mỗi con mỗi ngày trong 5 ngày, hỏi còn mấy con ốc.', 'Box showing 15,000 snails, 40 storks, 60 per bird per day for 5 days, asking how many remain.') },
            answer: 3000, tolerance: 0, unit: q('con', 'snails'),
            commonErrors: [
              { value: 12000, feedback: q('12 000 là tổng số ốc bị đàn cò ăn trong 5 ngày — đề hỏi số ốc còn lại trong ruộng là bao nhiêu?', '12,000 is the total snails eaten in 5 days—how many snails are left in the field?') },
              { value: 12600, feedback: q('Con mới trừ số ốc đàn cò ăn trong 1 ngày thôi; đàn cò ăn liền 5 ngày thì trừ tổng cộng bao nhiêu?', 'You subtracted only 1 day of feeding—how much do they eat over all 5 days?') },
              { value: 14700, feedback: q('Con mới trừ số ốc của 1 con cò trong 5 ngày, quên tính cả đàn có tới 40 con cò?', 'You subtracted only 1 stork over 5 days and forgot there are 40 storks in the flock?') }
            ],
            wrongFeedback: q('Con tính hai bước: cả đàn 40 con ăn hết mấy con ốc trong 5 ngày, rồi lấy 15 000 trừ đi ra bao nhiêu?', 'Try two steps: how many snails do all 40 storks eat over 5 days, then subtract from 15,000?'),
            hint: q('Lấy 40 nhân 60 nhân 5 ra số ốc bị ăn, rồi lấy số ốc ban đầu trừ đi số đó được mấy con?', 'Multiply 40 by 60 by 5 for snails eaten, then subtract that from the starting total—what do you get?'),
            explain: q('Số ốc đàn cò ăn trong 5 ngày: 40 × 60 × 5 = 12 000 con. Số ốc còn lại: 15 000 − 12 000 = 3 000 con.',
              'Snails eaten over 5 days: 40 × 60 × 5 = 12,000. Snails remaining: 15,000 − 12,000 = 3,000 snails.')
          },
          {
            id: 'b8oc-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng diễn ra ở một thửa ruộng đầu vụ khi nước vào và đàn cò ốc ghé qua.',
              'Put the 5 stages at an early-season flooded rice field visited by openbill storks in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 joined by arrows for ordering five stages.') },
            items: [
              { text: q('Chủ ruộng cho nước vào thửa ruộng mới sạ', 'The farmer lets water into the newly sown field') },
              { text: q('Ốc vùi trong bùn bò lên ăn lúa non', 'Snails buried in mud climb up to chew young rice') },
              { text: q('Đàn cò kéo tới, cắm mỏ dò dưới nước nông', 'Openbills arrive and probe shallow water with their bills') },
              { text: q('Ốc lớn trong ruộng vơi dần sau nhiều ngày', 'Large snails in the field grow scarce after several days') },
              { text: q('Đàn cò chuyển sang thửa ruộng khác mới ngập', 'The flock moves on to another freshly flooded field') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Với mỗi chặng, con hỏi: phải có việc gì xảy ra trước thì mới có việc này?', 'Not in order yet. For each stage, ask: what must happen first before this can happen?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Cho nước vào -> ốc bò lên ăn lúa non -> đàn cò kéo tới dò ốc -> ốc lớn vơi dần -> đàn cò sang thửa mới ngập.',
              'Water enters -> snails emerge to chew rice -> storks arrive to probe -> large snails thin out -> flock moves to a new field.')
          },
          mc('b8oc-p6', 'real-world',
            q('Bảng bốn thửa ruộng giả sử: đàn cò dễ kiếm ăn khi nước sâu không quá 16 cm và có ít nhất 1,5 con ốc mỗi m². Chọn thửa nào?',
              'Table of four supposed fields: storks forage well when water is at most 16 cm deep and there are at least 1.5 snails per m². Which field?'),
            [
              [q('Thửa A, vì mật độ 3,0 con ốc mỗi m² là dày nhất bảng', 'Field A, because 3.0 snails per m² is the highest density'),
                q('Thửa A có nhiều ốc nhưng nước sâu 45 cm có nằm trong mức không quá 16 cm không?', 'Field A has plenty of snails, yet is 45 cm water within the 16 cm limit?')],
              [q('Thửa B, vì nước sâu 8 cm rất nông, thuận lợi cho cò lội', 'Field B, because 8 cm water is very shallow for wading'),
                q('Thửa B đủ nông 8 cm nhưng 0,2 con ốc mỗi m² có đạt ít nhất 1,5 con không?', 'Field B is shallow enough at 8 cm, yet does 0.2 snails/m² meet the 1.5 minimum?')],
              [q('Thửa C, vì nước sâu 10 cm và có 2,2 con ốc mỗi m²', 'Field C: 10 cm water depth and 2.2 snails per m²'),
                q('Thửa C đạt cả hai điều kiện: nước 10 cm (≤ 16 cm) và mật độ 2,2 con/m² (≥ 1,5).', 'Field C meets both rules: 10 cm depth (≤ 16 cm) and 2.2 snails/m² (≥ 1.5).'), true],
              [q('Thửa D, vì độ sâu 30 cm vừa phải và ốc vẫn còn 0,6 con/m²', 'Field D, with moderate 30 cm depth and 0.6 snails per m²'),
                q('So cả 30 cm lẫn 0,6 con/m² của thửa D với hai điều kiện xem có đạt mức nào không?', 'Compare both 30 cm and 0.6 snails/m² against the limits—does Field D pass either rule?')]
            ],
            q('Chỉ thửa C đạt cả hai điều kiện: nước sâu 10 cm (≤ 16 cm) và mật độ 2,2 con ốc/m² (≥ 1,5). Thửa A quá sâu (45 cm), B quá ít ốc (0,2), D hỏng cả hai.',
              'Only Field C meets both limits: 10 cm depth (≤ 16 cm) and 2.2 snails/m² (≥ 1.5). Field A is too deep (45 cm), B too sparse (0.2), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn thửa ruộng giả sử: A 45 cm 3,0; B 8 cm 0,2; C 10 cm 2,2; D 30 cm 0,6.', 'Table of four supposed fields: A 45 cm 3.0; B 8 cm 0.2; C 10 cm 2.2; D 30 cm 0.6.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử ngoài đồng: hai thửa ruộng sát nhau khác hẳn số cò, cách kiểm tra cò có chọn ốc lớn không và lời em nhỏ đòi bắt cò.',
          'Three supposed field cases: two neighbouring fields with very different stork counts, testing whether storks prefer large snails, and a sibling wanting to catch storks.'
        ),
        questions: [
          mc('b8oc-a1', 'real-world',
            q('Giả sử hai thửa sát nhau cùng ngập 7 cm, ốc như nhau; thửa trái có 50 cò, thửa phải 0 con và mới căng dây kim tuyến đuổi chim. Nghi gì, kiểm sao?',
              'Suppose two neighbouring fields both hold 7 cm water and equal snails; the left has 50 storks, the right has 0 and fluttering shiny ribbons to scare birds. Suspect and test?'),
            [
              [q('Nghi dây kim tuyến làm cò sợ; nhờ tháo dây vài ngày đếm lại, rồi đổi sang thửa trái', 'Suspect ribbons scare storks; have them removed, recount, then move them left'),
                q('Tháo dây rồi đổi sang thửa bên kia giúp kiểm chứng trực tiếp xem chính dây kim tuyến hay vị trí thửa đuổi cò.', 'Removing and swapping ribbons to the other field directly tests whether ribbons rather than location keep storks away.'), true],
              [q('Nghi ốc ở thửa phải có mùi khác nên rải thêm thức ăn cá xuống ruộng phải xem cò có tới không', 'Suspect right-field snails smell odd, so scatter fish pellets there to see if storks land'),
                q('Hai thửa sát nhau cùng nguồn nước và ốc — dấu hiệu khác biệt rõ rệt nhất trên thửa phải là gì?', 'Both adjacent fields share water and snails—what obvious difference sits right above the right field?')],
              [q('Nghi 50 con cò ở thửa trái không thích bay qua bờ nên xua đuổi chúng chạy sang thửa phải', 'Suspect the 50 left storks dislike crossing the bank, so chase them toward the right field'),
                q('Xua đuổi đàn chim làm cả hai thửa đều bị xáo trộn — cần gỡ yếu tố nghi ngờ nào ra để thử?', 'Chasing the flock disturbs both fields—which suspected deterrent should be removed to test cleanly?')],
              [q('Nghi thửa phải ngập 7 cm hơi cạn nên bơm thêm nước lên 45 cm rồi chờ cò kéo tới', 'Suspect 7 cm water is too shallow, so pump the right field up to 45 cm and wait'),
                q('Cả hai thửa đều đang ngập 7 cm và nước sâu 45 cm còn vượt quá tầm lội của cò nữa.', 'Both fields already have 7 cm water, and 45 cm is far too deep for storks to wade.')]
            ],
            q('Hai thửa giống nhau về nước và ốc, chỉ khác hàng dây kim tuyến đuổi chim. Nghi dây làm cò sợ; kiểm bằng cách nhờ chủ ruộng tháo dây vài ngày rồi đếm cò, sau đó chuyển dây sang thửa trái đếm lại.',
              'Both fields match in water and snails, differing only in the fluttering ribbons. Suspect the ribbons scare storks; test by having the farmer remove them for several days, recount, then move them to the left field.'),
            { svg: figA1, alt: q('Hai thửa ruộng sát nhau: trái có 50 cò, phải có dây kim tuyến và 0 cò, hỏi nghi gì kiểm sao.', 'Two adjacent fields: left with 50 storks, right with shiny ribbons and 0 storks, asking what to suspect and test.') }),
          mc('b8oc-a2', 'real-world',
            q('Giả sử nhóm con muốn biết cò ốc có chọn ốc lớn mà ăn không. So sánh cách nào cho công bằng nhất?',
              'Suppose your group wants to test whether openbills prefer larger snails. Which comparison is fairest?'),
            [
              [q('Chỉ nhặt 5 vỏ rỗng to nhất trên bờ ruộng rồi kết luận cò toàn ăn ốc lớn', 'Collect only the 5 biggest empty shells on the bank and conclude storks eat only big ones'),
                q('Chỉ chọn sẵn 5 vỏ to nhất mà không đo ốc sống dưới ruộng thì kết quả có bị thiên lệch không?', 'Hand-picking the 5 biggest shells without checking live snails in the field biases the result.')],
              [q('Đo ốc sống ở ruộng này rồi so với vỏ rỗng nhặt ở một ruộng khác cách xa nhiều cây số', 'Measure live snails in one field and compare with empty shells from a field kilometres away'),
                q('Hai ruộng cách xa nhau có thể vốn đã có cỡ ốc khác nhau — nên lấy cả hai mẫu ở đâu?', 'Two distant fields may already have different snail sizes—where should both samples come from?')],
              [q('Đứng từ xa nhìn qua ống nhòm đoán cỡ từng con ốc trong mỏ cò trong đúng 10 phút', 'Guess snail sizes in storks’ bills through binoculars from afar for just 10 minutes'),
                q('Đoán bằng mắt từ xa khó chính xác và thiếu đối chiếu với cỡ ốc sống đang có dưới ruộng.', 'Distant eyeballing is imprecise and gives no comparison with live snail sizes in the field.')],
              [q('Cùng ruộng đó, đo cỡ ốc sống và vỏ rỗng cò vừa bỏ ở nhiều chỗ, nhiều ngày rồi so', 'In the same field, measure live snails and fresh empty shells over many spots and days'),
                q('So tỉ lệ ốc lớn giữa nhóm ốc sống và vỏ cò vừa ăn ngay trên cùng ruộng, lặp nhiều chỗ và nhiều ngày mới công bằng.', 'Comparing the share of large sizes between live snails and fresh shells in the same field across spots and days is fair.'), true]
            ],
            q('Để so công bằng, cần đo ngay trên cùng một ruộng cả mẫu ốc sống đang có lẫn vỏ rỗng cò vừa bỏ lại, lấy mẫu ở nhiều vị trí và nhiều ngày rồi so tỉ lệ ốc lớn ở hai nhóm.',
              'For a fair test, sample both live snails and freshly dropped empty shells in the same field across multiple spots and days, then compare the share of large snails in each group.'),
            { svg: figA2, alt: q('Hai khung so sánh cỡ ốc sống và cỡ vỏ rỗng cò bỏ lại, hỏi so sao công bằng.', 'Two frames comparing sizes of live snails and dropped empty shells, asking how to compare fairly.') }),
          {
            id: 'b8oc-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Cò nhiều quá chừng, lấy ná bắn vài con về nuôi đi!". Con trả lời em thế nào?',
              'A younger sibling says: "There are so many storks, let’s shoot a few with a slingshot to keep as pets!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi bắt vài con cò về nuôi, hỏi con trả lời sao.', 'Neutral frame quoting a sibling wanting to catch a few storks as pets, asking how you reply.') },
            points: [
              q('Ngăn ngay: không bắn, không bắt cò ốc về nuôi.', 'Stop immediately: never shoot or catch openbill storks as pets.'),
              q('Giải thích: cò ốc là loài chim quý cần giữ và đang giúp ruộng bớt ốc hại lúa.', 'Explain: openbills are prized birds needing protection and help clear pest snails.'),
              q('Đề xuất: đứng xa trên bờ coi, chụp hình và báo người lớn nếu thấy ai săn bắt.', 'Suggest: watch or take photos from afar on the bank and tell adults if anyone hunts them.')
            ],
            model: q(
              'Không được bắn hay bắt đâu em ơi! Cò ốc là loài chim quý cần giữ, lại đang giúp bà con ăn bớt ốc hại lúa non ngoài ruộng. Tụi mình đứng xa trên bờ coi hoặc chụp hình cho vui thôi; nếu thấy ai săn bắt cò thì báo ngay cho người lớn biết.',
              'Don’t shoot or catch them! Openbill storks are prized birds that need protection, and they help farmers reduce snails eating young rice. Let’s just watch or take photos quietly from the bank, and tell an adult right away if we ever see anyone hunting them.'
            ),
            explain: q('Câu trả lời tốt ngăn ngay việc bắn bắt, nêu cò ốc là loài chim quý có ích cho ruộng lúa, và khuyên đứng xa quan sát, chụp hình, báo người lớn khi thấy săn bắt.',
              'A strong reply stops hunting right away, notes that openbills are prized birds helping rice fields, and suggests watching from afar and alerting adults to any poaching.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà: cùng người lớn đứng yên một chỗ cách bầy chim (cò, chim sẻ hay bồ câu đều được) thật xa, 10 phút ghi: có mấy con, đứng ở chỗ nào, đang ăn gì, cái gì làm nó bay đi; làm 3 buổi; viết 2 câu nói thức ăn và chỗ đứng có liên quan ra sao.',
          'At-home task: stand still with an adult far from a flock of birds (storks, sparrows, or pigeons) for 10 min and log: how many birds, where they stand, what they eat, and what makes them fly away; do 3 sessions; write 2 sentences on how food and location relate.'
        )
      },

      review: {
        cards: [
          { id: 'b8oc-r1', front: q('Cò ốc sống ở môi trường nào và thường làm tổ ở đâu?', 'Where do openbill storks live and usually build nests?'),
            back: q('Cò ốc là loài chim quý sống ở vùng đất ngập nước, kiếm ăn trên ruộng ngập nông và hay làm tổ trên cây tràm.', 'Openbills are prized wetland birds that forage in shallow flooded fields and often nest in melaleuca trees.') },
          { id: 'b8oc-r2', front: q('Cò ốc ăn ốc bằng cách nào và có dùng khe mỏ để bóp bể vỏ không?', 'How do openbills eat snails, and do they crush shells in the bill gap?'),
            back: q('Cò không kẹp bóp bể vỏ; nó dùng đầu mỏ luồn vào miệng vỏ cắt lôi thịt ốc ra rồi bỏ vỏ nguyên lại.', 'They do not crush shells in the gap; they slip the bill tip inside to pull out the meat and drop intact shells.') },
          { id: 'b8oc-r3', front: q('Số đo thật ở Thái Lan cho biết một con cò ốc ăn bao nhiêu ốc và lội nước sâu cỡ nào?', 'What did Thailand field counts show about daily snail intake and wading depth?'),
            back: q('Một con ăn tới 123 con ốc mỗi ngày; đàn đếm được từ 6 tới 133 con, đứng ở ruộng ngập sâu từ 2 tới 16 cm.', 'One bird eats up to 123 snails a day; flocks of 6 to 133 wade in water 2 to 16 cm deep.') },
          { id: 'b8oc-r4', front: q('Trong quần xã ruộng lúa, ốc bươu vàng và cò ốc đóng vai trò gì?', 'In a rice-field community, what roles do apple snails and openbills play?'),
            back: q('Ốc bươu vàng là loài ngoại lai cắn lúa non; cò ốc là sinh vật tiêu thụ ăn ốc, tác động như nhân tố hữu sinh.', 'Apple snails are introduced pests eating young rice; openbills are consumers acting as a biotic factor.') },
          { id: 'b8oc-r5', front: q('Cần giữ nguyên tắc an toàn và bảo vệ nào khi thấy đàn cò ốc ngoài ruộng?', 'What safety and protection rules apply when watching openbills in fields?'),
            back: q('Đứng trên bờ cùng người lớn, không lội ruộng, không bắt cò hay ăn ốc sống, rửa tay xà bông và tránh ruộng mới rải thuốc.', 'Stay on the bank with adults, never wade, never catch birds or eat raw snails, wash hands, and avoid sprayed fields.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

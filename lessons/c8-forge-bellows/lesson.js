/* Lesson: c8-forge-bellows — Ống bễ lò rèn: sao thổi gió vào than lại nóng hơn? /
 * Forge bellows: why does blowing air make coals hotter?
 * Bài mở rộng phần Tốc độ phản ứng (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-ob-why: c8ob-c1 c8ob-p1 c8ob-p2 c8ob-p3 c8ob-a1
 * - c8-ob-act: c8ob-c2 c8ob-p4 c8ob-p5 c8ob-p6 c8ob-a2 c8ob-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - National Park Service, https://www.nps.gov/articles/blacksmithing-herbert-hoover.htm [trích]:
 *   màu sắt và nhiệt độ, vàng khoảng 2 000 °F (chừng 1 090 °C) là mức rèn thường dùng; bễ đem thêm oxygen nên lửa nóng hơn.
 * - Peter Crew 1991, Historical Metallurgy, https://hmsjournal.org/index.php/home/article/view/553 [trích]:
 *   thử rèn với 200 lít không khí mỗi phút thì sắt không đủ nóng, 250 lít mới vừa đủ.
 * - Rehder 1994, Journal of Field Archaeology, https://doi.org/10.1179/009346994791547562 [trích]:
 *   hơi người thổi qua ống bị giới hạn về nhiệt độ và lượng nhiệt vì thành phần của hơi thở; không khí từ bễ thì nóng hơn nhiều.
 * - Reedy 2024, Heritage, https://doi.org/10.3390/heritage7020046 [trích]:
 *   thợ rèn Tây Tạng dùng bễ hộp; bễ cấp oxygen đều, than cháy nhanh và nóng hơn; sắt lấy ra lúc vàng tới trắng, đập tới khi còn đỏ.
 * - KHTN EduTech, https://www.youtube.com/watch?v=Xj77owbGkWM [xem, tiếng Việt]:
 *   than cháy trong bình oxygen nhanh hơn trong không khí vì nồng độ oxygen cao hơn.
 * - Learn Science, https://www.youtube.com/watch?v=dg0za--6qTc [xem, tiếng Anh]:
 *   đốt than rồi đưa vào bình oxygen; tạo carbon dioxide, làm đục nước vôi trong.
 *
 * Quy ước số liệu: mọi số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình);
 * chuyện bễ hở (a1) là suy luận, chưa có nguồn đo riêng. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', AMBER = '#ea580c',
    LINE = '#334155', SLATE = '#64748b', EARTH = '#78350f', WOOD = '#d6b38c',
    PIPE = '#64748b', COAL = '#1e293b', GLOW = '#f97316', YELLOW = '#facc15';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (lít|°C|kg|g|phút|giờ|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (L|°C|kg|g|min|h|sentences?|times?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  function forgeSide(x, y, opts) {
    var o = opts || {};
    var glow = o.bright ? YELLOW : (o.dim ? '#7f1d1d' : GLOW);
    var s = rect(x, y + 36, 70, 38, WOOD, INK, 1.5, 5) +
      path('M' + (x - 18) + ',' + (y + 55) + ' H' + x, LINE, 3.2) +
      rect(x + 70, y + 52, 50, 12, PIPE, INK, 1.3, 2) +
      path('M' + (x + 112) + ',' + (y + 92) + ' L' + (x + 132) + ',' + (y + 42) + ' L' + (x + 162) + ',' + (y + 68) + ' L' + (x + 218) + ',' + (y + 68) + ' L' + (x + 244) + ',' + (y + 42) + ' L' + (x + 264) + ',' + (y + 92) + ' Z', EARTH, 1.6, EARTH);
    var coals = [[166, 60], [186, 54], [206, 58], [176, 44], [196, 42], [216, 48]];
    coals.forEach(function (pt) {
      s += ell(x + pt[0], y + pt[1], 11, 8, COAL, glow, 2.2);
    });
    if (o.air) {
      s += go(x + 76, y + 38, x + 122, y + 38, BLUE, 3.2);
    }
    if (o.heat) {
      s += go(x + 188, y + 34, x + 188, y + 10, AMBER, 3.2);
    }
    if (o.bar) {
      s += rect(x + 190, y + 40, 78, 10, '#64748b', INK, 1.3, 2) +
        rect(x + 190, y + 40, 26, 10, o.bright ? YELLOW : GLOW, AMBER, 1.2, 2);
    }
    return s;
  }

  function miniForge(cx, y, bright, tubeOnly) {
    var x = cx - 72;
    var s = tubeOnly
      ? rect(x + 10, y + 54, 48, 8, PIPE, INK, 1.2, 2)
      : rect(x + 6, y + 40, 38, 28, WOOD, INK, 1.3, 4) + rect(x + 44, y + 52, 22, 9, PIPE, INK, 1.2, 2);
    s += path('M' + (x + 60) + ',' + (y + 84) + ' L' + (x + 74) + ',' + (y + 44) + ' L' + (x + 92) + ',' + (y + 64) + ' L' + (x + 124) + ',' + (y + 64) + ' L' + (x + 138) + ',' + (y + 44) + ' L' + (x + 150) + ',' + (y + 84) + ' Z', EARTH, 1.4, EARTH);
    var glow = bright ? YELLOW : '#991b1b';
    [[96, 56], [112, 50], [124, 56], [104, 44]].forEach(function (pt) {
      s += ell(x + pt[0], y + pt[1], 9, 6, COAL, glow, 2);
    });
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    forgeSide(64, 18, { air: true, heat: true, bright: true, bar: true }) +
    lab(200, 152, 'sao thổi gió than lại nóng?', 'why does air make coals hotter?', RED, 22) +
    same(200, 198, '?', RED, 26),
    222
  );

  var figBurn = card(
    forgeSide(64, 18, { air: true, heat: true }) +
    lab(200, 152, 'carbon gặp oxygen: toả nhiệt', 'carbon + oxygen: gives heat', AMBER, 22),
    194
  );

  var figBellows = card(
    forgeSide(64, 18, { air: true, bright: true, bar: true }) +
    lab(200, 152, 'bễ đẩy khí vào lòng than', 'bellows push air in', BLUE, 22),
    194
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật từ lò rèn', 'Measured forge figures', INK, 22) +
    rect(10, 62, 380, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 86, 'Sắt vàng rèn: ~1 100 °C', 'Yellow iron: ~1 100 °C', AMBER, 22) +
    rect(10, 132, 380, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 154, '200 L/ph thiếu; 250 đủ', '200 short; 250 L/min ok', BLUE, 22),
    208
  );

  var figSummary = card(
    forgeSide(64, 14, { air: true, heat: true, bright: true }) +
    path('M200,124 V224', '#cbd5e1', 2) +
    lab(100, 148, 'thêm oxygen', 'more oxygen', BLUE, 22) +
    lab(300, 148, 'toả nhiệt', 'releases heat', AMBER, 22) +
    lab(100, 198, 'sắt nóng vàng', 'yellow hot iron', INK, 22) +
    lab(300, 198, 'đứng xa lò', 'stay far back', RED, 22),
    240
  );

  var figC1 = card(
    miniForge(104, 16, true, false) +
    miniForge(296, 16, false, true) +
    lab(104, 138, 'trái: ống bễ', 'left: bellows', BLUE, 22) +
    lab(296, 138, 'phải: thổi ống', 'right: blowpipe', SLATE, 22) +
    lab(200, 192, '100 L/ph, sao trái nóng?', '100 L/min, left hotter?', RED, 22),
    232
  );

  var figC2 = card(
    forgeSide(64, 18, { air: true }) +
    rect(318, 48, 66, 10, '#64748b', INK, 1.3, 2) + same(350, 34, '?', RED, 24) +
    lab(200, 152, 'đầu sắt mau vàng, ít than', 'fast yellow tip, less coal', AMBER, 22) +
    lab(200, 198, 'thợ đặt sắt cách nào hợp?', 'which placement works best?', RED, 22),
    236
  );

  var figP1 = card(
    rect(10, 18, 180, 118, '#ffffff', LINE, 1.6, 8) +
    rect(210, 18, 180, 118, '#ffffff', LINE, 1.6, 8) +
    lab(100, 48, 'tàn 20 ph', 'burns 20 min', AMBER, 22) +
    lab(100, 102, 'sắt nóng đỏ', 'iron red-hot', INK, 22) +
    lab(300, 48, 'tàn 60 ph', 'burns 60 min', SLATE, 22) +
    lab(300, 102, 'sắt chưa đỏ', 'iron stays dim', INK, 22) +
    lab(200, 172, 'cùng lượng than, vì sao?', 'same coal mass, why?', RED, 22),
    212
  );

  var figP2 = card(
    rect(10, 18, 380, 132, '#ffffff', LINE, 1.8, 12) +
    lab(200, 56, 'Thổi gió gì cũng nguội,', 'Blowing cools all things,', INK, 22) +
    lab(200, 104, 'kéo bễ để lò bớt nóng!', 'bellows must cool coals!', INK, 22) +
    lab(200, 186, 'Bạn Hậu nhầm ở chỗ nào?', 'Where is Hau wrong?', RED, 22),
    228
  );

  var figP3 = card(
    forgeSide(64, 18, {}) +
    lab(200, 152, 'ngưng bễ 5 phút, còn than', 'pause 5 min, coals left', SLATE, 22) +
    lab(200, 198, 'lòng than sẽ ra sao?', 'what happens to coals?', RED, 22),
    236
  );

  var figP4 = card(
    rect(8, 16, 384, 152, '#f8fafc', LINE, 1.6, 8) +
    lab(200, 54, '12 g C cần 32 g oxygen', '12 g C needs 32 g O2', INK, 22) +
    lab(200, 112, 'lò đốt hết 3 kg carbon', 'forge burns 3 kg carbon', BLUE, 22) +
    lab(200, 196, 'cần bao nhiêu kg oxygen?', 'how many kg oxygen?', RED, 22),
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
      ['A', '400', '4,5'],
      ['B', '120', '0,9'],
      ['C', '280', '1,6'],
      ['D', '200', '2,4']
    ];
    var s = lab(48, 28, 'Lò', 'Forge', SLATE, 22) +
      lab(160, 28, 'Khí L/ph', 'Air L/m', SLATE, 22) +
      lab(314, 28, 'Than kg/h', 'Coal kg/h', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 68;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-forge="' + r[0] + '" data-air="' + r[1] + '" data-coal="' + r[2] + '"') +
        same(48, y0 + 24, r[0], INK, 22) +
        same(160, y0 + 24, r[1], INK, 22) +
        lab(314, y0 + 24, r[2], r[2].replace(',', '.'), INK, 22);
    });
    return card(s + lab(200, 352, '≥ 260 L/ph và ≤ 1,9 kg/h: ?', '≥ 260 L/m & ≤ 1.9 kg/h: ?', RED, 22), 392);
  })();

  var figA1 = card(
    miniForge(104, 16, false, false) +
    miniForge(296, 16, true, false) +
    lab(104, 138, 'trái: nhẹ, xì', 'left: hisses', RED, 22) +
    lab(296, 138, 'phải: sắt vàng', 'right: yellow', AMBER, 22) +
    lab(200, 192, 'nghi gì và kiểm thế nào?', 'suspect and test how?', RED, 22),
    232
  );

  var figA2 = card(
    rect(14, 24, 172, 108, '#ffffff', LINE, 1.8, 8) +
    rect(214, 24, 172, 108, '#ffffff', LINE, 1.8, 8) +
    lab(100, 84, 'ít khí', 'less air', INK, 22) +
    lab(300, 84, 'nhiều khí', 'more air', INK, 22) +
    lab(200, 182, 'bày thử công bằng sao?', 'fair test how?', RED, 22),
    226
  );

  var figA3 = card(
    rect(8, 18, 384, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Đem bếp than vô phòng kín,', 'Bring coal stove indoors,', INK, 22) +
    lab(200, 104, 'bật quạt thổi cho nóng!', 'use fan to warm up fast!', INK, 22) +
    lab(200, 186, 'Con trả lời em sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altForge = q('Lò rèn cắt dọc gồm ống bễ nâu nhạt bên trái nối ống dẫn xám vào đáy ụ đất nâu chứa than đen viền đỏ cam, có mũi tên không khí xanh và nhiệt cam.', 'Cross-section of a forge with tan bellows on left, grey pipe into brown hearth filled with glowing black coals, blue airflow arrow, and orange heat arrow.');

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
    id: 'c8-forge-bellows',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng Tốc độ phản ứng: vì sao ông Sáu kéo ống bễ thổi gió vào lò than lại làm than nóng rực lên?',
      'Extension on Reaction rate: why does pumping bellows air into forge coals make them glow hotter?'
    ),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất tham gia', 'reactant'),
      q('sản phẩm', 'product'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('nồng độ', 'concentration'),
      q('diện tích tiếp xúc', 'surface area'),
      q('phản ứng toả nhiệt', 'exothermic reaction'),
      q('oxygen', 'oxygen'),
      q('carbon', 'carbon')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'KHTN EduTech', verified: '2026-12-31', title: q('Nồng độ và nhiệt độ làm phản ứng nhanh hay chậm', 'How concentration and temperature change reaction rate (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=Xj77owbGkWM' },
      { kind: 'video', lang: 'en', source: 'Learn Science', verified: '2026-12-31', title: q('Than cháy trong oxygen (tiếng Anh)', 'Carbon burning in oxygen'), url: 'https://www.youtube.com/watch?v=dg0za--6qTc' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Ở chợ xã còn một lò rèn nhỏ. Ông Sáu một tay kéo ống bễ phì phò, một tay giữ kìm, đống than đang đỏ bầm bỗng sáng rực lên theo từng nhịp kéo. Con đứng tuốt ngoài hiên mà mặt còn nóng ran. Con nghĩ hoài: thổi chén cháo thì nguội, sao thổi đống than nó lại nóng dữ vậy?',
          'At the local market sits a small smithy. Uncle Sau pumps the bellows with one hand and holds tongs with the other; dull red coals flare bright with each stroke. You feel the heat from the porch and wonder why blowing air makes coals hotter.'
        ),
        prompt: q(
          'Vì sao kéo ống bễ thổi không khí ngoài trời vào đống than lại làm lò than sáng rực và nóng hơn hẳn?',
          'Why does pumping outdoor air through bellows into glowing charcoal make the forge burn much brighter and hotter?'
        ),
        figure: {
          svg: figHook,
          alt: q('Lò rèn cắt dọc có ống bễ đẩy mũi tên không khí xanh vào đống than đang sáng vàng, thanh sắt nóng và dấu hỏi.', 'Side view of forge with bellows pushing blue airflow into bright yellow coals, hot iron bar, and question mark.')
        },
        options: [
          { text: q('Ống bễ ép không khí lại nên không khí tự nóng lên, rồi truyền sức nóng ấy vào lòng than', 'The bellows squeeze the air so it heats up, and then it passes that heat into the coals') },
          { text: q('Không khí mới đem thêm oxygen vào lòng than nên phản ứng cháy xảy ra nhanh hơn', 'Fresh air brings more oxygen into the coals so the burning reaction speeds up') },
          { text: q('Gió thổi bay lớp tro phủ bên ngoài nên mình nhìn thấy than đỏ bên trong rõ hơn trước', 'The wind blows off the ash on top, so we simply see the red coals inside more clearly') }
        ],
        answer: 1,
        reveal: q(
          'Không khí mới do ống bễ đẩy vào mang thêm oxygen tới bề mặt than, giúp phản ứng cháy xảy ra nhanh hơn và làm lòng than sáng rực lên.',
          'Fresh air pushed by the bellows delivers more oxygen to the charcoal, helping the burning reaction speed up so the coals glow brighter.'
        )
      },

      explore: {
        intro: q(
          'Lò mẫu giả sử: than khô, thổi 250 lít mỗi phút, lòng than 1 100 °C. Mọi ca trò 1 đều giả sử. Đoán trước rồi xem.',
          'Supposed baseline forge: dry coals, 250 L/min air, 1 100 °C. Game 1 cases are supposed. Guess first.'
        ),
        widget: 'c8-forge-bellows/lab',
        tasks: [
          { id: 'c8ob-t1', auto: true, text: q('Mở Lòng than nóng hơn hay bớt nóng? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Hotter or cooler coals? Get 4 cases right on the first guess.') },
          { id: 'c8ob-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8ob-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: trong sáu ca vừa đoán, những ca làm lòng than đổi độ nóng có chung điều gì?', 'Answer for yourself, then tick: in the six cases, what do the ones that changed the heat have in common?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Bên trong lòng than lò rèn xảy ra phản ứng gì?', 'What reaction happens inside the forge coals?'),
            items: [
              { svg: figBurn, alt: altForge,
                text: q('Than củi phần lớn là **carbon**; khi cháy, nó là **chất tham gia** tác dụng với **oxygen**.', 'Charcoal is mostly **carbon**; while burning, it is a **reactant** combining with **oxygen**.') },
              { svg: figBurn, alt: altForge,
                text: q('**Phản ứng hoá học** ấy tạo ra **sản phẩm** là khí carbon dioxide bay vào không khí.', 'That **chemical reaction** forms carbon dioxide gas as a **product** that escapes into air.') },
              { svg: figBurn, alt: altForge,
                text: q('Đây là **phản ứng toả nhiệt**, nên lòng than rực sáng và truyền nhiệt làm nóng thanh sắt.', 'This is an **exothermic reaction**, making coals glow and heating the iron bar.') },
              { svg: figBellows, alt: altForge,
                text: q('Ống bễ đẩy không khí vào giữa lò, giữ **nồng độ** oxygen quanh than luôn cao trên khắp **diện tích tiếp xúc**.', 'Bellows push air into the coals, keeping the oxygen **concentration** high across the whole **surface area**.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Ống bễ thổi hơi nóng sẵn vào lò? Không: không khí hút vào ống bễ chỉ ấm bằng ngoài trời.', 'Do bellows blow pre-heated air? No: air drawn into the bellows is just at outdoor temperature.') },
          {
            type: 'check',
            question: mc('c8ob-c1', 'explain',
              q('Giả sử hai lò giống nhau, cùng than, cùng thổi 100 lít/phút; lò trái dùng bễ, lò phải thổi miệng qua ống dài; lò trái nóng hơn hẳn. Vì sao?',
                'Suppose two identical forges share coal mass and 100 L/min airflow; left uses bellows with outdoor air, right uses adults blowing through pipes; left runs much hotter. Why?'),
              [
                [q('Hơi thổi bằng miệng có nhiều hơi nước hơn nên than bị ướt đi và tắt dần từng cục', 'Breath carries more water vapour, so the coals get wet and go out one after another'),
                  q('Hơi thở có ẩm thật. Nhưng than đang hồng thì có ướt nổi không? Còn chất khí nào khác nhau nữa?', 'Breath is moist, true. But can glowing coals get wet? Which other gas is different?')],
                [q('Ống thổi dài làm không khí nguội bớt trên đường đi nên vào tới lò thì lạnh hơn khí từ bễ', 'The long pipe cools the air on its way, so it reaches the forge colder than the bellows air'),
                  q('Hơi thở vốn ấm hơn khí ngoài trời. Đi hết ống thì có lạnh hơn khí ngoài trời được không?', 'Breath starts warmer than outdoor air. Could it end up colder than that after the pipe?')],
                [q('Hơi người thở ra có ít oxygen hơn không khí ngoài trời nên lò phải cháy yếu hơn hẳn', 'Exhaled breath has less oxygen than outdoor air, so the right forge burns much weaker'),
                  q('Cơ thể người đã dùng bớt oxygen và thải thêm carbon dioxide, nên hơi thở ít oxygen hơn không khí từ bễ.', 'Human lungs consume oxygen and add carbon dioxide, leaving exhaled air poorer in oxygen than bellows air.'), true],
                [q('Người thổi miệng mau mệt nên thổi lúc mạnh lúc yếu, lượng khí vào lò không đủ', 'A person blowing soon gets tired and uneven, so not enough gas reaches the forge'),
                  q('Người thổi có mệt thật. Nhưng đề cho mỗi lò nhận bao nhiêu lít mỗi phút?', 'People do tire. But how many litres per minute does the question give each forge?')]
              ],
              q('Hơi người thở ra chứa ít oxygen hơn không khí ngoài trời (và nhiều carbon dioxide hơn). Cùng thổi 100 lít mỗi phút nhưng lò dùng bễ nhận được nhiều oxygen hơn nên cháy nóng hơn hẳn.',
                'Exhaled breath holds less oxygen (and more carbon dioxide) than outdoor air. At the same 100 L/min, the bellows forge receives more oxygen and burns much hotter.'),
              { svg: figC1, alt: q('Hai lò rèn cùng thổi 100 lít mỗi phút: lò trái dùng ống bễ sáng vàng, lò phải thổi miệng qua ống đỏ sẫm, hỏi vì sao trái nóng hơn.', 'Two forges both getting 100 L/min: left bellows forge glowing yellow, right blowpipe forge dim red, asking why left is hotter.') })
          },
          {
            type: 'chain',
            title: q('Số đo thật từ lò rèn xưa và nay', 'Measured figures from real forges'),
            items: [
              { svg: figRealNum, alt: q('Thợ rèn nhìn màu đoán nhiệt độ: sắt màu vàng khoảng 1 100 độ C, mềm vừa để đập tạo hình.', 'Smiths judge heat by colour: yellow iron is around 1 100 °C, soft enough to hammer into shape.'),
                text: q('Sắt nóng tới màu vàng là khoảng 1 100 °C, đủ mềm để thợ đập đổi hình bằng búa.', 'Iron heated to yellow is about 1 100 °C, soft enough to hammer into shape.') },
              { svg: figRealNum, alt: q('Thử dựng lò kiểu xưa ở xứ Wales: thổi 200 lít mỗi phút chưa đủ nóng, tăng lên 250 lít mới đủ để rèn.', 'In a Wales forge trial, 200 L/min airflow was not hot enough, while 250 L/min reached forging heat.'),
                text: q('Một lần thử lò xưa ở xứ Wales: thổi 200 lít/phút chưa đủ nóng, tăng lên 250 lít mới đủ rèn.', 'In a Wales forge trial, 200 L/min was too cool, whereas 250 L/min reached forging heat.') },
              { svg: figBellows, alt: altForge,
                text: q('Cấp đủ không khí giúp tăng **tốc độ phản ứng** giữa than và oxygen để giữ lò đạt nhiệt độ rèn.', 'Supplying enough air raises the **reaction rate** between coal and oxygen to hold forging heat.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cứ đổ thật nhiều than thì lò tự nóng, khỏi cần thổi? Không: thiếu oxygen, than chỉ cháy âm ỉ.', 'Does piling extra charcoal make it hot without blowing? No: without oxygen, coals only smoulder.') },
          {
            type: 'check',
            question: mc('c8ob-c2', 'real-world',
              q('Giả sử người thợ muốn đầu thanh sắt mau vàng đều mà ít tốn than. Làm cách nào hợp nhất?',
                'Suppose the smith wants the iron tip evenly yellow fast while saving charcoal. Which method works best?'),
              [
                [q('Vùi đầu sắt vào giữa lòng than trước miệng ống dẫn rồi kéo bễ đều tay', 'Bury the iron tip inside the coals before the nozzle and pump bellows steadily'),
                  q('Giữa lòng than trước miệng ống là vùng giàu oxygen và nóng nhất, giữ nhiệt quanh đầu sắt đều và đỡ tốn than.', 'Inside the coals right before the nozzle is hottest and keeps heat around the tip efficiently.'), true],
                [q('Gác thanh sắt ở phía trên cao cho ngọn lửa ngoài không khí liếm nhẹ vào đầu sắt', 'Rest the iron bar high above so open flames merely lick the tip in outdoor air'),
                  q('Phía trên thoáng gió thất thoát nhiệt rất nhanh — chỗ nào trong lò nhận nhiều oxygen và nóng nhất?', 'Open air above loses heat fast—where inside the forge is the hottest zone?')],
                [q('Đổ thêm một lớp than nguội thật dày phủ kín lên trên thanh sắt rồi để yên chờ nóng', 'Pile a thick layer of cold charcoal on top of the bar and wait without pumping'),
                  q('Than nguội hút bớt nhiệt mà không thổi gió thì lòng than có lên tới 1 100 °C được không?', 'Cold coals absorb heat; without airflow, can the hearth reach forging heat?')],
                [q('Kéo bễ vài hơi thật mạnh rồi nghỉ thật lâu cho đống than tự giữ nóng và làm vàng sắt', 'Pump a few hard strokes then rest a long time so the coals heat the iron on their own'),
                  q('Nghỉ lâu làm dòng oxygen bị ngắt quãng — đầu sắt có giữ được mức nóng đều tới màu vàng không?', 'Long pauses cut off fresh oxygen—can the tip stay steadily hot enough to turn yellow?')]
              ],
              q('Vùng giữa lòng than ngay trước miệng ống dẫn nhận nhiều oxygen và ít thất thoát nhiệt nhất. Vùi đầu sắt vào đó và kéo bễ đều tay giúp sắt mau vàng đều mà tiết kiệm than.',
                'The heart of the coals right before the nozzle gets the most oxygen with least heat loss. Burying the tip there and pumping steadily heats iron evenly while saving charcoal.'),
              { svg: figC2, alt: q('Lò rèn cắt dọc có ống bễ, lòng than và thanh sắt, hỏi đặt đầu sắt cách nào mau vàng và ít tốn than.', 'Side view of forge with bellows, coals, and iron bar, asking the best placement to heat iron fast.') })
          },
          { type: 'callout', kind: 'warning', text: q('Lò rèn là chỗ người lớn, đứng xa tránh tàn lửa; không đốt than phòng kín vì có khí độc không mùi; không tự thổi bếp than.', 'Forges are for adults—stay clear of sparks; never burn charcoal indoors due to invisible toxic gas; never blow on stoves.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: thêm oxygen, phản ứng toả nhiệt, sắt nóng vàng và đứng xa lò an toàn.', 'Summary of four points: more oxygen, exothermic heat, yellow hot iron, stay far back.') },
        keyPoints: [
          { svg: figBurn, alt: altForge, text: q('Than cháy là carbon tác dụng với oxygen, phản ứng toả nhiệt.', 'Burning coal is carbon reacting with oxygen, releasing heat.') },
          { svg: figBellows, alt: altForge, text: q('Ống bễ đẩy không khí mới, tăng tốc độ phản ứng trong lòng than.', 'Bellows push fresh air, raising reaction rate inside the coals.') },
          { svg: figRealNum, alt: q('Sắt màu vàng khoảng 1 100 độ C; lò xưa cần khoảng 250 lít không khí mỗi phút.', 'Yellow iron is ~1 100 °C; a trial forge needed ~250 L/min air.'),
            text: q('Sắt vàng khoảng 1 100 °C thì mềm, đập đổi được hình.', 'Yellow iron around 1 100 °C softens enough to hammer.') },
          { svg: figHook, alt: altForge, text: q('Đứng xa lò rèn, không đốt than trong phòng kín kẻo ngộ độc khí.', 'Stay clear of forges and never burn charcoal indoors.') }
        ],
        links: [
          { lesson: 'c8-reaction-rate', note: q('Nối Tốc độ phản ứng: thêm oxygen làm tăng nồng độ chất tham gia nên than cháy nhanh hơn.', 'Links to Reaction rate: extra oxygen raises reactant concentration so charcoal burns faster.') },
          { lesson: 'c8-stoichiometry', note: q('Nối Tính theo phương trình hoá học: tính khối lượng oxygen cần vừa đủ cho lượng carbon cháy hết.', 'Links to Stoichiometry: compute the exact oxygen mass needed to burn a given mass of carbon.') }
        ]
      },

      practice: {
        questions: [
          mc('c8ob-p1', 'connect',
            q('Nối Tốc độ phản ứng: giả sử hai đống than nặng bằng nhau; đống thổi bễ tàn sau 20 phút và nung được sắt đỏ, đống để yên tàn sau 60 phút lại không nung được. Vì sao?',
              'Link to Reaction rate: suppose two equal coal heaps burn; the blown heap finishes in 20 min and heats iron red-hot, while the still heap lasts 60 min yet cannot. Why?'),
            [
              [q('Gió cọ vào than sinh thêm nhiệt nên đống thổi bễ toả ra tổng nhiệt nhiều hơn hẳn', 'Air rubbing on the coals makes extra heat, so the blown pile gives out far more in total'),
                q('Quạt gió vào một cục than nguội thì nó có nóng lên không? Vậy nhiệt chủ yếu từ đâu ra?', 'Fan a cold lump of coal: does it warm up? So where does most of the heat come from?')],
              [q('Cùng tổng nhiệt nhưng vì đống thổi bễ cháy nhanh hơn nên mỗi phút toả nhiều nhiệt hơn hẳn', 'Faster burning releases more heat per minute from the same coal, raising temperature'),
                q('Nhiệt toả dồn trong 20 phút thay vì 60 phút, nhiều hơn phần nhiệt mất ra ngoài nên lòng than nóng lên cao.', 'The heat comes out in 20 minutes instead of 60, faster than it leaks away, so the coals get much hotter.'), true],
              [q('Đống để yên chỉ cháy được một phần, phần than còn lại không cháy nên không đủ nhiệt để nung sắt', 'The still pile burned only in part, and the unburned coal left too little heat to redden iron'),
                q('Đề nói sau 60 phút đống ấy ra sao: tàn hết hay còn than?', 'What does the question say happened after 60 minutes: burned out, or coal left over?')],
              [q('Gió từ bễ ép nhiệt nằm lại giữa đống than, còn đống để yên thì nhiệt cứ thế bay hết lên trời', 'Air from the bellows holds the heat inside the pile, while the still pile loses it all to the sky'),
                q('Gió thổi thường mang nhiệt đi hay giữ nhiệt lại? Thử so nhiệt sinh ra trong mỗi phút.', 'Does wind usually carry heat away or keep it in? Try comparing the heat made each minute.')]
            ],
            q('Hai đống than bằng nhau toả tổng nhiệt gần như nhau. Đống thổi bễ tàn trong 20 phút thay vì 60 phút nên mỗi phút toả nhiều nhiệt hơn, bù dư phần nhiệt mất ra ngoài và nung đỏ được sắt.', 'Equal piles give out nearly the same total heat. The blown pile burns out in 20 minutes instead of 60, so it releases more heat each minute, more than it loses, and can redden the iron.'),
            { svg: figP1, alt: q('Hai khung so sánh: tàn sau 20 phút sắt nóng đỏ và tàn sau 60 phút sắt chưa đỏ, hỏi cùng lượng than vì sao khác.', 'Two boxes comparing 20 min burn with red-hot iron versus 60 min burn with dim iron, asking why.') }),
          mc('c8ob-p2', 'find-error',
            q('Bạn Hậu nói: "Gió thổi vô thì cái gì cũng nguội đi, chén cháo cũng vậy; ông Sáu kéo bễ chắc để lò bớt nóng, khỏi cháy sắt". Bạn Hậu nhầm chỗ nào?',
              'Hau says: "Blowing air cools everything, just like a bowl of porridge—Uncle Sau must pump bellows to cool the forge!" Where is Hau wrong?'),
            [
              [q('Cháo nguội vì hơi thở lạnh hơn cháo, còn gió từ bễ nóng hơn than nên than nóng thêm', 'Porridge cools as breath is cooler than it, while bellows air is hotter than the coals'),
                q('Gió vào bễ lấy từ ngoài trời. So với than đỏ rực thì khí ấy nóng hơn hay nguội hơn?', 'Bellows air comes from outdoors. Is it hotter or cooler than glowing coals?')],
              [q('Gió không làm nguội được thứ gì, cháo nguội chỉ vì để lâu, còn than thì tự nóng sẵn', 'Wind cannot cool anything; porridge just cools with time, while coals are hot by themselves'),
                q('Thử hai chén cháo, một chén có thổi, một chén để yên: chén nào nguội trước?', 'Try two bowls, one blown on and one left alone: which cools first?')],
              [q('Bạn Hậu đúng một nửa: gió làm lò nguội bớt, nhưng nhờ vậy than lâu tàn nên nung được sắt lâu hơn', 'Hau is half right: air cools the forge, but that makes the coals last longer to heat the iron'),
                q('Nhìn lại cảnh ở lò: mỗi lần kéo bễ thì than tối đi hay sáng lên?', 'Look at the forge again: with each pull, do the coals darken or brighten?')],
              [q('Cháo không cháy nên gió mang nhiệt đi; than đang cháy nhận thêm oxygen nên toả nhiệt mạnh', 'Porridge only loses heat to air; burning coals gain oxygen and burn faster'),
                q('Ở chén cháo không có phản ứng toả nhiệt; ở lò than, thêm oxygen thúc đẩy phản ứng cháy toả nhiều nhiệt hơn hẳn phần gió mang đi.', 'Porridge has no burning reaction; in coals, added oxygen speeds up exothermic burning far beyond cooling.'), true]
            ],
            q('Chén cháo không có phản ứng cháy nên thổi gió chỉ mang nhiệt đi làm nguội. Ngược lại, đống than đang cháy khi nhận thêm oxygen từ bễ sẽ cháy nhanh hơn và toả nhiệt lớn hơn nhiều so với nhiệt gió cuốn đi.',
              'Porridge is not burning, so blowing only carries heat away. Burning coals gain extra oxygen from the bellows, burning faster and releasing far more heat than the breeze removes.'),
            { svg: figP2, alt: q('Khung ghi lời bạn Hậu nói gió thổi làm mọi thứ nguội nên kéo bễ để lò bớt nóng, hỏi bạn Hậu nhầm chỗ nào.', 'Frame quoting Hau saying blowing cools everything so bellows must cool coals, asking where Hau is wrong.') }),
          mc('c8ob-p3', 'what-if',
            q('Giả sử đang rèn mà ông Sáu ngưng kéo bễ 5 phút, than vẫn còn đầy lò. Lòng than sẽ ra sao, vì sao?',
              'Suppose Uncle Sau stops pumping the bellows for 5 min while plenty of coals remain. What happens to the coal bed, and why?'),
            [
              [q('Lòng than tối dần và nguội bớt vì lượng oxygen vào giữa đống than giảm, phản ứng cháy chậm lại', 'Coals dim and cool down as less oxygen reaches the hearth, slowing the burning reaction'),
                q('Ngưng kéo bễ làm nguồn oxygen vào giữa lòng than giảm hẳn, tốc độ cháy chậm lại nên than tối dần và nguội bớt.', 'Stopping airflow cuts oxygen reaching the centre, slowing burning so coals dim and cool.'), true],
              [q('Lòng than vẫn giữ nguyên màu vàng rực 1 100 °C vì than còn đầy trong lò nên tự cháy mạnh như cũ', 'Coals stay bright yellow at 1 100 °C because plenty of charcoal keeps burning just as hard'),
                q('Than còn đầy nhưng chất tham gia thứ hai là oxygen từ ống bễ có còn được đẩy vào giữa lò không?', 'Plenty of coal remains, yet is the second reactant—oxygen from the bellows—still forced in?')],
              [q('Lòng than bùng cháy sáng hơn nữa vì không còn luồng gió lạnh từ ống bễ thổi vào làm nguội than', 'Coals flare even brighter because cold air from the bellows stops cooling the charcoal'),
                q('Ống bễ làm lòng than nóng lên hay nguội đi khi đang kéo đều nhịp?', 'Did pumping the bellows make the coals hotter or cooler before he paused?')],
              [q('Lòng than tắt hẳn chỉ sau vài giây, vì không có bễ thì chẳng còn chút oxygen nào quanh than cả', 'The coals go out within seconds, because without the bellows there is no oxygen around them at all'),
                q('Không khí quanh lò vẫn tiếp xúc mặt ngoài đống than nên than tắt ngay lập tức hay chỉ tối dần và cháy âm ỉ?', 'Surrounding air still touches the coals—do they go stone-cold in seconds or dim slowly?')]
            ],
            q('Khi ngưng kéo bễ 5 phút, không còn luồng không khí đẩy vào giữa lò nên lượng oxygen giảm mạnh. Tốc độ phản ứng cháy chậm lại làm lòng than tối dần và nguội bớt dù than vẫn còn đầy.',
              'Stopping the bellows for 5 min cuts airflow into the hearth, sharply reducing oxygen supply. The burning reaction slows down, so the coals dim and cool despite plenty of charcoal remaining.'),
            { svg: figP3, alt: q('Lò rèn cắt dọc khi ngưng kéo bễ 5 phút với đống than còn đầy nhưng đỏ sẫm, hỏi lòng than sẽ ra sao.', 'Side view of forge after 5 min without pumping, coals still full yet dark red, asking what happens.') }),
          {
            id: 'c8ob-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Biết 12 g carbon cháy hết cần 32 g oxygen. Giả sử một buổi lò đốt hết 3 kg carbon. Cần bao nhiêu kg oxygen?',
              'Burning 12 g of carbon needs 32 g of oxygen. Suppose a forge session burns 3 kg of carbon. How many kg of oxygen are needed?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi 12 g carbon cần 32 g oxygen và lò đốt hết 3 kg carbon, hỏi cần bao nhiêu kg oxygen.', 'Box stating 12 g carbon needs 32 g oxygen and forge burns 3 kg carbon, asking how many kg oxygen.') },
            answer: 8, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 1.125, feedback: q('Con đang lấy tỉ lệ ngược rồi: 32 g oxygen nặng hơn 12 g carbon, vậy lượng oxygen cần phải lớn hơn hay nhỏ hơn 3 kg?', 'Your ratio is inverted: 32 g oxygen is heavier than 12 g carbon, so is the needed oxygen more or less than 3 kg?') },
              { value: 11, feedback: q('Con cộng luôn 3 kg carbon thành khối lượng carbon dioxide rồi; đề chỉ hỏi khối lượng oxygen cần dùng nhé?', 'You added the 3 kg of carbon to get carbon dioxide mass; the question asks only for oxygen mass?') },
              { value: 32, feedback: q('32 g là lượng oxygen cho 12 g carbon; ở đây chỉ có 3 kg carbon thì ta tính tỉ lệ ra sao?', '32 g of oxygen matches 12 g of carbon; how do you scale that ratio for 3 kg of carbon?') }
            ],
            wrongFeedback: q('Kiểm lại tỉ lệ: cứ 12 phần khối lượng carbon cần 32 phần khối lượng oxygen, vậy 3 kg carbon cần mấy kg oxygen?', 'Recheck the ratio: 12 mass parts of carbon need 32 mass parts of oxygen, so how many kg of oxygen for 3 kg carbon?'),
            hint: q('Lấy 3 kg nhân với 32 rồi chia cho 12 thì ra mấy kg oxygen?', 'Multiply 3 kg by 32 and divide by 12—how many kg of oxygen is that?'),
            explain: q('Theo tỉ lệ khối lượng 12 : 32, đốt hết 3 kg carbon cần lượng oxygen là 3 × 32 : 12 = 8 kg.',
              'By the 12 : 32 mass ratio, burning 3 kg of carbon requires 3 × 32 / 12 = 8 kg of oxygen.')
          },
          {
            id: 'c8ob-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng của một lần nung và rèn đầu thanh sắt.',
              'Put the 5 stages of one heating and forging cycle in order.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Mồi cho đống than bén hồng', 'Kindle the charcoal heap until it glows') },
              { text: q('Bễ đẩy không khí vào giữa lòng than', 'Bellows push air into the heart of the coals') },
              { text: q('Than cháy nhanh lên, toả nhiều nhiệt hơn', 'Coals burn faster and release more heat') },
              { text: q('Đầu thanh sắt nóng sáng màu vàng', 'The iron bar tip heats to bright yellow') },
              { text: q('Người thợ gắp ra, đập trên đe', 'The smith lifts it out to hammer on the anvil') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Mồi than bén hồng -> bễ đẩy không khí vào lòng than -> than cháy nhanh và toả nhiều nhiệt -> đầu sắt nóng sáng màu vàng -> gắp ra đập trên đe.',
              'Kindle coals -> bellows push air in -> coals burn faster with more heat -> iron tip turns yellow -> lift out and hammer on anvil.')
          },
          mc('c8ob-p6', 'real-world',
            q('Bảng bốn lò giả sử: ông Sáu cần thổi ít nhất 260 lít không khí mỗi phút và tốn không quá 1,9 kg than mỗi giờ. Chọn lò nào?',
              'Table of four supposed forges: Uncle Sau needs at least 260 L/min airflow and at most 1.9 kg/h charcoal. Which forge fits?'),
            [
              [q('Lò A, vì thổi tới 400 lít mỗi phút là mạnh nhất trong bốn lò', 'Forge A, blowing 400 L/min, the strongest airflow listed'),
                q('Lò A thổi mạnh nhưng tốn 4,5 kg than mỗi giờ có vượt quá 1,9 kg không?', 'Forge A blows strongly, yet does 4.5 kg/h exceed the 1.9 kg/h cap?')],
              [q('Lò B, vì chỉ tốn 0,9 kg than mỗi giờ là tiết kiệm than nhất', 'Forge B, burning only 0.9 kg/h, the lowest charcoal use'),
                q('Lò B ít tốn than nhưng thổi 120 lít mỗi phút có đạt 260 lít không?', 'Forge B saves coal, yet does 120 L/min meet the 260 L/min minimum?')],
              [q('Lò C, thổi 280 lít mỗi phút và tốn 1,6 kg than mỗi giờ, đạt cả hai', 'Forge C, blowing 280 L/min and using 1.6 kg/h, passing both'),
                q('Lò C đạt đồng thời hai mức: 280 lít/phút (≥ 260) và 1,6 kg/giờ (≤ 1,9).', 'Forge C meets both needs: 280 L/min (≥ 260) and 1.6 kg/h (≤ 1.9).'), true],
              [q('Lò D, thổi 200 lít mỗi phút và tốn 2,4 kg than mỗi giờ, mức vừa', 'Forge D, blowing 200 L/min and using 2.4 kg/h in the middle'),
                q('So 200 với 260 lít/phút và 2,4 với 1,9 kg/giờ xem lò D có đạt mức nào không?', 'Compare 200 with 260 L/min and 2.4 with 1.9 kg/h—does Forge D pass either?')]
            ],
            q('Chỉ lò C đạt cả hai điều kiện: thổi 280 lít/phút (≥ 260) và tốn 1,6 kg than/giờ (≤ 1,9). Lò A quá tốn than (4,5), lò B thiếu gió (120), lò D trượt cả hai.',
              'Only Forge C passes both targets: 280 L/min (≥ 260) and 1.6 kg/h (≤ 1.9). Forge A uses too much coal (4.5), B lacks airflow (120), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn lò giả sử: A 400 L/ph và 4,5 kg/h; B 120 và 0,9; C 280 và 1,6; D 200 và 2,4.', 'Table of four supposed forges: A 400 L/min and 4.5 kg/h; B 120 and 0.9; C 280 and 1.6; D 200 and 2.4.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về ống bễ kéo nhẹ và xì hơi, phép thử tốc độ cháy theo lượng khí và lời em nhỏ đòi đem bếp than vô phòng kín.',
          'Three supposed cases on a hissing bellows, a fair airflow burn-rate test, and a sibling wanting a charcoal stove indoors.'
        ),
        questions: [
          mc('c8ob-a1', 'real-world',
            q('Giả sử hai lò giống nhau, cùng than, cùng nhịp kéo; lò phải sắt đã vàng, lò trái mới đỏ bầm; bễ trái kéo nhẹ hều và kêu xì. Nghi gì và kiểm sao?',
              'Suppose two identical forges share coal and rhythm; right iron is yellow while left is dark red; left bellows feels light and hisses. Suspect and test?'),
            [
              [q('Nghi than bên trái bị ẩm nên cháy yếu; đem phơi khô lại than của lò trái rồi hôm sau nung thử lần nữa', 'Suspect damp coal on the left; dry that coal again and try heating the iron the next day'),
                q('Than ẩm cũng làm lò yếu thật. Nhưng than có làm bễ kéo nhẹ hều và kêu xì không?', 'Damp coal does weaken a fire. But would it make the bellows feel light and hiss?')],
              [q('Nghi bễ trái hở làm ít khí tới than; chờ lò nguội treo dải giấy trước miệng hai ống, kéo so rồi vá thử lại', 'Suspect a bellows leak; when cool, test both nozzles with paper strips, patch, and retest'),
                q('Chờ lò nguội rồi dùng dải giấy mỏng trước miệng hai ống kiểm chứng trực tiếp lượng khí tới lò, sau đó vá chỗ hở thử lại.', 'Testing with paper strips at both nozzles once cool verifies the airflow leak directly before patching and retesting.'), true],
              [q('Nghi thanh sắt bên trái dày hơn nên lâu nóng; đổi hai thanh sắt cho nhau rồi nung lại xem thanh nào vàng trước', 'Suspect a thicker bar on the left; swap the two bars and see which one turns yellow first'),
                q('Đổi thanh sắt là cách thử hay. Nhưng tiếng xì ở thân bễ thì sao, nó gợi ra điều gì?', 'Swapping bars is a good test. But what does the hiss from the bellows suggest?')],
              [q('Nghi người kéo bên trái yếu tay hơn; cho người ấy kéo nhanh gấp đôi rồi xem sắt có vàng kịp không', 'Suspect a weaker puller on the left; have them pull twice as fast and see if the iron catches up'),
                q('Đề cho hai bên kéo cùng nhịp. Kéo nhanh hơn thì chỗ kêu xì có hết không?', 'Both sides pull at the same pace. Would pulling faster stop the hissing?')]
            ],
            q('Bễ kéo nhẹ và kêu xì ở thân rất có thể bị hở khiến không khí thoát ra ngoài, ít khí tới lòng than. Khi lò đã nguội, người lớn treo dải giấy mỏng trước miệng hai ống dẫn, kéo cùng nhịp để so sánh, rồi vá chỗ hở và thử lại.',
              'A light, hissing bellows likely leaks air so less reaches the coals. Once the forge is cool, adults hang paper strips before both nozzles, pump evenly to compare, then patch the leak and retest.'),
            { svg: figA1, alt: q('Hai lò rèn: trái bễ nhẹ kêu xì và than đỏ sẫm, phải sắt nóng vàng, hỏi nghi gì và kiểm thế nào.', 'Two forges: left hissing bellows with dim coals, right yellow hot iron, asking what to suspect and test.') }),
          mc('c8ob-a2', 'real-world',
            q('Giả sử nhóm thợ muốn kiểm xem thổi nhiều không khí hơn có làm than cháy nhanh hơn không. Người lớn bày thử ở lò sao cho công bằng?',
              'Suppose smiths test whether blowing more air makes charcoal burn faster. How should adults run a fair forge test?'),
            [
              [q('Dùng lò lớn với than cục to khi thổi ít khí, còn dùng lò nhỏ với than vụn khi thổi nhiều khí', 'Use a large forge with big lumps at low airflow and a small forge with fine bits at high airflow'),
                q('Đổi cả cỡ lò lẫn cỡ cục than (diện tích tiếp xúc) thì sao biết tốc độ cháy đổi do lượng khí?', 'Changing forge size and coal lump size hides whether airflow caused the faster burn.')],
              [q('Thổi ít khí cho 1 kg than khô rồi thổi nhiều khí cho 2 kg than ẩm, so xem đống nào tắt trước', 'Blow less air on 1 kg dry coal and more air on 2 kg damp coal to see which finishes first'),
                q('Khác cả khối lượng lẫn độ ẩm than — phép so sánh thời gian cháy hết có công bằng không?', 'With different coal mass and moisture, is comparing burn-out time fair?')],
              [q('Chỉ đốt một lần ở mức thổi mạnh rồi nhìn màu than sáng rực đoán rằng chắc chắn cháy nhanh hơn', 'Run just one trial at high airflow and guess from bright glow that it surely burns faster'),
                q('Không đo thời gian ở các mức khí khác nhau và không lặp lại vài lần thì có đủ bằng chứng không?', 'Without timing different airflow rates and repeating trials, do you have fair evidence?')],
              [q('Cùng lò, loại than, khối lượng, cỡ cục, cách mồi; chỉ đổi lít khí/phút, đo giờ tàn, lặp lại', 'Keep forge, coal type, mass, lump size, and kindling fixed; vary only L/min; repeat each level'),
                q('Giữ nguyên lò, than, khối lượng, cỡ cục và cách mồi, chỉ đổi số lít không khí mỗi phút và lặp vài lần là công bằng.', 'Holding forge, coal, mass, lump size, and kindling fixed across repeated trials while varying only airflow is fair.'), true]
            ],
            q('Phép thử công bằng giữ nguyên cùng lò, cùng loại than, khối lượng, cỡ cục và cách mồi; chỉ thay đổi số lít không khí thổi vào mỗi phút, đo thời gian than tàn và lặp lại vài lần ở mỗi mức.',
              'A fair test keeps the same forge, coal type, mass, lump size, and kindling, changing only airflow in L/min, timing burn-out, and repeating each level several times.'),
            { svg: figA2, alt: q('Hai khung trung tính thổi ít khí và thổi nhiều khí, hỏi bày thử công bằng kiểm tốc độ cháy than.', 'Two neutral frames for less airflow and more airflow, asking how to run a fair charcoal burn-rate test.') }),
          {
            id: 'c8ob-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ nói: "Nhà mình đem bếp than vô phòng, bật quạt máy thổi vô cho mau nóng đi!". Con trả lời em thế nào?',
              'A younger sibling says: "Let’s bring the charcoal stove indoors and point a fan at it to warm up fast!" How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi lời em nhỏ đòi đem bếp than vô phòng kín bật quạt thổi, hỏi con trả lời sao.', 'Neutral frame quoting sibling wanting to bring a charcoal stove indoors with a fan, asking how you reply.') },
            points: [
              q('Ngăn ngay: không bao giờ đem bếp than vào phòng hay nhà đóng kín.', 'Stop right away: never bring a burning charcoal stove into a closed room.'),
              q('Đốt than trong phòng kín sinh khí độc không màu, không mùi rất dễ ngạt.', 'Indoor charcoal produces invisible, odourless toxic gas that causes poisoning.'),
              q('Quạt làm tàn lửa bay gây bỏng, cháy đồ; lạnh thì mặc thêm áo.', 'A fan blows sparks that burn; if it is cold, wear more clothes.')
            ],
            model: q(
              'Không được đâu em ơi! Không bao giờ đem bếp than vô phòng kín vì than cháy sinh khí độc không màu, không mùi, hít phải dễ bị ngạt nguy hiểm tới tính mạng. Bật quạt thổi còn làm tàn lửa bay tứ tung dễ cháy nhà nữa. Mình mặc thêm áo ấm và báo người lớn thôi nhé.',
              'No, never! Never bring a charcoal stove into a closed room because burning coal makes invisible, odourless toxic gas that can be fatal. Pointing a fan also blows sparks everywhere and risks fire. Let’s put on warm layers and tell an adult instead.'
            ),
            explain: q('Câu trả lời cần ngăn ngay việc đem bếp than vào phòng kín, nêu nguy cơ khí độc không màu không mùi và tàn lửa khi bật quạt, đồng thời chọn cách giữ ấm an toàn.',
              'A good reply immediately stops bringing charcoal indoors, explains invisible toxic gas and flying sparks from a fan, and suggests safe ways to stay warm.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (KHÔNG làm với lửa): lấy một chai nhựa mềm rỗng, bóp nhẹ rồi bóp mạnh trước một dải giấy mỏng treo sẵn, xem dải giấy bay cao tới đâu, làm mỗi kiểu 3 lần; vẽ sơ đồ ống bễ và lòng than, ghi mũi tên chỉ chất đi vào và đi ra; viết 2 câu nói vì sao ông Sáu kéo bễ nhanh hơn khi cần sắt thật nóng.',
          'At-home task (NO fire): take an empty soft plastic bottle, squeeze gently then squeeze firmly in front of a hanging thin paper strip to see how high it lifts, 3 times each; draw a diagram of bellows and coals with arrows for substances entering and leaving; write 2 sentences on why Uncle Sau pumps faster for very hot iron.'
        )
      },

      review: {
        cards: [
          { id: 'c8ob-r1', front: q('Khi than củi cháy trong lò rèn, chất tham gia và sản phẩm chính là gì?', 'When charcoal burns in a forge, what are the main reactants and product?'),
            back: q('Chất tham gia là carbon và oxygen; sản phẩm chính là khí carbon dioxide; phản ứng toả nhiều nhiệt.', 'Reactants are carbon and oxygen; main product is carbon dioxide gas; the reaction releases heat.') },
          { id: 'c8ob-r2', front: q('Vì sao kéo ống bễ thổi không khí ngoài trời lại làm lòng than nóng rực lên?', 'Why does pumping outdoor air with bellows make the coal bed much hotter?'),
            back: q('Ống bễ cấp thêm oxygen vào giữa lòng than, làm tăng tốc độ phản ứng cháy và nhiệt toả ra mỗi phút.', 'Bellows push extra oxygen into the coals, raising reaction rate and heat released per minute.') },
          { id: 'c8ob-r3', front: q('Thợ rèn dựa vào màu gì để biết sắt đạt khoảng 1 100 °C và lò xưa cần bao nhiêu khí?', 'What colour shows ~1 100 °C iron, and what airflow did the trial forge need?'),
            back: q('Sắt nóng tới màu vàng là khoảng 1 100 °C; lò thử ở xứ Wales cần 250 lít không khí mỗi phút (200 chưa đủ).', 'Yellow iron is around 1 100 °C; the Wales trial forge needed 250 L/min of air (200 was too low).') },
          { id: 'c8ob-r4', front: q('Vì sao thổi chén cháo thì nguội mà thổi đống than đang cháy lại nóng hơn?', 'Why does blowing cool porridge yet make burning charcoal hotter?'),
            back: q('Cháo không cháy nên gió chỉ mang nhiệt đi; than đang cháy nhận thêm oxygen nên cháy nhanh và toả nhiệt mạnh hơn.', 'Porridge does not burn so wind removes heat; coals gain oxygen, burning faster and hotter.') },
          { id: 'c8ob-r5', front: q('Cần nhớ quy tắc an toàn nào về lò rèn và bếp than?', 'What safety rules apply around forges and charcoal stoves?'),
            back: q('Đứng xa ngoài vạch lò rèn tránh tàn lửa; không đốt than trong phòng kín vì có khí độc không màu, không mùi; không tự thổi bếp than.', 'Stay clear of forge sparks; never burn charcoal in closed rooms due to invisible toxic gas; never blow on stoves.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

/* Lesson: c8-pond-oxygen — Viên trắng cứu ao cá lúc rạng sáng: oxygen ở đâu ra? /
 * White granules that rescue a fish pond at dawn: where does the oxygen come from?
 * Bài mở rộng phần Phản ứng hoá học và Dung dịch (KHTN 8).
 *
 * Kĩ năng đo:
 * - c8-ov-why: c8ov-c1 c8ov-p1 c8ov-p2 c8ov-p3 c8ov-a1
 * - c8-ov-act: c8ov-c2 c8ov-p4 c8ov-p5 c8ov-p6 c8ov-a2 c8ov-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Pedersen và Jokumsen 2017, Global Seafood Alliance, https://www.globalseafood.org/advocate/pros-cons-sodium-percarbonate/ [trích]:
 *   ao đất 100 m³, rải 12 kg sodium percarbonate ở nước 5–5,5 độ C: oxygen từ ~75% lên ~140% bão hoà,
 *   còn trên 90% trong 2 giờ; pH từ 8,0 lên trên 9,5; chỉ là cách ngắn hạn.
 * - Bộ Nông nghiệp Hoa Kỳ 2014, https://www.ams.usda.gov/sites/default/files/media/Sodium%20Carbonate%20Peroxyhydrate%20TR%202014.pdf [trích]:
 *   tan nhanh thành hydrogen peroxide và sodium carbonate; oxygen có thể nhả tối thiểu khoảng 13%; tan ~150 g/L ở 20 độ C.
 * - Więckol-Ryk và cộng sự 2021, https://pmc.ncbi.nlm.nih.gov/articles/PMC8622923/ [trích]:
 *   hai phản ứng: tan thả hydrogen peroxide, rồi hydrogen peroxide phân huỷ thành nước và oxygen.
 * - Bác sĩ Cá, https://www.youtube.com/watch?v=wVCWHXzRk10 [xem]:
 *   cá hay nổi đầu từ 23 giờ tới 7 giờ sáng; ban đêm tảo cũng hô hấp lấy oxygen; bớt thức ăn thừa, chạy máy cấp khí ban đêm.
 * - The Laundry Evangelist, https://www.youtube.com/watch?v=Y85q-ut0o44 [xem]:
 *   cùng chất sodium percarbonate trong bột giặt: gặp nước ấm thành hydrogen peroxide và sodium carbonate.
 * - Kiến thức chung: viên cũ hút ẩm mất tác dụng, nước ấm chứa ít oxygen hơn và quạt nước giúp oxygen không khí tan vào nước.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', SKY = '#e0f2fe', NIGHT = '#1e293b', WATER = '#60a5fa',
    WATER_DK = '#2563eb', MUD = '#92400e', ALGAE = '#16a34a', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m³|m|kg|g|giờ|phút|lần|câu|hình|chặng|cốc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m³|m|kg|g|hours?|minutes?|times?|sentences?|pictures?|cases?|stages?|cups?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4); }

  function fish(cx, cy, tiltUp) {
    var tf = tiltUp ? ' transform="rotate(-32 ' + cx + ' ' + cy + ')"' : '';
    return '<g' + tf + '>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="6" fill="#475569" stroke="' + INK + '" stroke-width="1.2"/>' +
      '<polygon points="' + (cx - 12) + ',' + cy + ' ' + (cx - 20) + ',' + (cy - 5) + ' ' + (cx - 20) + ',' + (cy + 5) + '" fill="#64748b"/>' +
      dot(cx + 6, cy - 2, 1.4, '#ffffff', null) +
      '</g>';
  }
  function o2Pair(cx, cy) {
    return dot(cx - 3.2, cy, 3.2, RED, '#ffffff', 0.8) + dot(cx + 3.2, cy, 3.2, RED, '#ffffff', 0.8);
  }
  function pondBox(x, y, w, h, opts) {
    opts = opts || {};
    var wy = y + Math.round(h * 0.36);
    var my = y + h - 16;
    var s = rect(x, y, w, h, opts.night ? NIGHT : SKY, LINE, 1.6, 8);
    s += rect(x + 1, wy, w - 2, my - wy, WATER, null);
    s += path('M' + (x + 1) + ',' + wy + ' H' + (x + w - 1), WATER_DK, 2.2);
    s += rect(x + 1, my, w - 2, 15, MUD, null);
    if (opts.night) s += dot(x + w - 22, y + 18, 8, '#fef08a', null) + dot(x + w - 18, y + 16, 7, NIGHT, null);
    else s += dot(x + w - 22, y + 18, 9, AMBER, '#ea580c', 1.3);
    if (opts.algae) {
      for (var i = 0; i < (opts.algae === 'many' ? 8 : 3); i++) {
        s += dot(x + 22 + (i * Math.floor((w - 44) / 8)), wy + 16 + (i % 2) * 14, 3.2, ALGAE, null);
      }
    }
    if (opts.granules) {
      var n = opts.granules === 'many' ? 6 : 3;
      for (var j = 0; j < n; j++) {
        var gx = x + 30 + j * Math.floor((w - 60) / Math.max(1, n - 1));
        var gy = my - 6;
        s += dot(gx, gy, opts.big ? 6 : 4, '#ffffff', LINE, 1.2);
        if (opts.fizz) {
          s += dot(gx - 3, gy - 14, 2.2, '#ffffff', BLUE, 0.9) +
            dot(gx + 4, gy - 26, 2.2, '#ffffff', BLUE, 0.9);
        }
      }
    }
    if (opts.aerator) {
      var ax = x + Math.round(w * 0.5);
      s += path('M' + (ax - 16) + ',' + wy + ' H' + (ax + 16), INK, 2.8) +
        dot(ax, wy, 4.5, '#cbd5e1', INK, 1.3) +
        path('M' + ax + ',' + (wy - 11) + ' V' + (wy + 11), INK, 2) +
        dot(ax - 12, wy - 9, 2.5, '#ffffff', BLUE, 0.9) +
        dot(ax + 12, wy - 9, 2.5, '#ffffff', BLUE, 0.9);
    }
    (opts.fishes || []).forEach(function (f) { s += fish(x + Math.round(w * f[0]), wy + f[1], f[2]); });
    (opts.o2 || []).forEach(function (p) { s += o2Pair(x + Math.round(w * p[0]), wy + p[1]); });
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    pondBox(14, 16, 174, 144, { night: true, fishes: [[0.35, 10, true], [0.7, 12, true]] }) +
    pondBox(212, 16, 174, 144, { night: true, granules: true, fizz: true, fishes: [[0.35, 42, false], [0.7, 44, false]], o2: [[0.5, 24]] }) +
    lab(101, 192, '5 giờ: ngáp', '5 am: gasp', RED, 22) +
    lab(299, 192, 'viên: cá lặn', 'granules: calm', BLUE, 22) +
    same(200, 238, '?', RED, 26),
    252
  );

  var figDissolved = card(
    pondBox(18, 16, 364, 144, { night: false, fishes: [[0.36, 46, false]], o2: [[0.62, 26], [0.74, 48], [0.54, 58]] }) +
    lab(200, 194, 'cá thở O₂ hoà tan', 'fish breathe dissolved O₂', BLUE, 22),
    236
  );

  var figDayNight = card(
    pondBox(14, 16, 174, 142, { night: false, algae: 'many', o2: [[0.35, 26], [0.65, 36], [0.5, 52]] }) +
    pondBox(212, 16, 174, 142, { night: true, algae: 'many', fishes: [[0.45, 12, true]], o2: [[0.65, 44]] }) +
    lab(101, 194, 'ngày: tảo nhả', 'day: algae O₂', GREEN, 22) +
    lab(299, 194, 'đêm: cùng thở', 'night: all use', RED, 22),
    236
  );

  var figWarmFan = card(
    pondBox(14, 16, 174, 142, { night: false, o2: [[0.45, 34]] }) +
    pondBox(212, 16, 174, 142, { night: true, aerator: true, o2: [[0.35, 28], [0.55, 44], [0.72, 28]] }) +
    lab(101, 194, 'ấm: ít O₂', 'warm: less O₂', AMBER, 22) +
    lab(299, 194, 'quạt: trộn', 'fan: mixes', BLUE, 22),
    236
  );

  var figGranuleRx = card(
    pondBox(18, 16, 364, 142, { night: true, granules: true, fizz: true, o2: [[0.32, 34], [0.52, 24], [0.72, 38]] }) +
    same(200, 190, '2H₂O₂ → 2H₂O + O₂', BLUE, 22) +
    lab(200, 218, 'phản ứng sinh O₂ mới', 'reaction makes O₂', INK, 22),
    256
  );

  var figOriginO2 = card(
    rect(18, 22, 152, 122, '#ffffff', BLUE, 2, 10) +
    dot(94, 86, 16, '#f8fafc', LINE, 2) +
    go(176, 84, 222, 84, BLUE, 4) +
    rect(230, 22, 152, 122, '#e0f2fe', WATER_DK, 2, 10) +
    o2Pair(286, 66) + o2Pair(326, 92) +
    lab(94, 176, 'trong viên', 'in granule', INK, 22) +
    lab(306, 176, 'sản phẩm O₂', 'new O₂', BLUE, 22),
    220
  );

  var figBubbles = card(
    pondBox(14, 16, 174, 142, { night: true, granules: true, fizz: true, o2: [[0.35, 34], [0.65, 44]] }) +
    pondBox(212, 16, 174, 142, { night: true, granules: true }) +
    dot(298, 76, 8, '#ffffff', BLUE, 1.4) + dot(302, 54, 9, '#ffffff', BLUE, 1.4) +
    lab(101, 194, 'bọt nhỏ: tan', 'tiny: dissolves', GREEN, 22) +
    lab(299, 194, 'bọt to: bay', 'big: escapes', RED, 22),
    236
  );

  /* Exact prompt spec for figRealNum: box 1 y=62 text y=88; box 2 y=130 text y=156; height 206 */
  var figRealNum = card(
    lab(200, 32, 'Số đo thật của viên trắng', 'Real granule data', INK, 22) +
    rect(16, 62, 368, 58, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 86, '~13% O₂ · 12 kg / 100 m³', '~13% O₂ · 12 kg in 100 m³', BLUE, 22) +
    rect(16, 132, 368, 58, '#ffffff', AMBER, 1.8, 10) +
    lab(200, 156, '75%→140% · pH 8→9,5', '75%→140% · pH 8→9.5', MUD, 22),
    208
  );

  var figSummary = card(
    pondBox(14, 16, 174, 126, { night: true, algae: 'many', fishes: [[0.45, 10, true]] }) +
    pondBox(212, 16, 174, 126, { night: true, granules: true, fizz: true, o2: [[0.4, 30], [0.65, 36]] }) +
    path('M200,154 V246', '#cbd5e1', 2) +
    lab(101, 178, 'đêm: cạn O₂', 'night: low O₂', RED, 22) +
    lab(299, 178, 'viên: nhả O₂', 'granule: O₂', BLUE, 22) +
    lab(101, 222, 'quạt: trộn', 'fan: mixes', GREEN, 22) +
    lab(299, 222, 'bọt to: bay', 'big: escapes', MUD, 22),
    260
  );

  var figC1 = card(
    lab(101, 28, 'ao nhiều tảo', 'many algae', ALGAE, 22) +
    lab(299, 28, 'ao ít tảo', 'few algae', BLUE, 22) +
    pondBox(14, 60, 174, 122, { night: true, algae: 'many', fishes: [[0.35, 38, false], [0.68, 38, false]] }) +
    pondBox(212, 60, 174, 122, { night: true, algae: 'few', fishes: [[0.35, 38, false], [0.68, 38, false]] }) +
    lab(200, 212, 'tối → sáng: sao tụt?', 'dusk → dawn: why?', RED, 22),
    252
  );

  var figC2 = card(
    pondBox(18, 16, 364, 146, { night: false, aerator: true, fishes: [[0.35, 48, false], [0.68, 48, false]], o2: [[0.5, 30]] }) +
    lab(200, 198, 'cá lặn, có điện lại: ?', 'fish calm, power on: ?', RED, 22),
    240
  );

  var figP1 = card(
    lab(101, 28, 'bột mịn', 'fine powder', INK, 22) +
    lab(299, 28, 'viên to', 'big granules', INK, 22) +
    pondBox(14, 60, 174, 122, { night: false, granules: 'many' }) +
    pondBox(212, 60, 174, 122, { night: false, granules: true, big: true }) +
    lab(200, 212, 'cùng khối lượng: sao?', 'same mass: which?', RED, 22),
    252
  );

  var figP2 = card(
    rect(24, 20, 352, 134, '#ffffff', LINE, 1.8, 12) +
    same(200, 62, 'H₂O', BLUE, 28) +
    lab(200, 102, 'có sẵn O rồi!', 'O is inside!', INK, 22) +
    lab(200, 192, 'Lộc nhầm ở đâu?', 'Where is Loc wrong?', RED, 22),
    236
  );

  var figP3 = card(
    pondBox(18, 16, 364, 146, { night: true, granules: 'many', fizz: true, fishes: [[0.35, 14, true], [0.68, 14, true]] }) +
    lab(200, 198, 'rải gấp 10 lần: sao?', '10× dose: why?', RED, 22),
    240
  );

  var figP4 = card(
    pondBox(18, 16, 364, 146, { night: true, granules: true, o2: [[0.4, 34], [0.62, 34]] }) +
    lab(200, 196, '200 m³: 2→4 g · ? kg', '200 m³ (2→4 g): ? kg', RED, 22),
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
      ['A', '10', '1'],
      ['B', '90', '12'],
      ['C', '20', '6'],
      ['D', '60', '2']
    ];
    var s = lab(58, 28, 'Cách', 'Way', SLATE, 22) +
      lab(182, 28, 'Lên mức', 'Safe in', SLATE, 22) +
      lab(322, 28, 'Giữ', 'Lasts', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8, ' class="trow" data-way="' + r[0] + '" data-min="' + r[1] + '" data-hr="' + r[2] + '"') +
        same(58, y0 + 36, r[0], INK, 22) +
        lab(182, y0 + 24, r[1] + ' phút', r[1] + ' min', INK, 22) +
        lab(322, y0 + 24, r[2] + ' giờ', r[2] + ' h', INK, 22);
    });
    return card(s + lab(200, 326, '≤ 30 phút & ≥ 5 giờ: ?', '≤ 30 min & ≥ 5 h: ?', RED, 22), 366);
  })();

  var figA1 = card(
    lab(101, 28, 'trái: bao kín', 'left: sealed', INK, 22) +
    lab(299, 28, 'phải: rách', 'right: torn', INK, 22) +
    pondBox(14, 60, 174, 120, { night: true, granules: true, fizz: true, fishes: [[0.5, 46, false]] }) +
    pondBox(212, 60, 174, 120, { night: true, granules: true, fizz: false, fishes: [[0.5, 10, true]] }) +
    lab(200, 212, 'nghi gì & kiểm sao?', 'suspect & check?', RED, 22),
    252
  );

  var figA2 = card(
    rect(34, 24, 130, 118, '#e0f2fe', LINE, 1.8, 8) +
    rect(236, 24, 130, 118, '#e0f2fe', LINE, 1.8, 8) +
    dot(99, 122, 6, '#ffffff', LINE, 1.2) + dot(301, 122, 6, '#ffffff', LINE, 1.2) +
    lab(99, 64, 'mát', 'cool', BLUE, 22) +
    lab(301, 64, 'ấm', 'warm', RED, 22) +
    lab(200, 184, 'thử công bằng sao?', 'fair test how?', RED, 22),
    228
  );

  var figA3 = card(
    rect(20, 18, 360, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Khỏi cần quạt nước,', 'No need for aerators,', INK, 22) +
    lab(200, 104, 'nuôi dày mấy cũng được?', 'stock as dense as we like?', INK, 22) +
    lab(200, 186, 'Con trả lời sao?', 'How do you reply?', '#334155', 22),
    224
  );

  var altDissolved = q('Ao cá cắt ngang có các cặp chấm đỏ O2 hoà tan trong nước, cá bơi khoẻ dưới nước.', 'Cross-section of a pond with red dissolved O2 pairs in water and a fish swimming below.');
  var altDayNight = q('Trái: ban ngày có mặt trời, tảo xanh nhả nhiều O2. Phải: ban đêm có trăng, tảo và cá đều thở nên ít O2.', 'Left: daytime sun, green algae release O2. Right: night moon, algae and fish both use O2.');
  var altWarmFan = q('Trái: nước ấm chứa ít O2. Phải: quạt nước quay đánh tung nước giúp nhiều O2 hoà tan hơn.', 'Left: warm water holds less O2. Right: spinning aerator splashes water so more O2 dissolves.');
  var altGranuleRx = q('Viên trắng chìm dưới đáy ao sủi bọt li ti kèm phương trình cân bằng 2H2O2 tạo 2H2O và O2.', 'White granules on the pond bed fizzing fine bubbles with balanced equation 2H2O2 to 2H2O + O2.');
  var altOriginO2 = q('Mũi tên từ viên trắng sang nước có cặp chấm đỏ O2, cho thấy oxygen là sản phẩm mới từ viên.', 'Arrow from white granule to water with red O2 pairs, showing oxygen is a new product from the granule.');
  var altBubbles = q('Trái: bọt khí li ti kịp tan vào nước. Phải: bọt khí to nổi nhanh lên mặt rồi bay mất.', 'Left: tiny bubbles dissolve in water. Right: big bubbles rise fast to the surface and escape.');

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
    id: 'c8-pond-oxygen',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng phản ứng hoá học và dung dịch: viên trắng cứu ao rạng sáng, oxygen ở đâu ra?',
      'Extension on reactions and solutions: white granules rescue a dawn pond — where is the oxygen from?'
    ),
    terms: [
      q('phản ứng hoá học', 'chemical reaction'),
      q('chất tham gia', 'reactant'),
      q('chất sản phẩm', 'product'),
      q('phân huỷ', 'decomposition'),
      q('dung dịch', 'solution'),
      q('tan', 'dissolve'),
      q('oxygen', 'oxygen'),
      q('hydrogen peroxide', 'hydrogen peroxide'),
      q('tốc độ phản ứng', 'reaction rate'),
      q('pH', 'pH')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Bác sĩ Cá', verified: '2026-12-31', title: q('Vì sao cá nổi đầu lúc đêm và rạng sáng?', 'Why fish gasp at the surface at night (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=wVCWHXzRk10' },
      { kind: 'video', lang: 'en', source: 'The Laundry Evangelist', verified: '2026-12-31', title: q('Cùng chất ấy trong bột giặt: gặp nước thì thành gì? (tiếng Anh)', 'The same compound in laundry powder: what it becomes in water'), url: 'https://www.youtube.com/watch?v=Y85q-ut0o44' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Năm giờ sáng, trời oi, cả ao cá ngoi đầu lên ngáp. Điện cúp, quạt nước đứng im. Chú chủ ao đeo găng, múc những viên trắng rải khắp ao; viên chìm xuống, bọt li ti sủi lên, lát sau cá lặn dần.',
          'At five in the morning on a muggy dawn, the whole pond gasps at the surface while a power cut stops the aerator. Wearing gloves, the farmer scatters white granules; fine bubbles rise and the fish soon dive.'
        ),
        prompt: q(
          'Theo con, lượng oxygen vừa giúp cá lặn xuống đến từ đâu?',
          'Where do you think the oxygen that just helped the fish came from?'
        ),
        figure: {
          svg: figHook,
          alt: q('Trái: ao lúc 5 giờ sáng cá ngoi đầu ngáp. Phải: rải viên trắng sủi bọt li ti, cá lặn dần, kèm dấu hỏi.', 'Left: fish gasping at 5 am. Right: white granules fizzing fine bubbles as fish dive, with a question mark.')
        },
        options: [
          { text: q('Phản ứng hoá học từ viên trắng khi gặp nước sinh ra khí oxygen mới', 'A chemical reaction of the white granules in water produces new oxygen gas') },
          { text: q('Viên trắng là khí oxygen được nén lạnh thành hạt đá nên gặp nước liền tan', 'The white granules are frozen compressed oxygen pellets that thaw in pond water') },
          { text: q('Viên trắng tách oxygen ra khỏi các phân tử nước có sẵn trong ao', 'The granules split oxygen out of the water molecules in the pond') }
        ],
        answer: 0,
        reveal: q(
          'Viên trắng là sodium percarbonate. Khi gặp nước, nó tan ra, thả hydrogen peroxide rồi phân huỷ thành nước và khí oxygen. Oxygen ấy vốn nằm trong viên, không phải tách ra từ phân tử nước của ao.',
          'The white granules are sodium percarbonate. In water they dissolve, release hydrogen peroxide, and break down into water and oxygen gas. That oxygen comes from the granules, not from splitting pond water molecules.'
        )
      },

      explore: {
        intro: q(
          'Ao mẫu giả sử có cá vừa, tảo vừa và quạt chạy nửa đêm; các ca ở trò 1 đều là giả sử. Con đoán trước rồi mới xem kết quả.',
          'The supposed baseline pond has moderate fish, moderate algae and half-night aeration; game 1 cases are supposed. Guess first, then see the result.'
        ),
        widget: 'c8-pond-oxygen/lab',
        tasks: [
          { id: 'c8ov-t1', auto: true, text: q('Mở Rạng sáng ao dễ thiếu oxygen hơn hay đỡ hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open At dawn, is the pond more or less likely to run low on oxygen? Get 4 cases right on the first guess.') },
          { id: 'c8ov-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'c8ov-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao sơn hàng rào hay dời bảng tên không đổi tình trạng ao, còn thêm cá lại đổi?', 'Answer for yourself, then tick: why do painting a fence or moving a sign change nothing while adding fish does?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Vì sao rạng sáng ao thường thiếu oxygen?', 'Why does a pond often run low on oxygen at dawn?'),
            items: [
              { svg: figDissolved, alt: altDissolved,
                text: q('Cá thở **oxygen** hoà **tan** trong nước; cá nổi đầu thường do thiếu khí, đôi khi do khí độc hay bệnh.', 'Fish breathe dissolved **oxygen**; surface gasping usually signals low gas, sometimes toxins or disease.') },
              { svg: figDayNight, alt: altDayNight,
                text: q('Ban ngày tảo quang hợp nhả oxygen; ban đêm tảo, cá và vi khuẩn đều hô hấp, nên trước sáng thấp nhất.', 'By day algae release oxygen; all night algae, fish and bacteria respire, so dawn is lowest.') },
              { svg: figWarmFan, alt: altWarmFan,
                text: q('Nước ấm chứa ít oxygen hơn; quạt không tạo khí mà đánh tung nước cho khí trời tan nhanh.', 'Warm water holds less oxygen; aerators do not make gas, they splash water so air dissolves faster.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Cá ngoi lên để thở không khí? Không hẳn: phần lớn cá đớp lớp nước sát mặt, nơi có nhiều oxygen tan hơn.', 'Do gasping fish breathe air? Not quite: most sip the surface layer of water, where more oxygen is dissolved.') },
          {
            type: 'check',
            question: mc('c8ov-c1', 'explain',
              q('Giả sử ao nhiều tảo có oxygen cao nhất lúc chập tối, thấp nhất trước bình minh. Ao bên cùng số cá, rất ít tảo, đêm tụt ít hơn hẳn. Vì sao?',
                'Suppose an algae-rich pond peaks in oxygen at dusk and hits its lowest before sunrise. A neighbouring pond with the same fish and very few algae drops far less overnight. Why?'),
              [
                [q('Ao nhiều tảo ấm hơn suốt đêm nên toàn bộ khí oxygen tự bay hơi ra ngoài hết', 'The algae-rich pond stays much warmer so all its oxygen evaporates overnight'),
                  q('Nhiệt độ trời đêm của hai ao cạnh nhau có chênh lệch lớn tới mức đó không?', 'Would two neighbouring ponds differ that sharply in night air temperature?')],
                [q('Cá ở ao nhiều tảo bơi nhanh hơn ban đêm nên tiêu thụ lượng oxygen gấp nhiều lần', 'Fish in the algae-rich pond swim far faster at night and burn more oxygen'),
                  q('Đề nói hai ao có cùng số cá; sự khác biệt lớn nhất giữa hai ao là gì?', 'Both ponds hold the same fish; what is the main difference between them?')],
                [q('Ban đêm tảo ngừng quang hợp nhưng vẫn hô hấp nên tiêu thụ thêm nhiều oxygen', 'At night algae stop making oxygen yet keep respiring, using far more oxygen'),
                  q('Đêm không có nắng, lượng tảo dày đặc cùng cá và vi khuẩn đều hô hấp làm oxygen tụt mạnh.', 'Without sunlight, dense algae respire alongside fish and bacteria, pulling oxygen down sharply.'), true],
                [q('Lớp tảo dày chìm hết xuống bùn vào buổi tối nên ngăn nước ao tiếp xúc với không khí', 'The thick algae sink into the mud at night and block air from touching the pond'),
                  q('Nếu tảo chìm xuống đáy thì lớp mặt nước có còn tiếp xúc với không khí không?', 'If algae sank to the bottom, would the water surface still touch the air?')]
              ],
              q('Ban ngày nhiều tảo nhả nhiều oxygen nên chập tối đo cao. Nhưng suốt đêm không có nắng, cả khối tảo ấy cùng hô hấp lấy oxygen nên trước bình minh tụt sâu hơn hẳn ao ít tảo.',
                'Dense algae release plenty of oxygen by day, peaking at dusk. Overnight without sunlight, all those algae respire too, pulling dawn oxygen much lower than in the low-algae pond.'),
              { svg: figC1, alt: q('Trái: ao nhiều tảo ban đêm; phải: ao ít tảo cùng số cá; dấu hỏi vì sao ao nhiều tảo tụt oxygen mạnh hơn lúc 5 giờ sáng.', 'Left: algae-rich pond at night; right: low-algae pond with same fish; question mark on why oxygen drops more by 5 am.') })
          },
          {
            type: 'chain',
            title: q('Viên trắng nhả oxygen thế nào và mặt trái ra sao?', 'How white granules release oxygen and their trade-offs'),
            items: [
              { svg: figGranuleRx, alt: altGranuleRx,
                text: q('Viên tan thả **hydrogen peroxide** rồi **phân huỷ**: 2H₂O₂ → 2H₂O + O₂, tạo **chất sản phẩm** mới.', 'Granules dissolve, release **hydrogen peroxide** and decompose: 2H₂O₂ → 2H₂O + O₂, forming new **products**.') },
              { svg: figOriginO2, alt: altOriginO2,
                text: q('Đây là **phản ứng hoá học**; **chất tham gia** vốn nằm trong viên, không lấy O từ nước ao.', 'This is a **chemical reaction**; the **reactant** comes from the granule, not from pond water.') },
              { svg: figBubbles, alt: altBubbles,
                text: q('Oxygen tan vào **dung dịch** nước cho cá thở; bọt to nổi nhanh thì bay mất. Dùng theo nhãn.', 'Oxygen dissolves into the water **solution** for fish; big bubbles escape fast. Follow the label.') },
              { svg: figRealNum, alt: q('Hai khung số đo thật: viên có ~13% O2; ao cá hồi 100 m3 rải 12 kg tăng từ 75% lên 140% nhưng pH từ 8 lên trên 9,5.', 'Two real-data boxes: ~13% O2; 12 kg in a 100 m3 trout pond raised O2 from 75% to 140% and pH from 8 to 9.5.'),
                text: q('Số thật: ~13% O₂; ao cá hồi lạnh 100 m³ rải 12 kg tăng 75%→140%, **pH** 8→>9,5 (ao Việt Nam khác).', 'Real data: ~13% O₂; 12 kg in a cold 100 m³ pond raised 75%→140%, **pH** 8→>9.5 (warm ponds differ).') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Bọt càng to càng tốt? Ngược lại: bọt to nổi rất nhanh và bay mất vào không khí, ít kịp tan cho cá.', 'Are bigger bubbles better? The opposite: big bubbles rise fast and escape into air before dissolving.') },
          {
            type: 'check',
            question: mc('c8ov-c2', 'real-world',
              q('Giả sử rải viên xong cá đã lặn xuống, trời sắp sáng và quạt vừa có điện lại. Việc nào nên làm tiếp?',
                'Suppose after scattering granules the fish dive back down, dawn is near, and power returns to the aerator. What should be done next?'),
              [
                [q('Chạy quạt nước, đo lại oxygen và theo dõi ao cá tới khi nắng lên', 'Run the aerator, recheck oxygen, and watch the pond until sunrise'),
                  q('Viên chỉ cứu tạm vài giờ; bật quạt và đo lại giúp giữ oxygen ổn định tới khi tảo quang hợp.', 'Granules only help briefly; running the aerator and rechecking keeps oxygen steady until sunlight.'), true],
                [q('Rải thêm ngay một lượt viên trắng gấp đôi lượng vừa rồi để ao thật dư khí', 'Scatter double the amount of granules right away for extra safety'),
                  q('Rải thêm quá tay sẽ làm pH và hydrogen peroxide trong ao đổi ra sao?', 'What does overdosing granules do to pond pH and hydrogen peroxide levels?')],
                [q('Cho cá ăn thật nhiều ngay lúc đó để cả đàn mau lấy lại sức', 'Feed the fish a heavy meal right away so they recover fast'),
                  q('Đổ nhiều thức ăn lúc này làm cá và vi khuẩn dùng thêm hay bớt oxygen?', 'Does heavy feeding right now make fish and bacteria use more or less oxygen?')],
                [q('Tắt hẳn quạt nước vì viên trắng đã đủ giữ lượng oxygen cho cả tuần tới', 'Leave the aerator off because the granules supply oxygen for a whole week'),
                  q('Viên trắng giúp tăng oxygen lâu dài cả tuần hay chỉ cứu tạm trong vài giờ?', 'Do white granules supply oxygen for a full week or only for a few hours?')]
              ],
              q('Viên trắng chỉ cứu tạm vài giờ. Khi có điện lại, người nuôi cần chạy quạt, đo lại oxygen và theo dõi ao tới khi nắng lên.',
                'White granules are only short-term relief for a few hours. Once power returns, run the aerator, recheck oxygen, and monitor until sunlight.'),
              { svg: figC2, alt: q('Trời sắp sáng, cá đã lặn xuống, quạt nước đứng trên mặt ao kèm dấu hỏi việc nên làm tiếp.', 'Dawn approaching, fish swimming down, aerator on the pond with a question mark on the next step.') })
          },
          { type: 'callout', kind: 'warning', text: q('Viên trắng làm hại da và mắt; trẻ không chạm, không mang về nhà, không trộn chất khác; người lớn đeo găng và kính khi rải.', 'White granules harm skin and eyes; never touch, take home, or mix them; adults wear gloves and goggles when scattering.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: đêm ao cạn O₂, viên trắng nhả O₂, quạt trộn khí trời, bọt to nổi lên bay mất.', 'Summary of four ideas: the pond runs low at night, granules release O₂, fans mix in air, big bubbles escape.') },
        keyPoints: [
          { svg: figDissolved, alt: altDissolved, text: q('Cá thở oxygen hoà tan; rạng sáng ao thường cạn khí nhất.', 'Fish breathe dissolved oxygen; dawn is usually the lowest point.') },
          { svg: figGranuleRx, alt: altGranuleRx, text: q('Viên tan thả hydrogen peroxide rồi phân huỷ tạo nước và oxygen.', 'Granules release hydrogen peroxide, breaking down into water and oxygen.') },
          { svg: figWarmFan, alt: altWarmFan, text: q('Quạt nước đánh tung nước giúp oxygen không khí tan nhanh hơn.', 'Aerators splash water so oxygen from air dissolves faster.') },
          { svg: figBubbles, alt: altBubbles, text: q('Viên chỉ cứu tạm vài giờ; bọt to nổi lên là bay mất.', 'Granules rescue only briefly; big bubbles rise and escape.') }
        ],
        links: [
          { lesson: 'c8-reactions', note: q('Nối bài Phản ứng hoá học: phân huỷ hydrogen peroxide tạo chất mới là nước và khí oxygen.', 'Links to Chemical reactions: decomposing hydrogen peroxide forms new products, water and oxygen.') },
          { lesson: 'c8-reaction-rate', note: q('Nối bài Tốc độ phản ứng: cỡ hạt và nhiệt độ nước làm thay đổi tốc độ viên nhả oxygen.', 'Links to Reaction rate: particle size and water temperature change how fast granules release oxygen.') }
        ]
      },

      practice: {
        questions: [
          mc('c8ov-p1', 'connect',
            q('Nối bài Tốc độ phản ứng: cùng khối lượng, rải bột mịn và viên to xuống hai bể giống nhau. Bên nào nhả oxygen nhanh hơn, bên nào kéo dài hơn?',
              'Link to Reaction rate: equal masses of fine powder and big granules go into two identical tanks. Which releases oxygen faster, and which lasts longer?'),
            [
              [q('Viên to nhả nhanh hơn vì chìm mạnh hơn, còn bột mịn nổi nên kéo dài hơn', 'Big granules release faster as they sink harder; powder lasts longer'),
                q('Diện tích tiếp xúc giữa chất rắn và nước lớn hơn ở dạng bột mịn hay dạng viên to?', 'Is contact surface area with water larger for fine powder or big granules?')],
              [q('Bột mịn nhả nhanh hơn vì tiếp xúc rộng; viên to tan chậm nên lâu hơn', 'Fine powder releases faster due to larger surface area; big granules last longer'),
                q('Cùng khối lượng, bột mịn tăng tốc độ phản ứng nên nhả nhanh, còn viên to hết chậm hơn.', 'At equal mass, fine powder speeds up the reaction while big granules run out more slowly.'), true],
              [q('Cả hai nhả nhanh và kết thúc cùng lúc vì có cùng khối lượng ban đầu', 'Both release at the same speed and finish together because their masses match'),
                q('Cùng khối lượng cho cùng tổng lượng chất, nhưng tốc độ phản ứng có giống nhau không?', 'Equal mass gives the same total reactant, yet is the reaction rate the same?')],
              [q('Bột mịn nhả nhanh hơn và tạo ra tổng lượng oxygen nhiều gấp đôi so với viên to', 'Fine powder releases faster and creates twice the total oxygen of big granules'),
                q('Nghiền nhỏ làm tăng tốc độ phản ứng hay làm tăng thêm lượng chất tham gia?', 'Does crushing increase reaction rate or add extra reactant mass?')]
            ],
            q('Nghiền thành bột mịn làm tăng diện tích tiếp xúc nên tốc độ phản ứng lớn hơn, nhả oxygen nhanh hơn. Viên to tan và phân huỷ chậm hơn nên kéo dài thời gian hơn.',
              'Fine powder has greater contact surface area so its reaction rate is higher and oxygen comes faster. Big granules dissolve and decompose more slowly, lasting longer.'),
            { svg: figP1, alt: q('Hai bể giống nhau: bên trái rải bột mịn, bên phải rải viên to cùng khối lượng kèm dấu hỏi.', 'Two identical tanks: fine powder on the left, big granules of the same mass on the right, with a question mark.') }),
          mc('c8ov-p2', 'find-error',
            q('Bạn Lộc nói: "Nước là H₂O, đã có sẵn O trong đó, cá ngạt là do lười thở." Lộc nhầm ở đâu?',
              'Loc says: "Water is H₂O, so it already has O in it; fish suffocate only because they are lazy." Where is Loc wrong?'),
            [
              [q('Lộc nhầm vì trong H₂O có quá ít O, phải nhiều hơn mới đủ cho cá thở', 'H₂O holds too little O; fish would need far more of it'),
                q('Cả ao toàn phân tử nước nên O không hề ít. Vậy cá có lấy được phần O ấy ra không?', 'The whole pond is water molecules, so O is not scarce. But can a fish get that O out?')],
              [q('Cá chỉ thở được khí oxygen trên bờ khi ngoi hẳn đầu lên', 'Loc is wrong because fish can breathe oxygen only from air on dry land'),
                q('Bình thường khi ao đủ khí, cá bơi dưới nước vẫn thở bằng mang như thế nào?', 'Normally when a pond has enough gas, how do fish breathe underwater?')],
              [q('Lộc nhầm vì cá chỉ lấy được O trong H₂O vào ban ngày, đêm thì không', 'Fish can take O from H₂O only by day, not at night'),
                q('Ngày hay đêm cá vẫn thở bằng mang như nhau. Qua mang, cá nhận phân tử nào?', 'Day or night, fish use their gills the same way. Which molecule passes through the gills?')],
              [q('O trong H₂O bị giữ chặt, mang cá không tách được mà cần O₂ hoà tan', 'Oxygen in H₂O is tightly bound; gills cannot split it and need dissolved O₂'),
                q('Mang cá chỉ nhận được phân tử O₂ tan tự do trong nước, không phá được liên kết trong H₂O.', 'Fish gills only absorb free dissolved O₂ molecules and cannot break bonds in H₂O.'), true]
            ],
            q('Nguyên tử O trong phân tử nước H₂O bị liên kết giữ chặt nên mang cá không tách ra được. Cá cần khí oxygen (O₂) hoà tan tự do trong nước để thở.',
              'Oxygen atoms inside H₂O are tightly bound, so fish gills cannot separate them. Fish need free dissolved oxygen gas (O₂) in the water.'),
            { svg: figP2, alt: q('Khung hiển thị H2O và câu nói có sẵn O rồi cùng dấu hỏi bạn Lộc nhầm ở đâu.', 'Frame showing H2O and the quote O is already inside, with a question mark on Loc’s error.') }),
          mc('c8ov-p3', 'what-if',
            q('Giả sử rải đúng loại viên ấy nhưng gấp mười lần lượng ghi trên bao; oxygen tăng mà sáng ra cá vẫn chết nhiều. Chuyện gì có thể đã xảy ra?',
              'Suppose someone scatters the right granules at ten times the label amount; oxygen rises yet many fish die by morning. What may have happened?'),
            [
              [q('Nước ao quá kiềm (pH tăng cao) và hydrogen peroxide đậm hại mang cá', 'Pond water may have turned too alkaline (high pH) and concentrated H₂O₂ harmed gills'),
                q('Dùng quá liều làm sodium carbonate đẩy pH lên rất cao và hydrogen peroxide đậm gây tổn thương cá.', 'Overdosing drives pH up sharply via sodium carbonate and leaves strong H₂O₂ that harms fish.'), true],
              [q('Viên chìm xuống che kín bùn đáy nên cả đàn cá hết chỗ kiếm ăn trong đêm', 'The granules covered the mud, so the fish had nowhere to feed overnight'),
                q('Nhịn ăn một đêm có làm cá chết nhiều vậy không? Ngoài oxygen, viên còn thả ra những gì?', 'Would one night without food kill so many? Besides oxygen, what else do the granules release?')],
              [q('Viên tan lấy hết nhiệt của ao nên nước lạnh buốt, cá không chịu nổi', 'Dissolving granules took the heat from the pond, chilling the fish'),
                q('Viên tan không làm lạnh cả một ao nước. Con nhìn lại các chất viên thả ra khi tan.', 'Dissolving granules cannot chill a whole pond. Look again at what they release as they dissolve.')],
              [q('Rải nhiều viên hơn làm phản ứng dừng hẳn nên không có chút oxygen nào được sinh ra', 'Adding more granules stopped the reaction so no oxygen formed at all'),
                q('Đề đã cho biết oxygen trong ao tăng lên; vậy nguyên nhân nằm ở chất phụ nào?', 'The prompt already states oxygen rose; which other substances caused harm?')]
            ],
            q('Viên trắng chứa sodium carbonate và hydrogen peroxide. Rải gấp mười lần lượng ghi trên bao có thể làm pH nước tăng quá cao và hydrogen peroxide quá đậm, gây hại da và mang cá. Luôn dùng theo nhãn và người có chuyên môn.',
              'The granules contain sodium carbonate and hydrogen peroxide. Ten times the label dose can spike pH too high and make hydrogen peroxide too strong, harming fish skin and gills. Always follow the label and experts.'),
            { svg: figP3, alt: q('Ao ban đêm rải rất nhiều viên trắng sủi bọt mạnh nhưng cá vẫn nổi đầu kèm dấu hỏi chuyện gì có thể xảy ra.', 'Night pond with excessive fizzing white granules yet fish in distress, with a question mark.') }),
          {
            id: 'c8ov-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử ao nhỏ chứa 200 m³ nước, mỗi m³ mới có 2 g oxygen hoà tan, muốn lên 4 g. Giả sử mỗi kilôgam viên giúp 100 g oxygen tan được vào nước. Cần bao nhiêu kilôgam?',
              'Suppose a small 200 m³ pond has 2 g of dissolved oxygen per m³ and needs 4 g. Suppose each kilogram of granules dissolves 100 g of oxygen into the water. How many kilograms are needed?'
            ),
            figure: { svg: figP4, alt: q('Ao 200 m3 cần tăng từ 2 g lên 4 g oxygen mỗi m3, mỗi kg viên giúp tan 100 g, hỏi cần mấy kg.', '200 m3 pond rising from 2 g to 4 g oxygen per m3, 100 g dissolved per kg granules, asking how many kg.') },
            answer: 4, tolerance: 0, unit: q('kg', 'kg'),
            commonErrors: [
              { value: 8, feedback: q('Con tính theo cả mức đích mà quên trừ phần oxygen đã có sẵn trong nước?', 'Did you use the target amount and forget to subtract the oxygen already in the water?') },
              { value: 400, feedback: q('Con mới dừng ở tổng số gam oxygen cần bù, còn bước đổi sang số kilôgam viên đâu?', 'You stopped at total grams of oxygen needed; what step turns that into kilograms of granules?') },
              { value: 2, feedback: q('Con mới tính cho một nửa thể tích ao, kiểm lại xem ao có bao nhiêu mét khối nước?', 'You only calculated for half the pond; recheck how many cubic metres the pond holds?') }
            ],
            wrongFeedback: q('Kiểm lại ba bước: mỗi mét khối thiếu mấy gam, cả ao thiếu mấy gam, rồi chia cho phần mỗi kilôgam viên giúp tan?', 'Recheck three steps: grams missing per m³, total grams for the pond, then divide by grams per kg?'),
            hint: q('Mỗi mét khối còn thiếu bao nhiêu gam oxygen, nhân với thể tích ao rồi chia cho lượng tan của 1 kg viên?', 'How many grams per m³ are missing, times pond volume, divided by what 1 kg dissolves?'),
            explain: q('Mỗi m³ còn thiếu 4 − 2 = 2 g oxygen. Cả ao 200 m³ thiếu 200 · 2 = 400 g. Số kilôgam viên cần dùng là 400 : 100 = 4 kg.',
              'Each m³ needs 4 − 2 = 2 g more oxygen. The 200 m³ pond needs 200 · 2 = 400 g. Granules needed: 400 : 100 = 4 kg.')
          },
          {
            id: 'c8ov-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc viên trắng chạm nước tới khi cá nhận được oxygen.',
              'Put the 5 stages in order from when the white granules hit water until the fish get oxygen.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống đánh số 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Viên trắng chìm xuống lớp nước ao', 'White granules sink into the pond water') },
              { text: q('Viên tan, thả hydrogen peroxide ra nước', 'Granules dissolve and release hydrogen peroxide') },
              { text: q('Hydrogen peroxide phân huỷ thành nước và oxygen', 'Hydrogen peroxide breaks down into water and oxygen') },
              { text: q('Oxygen hoà tan lan ra trong nước ao', 'Dissolved oxygen spreads through the pond water') },
              { text: q('Máu cá nhận oxygen đi qua mang', 'Fish blood takes in oxygen through the gills') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Muốn có oxygen lan ra trong nước thì chất nào phải được thả ra và phân huỷ trước?', 'Not quite in order. Before oxygen can spread in water, which substance must be released and break down first?'),
            hint: q('Hỏi ở từng bước: viên đã tan chưa, khí oxygen đã sinh ra chưa, và đã tới mang cá chưa?', 'Ask at each step: have the granules dissolved, has oxygen formed yet, and has it reached the gills?'),
            explain: q('Viên chìm xuống rồi tan thả hydrogen peroxide; chất này phân huỷ thành nước và oxygen; oxygen tan lan trong nước rồi đi qua mang vào máu cá.',
              'Granules sink and dissolve to release hydrogen peroxide, which breaks down into water and oxygen; dissolved oxygen spreads and enters fish blood through the gills.')
          },
          mc('c8ov-p6', 'real-world',
            q('Bảng bốn cách cứu ao giả sử: cần đưa oxygen lên mức an toàn trong 30 phút và giữ được ít nhất 5 giờ. Chọn cách nào?',
              'Table of four supposed pond rescue methods: oxygen must reach a safe level within 30 minutes and stay safe for at least 5 hours. Which fits?'),
            [
              [q('Cách A, vì mất 10 phút đã lên mức an toàn nhanh nhất', 'Method A, reaching a safe oxygen level fastest in only 10 minutes'),
                q('Cách A lên nhanh thật, nhưng thời gian giữ được 1 giờ có đạt mốc 5 giờ không?', 'Method A is fast, yet does lasting only 1 hour meet the 5-hour need?')], 
              [q('Cách B, vì giữ được oxygen an toàn suốt 12 giờ, lâu nhất trong bốn cách', 'Method B, keeping oxygen safe for 12 hours, the longest of all four'),
                q('Cách B giữ lâu, nhưng chờ 90 phút mới lên mức an toàn có kịp mốc 30 phút không?', 'Method B lasts long, yet does waiting 90 minutes meet the 30-minute limit?')],
              [q('Cách C, vì lên mức an toàn trong 20 phút và giữ được suốt 6 giờ', 'Method C, reaching safe oxygen in 20 minutes and lasting 6 hours'),
                q('Cách C đạt cả hai điều kiện: 20 phút (≤ 30 phút) và 6 giờ (≥ 5 giờ).', 'Method C meets both limits: 20 minutes (≤ 30 minutes) and 6 hours (≥ 5 hours).'), true],
              [q('Cách D, vì mất 60 phút và giữ 2 giờ nên cả hai số đều ở mức vừa phải', 'Method D, taking 60 minutes and lasting 2 hours, both moderate'),
                q('So 60 phút với mốc 30 phút và 2 giờ với mốc 5 giờ xem cách D có đạt điều kiện nào không?', 'Compare 60 minutes with 30 minutes and 2 hours with 5 hours — does Method D pass either?')]
            ],
            q('Chỉ cách C đạt cả hai điều kiện: 20 phút (≤ 30 phút) và 6 giờ (≥ 5 giờ). A chỉ giữ 1 giờ, B mất tới 90 phút, D trượt cả hai mốc.',
              'Only Method C meets both limits: 20 minutes (≤ 30 minutes) and 6 hours (≥ 5 hours). A lasts only 1 hour, B takes 90 minutes, and D misses both.'),
            { svg: figP6, alt: q('Bảng bốn cách giả sử A, B, C, D: A 10 phút và 1 giờ; B 90 phút và 12 giờ; C 20 phút và 6 giờ; D 60 phút và 2 giờ.', 'Table of four supposed ways: A 10 min, 1 h; B 90 min, 12 h; C 20 min, 6 h; D 60 min, 2 h.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về bao viên bị rách, phép thử nhiệt độ của kĩ sư và lời khuyên cho bạn.',
          'Three supposed cases about a torn bag, an engineer’s temperature test, and advising a friend.'
        ),
        questions: [
          mc('c8ov-a1', 'real-world',
            q('Giả sử hai ao rải lượng viên như nhau: ao trái cá lặn sau nửa giờ; ao phải viên không sủi, cá vẫn ngáp, bao viên rách từ tháng trước. Nghi gì và kiểm sao?',
              'Suppose two ponds get the same dose: left fish dive in half an hour; right granules barely fizz, fish still gasp, and that bag tore last month. What to suspect and check?'),
            [
              [q('Nghi nước ao phải lạnh hơn; đo nhiệt độ hai ao rồi chờ thêm một giờ', 'Suspect the right pond is colder; measure both ponds and wait an hour'),
                q('Nước lạnh thì viên sủi chậm chứ không im hẳn. Chuyện bao rách cả tháng gợi điều gì?', 'Cold water slows the fizz but does not stop it. What does a bag torn for a month suggest?')],
              [q('Nghi viên hút ẩm đã phân huỷ; người lớn thử bao cũ và mới ở hai cốc nước', 'Suspect damp granules decomposed; an adult compares old vs new in two cups'),
                q('Bao rách để ẩm lâu làm hydrogen peroxide phân huỷ sẵn; người lớn thử hai cốc giống nhau sẽ thấy ngay.', 'Moisture in a torn bag breaks down hydrogen peroxide; an adult comparing two identical cups checks it safely.'), true],
              [q('Nghi ao phải có nhiều cá hơn; rải thêm gấp năm lần viên từ bao rách đó ngay lập tức', 'Suspect the right pond has more fish; scatter five times more from the torn bag right away'),
                q('Nếu viên trong bao rách đã mất tác dụng mà lại rải gấp năm lần thì có cứu được cá không?', 'If torn-bag granules already broke down, will scattering five times more save the fish?')],
              [q('Nghi ao phải ít tảo hơn; thả thêm tảo rồi chờ tới trưa xem cá ra sao', 'Suspect the right pond has less algae; add algae and check at noon'),
                q('Ít tảo có làm viên không sủi bọt không? Con so chỗ khác nhau giữa hai bao viên.', 'Would less algae stop the granules fizzing? Compare how the two bags differ.')]
            ],
            q('Bao rách từ tháng trước khiến viên hút ẩm và tự phân huỷ gần hết hydrogen peroxide. Người lớn (đeo găng, kính) có thể thả một ít viên bao cũ và bao mới vào hai cốc nước giống nhau để đối chiếu.',
              'The torn bag let moisture slowly decompose the hydrogen peroxide. An adult wearing gloves and goggles can drop a small pinch from old and new bags into two identical cups of water to compare.'),
            { svg: figA1, alt: q('Trái: ao dùng bao kín sủi bọt và cá lặn; phải: ao dùng bao rách không sủi và cá ngáp, kèm dấu hỏi.', 'Left: sealed-bag pond fizzing and fish diving; right: torn-bag pond silent and fish gasping, with a question mark.') }),
          mc('c8ov-a2', 'real-world',
            q('Giả sử kĩ sư muốn biết nước ấm hơn có làm viên nhả oxygen nhanh hơn không. Bày phép thử thế nào cho công bằng?',
              'Suppose an engineer wants to test whether warmer water makes the granules release oxygen faster. How should the fair test be set up?'),
            [
              [q('Dùng bột mịn trong cốc nước ấm và viên to trong cốc nước mát để thấy khác biệt rõ', 'Use fine powder in warm water and big granules in cool water for a sharp contrast'),
                q('Đổi cả cỡ hạt lẫn nhiệt độ cùng lúc thì sao biết nhanh hơn do yếu tố nào?', 'If both particle size and temperature change, which one caused the faster rate?')],
              [q('Cho lượng viên gấp đôi vào cốc ấm và đo oxygen đúng một lần sau hai giờ', 'Put twice the granule mass in the warm cup and measure oxygen once after two hours'),
                q('Khác khối lượng viên và đo sau hai giờ thì có so được tốc độ nhả khí không?', 'With different masses and one late reading, can you compare release speed?')],
              [q('Đặt một cốc nước ấm ngoài trời nắng có tảo và một cốc nước mát trong phòng tối', 'Place the warm cup with algae in sunlight and the cool cup in a dark room'),
                q('Thêm tảo và ánh nắng vào cốc ấm thì oxygen tăng lên do viên hay do tảo?', 'With algae in sunlight in the warm cup, would extra oxygen come from granules or algae?')],
              [q('Giữ khối lượng, cỡ viên, lượng nước; chỉ đổi nhiệt độ, đo mỗi phút, lặp lại', 'Keep mass, granule size and water volume fixed; vary only temperature, read every minute, repeat'),
                q('Chỉ đổi nhiệt độ nước, đo theo từng phút và lặp lại nhiều lần giúp kết luận tin cậy.', 'Changing only water temperature, reading every minute, and repeating makes the test fair.'), true]
            ],
            q('Muốn thử công bằng, phải giữ nguyên khối lượng viên, cỡ viên và lượng nước; chỉ thay đổi nhiệt độ nước, đo oxygen theo từng phút và lặp lại nhiều lần.',
              'For a fair test, keep granule mass, granule size and water volume the same; change only water temperature, measure oxygen each minute, and repeat.'),
            { svg: figA2, alt: q('Hai cốc nước giống nhau: một cốc mát, một cốc ấm cùng viên trắng và dấu hỏi cách thử công bằng.', 'Two equal cups of water, one cool and one warm, each with white granules and a question mark.') }),
          {
            id: 'c8ov-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Bạn con nói: "Có viên này rồi thì khỏi cần quạt nước, nuôi dày bao nhiêu cũng được." Con trả lời bạn thế nào?',
              'Your friend says: "With these granules we do not need an aerator and can stock fish as densely as we like." How do you reply?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu nói của bạn Khỏi cần quạt nước, nuôi dày bao nhiêu cũng được kèm dấu hỏi.', 'Neutral frame quoting the friend No need for an aerator, stock as dense as we want, with a question mark.') },
            points: [
              q('Viên chỉ cứu tạm vài giờ khi khẩn cấp, không thay được quạt nước dài lâu.', 'Granules only rescue for a few hours, not replacing aerators long-term.'),
              q('Rải nhiều hoặc liên tục làm pH tăng cao, hydrogen peroxide đậm gây hại cá.', 'Overusing raises pH high and strong H₂O₂ harms fish skin and gills.'),
              q('Nuôi bền cần chạy quạt, thay nước, thả mật độ vừa và bớt thức ăn thừa.', 'Lasting care needs aerators, water exchange, moderate density and less waste feed.')
            ],
            model: q(
              'Không được. Viên trắng chỉ cứu tạm vài giờ khi khẩn cấp. Rải liên tục làm pH tăng cao và hydrogen peroxide đậm hại cá. Nuôi bền vẫn phải chạy quạt, thay nước, thả vừa mật độ, bớt thức ăn thừa và theo nhãn.',
              'No. White granules only rescue briefly in an emergency. Frequent dosing spikes pH and strong H₂O₂ harms fish. Lasting care still needs aerators, water exchange, moderate density, less waste feed, and the label.'
            ),
            explain: q('Câu trả lời cần chỉ rõ viên trắng chỉ cứu tạm thời, dùng quá tay gây hại qua pH và hydrogen peroxide, nên giải pháp bền vẫn là quạt nước và quản lí ao hợp lí.',
              'A solid reply notes granules are short-term only, overuse harms fish via pH and H₂O₂, and lasting pond care requires aeration and good management.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng hoá chất): rót hai cốc nước nguội như nhau; cốc 1 để yên, cốc 2 đổ qua đổ lại từ trên cao 20 lần. Nhìn bọt khí bám thành cốc và nói cốc nào giống có quạt nước; vẽ đồ thị phác oxygen trong ao từ 6 giờ tối tới 6 giờ sáng, viết 2 câu giải thích.',
          'At-home task (no chemicals): pour two identical cups of cool water; leave cup 1 still and pour cup 2 back and forth from a height 20 times. Observe clinging air bubbles and say which resembles an aerator; sketch pond oxygen from 6 pm to 6 am and write 2 sentences.'
        )
      },

      review: {
        cards: [
          { id: 'c8ov-r1', front: q('Vì sao ao cá nhiều tảo thường thiếu oxygen nhất vào lúc rạng sáng?', 'Why does an algae-rich pond usually have least oxygen at dawn?'),
            back: q('Suốt đêm không có nắng nên tảo ngừng quang hợp, trong khi tảo, cá và vi khuẩn đều tiếp tục hô hấp tiêu thụ oxygen hoà tan.', 'Without sunlight overnight algae stop photosynthesising, while algae, fish and bacteria all keep respiring dissolved oxygen.') },
          { id: 'c8ov-r2', front: q('Viên trắng sodium percarbonate tạo ra khí oxygen theo quá trình nào?', 'How do white sodium percarbonate granules produce oxygen gas?'),
            back: q('Viên tan trong nước thả hydrogen peroxide rồi phân huỷ theo phản ứng hoá học 2H₂O₂ → 2H₂O + O₂, sinh ra oxygen mới.', 'They dissolve to release hydrogen peroxide, which decomposes chemically via 2H₂O₂ → 2H₂O + O₂ to form new oxygen.') },
          { id: 'c8ov-r3', front: q('Quạt nước có tự tạo ra khí oxygen không? Quạt giúp ao cá bằng cách nào?', 'Does a pond aerator create oxygen gas? How does it help the pond?'),
            back: q('Không. Quạt đánh tung nước để tăng tiếp xúc với không khí, giúp oxygen có sẵn trong không khí hoà tan vào nước nhanh hơn.', 'No. It splashes water to increase contact with air so oxygen already in the air dissolves faster.') },
          { id: 'c8ov-r4', front: q('Vì sao không được rải viên trắng quá tay hoặc dùng thay hẳn quạt nước?', 'Why must white granules not be overdosed or used to replace aerators?'),
            back: q('Viên chỉ cứu tạm vài giờ; rải quá tay làm sodium carbonate tăng pH mạnh và hydrogen peroxide đậm gây hại da và mang cá.', 'They only rescue briefly; overuse lets sodium carbonate spike pH and concentrated H₂O₂ harm fish skin and gills.') },
          { id: 'c8ov-r5', front: q('Cần giữ quy tắc an toàn nào khi nhà hoặc trại cá có viên trắng?', 'What safety rule applies where white granules are stored or used?'),
            back: q('Viên trắng làm hại da và mắt nên trẻ không chạm, không mang về nhà, không trộn với chất khác; người lớn phải đeo găng và kính khi rải.', 'They harm skin and eyes, so children never touch, take home, or mix them; adults wear gloves and goggles.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

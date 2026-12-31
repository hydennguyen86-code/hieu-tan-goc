/* Lesson: p8-kettle-click — Ấm siêu tốc kêu "tạch": ai báo là nước đã sôi? /
 * The kettle goes click: what tells it the water has boiled?
 * Bài mở rộng phần Sự nở vì nhiệt (KHTN 8).
 *
 * Kĩ năng đo:
 * - p8-at-why: p8at-c1 p8at-p1 p8at-p2 p8at-p3 p8at-a1
 * - p8-at-act: p8at-c2 p8at-p4 p8at-p5 p8at-p6 p8at-a2 p8at-a3
 *
 * Nguồn tham khảo (đọc/xem ngày 2026-12-31; mục [trích] chỉ đọc đoạn trích đã kiểm chứng):
 * - Ingenia, Royal Academy of Engineering 2019, https://ingenia.org.uk/articles/how-do-kettles-know-when-to-switch-off/ [trích]:
 *   hơi theo ống trong tay cầm xuống đĩa hai lớp kim loại, đĩa bật và ngắt điện; đĩa ở ngoài nước; cứ 150 m độ cao điểm sôi giảm khoảng 0,5 độ C; khi nguội nghe đĩa bật về.
 * - Behind The Things, https://behindthethings.com/episodes/electric-kettle [trích]:
 *   đĩa hơi của một hãng bật ở vài độ dưới 100 độ C; nắp không đậy đúng thì ấm không tự tắt; đĩa thứ hai áp vào mâm nhiệt để chống cạn nước.
 * - Nghiên cứu chuẩn bị quy định thiết kế ấm của châu Âu, https://www.energimyndigheten.se/globalassets/energieffektivisering_/lagar-och-krav/ekodesign--energimarkning/ecodesign_kettles_task_4_20201214_v16_final.pdf [trích]:
 *   hơi nước làm nóng đĩa hai lớp kim loại, tới nhiệt độ định sẵn thì đĩa bật và ngắt mạch.
 * - Sao Lại Như Thế?, https://www.youtube.com/watch?v=KQWNER-IXJ8 [xem]:
 *   lỗ hơi phía trên sát tay cầm, ống hơi trong tay cầm, đĩa lưỡng kim; mở nắp thì ấm đun mãi.
 * - The Missing How, https://www.youtube.com/watch?v=EqkAQcmQPaA [xem]:
 *   hơi vào khe, tới đĩa, đĩa bật, thanh đẩy gạt cần, tiếp điểm rời nhau; chống cạn nước là bộ phận riêng.
 * - Kiến thức chung: cặn nước làm hẹp khe hơi và đĩa gồm hai lớp cùng một kim loại sẽ không cong khi nóng lên.
 *
 * Quy ước số liệu: mọi con số trong câu hỏi (trừ số đo thật có nguồn ở trên) đều là giả sử (ghi rõ trên màn hình). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SLATE = '#64748b', ORANGE = '#f97316', STEAM = '#38bdf8', WATER = '#bae6fd', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|m|giây|phút|lần|câu|vạch|cm)(?![a-zà-ỹ²])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|m|s|min|times?|sentences?|marks?|cm)(?![a-z²])/g, '$1\u00a0$2');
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
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 3.4); }

  /* Cross-section kettle: body LEFT with water, spout top-left, handle RIGHT,
   * vent top-right above water, steam tube down inside handle, two-layer disc at bottom OUTSIDE water. */
  function kettle(x, y, w, h, opts) {
    opts = opts || {};
    var s = rect(x, y, w, h, '#f8fafc', LINE, 1.5, 8);
    var bx = x + 22, by = y + 22, bw = Math.round(w * 0.48), bh = h - 34;
    /* spout top-left */
    s += path('M' + bx + ',' + (by + 8) + ' L' + (bx - 12) + ',' + (by + 4) + ' L' + bx + ',' + (by + 20), LINE, 2);
    /* body */
    s += rect(bx, by, bw, bh, '#ffffff', LINE, 2, 6);
    /* lid (open or closed) */
    if (opts.openLid) {
      s += path('M' + (bx + bw) + ',' + by + ' L' + (bx + bw - 34) + ',' + (by - 18), '#64748b', 4);
    } else {
      s += rect(bx - 2, by - 5, bw + 4, 7, '#cbd5e1', LINE, 1.5, 3);
    }
    /* water */
    var wh = Math.round(bh * 0.56);
    s += rect(bx + 2, by + bh - wh - 10, bw - 4, wh, WATER, null);
    /* boiling bubbles */
    if (opts.boil) {
      s += '<circle cx="' + (bx + 18) + '" cy="' + (by + bh - wh - 4) + '" r="3" fill="#ffffff" stroke="' + BLUE + '" stroke-width="1"/>';
      s += '<circle cx="' + (bx + 36) + '" cy="' + (by + bh - wh - 6) + '" r="3.5" fill="#ffffff" stroke="' + BLUE + '" stroke-width="1"/>';
      s += '<circle cx="' + (bx + 54) + '" cy="' + (by + bh - wh - 3) + '" r="2.8" fill="#ffffff" stroke="' + BLUE + '" stroke-width="1"/>';
    }
    /* heating wire at bottom */
    s += path('M' + (bx + 10) + ',' + (by + bh - 6) + ' H' + (bx + bw - 10), RED, 3);
    /* handle on RIGHT */
    var hx = bx + bw, hw = Math.min(44, w - (bx - x) - bw - 12);
    var tubeBottom = by + bh - 18;
    s += path('M' + hx + ',' + (by + 12) + ' H' + (hx + hw) + ' V' + tubeBottom + ' H' + hx, LINE, 2);
    /* steam vent above water */
    var ventFill = opts.scale ? '#e2e8f0' : STEAM;
    s += rect(hx - 2, by + 14, 6, 8, ventFill, BLUE, 1);
    if (opts.scale) {
      s += '<circle cx="' + (hx + 1) + '" cy="' + (by + 18) + '" r="3.2" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="1"/>';
    }
    /* steam arrows: UP from water to vent, then DOWN inside handle */
    if (opts.steam) {
      if (opts.openLid) {
        s += go(bx + Math.round(bw * 0.45), by + 18, bx + Math.round(bw * 0.45), by - 14, STEAM, 2.4);
      } else {
        s += go(bx + bw - 18, by + bh - wh - 12, hx - 4, by + 18, STEAM, 2.2);
        s += go(hx + Math.round(hw * 0.5), by + 22, hx + Math.round(hw * 0.5), tubeBottom - 12, STEAM, 2.4);
      }
    }
    /* two-layer disc at bottom of tube, OUTSIDE water */
    var dx = hx + 6, dw = Math.max(18, hw - 12), dy = tubeBottom - 6;
    var c1 = opts.sameMetal ? SLATE : ORANGE;
    if (opts.snapped) {
      s += path('M' + dx + ',' + (dy + 3) + ' Q' + (dx + dw / 2) + ',' + (dy - 5) + ' ' + (dx + dw) + ',' + (dy + 3), c1, 3.2);
      s += path('M' + dx + ',' + (dy + 6) + ' Q' + (dx + dw / 2) + ',' + (dy - 2) + ' ' + (dx + dw) + ',' + (dy + 6), SLATE, 3.2);
    } else {
      s += path('M' + dx + ',' + (dy - 2) + ' Q' + (dx + dw / 2) + ',' + (dy + 6) + ' ' + (dx + dw) + ',' + (dy - 2), c1, 3.2);
      s += path('M' + dx + ',' + (dy + 1) + ' Q' + (dx + dw / 2) + ',' + (dy + 9) + ' ' + (dx + dw) + ',' + (dy + 1), SLATE, 3.2);
    }
    /* lever + two contacts */
    var ly = opts.snapped ? dy - 6 : dy + 6;
    s += path('M' + (hx + hw) + ',' + dy + ' L' + (hx + hw + 10) + ',' + ly, AMBER, 3);
    s += '<circle cx="' + (hx + 10) + '" cy="' + (tubeBottom + 6) + '" r="2.5" fill="' + INK + '"/>';
    s += '<circle cx="' + (hx + (opts.snapped ? 22 : 15)) + '" cy="' + (tubeBottom + 6) + '" r="2.5" fill="' + INK + '"/>';
    return s;
  }

  /* ===== FIGURES ===== */
  var figHook = card(
    kettle(14, 16, 174, 138, { boil: true, steam: true }) +
    kettle(212, 16, 174, 138, { boil: true, snapped: true }) +
    lab(101, 184, 'đang sôi', 'boiling', BLUE, 22) +
    lab(299, 184, 'bật tạch', 'clicks off', GREEN, 22) +
    same(200, 228, '?', RED, 26),
    244
  );

  var figSteamPath = card(
    kettle(96, 14, 208, 142, { boil: true, steam: true }) +
    lab(200, 190, 'hơi lên khe → xuống đĩa', 'steam up vent → down disc', BLUE, 22),
    228
  );

  var figDiscSnap = card(
    rect(16, 18, 172, 126, '#f8fafc', LINE, 1.5, 8) +
    path('M48,76 Q102,102 156,76', ORANGE, 5) +
    path('M48,83 Q102,109 156,83', SLATE, 5) +
    rect(212, 18, 172, 126, '#f8fafc', LINE, 1.5, 8) +
    path('M244,86 Q298,58 352,86', ORANGE, 5) +
    path('M244,93 Q298,65 352,93', SLATE, 5) +
    lab(102, 176, 'nguội: khum', 'cool: curved', SLATE, 22) +
    lab(298, 176, 'nóng: bật lại', 'hot: flips', RED, 22),
    214
  );

  var figOutside = card(
    kettle(96, 14, 208, 142, { boil: true, steam: true, snapped: true }) +
    lab(200, 190, 'đĩa ngoài nước, gặp hơi', 'disc outside, meets steam', GREEN, 22),
    228
  );

  var figRealNum = card(
    lab(200, 26, 'Số đo thật về điểm sôi', 'Real boiling-point data', INK, 22) +
    rect(10, 62, 380, 146, '#ffffff', BLUE, 1.8, 10) +
    lab(200, 102, 'cao 150 m: giảm ~0,5 °C', 'up 150 m: drops ~0.5 °C', BLUE, 22) +
    path('M24,134 H376', '#cbd5e1', 1.6) +
    lab(200, 174, 'đĩa bật dưới 100 °C vài độ', 'disc snaps below 100 °C', RED, 22),
    222
  );

  var figSummary = card(
    kettle(96, 12, 208, 128, { boil: true, steam: true, snapped: true }) +
    path('M200,152 V244', '#cbd5e1', 2) +
    lab(104, 176, 'hơi xuống đĩa', 'steam to disc', BLUE, 22) +
    lab(296, 176, '2 lớp nở khác', '2-layer bend', ORANGE, 22) +
    lab(104, 220, 'bật tách điểm', 'opens switch', GREEN, 22) +
    lab(296, 220, 'đĩa thứ 2 đáy', 'base dry-disc', RED, 22),
    258
  );

  var figC1 = card(
    kettle(96, 14, 208, 142, { boil: true, openLid: true }) +
    lab(200, 192, 'mở nắp, 100 °C: sao?', 'lid open, 100 °C: why?', RED, 22),
    230
  );

  var figC2 = card(
    kettle(96, 14, 208, 142, { snapped: true }) +
    lab(200, 192, 'bấm lại bị nảy: sao?', 'pops right back: do?', RED, 22),
    230
  );

  var figP1 = card(
    rect(16, 18, 172, 126, '#f8fafc', LINE, 1.5, 8) +
    path('M48,76 Q102,102 156,76', ORANGE, 5) +
    path('M48,83 Q102,109 156,83', SLATE, 5) +
    rect(212, 18, 172, 126, '#f8fafc', LINE, 1.5, 8) +
    path('M244,76 Q298,102 352,76', SLATE, 5) +
    path('M244,83 Q298,109 352,83', SLATE, 5) +
    lab(102, 174, '2 kim loại', '2 metals', BLUE, 22) +
    lab(298, 174, 'cùng 1 loại', 'same metal', SLATE, 22) +
    lab(200, 230, 'đĩa phải có bật không?', 'does right disc snap?', RED, 22),
    260
  );

  var figP2 = card(
    rect(10, 18, 380, 136, '#ffffff', LINE, 1.8, 12) +
    lab(200, 58, 'Tắt rồi mà nước còn sôi,', 'Off, yet still boiling,', INK, 22) +
    lab(200, 108, 'vậy là ấm hư!', 'so it is broken!', INK, 22) +
    lab(200, 192, 'Khôi nhầm ở đâu?', 'Where is Khoi wrong?', RED, 22),
    234
  );

  var figP3 = card(
    rect(18, 18, 364, 136, '#f8fafc', LINE, 1.6, 10) +
    lab(200, 58, 'Đà Lạt: sôi ~95 °C', 'Da Lat: boils ~95 °C', BLUE, 22) +
    lab(200, 110, 'đĩa bật ở 85 °C', 'disc snaps at 85 °C', ORANGE, 22) +
    lab(200, 192, 'ấm có tự tắt không?', 'does it switch off?', RED, 22),
    234
  );

  var figP4 = card(
    rect(10, 18, 380, 136, '#f8fafc', LINE, 1.6, 10) +
    lab(200, 54, '28→100 °C · 20 °C/phút', '28→100 °C · 20 °C/min', BLUE, 22) +
    lab(200, 108, 'thêm 14 giây sau sôi', 'plus 14 s after boil', RED, 22) +
    lab(200, 192, 'tổng bao nhiêu giây?', 'how many seconds total?', RED, 22),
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
      ['A', '5', '85'],
      ['B', '40', '45'],
      ['C', '12', '48'],
      ['D', '25', '70']
    ];
    var s = lab(56, 28, 'Ấm', 'Kettle', SLATE, 22) +
      lab(178, 28, 'Sau sôi (s)', 'Delay (s)', SLATE, 22) +
      lab(318, 28, 'Vỏ (°C)', 'Shell (°C)', SLATE, 22);
    rows.forEach(function (r, i) {
      var y0 = 62 + i * 62;
      s += rect(16, y0, 368, 56, '#ffffff', '#94a3b8', 1.4, 8,
        ' class="trow" data-kettle="' + r[0] + '" data-sec="' + r[1] + '" data-shell="' + r[2] + '"') +
        same(56, y0 + 36, r[0], INK, 22) +
        same(178, y0 + 36, r[1], INK, 22) +
        same(318, y0 + 36, r[2], INK, 22);
    });
    return card(s + lab(200, 326, '≤ 15 s và ≤ 50 °C: ?', '≤ 15 s & ≤ 50 °C: ?', RED, 22), 366);
  })();

  var figA1 = card(
    lab(104, 28, 'ấm đóng cặn', 'scaly kettle', INK, 22) +
    lab(296, 28, 'ấm sạch', 'clean kettle', INK, 22) +
    kettle(14, 58, 174, 122, { boil: true, scale: true }) +
    kettle(212, 58, 174, 122, { boil: true, steam: true, snapped: true }) +
    lab(200, 212, 'nghi gì và kiểm sao?', 'suspect & check?', RED, 22),
    250
  );

  var figA2 = card(
    kettle(14, 16, 174, 134, {}) +
    kettle(212, 16, 174, 134, {}) +
    lab(101, 176, 'lần 1', 'trial 1', INK, 22) +
    lab(299, 176, 'lần 2', 'trial 2', INK, 22) +
    lab(200, 232, 'thử công bằng sao?', 'fair test how?', RED, 22),
    266
  );

  var figA3 = card(
    rect(14, 18, 372, 134, '#ffffff', '#64748b', 1.8, 12) +
    lab(200, 56, 'Ấm có mắt không mà biết', 'Does a kettle have eyes', INK, 22) +
    lab(200, 104, 'nước đã sôi?', 'to know water boiled?', INK, 22) +
    lab(200, 186, 'Con giải thích sao?', 'How do you explain?', '#334155', 22),
    224
  );

  var altSteam = q('Mặt cắt ấm siêu tốc: hơi từ nước sôi đi lên khe sát tay cầm rồi chạy xuống ống tới đĩa hai lớp kim loại.', 'Kettle cross-section: steam rises to the vent beside the handle and travels down to the two-layer disc.');
  var altDisc = q('Đĩa hai lớp kim loại màu cam và xám: khi nguội khum một phía, khi nóng bật cong sang phía ngược lại.', 'Two-layer orange-and-grey metal disc: curved one way when cool, snapped opposite when hot.');
  var altOutside = q('Đĩa hai lớp nằm ở cuối ống hơi bên ngoài nước, bật đẩy cần gạt tách hai tiếp điểm điện.', 'Two-layer disc at the bottom of the steam tube outside the water, snapping to separate contacts.');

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
    id: 'p8-kettle-click',
    version: 1,
    minutes: 30,
    summary: q(
      'Mở rộng sự nở vì nhiệt: ấm siêu tốc không mắt, không đồng hồ, nhờ đâu kêu tạch đúng lúc sôi?',
      'Extension on thermal expansion: with no eyes or timer, how does a kettle click off at boiling?'
    ),
    terms: [
      q('nở vì nhiệt', 'thermal expansion'),
      q('dẫn nhiệt', 'thermal conduction'),
      q('đối lưu', 'convection'),
      q('năng lượng nhiệt', 'thermal energy'),
      q('mạch điện hở', 'open circuit'),
      q('mạch điện kín', 'closed circuit'),
      q('tiếp điểm', 'electrical contact')
    ],
    videos: [
      { kind: 'video', lang: 'vi', source: 'Sao Lại Như Thế?', verified: '2026-12-31', title: q('Vì sao ấm siêu tốc tự ngắt khi nước sôi?', 'Why does an electric kettle switch itself off when the water boils? (in Vietnamese)'), url: 'https://www.youtube.com/watch?v=KQWNER-IXJ8' },
      { kind: 'video', lang: 'en', source: 'The Missing How', verified: '2026-12-31', title: q('Ấm điện tự ngắt thế nào? (tiếng Anh)', 'How an electric kettle switches itself off'), url: 'https://www.youtube.com/watch?v=EqkAQcmQPaA' }
    ],
    steps: {
      hook: {
        scenario: q(
          'Sáng sớm ông nội bấm ấm siêu tốc pha trà. Nước reo, sôi ùng ục, rồi "tạch": cần gạt nảy lên, đèn tắt. Ấm giá rẻ, không màn hình, không đồng hồ.',
          'Early in the morning Grandpa switches on a plain electric kettle for tea. Water roars, boils hard, then "click": the lever pops up and the lamp dies. No screen, no timer.'
        ),
        prompt: q(
          'Không có màn hình hay đồng hồ, ai đã báo cho ấm siêu tốc biết nước vừa sôi?',
          'With no screen or timer, what tells the electric kettle that the water has just boiled?'
        ),
        figure: {
          svg: figHook,
          alt: q('Trái: ấm siêu tốc đang sôi có hơi đi vào ống tay cầm. Phải: cần gạt bật lên kèm dấu hỏi.', 'Left: boiling kettle with steam entering handle tube. Right: lever popped up with a question mark.')
        },
        options: [
          { text: q('Một chiếc đồng hồ hẹn giờ nhỏ ẩn trong đế ấm tự đếm đủ mấy phút là ngắt', 'A tiny hidden timer inside the base counts down a set number of minutes') },
          { text: q('Hơi nước sôi chạy qua ống trong tay cầm làm nóng và bật đĩa hai lớp kim loại', 'Boiling steam flows down a handle tube to heat and snap a two-layer metal disc') },
          { text: q('Tiếng nước sôi ùng ục làm rung mạnh thân ấm khiến cần gạt tự trượt lên trên', 'The loud rumble of boiling water shakes the kettle until the lever slips up') }
        ],
        answer: 1,
        reveal: q(
          'Khi nước sôi, hơi nước sinh ra rất nhiều, chui vào khe phía trên sát tay cầm rồi chạy xuống chạm một đĩa hai lớp kim loại. Đĩa nóng lên, bật "tạch" đẩy cần gạt tách tiếp điểm điện.',
          'Boiling makes plentiful steam that enters a top vent by the handle and runs down to a two-layer metal disc. Heating snaps the disc with a click, pushing the lever to open the contacts.'
        )
      },

      explore: {
        intro: q(
          'Ấm mẫu giả sử có nắp đậy kín, lượng nước vừa và đĩa còn nguội; các ca ở trò 1 đều là giả sử. Con đoán trước rồi xem kết quả.',
          'The supposed sample kettle has a closed lid, medium water, and a cool disc; game 1 cases are supposed. Guess first, then see the result.'
        ),
        widget: 'p8-kettle-click/lab',
        tasks: [
          { id: 'p8at-t1', auto: true, text: q('Mở Ấm tắt sớm hơn hay trễ hơn? Đoán đúng ngay lần đầu ở 4 câu.', 'Open Does the kettle click off sooner or later? Get 4 cases right on the first guess.') },
          { id: 'p8at-t2', auto: true, text: q('Mở Dấu này nói gì? Đoán đúng ngay lần đầu ở 4 câu.', 'Open What does this clue say? Get 4 cases right on the first guess.') },
          { id: 'p8at-t3', auto: false, text: q('Tự trả lời rồi đánh dấu: vì sao dán bông hoa hay đổi màu dây cắm không đổi lúc ấm tắt, còn ống hơi dài gấp ba lại đổi?', 'Answer for yourself, then tick: why do a sticker or cord colour change nothing while a 3x tube does?') }
        ]
      },

      why: {
        blocks: [
          {
            type: 'chain',
            title: q('Đường đi của hơi và cú bật "tạch" bên trong ấm', 'The steam path and the sharp click inside a kettle'),
            items: [
              { svg: figSteamPath, alt: altSteam,
                text: q('Dây nung ở đáy truyền **năng lượng nhiệt** làm nước sôi; hơi tràn vào khe trên rồi chạy xuống ống tay cầm.', 'The bottom heater transfers **thermal energy** to boil water; steam enters the top vent and runs down the handle tube.') },
              { svg: figDiscSnap, alt: altDisc,
                text: q('Đĩa hai lớp kim loại **nở vì nhiệt** khác nhau, hơi khum sẵn nên đủ nóng là bật "tạch".', 'At the tube end sits a two-layer disc with unequal **thermal expansion**; pre-curved, it snaps with a click when hot.') },
              { svg: figOutside, alt: altOutside,
                text: q('Đĩa bật đẩy cần gạt, tách hai **tiếp điểm** làm **mạch điện hở**. Đĩa này nằm ngoài nước, chỉ gặp hơi.', 'The snapping disc pushes the lever, parting two **electrical contacts** into an **open circuit**. It sits outside the water.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Tiếng "tạch" là tiếng nước sôi? Không: đó là tiếng đĩa kim loại bật cong ngược lại để tách tiếp điểm.', 'Is the click made by boiling water? No: it is the metal disc snapping the opposite way to part the contacts.') },
          {
            type: 'check',
            question: mc('p8at-c1', 'explain',
              q('Giả sử một chiếc ấm thử trong phòng thí nghiệm bị quên đậy nắp; nước sôi sùng sục đúng 100 °C mà cần gạt không nảy. Vì sao?',
                'Suppose a lab test kettle has its lid left open; water boils hard at 100 °C yet the lever will not pop. Why?'),
              [
                [q('Mở nắp làm dây nung ở đáy ấm bị nguội nên nước không còn đủ nóng để ngắt', 'Leaving the lid open cools the bottom heater so water is not hot enough'),
                  q('Đề nói nước đã sôi sùng sục đúng 100 °C rồi — dây nung có bị nguội không?', 'The prompt says water is boiling hard at 100 °C — is the heater really cool?')],
                [q('Hơi nước thoát thẳng ra miệng ấm nên không dồn đủ xuống ống làm nóng đĩa bật', 'Steam escapes out the open top instead of heading down to heat the disc'),
                  q('Không có nắp chặn, hơi bay hết ra ngoài thay vì dồn vào khe và ống hơi tới đĩa.', 'Without a lid, steam rises into the room instead of flowing down the tube to the disc.'), true],
                [q('Mở nắp thì nước sôi ở nhiệt độ thấp hơn, chưa đủ nóng để làm đĩa bật', 'With the lid open, water boils at a lower temperature, too cool for the disc'),
                  q('Đề đo được đúng 100 °C. Vậy nước đủ nóng rồi; đĩa có nằm trong nước không?', 'The water measures exactly 100 °C, so it is hot enough. Does the disc sit in the water?')],
                [q('Mở nắp làm cần gạt bị khóa chặt bởi bản lề nắp nên không thể bật lên được', 'An open lid locks the switch lever by the hinge so it cannot pop up'),
                  q('Nhiều ấm mở nắp vẫn gạt cần bằng tay được — vậy điều gì bị thiếu khi không đậy nắp?', 'You can still flip the lever with the lid open — so what is actually missing?')]
              ],
              q('Khi quên đậy nắp, hơi nước sôi bay thẳng ra ngoài không khí thay vì bị giữ lại để dồn vào khe trên và chạy xuống ống làm nóng đĩa hai lớp.',
                'With the lid open, boiling steam escapes straight into the air instead of being guided through the top vent and down the tube to heat the two-layer disc.'),
              { svg: figC1, alt: q('Ấm siêu tốc mở nắp, nước đang sôi 100 độ C, cần gạt chưa nảy, kèm dấu hỏi.', 'Kettle with its lid open, water boiling at 100 °C, lever not yet popped, with a question mark.') })
          },
          {
            type: 'chain',
            title: q('Điểm sôi ngoài đời và đĩa bảo vệ thứ hai', 'Real boiling points and the second safety disc'),
            items: [
              { svg: figRealNum, alt: q('Số đo thật: lên cao 150 m điểm sôi giảm khoảng 0,5 độ C; đĩa hơi bật dưới 100 độ C vài độ.', 'Real data: every 150 m higher boiling point drops ~0.5 C; steam disc snaps a few degrees below 100 C.'),
                text: q('Lên cao 150 m, điểm sôi giảm ~0,5 °C; nhiều ấm có đĩa hơi bật dưới 100 °C vài độ.', 'Every 150 m higher, boiling drops ~0.5 °C; many kettles have a steam disc snapping below 100 °C.') },
              { svg: figOutside, alt: altOutside,
                text: q('Nhiều ấm còn thêm một đĩa thứ hai áp sát đáy, nhận nhiệt qua **dẫn nhiệt** để ngắt khi cạn nước.', 'Many kettles add a second disc under the base, heated by **thermal conduction** to cut off if dry.') }
            ]
          },
          { type: 'callout', kind: 'myth', text: q('Đĩa thứ hai ở đáy là đồ dự phòng cho đĩa hơi? Không: nó canh chuyện khác, là lúc ấm cạn nước.', 'Is the second disc under the base a spare for the steam disc? No: it watches for something else, a kettle boiled dry.') },
          {
            type: 'check',
            question: mc('p8at-c2', 'real-world',
              q('Giả sử ấm vừa kêu "tạch", ông muốn đun thêm lượt nữa nhưng bấm xuống là cần gạt nảy lên ngay. Việc nào hợp nhất?',
                'Suppose the kettle just clicked off and Grandpa wants to reboil, yet the lever pops right back up. What is best?'),
              [
                [q('Đợi một hai phút cho đĩa nguội bớt về dáng cũ rồi mới bấm lại cần gạt', 'Wait a minute or two for the disc to cool back before pressing again'),
                  q('Đĩa đang còn nóng và cong ngược nên giữ cần gạt nảy; chờ nguội đĩa bật về thì bấm được.', 'While still hot and flipped, the disc pushes the lever back; letting it cool resets it.'), true],
                [q('Lấy tay giữ chặt cần gạt xuống thật lâu để buộc dòng điện chạy trở lại', 'Hold the switch lever down by hand to force electric current back on'),
                  q('Giữ chặt cần gạt vô hiệu hoá cơ chế tự ngắt và rất dễ gây sôi trào bỏng tay.', 'Holding the lever down bypasses the shutoff and risks a dangerous boil-over scald.')],
                [q('Dán một miếng băng keo chắc ngang cần gạt cho nó nằm yên suốt lúc đun', 'Tape the lever down tightly so it stays in place during heating'),
                  q('Cố định cần gạt khiến ấm không thể tự ngắt khi nước sôi hay cạn nước, cực kì nguy hiểm.', 'Taping the lever prevents automatic shutoff when boiling or dry, creating a severe hazard.')],
                [q('Bấm mạnh cần gạt thật nhanh nhiều lần liên tiếp cho lò xo bên trong quen', 'Press the lever down hard many times fast to loosen the inner spring'),
                  q('Vấn đề không phải lò xo kẹt mà do đĩa hai lớp đang còn nóng — bấm nhanh có làm đĩa nguội ngay không?', 'The spring is not jammed; the disc is still hot — does rapid clicking cool it down?')]
              ],
              q('Ngay sau khi ấm tắt, đĩa hai lớp vẫn còn nóng và cong ngược nên đẩy cần gạt nảy lên. Chỉ cần đợi một hai phút cho đĩa nguội bật về dáng cũ rồi bấm lại; không bao giờ giữ hay dán cần gạt.',
                'Right after shutoff, the two-layer disc is still hot and flipped, pushing the lever back. Wait a minute or two for it to cool and reset; never hold or tape the lever down.'),
              { svg: figC2, alt: q('Ấm siêu tốc vừa bật công tắc lên trên, kèm dấu hỏi nên làm gì khi bấm lại bị nảy.', 'Kettle with lever just popped up, asking what to do when pressing it pops back.') })
          },
          { type: 'callout', kind: 'warning', text: q('Nước sôi và hơi gây bỏng nặng: không tự đun, không mở nắp lúc sôi, không giữ cần gạt, không tháo ấm; đổ nước giữa hai vạch.', 'Boiling water and steam cause severe burns: never boil alone, open while boiling, hold the lever, or open the kettle; fill between marks.') }
        ]
      },

      summary: {
        figure: { svg: figSummary, alt: q('Tóm tắt bốn ý: hơi xuống đĩa, hai lớp nở khác nhau, bật tách tiếp điểm, đĩa thứ hai chống cạn ở đáy.', 'Summary of four points: steam to disc, two layers expand differently, snaps contacts open, second base dry-disc.') },
        keyPoints: [
          { svg: figSteamPath, alt: altSteam, text: q('Hơi nước sôi đi qua khe trên xuống ống tay cầm tới đĩa.', 'Boiling steam enters the top vent and runs down to the disc.') },
          { svg: figDiscSnap, alt: altDisc, text: q('Hai lớp kim loại nở vì nhiệt khác nhau làm đĩa bật "tạch".', 'Unequal thermal expansion in two metal layers snaps the disc.') },
          { svg: figOutside, alt: altOutside, text: q('Đĩa đẩy cần gạt tách tiếp điểm làm mạch điện hở.', 'The disc pushes the lever to open the electrical contacts.') },
          { svg: figRealNum, alt: q('Đĩa hơi nằm ngoài nước; đĩa thứ hai dưới đáy chống cạn.', 'Steam disc sits outside water; a second base disc stops dry boiling.'), text: q('Đĩa hơi ở ngoài nước; đĩa thứ hai ở đáy chống cạn.', 'Steam disc sits outside water; base disc prevents dry boiling.') }
        ],
        links: [
          { lesson: 'p8-thermal-expansion', note: q('Nối bài Sự nở vì nhiệt: hai kim loại khác nhau nở không đều nên tấm ghép bị cong khi nóng.', 'Links to Thermal expansion: unequal expansion bends a bonded two-metal strip when heated.') },
          { lesson: 'p8-heat-transfer', note: q('Nối bài Truyền nhiệt: đối lưu trong nước sôi, hơi mang nhiệt xuống đĩa và dẫn nhiệt ở đáy ấm.', 'Links to Heat transfer: convection heats water, steam warms the disc, and conduction warms the base.') }
        ]
      },

      practice: {
        questions: [
          mc('p8at-p1', 'connect',
            q('Nối Sự nở vì nhiệt: giả sử thợ làm nhầm một đĩa gồm hai lớp cùng một kim loại dán vào nhau, dáng y đĩa thật. Hơi nóng tới đĩa có bật không?',
              'Link to Thermal expansion: suppose a maker bonds two layers of the same metal in the exact disc shape. When hot steam arrives, does it snap?'),
            [
              [q('Vẫn bật mạnh như thường vì hơi nước sôi đẩy thẳng làm đĩa cong ngược', 'It still snaps hard because boiling steam pushes the disc over by force'),
                q('Đĩa bật nhờ lực đẩy của hơi hay nhờ hai lớp kim loại dài ra khác nhau khi nóng?', 'Does the disc snap from steam push, or because two metal layers lengthen differently?')],
              [q('Bật nhanh gấp đôi vì hai lớp cùng một kim loại dẫn nhiệt qua nhau rất tốt', 'It snaps twice as fast because identical metal layers conduct heat very well'),
                q('Dẫn nhiệt nhanh làm cả hai lớp cùng nóng, nhưng chúng có dài ra khác nhau để gây cong không?', 'Fast conduction heats both layers together, yet do they lengthen differently to bend?')],
              [q('Không bật, vì hai lớp cùng kim loại nở vì nhiệt như nhau nên không uốn cong', 'It will not snap, as identical metal layers expand equally and do not bend'),
                q('Cả hai lớp cùng một kim loại nở đều nhau nên không có lớp nào dài hơn để uốn cong đĩa.', 'Both identical layers expand by the same amount, so neither side forces the disc to bend.'), true],
              [q('Chỉ bật khi nước cạn sạch ở đáy chứ không chịu bật khi gặp hơi nước sôi', 'It only snaps when the kettle runs dry and never responds to boiling steam'),
                q('Dù nóng bởi hơi hay bởi đáy cạn, hai lớp cùng kim loại có nở lệch nhau được không?', 'Whether heated by steam or a dry base, can two identical layers expand unevenly?')]
            ],
            q('Đĩa chỉ cong và bật khi hai lớp nở vì nhiệt khác nhau để một lớp dài hơn lớp kia. Nếu hai lớp cùng một kim loại, chúng nở đều nhau nên đĩa không bật.',
              'The disc bends and snaps only when one metal layer expands more than the other. With two layers of the same metal, both expand equally so it does not snap.'),
            { svg: figP1, alt: q('Trái: đĩa hai kim loại cam và xám. Phải: đĩa hai lớp cùng màu xám, hỏi đĩa phải có bật không.', 'Left: orange-and-grey two-metal disc. Right: two identical grey layers, asking if it snaps.') }),
          mc('p8at-p2', 'find-error',
            q('Bạn Khôi nói: "Ấm kêu tạch, đèn tắt rồi mà nước còn sôi thêm mấy giây, vậy là ấm hư." Khôi nhầm ở đâu?', 'Khoi says: "It clicked and the light went off, yet the water kept boiling for seconds, so it is broken." Where is Khoi wrong?'),
            [
              [q('Điện vẫn chạy ngầm qua đế ấm, tới khi nhấc ấm ra khỏi đế mới ngừng hẳn', 'Current still sneaks through the base and stops only when the kettle is lifted'),
                q('Hai tiếp điểm đã rời nhau, mạch đang hở. Dòng điện còn đường nào để chạy không?', 'The contacts have parted and the circuit is open. Is there any path left for the current?')],
              [q('Nước đã sôi thì tự sinh thêm nhiệt, không cần tới dây nung ở đáy nữa', 'Once boiling, water makes its own heat and no longer needs the heater'),
                q('Nếu nước tự sinh nhiệt thì nó sôi mãi. Vì sao chỉ mấy giây sau nước đã im?', 'If water made its own heat it would boil forever. Why does it go quiet seconds later?')],
              [q('Khôi nói đúng, vì đã ngắt điện thì nước trong ấm phải đứng yên ngay lập tức', 'Khoi is right, since water must go still the instant the power is cut'),
                q('Tắt bếp ga rồi, nồi canh đang sôi có im ngay lập tức không?', 'When you turn off a gas stove, does a boiling pot of soup go still at once?')],
              [q('Điện đã ngắt, nhưng dây nung và đáy ấm còn rất nóng nên vẫn truyền nhiệt', 'Power is off, but the heater and base are still very hot and keep passing heat on'),
                q('Đáy ấm nóng hơn nước nên nhiệt còn truyền sang nước thêm vài giây, tới khi bớt nóng thì thôi.', 'The base is hotter than the water, so heat keeps flowing for a few seconds until it cools down.'), true]
            ],
            q('Tiếng "tạch" chỉ báo mạch điện đã hở. Dây nung và đáy ấm vẫn nóng hơn nước nên còn truyền nhiệt, nước sôi thêm mấy giây rồi im. Đó là chuyện bình thường.', 'The click only means the circuit is open. The heater and base are still hotter than the water, so it boils for a few more seconds, then calms. That is normal.'),
            { svg: figP2, alt: q('Khung ghi câu nói của Khôi tắt rồi mà nước còn sôi thì ấm hư, kèm dấu hỏi.', 'Frame quoting Khoi that a kettle still boiling after the click is broken, with a question mark.') }),
          mc('p8at-p3', 'what-if',
            q('Giả sử mang ấm lên Đà Lạt, ở đó nước sôi khoảng 95 °C, còn đĩa của ấm này bật ở 85 °C. Ấm có tự tắt không?',
              'Suppose you take this kettle to Da Lat, where water boils near 95 °C, and its disc snaps at 85 °C. Will it switch off?'),
            [
              [q('Không tắt được, vì trên Đà Lạt nước không bao giờ đạt tới mốc 100 °C', 'It will not shut off because water in Da Lat never reaches 100 °C'),
                q('Đĩa của ấm này cần 100 °C hay chỉ cần 85 °C để bật cong ngược lại?', 'Does this kettle disc need 100 °C, or only 85 °C to snap?')],
              [q('Có tự tắt, vì hơi nước sôi 95 °C vẫn cao hơn mức 85 °C nên đủ làm đĩa bật', 'Yes, because 95 °C boiling steam stays well above 85 °C and snaps it'),
                q('Hơi nước ở 95 °C vẫn nóng hơn mốc 85 °C của đĩa nên đĩa vẫn đủ nóng để bật tắt ấm.', 'Steam at 95 °C is still hotter than the disc’s 85 °C snap point, so it still switches off.'), true],
              [q('Tắt trễ hẳn, vì hơi 95 °C phải nóng lên tới 100 °C rồi mới làm đĩa bật', 'Much later, since 95 °C steam must first warm up to 100 °C to snap the disc'),
                q('Ở đó nước sôi rồi thì hơi có nóng tới 100 °C không? Đĩa này cần bao nhiêu độ?', 'Once water boils there, does its steam reach 100 °C? How hot does this disc need to be?')],
              [q('Chỉ tắt nếu mở hẳn nắp ấm ra cho không khí loãng tràn vào đẩy cần gạt', 'It only switches off if the lid is opened so thin air pushes the lever'),
                q('Mở nắp làm hơi nước bay đi đâu — mở nắp giúp hơi xuống đĩa hay làm mất hơi?', 'Where does steam go when the lid is open — down to the disc or out into the room?')]
            ],
            q('Ấm vẫn tự tắt: khi nước sôi ở Đà Lạt, hơi nước khoảng 95 °C vẫn cao hơn nhiệt độ bật 85 °C của đĩa nên đủ làm đĩa nóng lên và bật tách tiếp điểm.',
              'Yes, it still switches off: boiling steam near 95 °C in Da Lat is still above the disc’s 85 °C snap point, heating it enough to open the contacts.'),
            { svg: figP3, alt: q('Khung ghi Đà Lạt nước sôi khoảng 95 độ C, đĩa bật ở 85 độ C, hỏi ấm có tự tắt không.', 'Box showing Da Lat boiling ~95 C and disc snapping at 85 C, asking if it switches off.') }),
          {
            id: 'p8at-p4', type: 'numeric', kind: 'compute',
            prompt: q(
              'Giả sử nước đầu 28 °C, mỗi phút nóng thêm 20 °C, sôi ở 100 °C. Sau khi sôi thêm 14 giây đĩa mới bật. Từ lúc bấm tới lúc "tạch" hết bao nhiêu giây?',
              'Suppose water starts at 28 °C, warms 20 °C per minute, and boils at 100 °C. After boiling, 14 s more pass before the click. How many seconds in total?'
            ),
            figure: { svg: figP4, alt: q('Khung ghi nước từ 28 lên 100 độ C với tốc độ 20 độ C mỗi phút, thêm 14 giây sau sôi, hỏi tổng số giây.', 'Box showing 28 to 100 C at 20 C/min, plus 14 s after boiling, asking total seconds.') },
            answer: 230, tolerance: 0, unit: q('giây', 's'),
            commonErrors: [
              { value: 216, feedback: q('216 giây mới là lúc nước bắt đầu sôi; con đã cộng thêm 14 giây chờ đĩa bật chưa?', '216 s only reaches the start of boiling; did you add the 14 s for the disc to snap?') },
              { value: 314, feedback: q('Nước lúc đầu đã có sẵn 28 °C chứ không phải từ 0 °C; con tính độ tăng nhiệt trước nhé?', 'The water started at 28 °C rather than 0 °C; find the temperature rise first?') },
              { value: 374, feedback: q('3,6 phút đổi sang giây bằng 3,6 × 60 chứ không phải 360 giây nhé?', 'Convert 3.6 min to seconds using 3.6 × 60 rather than 360 s?') }
            ],
            wrongFeedback: q('Kiểm lại ba bước: nước cần tăng bao nhiêu độ C, mất mấy phút rồi đổi ra giây, và cộng phần chờ sau khi sôi?', 'Recheck three steps: temperature rise needed, minutes converted to seconds, plus the delay after boiling?'),
            hint: q('Tính 100 − 28 rồi chia cho 20 để ra số phút, nhân 60 để đổi ra giây, cuối cùng cộng thêm 14 giây?', 'Find 100 − 28, divide by 20 for minutes, multiply by 60 for seconds, then add 14 s?'),
            explain: q('Nước cần tăng 100 − 28 = 72 °C, mất 72 : 20 = 3,6 phút = 3,6 × 60 = 216 giây. Cộng thêm 14 giây chờ đĩa bật: 216 + 14 = 230 giây.',
              'The water rises 100 − 28 = 72 °C, taking 72 / 20 = 3.6 min = 216 s. Adding 14 s for the disc to snap gives 216 + 14 = 230 s.')
          },
          {
            id: 'p8at-p5', type: 'order', kind: 'explain',
            prompt: q(
              'Con xếp đúng 5 chặng từ lúc nước bắt đầu sôi tới khi dòng điện trong ấm siêu tốc ngừng hẳn.',
              'Put the 5 stages in order from when water starts boiling to when electric current stops in the kettle.'
            ),
            figure: { svg: figP5, alt: q('Năm ô số trống 1, 2, 3, 4, 5 nối bằng mũi tên cho câu sắp xếp năm chặng.', 'Five empty numbered boxes 1 to 5 linked by arrows for ordering five stages.') },
            items: [
              { text: q('Nước sôi, bọt vỡ trên mặt nước', 'Water boils and bubbles burst at the surface') },
              { text: q('Hơi nước chui vào khe gần tay cầm', 'Steam enters the vent beside the handle') },
              { text: q('Hơi chạy xuống, làm đĩa nóng lên', 'Steam flows down and heats the metal disc') },
              { text: q('Đĩa bật cong ngược lại', 'The disc snaps curved the opposite way') },
              { text: q('Cần gạt nảy, hai tiếp điểm rời nhau', 'The lever pops and the two contacts part') }
            ],
            wrongFeedback: q('Chưa đúng trình tự. Con tìm xem chặng nào phải xảy ra rồi thì chặng kia mới bắt đầu được?', 'Not the right order yet. Which stage must happen before another can begin?'),
            hint: q('Thử lấy từng cặp thẻ mà hỏi: việc nào là nguyên nhân, việc nào là kết quả?', 'Take the cards in pairs and ask: which one is the cause and which is the result?'),
            explain: q('Nước sôi sinh hơi chui vào khe gần tay cầm, chạy xuống làm nóng đĩa hai lớp; đĩa bật cong ngược lại đẩy cần gạt nảy, tách hai tiếp điểm.',
              'Boiling water sends steam through the vent near the handle to heat the disc; the disc snaps the other way, popping the lever to part the contacts.')
          },
          mc('p8at-p6', 'real-world',
            q('Bảng bốn ấm giả sử: nhà có em nhỏ cần ấm tắt trong vòng 15 giây sau sôi và vỏ ngoài không quá 50 °C. Chọn ấm nào?',
              'Table of four supposed kettles: a home with a toddler needs shutoff within 15 s after boiling and shell at most 50 °C. Which kettle fits?'),
            [
              [q('Ấm A, vì tắt chỉ sau 5 giây, nhanh nhất trong cả bốn ấm thử nghiệm', 'Kettle A, clicking off in 5 s, the fastest shutoff of all four'),
                q('Ấm A tắt rất nhanh thật, nhưng vỏ ngoài nóng 85 °C có an toàn với mốc không quá 50 °C không?', 'Kettle A clicks off fast, yet does an 85 °C shell meet the 50 °C safety limit?')],
              [q('Ấm B, vì vỏ ngoài chỉ 45 °C, mát nhất trong cả bốn ấm thử nghiệm', 'Kettle B, with a 45 °C shell, the coolest outer wall of all four'),
                q('Ấm B vỏ mát thật, nhưng phải chờ 40 giây sau sôi có đạt mốc trong vòng 15 giây không?', 'Kettle B stays cool outside, yet does 40 s after boiling meet the 15 s limit?')],
              [q('Ấm C, vì tắt sau 12 giây và vỏ ngoài 48 °C, đạt cả hai yêu cầu', 'Kettle C, clicking off in 12 s with a 48 °C shell, meeting both limits'),
                q('Ấm C đạt cả hai điều kiện: 12 giây ≤ 15 giây và vỏ 48 °C ≤ 50 °C.', 'Kettle C passes both limits: 12 s ≤ 15 s and shell 48 °C ≤ 50 °C.'), true],
              [q('Ấm D, vì 25 giây và 70 °C đều nằm ở mức giữa trong bảng bốn ấm', 'Kettle D, with 25 s and 70 °C sitting near the middle of the table'),
                q('So 25 giây với 15 giây và 70 °C với 50 °C xem ấm D có đạt điều kiện nào không?', 'Compare 25 s with 15 s and 70 °C with 50 °C — does Kettle D meet either limit?')]
            ],
            q('Chỉ ấm C đạt cả hai điều kiện: tắt sau 12 giây (≤ 15 giây) và vỏ ngoài 48 °C (≤ 50 °C). Ấm A vỏ quá nóng (85 °C), ấm B tắt quá chậm (40 giây), ấm D trượt cả hai.',
              'Only Kettle C meets both targets: 12 s shutoff (≤ 15 s) and 48 °C shell (≤ 50 °C). A is too hot outside (85 °C), B clicks too late (40 s), and D fails both.'),
            { svg: figP6, alt: q('Bảng bốn ấm giả sử A, B, C, D: A 5 giây và 85 độ C; B 40 và 45; C 12 và 48; D 25 và 70.', 'Table of four supposed kettles: A 5 s, 85 C; B 40 s, 45 C; C 12 s, 48 C; D 25 s, 70 C.') })
        ]
      },

      apply: {
        intro: q(
          'Ba tình huống giả sử về ấm cũ đóng cặn trắng, phép thử lượng nước công bằng và câu hỏi của em nhỏ.',
          'Three supposed cases on a scaly old kettle, a fair water-volume test, and a younger sibling’s question.'
        ),
        questions: [
          mc('p8at-a1', 'real-world',
            q('Giả sử hai ấm cùng loại, cùng lượng nước, đậy kín nắp. Ấm sạch tắt ngay khi sôi; ấm dùng nước nhiều cặn 2 năm tắt rất chậm, miệng có cặn trắng. Nghi gì và kiểm sao?',
              'Suppose two identical kettles hold equal water with closed lids. The clean one clicks off fast; a 2-year scaly one with white crust clicks very late. Suspect and check?'),
            [
              [q('Nghi cặn làm hẹp khe hơi; nhờ người lớn rút điện, để ấm nguội hẳn rồi soi đèn so khe hơi hai ấm', 'Suspect scale narrowed the vent; have an adult unplug, cool fully, and shine a torch to check both'),
                q('Khe hơi bị cặn làm hẹp khiến hơi xuống đĩa ít và chậm; rút điện để nguội hẳn rồi soi đèn là cách kiểm an toàn.', 'Scale narrowing the vent slows steam to the disc; unplugging, cooling fully, and inspecting with a torch checks safely.'), true],
              [q('Nghi nước nhiều cặn thì lâu sôi; đổi nước hai ấm cho nhau rồi bấm giờ từ lúc cắm điện tới lúc sôi', 'Suspect scaly water boils slowly; swap the water and time each kettle from plugging in to boiling'),
                q('Ấm này sôi rồi mà vẫn chưa tắt. Vậy trễ ở đoạn trước hay sau lúc sôi?', 'This kettle has boiled and still is not off. Is the delay before or after boiling?')],
              [q('Nghi ổ điện bên ấm cũ yếu hơn; cho hai ấm đổi ổ cắm với nhau rồi xem ấm nào sôi trước', 'Suspect a weaker socket for the old kettle; swap the sockets and see which kettle boils first'),
                q('Ổ điện yếu thì nước lâu sôi. Còn sau khi đã sôi, thứ gì phải đi tới đĩa?', 'A weak socket makes water slow to boil. But after it boils, what has to reach the disc?')],
              [q('Nghi dây nung ấm cũ yếu dần sau hai năm; đo xem mỗi phút nước trong hai ấm nóng thêm mấy độ', 'Suspect the old heater has weakened; measure how many degrees each kettle gains per minute'),
                q('Dây nung yếu cũng chỉ làm nước lâu sôi. Quanh miệng ấm cũ có gì khác ấm sạch?', 'A weak heater also only delays boiling. What is different around the old kettle’s mouth?')]
            ],
            q('Cặn trắng bám lâu năm có thể làm hẹp khe hơi nên hơi nước xuống đĩa chậm hơn. Kiểm tra an toàn bằng cách nhờ người lớn rút phích cắm, đợi ấm nguội hẳn rồi soi đèn so khe hơi hai ấm.',
              'Years of white scale can narrow the steam vent, slowing steam to the disc. Have an adult unplug both kettles, let them cool completely, and use a torch to compare the vents.'),
            { svg: figA1, alt: q('Trái: ấm cũ có cặn trắng ở khe hơi. Phải: ấm sạch tắt ngay, kèm dấu hỏi nghi gì và kiểm sao.', 'Left: old kettle with white scale at vent. Right: clean kettle clicking off, asking what to suspect and check.') }),
          mc('p8at-a2', 'real-world',
            q('Giả sử kĩ sư muốn biết lượng nước nhiều hay ít có đổi thời gian từ lúc sôi tới lúc tắt không. Bày thử thế nào cho công bằng?',
              'Suppose an engineer tests if water volume changes shutoff time after boiling starts. How should they set up a fair test?'),
            [
              [q('Dùng hai ấm khác hãng, một ấm đổ đầy và một ấm đổ ít rồi bấm giờ từ lúc vừa cắm điện', 'Use two different kettle brands, one full and one low, timing from plug-in'),
                q('Đổi cả hãng ấm lẫn bấm giờ từ lúc cắm điện thì đâu còn đo riêng thời gian sau lúc sôi?', 'Changing kettle brands and timing from plug-in mixes heating time with shutoff delay.')],
              [q('Dùng cùng một ấm, lần đầu mở nắp đun ít nước, lần sau đậy nắp đun đầy nước rồi so kết quả', 'Use one kettle, boiling less water lid-open first and more water lid-closed next'),
                q('Đổi cả việc đóng mở nắp lẫn lượng nước thì sao biết sự khác nhau đến từ yếu tố nào?', 'Changing both lid state and water amount hides which factor caused any difference.')],
              [q('Chỉ đun đúng một lần ít nước và một lần nhiều nước liền nhau khi đĩa của lần đầu còn đang nóng', 'Run just one low and one full trial back-to-back while the disc is still warm'),
                q('Đĩa còn ấm từ lượt trước và chỉ thử một lần dễ gây sai lệch đáng kể cho phép đo.', 'A still-warm disc and a single trial per level easily skew the timing results.')],
              [q('Cùng ấm đã nguội, cùng ổ, đậy nắp, nước đầu cùng độ; chỉ đổi lượng nước, bấm từ sôi, lặp lại', 'Same cooled kettle, socket, lid, start temp; vary water only, time from boil'),
                q('Giữ mọi điều kiện khác như nhau, chỉ đổi lượng nước giữa hai vạch và lặp lại nhiều lần cho kết quả tin cậy.', 'Holding every other factor constant, varying only water volume between marks across repeats makes a fair test.'), true]
            ],
            q('Phép thử công bằng cần dùng cùng một ấm đã nguội như nhau, cùng ổ điện, đậy nắp như nhau, nước đầu cùng nhiệt độ; chỉ đổi lượng nước giữa hai vạch cho phép; bấm giờ từ lúc sôi và lặp nhiều lần.',
              'A fair test uses the same cooled kettle, same socket, closed lid, and same starting water temperature; varies only water volume between marks; times from boiling across several repeats.'),
            { svg: figA2, alt: q('Hai hình ấm siêu tốc trung tính lần 1 và lần 2, kèm dấu hỏi cách thử công bằng.', 'Two neutral kettle drawings for trial 1 and trial 2, asking how to run a fair test.') }),
          {
            id: 'p8at-a3', type: 'open', kind: 'explain',
            prompt: q(
              'Em nhỏ hỏi: "Ấm siêu tốc có mắt không mà biết nước đã sôi?" Con giải thích cho em thế nào?',
              'A younger sibling asks: "Does the electric kettle have eyes to see when water boils?" How do you explain?'
            ),
            figure: { svg: figA3, alt: q('Khung trung tính ghi câu hỏi Ấm có mắt không mà biết nước đã sôi kèm dấu hỏi.', 'Neutral frame quoting Does a kettle have eyes to know water boiled, with a question mark.') },
            points: [
              q('Ấm không có mắt; khi nước sôi, rất nhiều hơi nóng chạy qua ống nhỏ tới một đĩa kim loại.', 'No eyes: boiling sends lots of hot steam down a small tube to a metal disc.'),
              q('Đĩa ghép hai lớp kim loại nở vì nhiệt khác nhau nên nóng lên thì tự bật cong "tạch".', 'The disc has two metal layers expanding unequally, so heat makes it snap with a click.'),
              q('Đĩa bật đẩy cần gạt nảy lên, tách tiếp điểm làm ngắt dòng điện.', 'The snapping disc pushes the lever up, parting contacts to stop the electricity.')
            ],
            model: q(
              'Ấm không có mắt đâu em. Khi nước sôi, hơi nóng tràn qua khe nhỏ ở trên, chạy theo ống trong tay cầm xuống một đĩa hai lớp kim loại. Hai lớp nở vì nhiệt khác nhau nên nóng lên là đĩa bật cái "tạch", đẩy cần gạt nảy lên để ngắt điện.',
              'The kettle has no eyes. When water boils, hot steam goes through a top vent down a handle tube to a two-layer metal disc. Because the two layers expand differently when heated, the disc snaps with a click and pops the lever to cut power.'
            ),
            explain: q('Giải thích đúng cần nêu ba mắt xích: hơi nước sôi đi qua ống tới đĩa hai lớp kim loại, hai lớp nở vì nhiệt khác nhau làm đĩa bật "tạch", và đĩa đẩy cần gạt tách tiếp điểm ngắt điện.',
              'A clear answer links three steps: boiling steam travels to a two-layer metal disc, unequal thermal expansion snaps it with a click, and it pops the lever to cut power.')
          }
        ],
        mission: q(
          'Nhiệm vụ ở nhà (không dùng ấm và nước sôi): cắt một dải giấy và một dải giấy bạc bằng nhau dán chồng lên nhau, đặt gần cốc nước ấm do người lớn rót hoặc ngoài nắng xem dải cong về phía nào; ấn thử nắp hũ kim loại sạch xem nó bật "tạch"; vẽ đường đi của hơi trong ấm rồi viết 2 câu.',
          'At-home task (no kettle or boiling water): glue an equal paper strip and foil strip together, place near a warm cup poured by an adult or in sunlight to see which way it bends; press a clean metal jar lid to feel its click; sketch the steam path inside a kettle and write 2 sentences.'
        )
      },

      review: {
        cards: [
          { id: 'p8at-r1', front: q('Hơi nước sôi đi theo đường nào để tới bộ phận tự ngắt trong nhiều ấm siêu tốc?', 'What path does boiling steam follow to reach the shutoff part in many electric kettles?'),
            back: q('Hơi bốc lên trên mặt nước, chui vào khe hơi nhỏ ở phía trên sát tay cầm rồi chạy dọc ống hơi trong tay cầm xuống cuối ống.', 'Steam rises from the boiling surface, enters a small top vent by the handle, and travels down a tube inside the handle.') },
          { id: 'p8at-r2', front: q('Vì sao đĩa hai lớp kim loại lại bật cái "tạch" gọn khi gặp hơi nước sôi?', 'Why does the two-layer metal disc snap with a sharp click in boiling steam?'),
            back: q('Hai lớp kim loại nở vì nhiệt khác nhau nên đĩa muốn cong; vì được làm hơi khum sẵn nên đủ nóng nó bật nhanh sang phía ngược lại.', 'Its two bonded metal layers expand differently when heated; pre-curved like a jar lid, it snaps swiftly to the opposite side.') },
          { id: 'p8at-r3', front: q('Cú bật của đĩa kim loại ngắt dòng điện trong ấm siêu tốc bằng cách nào?', 'How does the snapping metal disc cut off electric current in the kettle?'),
            back: q('Đĩa bật đẩy cần gạt nảy lên, tách rời hai tiếp điểm điện làm mạch điện hở nên dòng điện ngừng ngay.', 'The snapping disc pushes the lever up, parting two electrical contacts to open the circuit and stop current.') },
          { id: 'p8at-r4', front: q('Vì sao nhiều ấm siêu tốc có tới hai đĩa kim loại nằm ở hai vị trí khác nhau?', 'Why do many electric kettles have two metal discs in two different places?'),
            back: q('Đĩa thứ nhất ở cuối ống hơi ngoài nước để tắt khi nước sôi; đĩa thứ hai áp sát đáy ấm để ngắt điện khi ấm cạn nước.', 'One sits outside the water at the steam tube end for boiling shutoff; a second presses against the base to stop dry boiling.') },
          { id: 'p8at-r5', front: q('Cần giữ những quy tắc an toàn nào quanh ấm siêu tốc ở nhà?', 'What safety rules matter around an electric kettle at home?'),
            back: q('Trẻ không tự đun, không mở nắp lúc nước đang sôi, không giữ hay dán cần gạt, không tháo ấm và luôn đổ nước giữa hai vạch.', 'Never boil alone, never open the lid while boiling, never hold or tape the lever, never open the kettle, and fill between marks.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

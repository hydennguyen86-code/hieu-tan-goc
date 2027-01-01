/* Widget: b8-drongo/lab — Phòng thử hai trò đoán trước:
 * 1. "Hôm nay phải đuổi mấy lần?" (6 ca × 3 lựa chọn, đúng 4/6 ngay lần đầu).
 * 2. "Phần nào đang làm việc?" (6 ca × 3 lựa chọn, đúng 4/6 ngay lần đầu).
 * Số liệu đôi chèo bẻo mẫu (đang ấp trứng, đuổi chim lớn 6 lần mỗi ngày) là giả sử phục vụ luyện tập.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, NEED = 4;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|m|lần|ngày|tuần|tháng|phút|lượt|con|ô|cọc|câu|chai|cuốn|ruộng|tổ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|m|times?|days?|weeks?|months?|min|minutes?|rounds?|birds?|plots?|posts?|cases?|bottles?|notebooks?|fields?|nests?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  var INK = '#0f172a', BLACK = '#111827', BLUE = '#1d4ed8', GREEN = '#15803d',
    FIELD = '#bbf7d0', FIELDBD = '#22c55e', BROWN = '#92400e', NEST = '#d6a97a',
    KITE = '#78350f', RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b',
    LINE = '#334155', CARD = '#f8fafc';

  function path(d, stroke, sw, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, ht, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht + '" rx="' + (rx || 0) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') +
      (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }

  /* Chèo bẻo: chim nhỏ ĐEN, đuôi dài chẻ đôi như cái kéo */
  function drongo(cx, cy, dir) {
    var d = dir || 1;
    return path('M' + (cx - 10 * d) + ',' + cy + ' Q' + cx + ',' + (cy - 9) + ' ' + (cx + 12 * d) + ',' + (cy - 2) +
      ' Q' + cx + ',' + (cy + 8) + ' ' + (cx - 10 * d) + ',' + cy + ' Z', BLACK, 1.6, BLACK) +
      /* cánh */
      path('M' + (cx - 2 * d) + ',' + (cy - 3) + ' L' + (cx - 12 * d) + ',' + (cy - 15) + ' L' + (cx + 5 * d) + ',' + (cy - 4) + ' Z', BLACK, 1.4, '#1f2937') +
      /* đuôi chẻ đôi */
      path('M' + (cx - 9 * d) + ',' + (cy + 1) + ' L' + (cx - 26 * d) + ',' + (cy - 5) +
        ' M' + (cx - 9 * d) + ',' + (cy + 2) + ' L' + (cx - 26 * d) + ',' + (cy + 9), BLACK, 2.4) +
      /* mỏ nhỏ */
      path('M' + (cx + 11 * d) + ',' + (cy - 2) + ' L' + (cx + 17 * d) + ',' + cy, BLACK, 2);
  }

  /* Diều hâu: chim lớn NÂU, cánh dang rộng, đuôi ngắn */
  function kite(cx, cy) {
    return path('M' + (cx - 34) + ',' + (cy - 14) + ' Q' + (cx - 12) + ',' + (cy - 22) + ' ' + cx + ',' + (cy - 4) +
      ' Q' + (cx + 12) + ',' + (cy - 22) + ' ' + (cx + 34) + ',' + (cy - 14) +
      ' Q' + (cx + 16) + ',' + (cy + 6) + ' ' + cx + ',' + (cy + 8) +
      ' Q' + (cx - 16) + ',' + (cy + 6) + ' ' + (cx - 34) + ',' + (cy - 14) + ' Z', '#451a03', 1.8, KITE) +
      path('M' + (cx - 7) + ',' + (cy + 7) + ' L' + (cx - 11) + ',' + (cy + 16) + ' H' + (cx + 11) + ' L' + (cx + 7) + ',' + (cy + 7) + ' Z', '#451a03', 1.5, '#92400e');
  }

  /* Tổ chim: cái chén nâu nhạt trên chạc cây */
  function nestCup(cx, cy, withEggs) {
    var s = path('M' + (cx - 24) + ',' + (cy + 18) + ' L' + cx + ',' + (cy + 8) + ' L' + (cx + 24) + ',' + (cy + 16), BROWN, 3.2) +
      path('M' + (cx - 18) + ',' + (cy - 2) + ' Q' + cx + ',' + (cy + 18) + ' ' + (cx + 18) + ',' + (cy - 2) + ' Z', BROWN, 1.8, NEST);
    if (withEggs) s += dot(cx - 5, cy - 3, 3.5, '#fef9c3', BROWN, 1) + dot(cx + 5, cy - 3, 3.5, '#fef9c3', BROWN, 1);
    return s;
  }

  /* Cọc đậu hình chữ T màu nâu */
  function perchPost(cx, botY, h) {
    return path('M' + cx + ',' + botY + ' V' + (botY - h) + ' M' + (cx - 14) + ',' + (botY - h) + ' H' + (cx + 14), BROWN, 3);
  }

  /* Dây điện ngang màu xám */
  function wire(x1, x2, y) {
    return path('M' + x1 + ',' + y + ' H' + x2, SLATE, 2.2);
  }

  /* Cào cào nhỏ xanh lá */
  function hopper(cx, cy) {
    return path('M' + (cx - 8) + ',' + cy + ' Q' + cx + ',' + (cy - 6) + ' ' + (cx + 8) + ',' + cy +
      ' Q' + cx + ',' + (cy + 5) + ' ' + (cx - 8) + ',' + cy + ' Z', GREEN, 1.4, '#4ade80') +
      path('M' + (cx - 3) + ',' + (cy + 2) + ' L' + (cx - 7) + ',' + (cy + 8) + ' M' + (cx + 3) + ',' + (cy + 2) + ' L' + (cx + 7) + ',' + (cy + 8), GREEN, 1.4);
  }

  /* Ruộng lúa xanh lá nhạt */
  function riceStrip(x, y, w, h) {
    return rect(x, y, w, h, FIELD, FIELDBD, 1.8, 6);
  }

  function beforeInner(scene, capVi, capEn) {
    return '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 218, 152, CARD, LINE, 2, 10) + scene +
      rect(246, 30, 138, 120, CARD, SLATE, 2, 12, ' stroke-dasharray="6 4"') +
      same(315, 104, '?', RED, 40) +
      lab(200, 196, capVi, capEn, BLUE);
  }

  function afterGame1Inner(scene, numVi, numEn, resColor, capVi, capEn) {
    return '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 218, 152, CARD, LINE, 2, 10) + scene +
      '<g class="found">' +
      rect(246, 30, 138, 120, '#ffffff', resColor, 2.4, 12) +
      lab(315, 84, numVi, numEn, resColor, 22) +
      lab(200, 196, capVi, capEn, resColor) +
      '</g>';
  }

  function afterGame2Inner(scene, letter, resColor, capVi, capEn) {
    return '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' +
      rect(14, 14, 218, 152, CARD, LINE, 2, 10) + scene +
      '<g class="found">' +
      rect(246, 30, 138, 120, '#ffffff', resColor, 2.4, 12) +
      same(315, 104, letter, resColor, 40) +
      lab(200, 196, capVi, capEn, resColor) +
      '</g>';
  }

  /* 6 cảnh trò 1: đổi 1 thứ so với đôi chèo bẻo mẫu đang ấp trứng, đuổi 6 lần/ngày */
  var g1Scenes = [
    /* 1. Sơn lại cổng chào đầu xóm */
    rect(46, 56, 16, 92, '#f97316', '#9a3412', 1.8, 2) +
      rect(146, 56, 16, 92, '#f97316', '#9a3412', 1.8, 2) +
      rect(40, 44, 128, 16, '#fb923c', '#9a3412', 1.8, 3) +
      drongo(194, 42, -1),
    /* 2. Mùa không có tổ */
    wire(26, 220, 96) + drongo(96, 86, 1) + drongo(156, 86, -1) +
      riceStrip(26, 126, 194, 30),
    /* 3. Mưa lớn cả ngày, chim lớn ít bay */
    path('M48,50 Q62,32 82,42 Q98,28 118,40 Q138,34 150,50 Q162,62 146,66 H54 Q38,64 48,50 Z', SLATE, 1.8, '#cbd5e1') +
      path('M64,76 L58,96 M92,76 L86,96 M120,76 L114,96 M146,76 L140,96', BLUE, 2.2) +
      nestCup(110, 132, true),
    /* 4. Có thêm bầy quạ kéo tới xóm */
    kite(82, 52) + kite(156, 62) + nestCup(116, 132, true) + drongo(64, 108, 1),
    /* 5. Trứng vừa nở, chim non kêu đòi ăn */
    nestCup(114, 114, false) +
      dot(104, 104, 6, '#334155', BLACK, 1.4) + dot(124, 104, 6, '#334155', BLACK, 1.4) +
      path('M102,98 L106,92 M122,98 L126,92', AMBER, 2) +
      drongo(64, 66, 1) + drongo(168, 66, -1),
    /* 6. Đổi biển tên đường ngoài lộ */
    path('M104,150 V56', SLATE, 3.2) +
      rect(64, 42, 80, 28, '#2563eb', BLUE, 1.8, 4) +
      path('M76,56 H132', '#ffffff', 2.4) +
      drongo(186, 86, -1)
  ];

  /* 6 cảnh trò 2: A cánh và đuôi, B cái mỏ, C đôi mắt */
  var g2Scenes = [
    /* 1. Bẻ lái gấp khi đang đuổi */
    drongo(128, 86, 1) +
      path('M56,122 Q86,62 114,82', BLUE, 2.6) +
      path('M106,74 L114,82 L104,88', BLUE, 2.4),
    /* 2. Thấy cào cào bay lên từ xa */
    wire(24, 120, 60) + drongo(72, 50, 1) +
      path('M94,54 L164,108', AMBER, 2, 'none') +
      hopper(178, 116) + riceStrip(24, 134, 196, 22),
    /* 3. Nhận ra diều hâu từ sớm */
    wire(24, 110, 116) + drongo(68, 106, 1) +
      path('M90,98 L152,58', RED, 2) +
      kite(176, 48),
    /* 4. Kẹp chặt con cào cào */
    drongo(104, 86, 1) + hopper(132, 86),
    /* 5. Cài từng que nhỏ làm tổ */
    nestCup(134, 114, false) + drongo(84, 96, 1) +
      path('M98,98 L122,108', BROWN, 2.6),
    /* 6. Vòng ra phía sau lưng chim lớn */
    kite(154, 98) + drongo(82, 58, 1) +
      path('M48,110 Q56,48 82,58', RED, 2.4)
  ];

  var OPTS_G1 = [
    q('Ít hơn 6 lần', 'Fewer than 6 times'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 6 lần', 'More than 6 times')
  ];
  var OPTS_G2 = [
    q('A · Cánh và đuôi', 'A · Wings and tail'),
    q('B · Cái mỏ', 'B · The beak'),
    q('C · Đôi mắt', 'C · The eyes')
  ];

  var GAMES = [
    {
      id: 'chases',
      name: q('Hôm nay phải đuổi mấy lần?', 'How many chases today?'),
      rule: q('Mọi ca đều giả sử, đổi một thứ so với đôi chèo bẻo mẫu đang ấp trứng, đuổi chim lớn 6 lần mỗi ngày.',
        'All cases are supposed, changing one thing from a nesting pair chasing large birds 6 times a day.'),
      task: 'b8vt-t1',
      opts: OPTS_G1,
      cases: [
        {
          id: 'k1', answer: 1,
          ask: q('Đôi chèo bẻo mẫu đang ấp trứng, đuổi 6 lần mỗi ngày. Người ta sơn lại cổng chào đầu xóm: hôm nay đuổi mấy lần?',
            'Model pair is brooding and chases 6 times a day. People repaint the village gate: how many chases today?'),
          before: beforeInner(g1Scenes[0], 'sơn lại cổng chào', 'repaint village gate'),
          after: afterGame1Inner(g1Scenes[0], '~6 lần', '~6 times', BLUE, 'gần như vẫn thế', 'about the same'),
          why: q('Giả sử vẫn cỡ 6 lần: màu sơn cổng chào không đổi số chim săn mồi tới gần tổ.',
            'Supposed ~6 times: painting the gate does not change how many predators approach.')
        },
        {
          id: 'k2', answer: 0,
          ask: q('Đôi chèo bẻo mẫu đang ấp trứng, đuổi 6 lần mỗi ngày. Qua mùa không có tổ: hôm nay đuổi mấy lần?',
            'Model pair is brooding and chases 6 times a day. Outside nesting season with no nest: how many chases?'),
          before: beforeInner(g1Scenes[1], 'mùa không có tổ', 'outside nesting season'),
          after: afterGame1Inner(g1Scenes[1], '~1 lần', '~1 time', GREEN, 'đuổi ít hơn hẳn', 'far fewer chases'),
          why: q('Giả sử chỉ cỡ 1 lần: không có trứng và chim non cần giữ nên chèo bẻo ít đuổi hơn.',
            'Supposed ~1 time: with no eggs or chicks to guard, drongos chase much less.')
        },
        {
          id: 'k3', answer: 0,
          ask: q('Đôi chèo bẻo mẫu đang ấp trứng, đuổi 6 lần mỗi ngày. Mưa lớn cả ngày, chim lớn ít bay: hôm nay đuổi mấy lần?',
            'Model pair is brooding and chases 6 times a day. Heavy rain all day keeps big birds away: how many chases?'),
          before: beforeInner(g1Scenes[2], 'mưa lớn cả ngày', 'heavy rain all day'),
          after: afterGame1Inner(g1Scenes[2], '~2 lần', '~2 times', GREEN, 'đuổi ít hơn mẫu', 'fewer than model'),
          why: q('Giả sử chỉ cỡ 2 lần: chim lớn ít bay qua khu tổ nên chèo bẻo ít phải lao ra.',
            'Supposed ~2 times: fewer large birds fly past in heavy rain, so fewer chases happen.')
        },
        {
          id: 'k4', answer: 2,
          ask: q('Đôi chèo bẻo mẫu đang ấp trứng, đuổi 6 lần mỗi ngày. Có thêm bầy quạ kéo tới xóm: hôm nay đuổi mấy lần?',
            'Model pair is brooding and chases 6 times a day. A flock of crows moves into the hamlet: how many chases?'),
          before: beforeInner(g1Scenes[3], 'bầy quạ kéo tới', 'flock of crows arrives'),
          after: afterGame1Inner(g1Scenes[3], '~11 lần', '~11 times', RED, 'đuổi nhiều hơn mẫu', 'more than model'),
          why: q('Giả sử lên cỡ 11 lần: nhiều quạ lảng vảng gần tổ hơn nên chèo bẻo phải đuổi liên tục.',
            'Supposed ~11 times: more crows nearing the nest force far more chases.')
        },
        {
          id: 'k5', answer: 2,
          ask: q('Đôi chèo bẻo mẫu đang ấp trứng, đuổi 6 lần mỗi ngày. Trứng vừa nở, chim non kêu đòi ăn suốt ngày: hôm nay đuổi mấy lần?',
            'Model pair is brooding and chases 6 times a day. Eggs just hatched and chicks beg loudly all day: how many chases?'),
          before: beforeInner(g1Scenes[4], 'chim non vừa nở', 'chicks just hatched'),
          after: afterGame1Inner(g1Scenes[4], '~10 lần', '~10 times', RED, 'giữ tổ gắt hơn', 'guards even harder'),
          why: q('Giả sử lên cỡ 10 lần: tiếng chim non dễ kéo kẻ săn mồi tới nên bố mẹ càng đuổi dữ.',
            'Supposed ~10 times: begging chicks attract predators, making parents guard even harder.')
        },
        {
          id: 'k6', answer: 1,
          ask: q('Đôi chèo bẻo mẫu đang ấp trứng, đuổi 6 lần mỗi ngày. Người ta đổi biển tên đường ngoài lộ: hôm nay đuổi mấy lần?',
            'Model pair is brooding and chases 6 times a day. Workers swap a street sign on the road: how many chases?'),
          before: beforeInner(g1Scenes[5], 'đổi biển tên đường', 'new street sign'),
          after: afterGame1Inner(g1Scenes[5], '~6 lần', '~6 times', BLUE, 'gần như vẫn thế', 'about the same'),
          why: q('Giả sử vẫn cỡ 6 lần: đổi biển tên đường không tác động tới kẻ săn mồi quanh tổ.',
            'Supposed ~6 times: swapping a road sign does not affect predators near the nest.')
        }
      ]
    },
    {
      id: 'parts',
      name: q('Phần nào đang làm việc?', 'Which body part is at work?'),
      rule: q('Đọc từng hành động của chèo bẻo rồi chọn đúng bộ phận A, B hoặc C đảm nhiệm.',
        'Read each action of the drongo and choose body part A, B, or C.'),
      task: 'b8vt-t2',
      opts: OPTS_G2,
      cases: [
        {
          id: 'b1', answer: 0,
          ask: q('Bộ phận nào giúp chèo bẻo bẻ lái thật gấp trên không khi đang đuổi chim lớn?',
            'Which part lets the drongo make tight turns in mid-air during a chase?'),
          before: beforeInner(g2Scenes[0], 'bẻ lái gấp trên không', 'tight turns in flight'),
          after: afterGame2Inner(g2Scenes[0], 'A', RED, 'A · Cánh và đuôi', 'A · Wings and tail'),
          why: q('Cánh linh hoạt và đuôi dài chẻ đôi giúp chèo bẻo bẻ lái rất gấp.',
            'Agile wings and the long forked tail power sharp mid-air turns.')
        },
        {
          id: 'b2', answer: 2,
          ask: q('Bộ phận nào giúp chèo bẻo thấy con cào cào vừa bay lên từ xa trên ruộng lúa?',
            'Which part lets the drongo spot a grasshopper leaping up far across the field?'),
          before: beforeInner(g2Scenes[1], 'thấy cào cào từ xa', 'spots prey from afar'),
          after: afterGame2Inner(g2Scenes[1], 'C', BLUE, 'C · Đôi mắt', 'C · The eyes'),
          why: q('Đôi mắt tinh giúp chèo bẻo phát hiện côn trùng chuyển động từ trên cao.',
            'Sharp eyes spot moving insects from a high perch.')
        },
        {
          id: 'b3', answer: 2,
          ask: q('Bộ phận nào giúp chèo bẻo nhận ra diều hâu đang lượn tới từ sớm?',
            'Which part lets the drongo recognize an approaching kite early?'),
          before: beforeInner(g2Scenes[2], 'nhận ra diều hâu sớm', 'spots the kite early'),
          after: afterGame2Inner(g2Scenes[2], 'C', BLUE, 'C · Đôi mắt', 'C · The eyes'),
          why: q('Đôi mắt quan sát bầu trời giúp chèo bẻo phát hiện chim săn mồi từ xa.',
            'Watchful eyes scan the sky and spot predators early.')
        },
        {
          id: 'b4', answer: 1,
          ask: q('Bộ phận nào kẹp chặt con cào cào khi chèo bẻo vừa bắt được trên không?',
            'Which part grips the grasshopper tightly once caught in mid-air?'),
          before: beforeInner(g2Scenes[3], 'kẹp chặt cào cào', 'grips the grasshopper'),
          after: afterGame2Inner(g2Scenes[3], 'B', GREEN, 'B · Cái mỏ', 'B · The beak'),
          why: q('Cái mỏ giúp chèo bẻo kẹp gọn côn trùng ngay khi lao tới.',
            'The beak snaps shut to hold the insect tightly.')
        },
        {
          id: 'b5', answer: 1,
          ask: q('Bộ phận nào gắp và cài từng que nhỏ lên chạc cây để kết thành tổ?',
            'Which part picks up and weaves tiny twigs on a branch fork to build the nest?'),
          before: beforeInner(g2Scenes[4], 'cài que nhỏ làm tổ', 'weaves twigs for nest'),
          after: afterGame2Inner(g2Scenes[4], 'B', GREEN, 'B · Cái mỏ', 'B · The beak'),
          why: q('Chèo bẻo dùng cái mỏ gắp và đan từng sợi rễ, que mảnh làm tổ.',
            'The drongo uses its beak to carry and weave twigs into a cup nest.')
        },
        {
          id: 'b6', answer: 0,
          ask: q('Bộ phận nào giúp chèo bẻo vòng nhanh ra phía sau lưng và phía trên chim lớn?',
            'Which part lets the drongo loop swiftly behind and above a larger bird?'),
          before: beforeInner(g2Scenes[5], 'vòng ra sau chim lớn', 'loops behind big bird'),
          after: afterGame2Inner(g2Scenes[5], 'A', RED, 'A · Cánh và đuôi', 'A · Wings and tail'),
          why: q('Cánh và đuôi chẻ đôi giúp chèo bẻo đảo hướng vòng ra phía sau chim lớn.',
            'Wings and forked tail let the drongo swing behind a bigger bird.')
        }
      ]
    }
  ];

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-drongo-w', '.b8vt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8vt .wk-seg{flex-wrap:wrap}.b8vt .wk-seg button{min-height:46px;min-width:48px}.b8vt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8vt'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 236, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: GAMES[st.game].opts[i] };
      },
      function (i) {
        var g = st.game, c = now();
        if (st.shown[g]) { st.shown[g].late = true; return; }
        var right = i === c.answer;
        st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
        if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
      }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Khớp rồi. ', 'Match. ') : q('Chưa khớp. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      var c = now();
      pic.setAttribute('viewBox', '0 0 400 236');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = st.shown[st.game] ? c.after : c.before;
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot,
      drongo: drongo, kite: kite, nestCup: nestCup,
      perchPost: perchPost, wire: wire, hopper: hopper, riceStrip: riceStrip
    }
  };
  KL.registerWidget('b8-drongo/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Interactive widget for b8-sea-urchin: two predict-first games (reef algae shifts & field clues).
 * Every Game 1 case is an assumed model reef; Game 2 shows real underwater field clues. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d',
    ALGAE = '#22c55e', CORAL = '#fb923c', CORAL_DARK = '#ea580c',
    ROCK = '#cbd5e1', ROCK_DARK = '#64748b', URCHIN = '#1e1b4b', URCHIN_BODY = '#312e81',
    LINE = '#334155', SEA = '#e0f2fe', SURF = '#0284c7', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|m²|m|cm|km|năm|tuần|đêm|câu|lượt|ô|khe|con)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|kg|%|m²|m|cm|km|years?|weeks?|nights?|cases?|turns?|squares?|crevices?|urchins?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.6"' : '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    return KL.svg.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return KL.svg.arrow(x1, y1, x2, y2, c || SURF, w || 4); }

  /* Flattened dark purple-black sea urchin with long spines, mouth at bottom against rock, NO eyes/face */
  function urchin(cx, cy, r) {
    var s = '';
    var angles = [-165, -140, -115, -90, -65, -40, -15];
    for (var i = 0; i < angles.length; i++) {
      var a = angles[i] * Math.PI / 180;
      var x2 = cx + Math.cos(a) * (r * 2.1);
      var y2 = cy + Math.sin(a) * (r * 2.0);
      s += path('M' + r1(cx) + ',' + r1(cy) + ' L' + r1(x2) + ',' + r1(y2), URCHIN, 2.2);
    }
    s += ellipse(cx, cy - r * 0.25, r, r * 0.65, URCHIN_BODY, URCHIN, 1.6);
    return s;
  }
  function algaeTuft(x, y, count, h) {
    var s = '';
    for (var i = 0; i < count; i++) {
      var bx = x + (i - (count - 1) / 2) * 8;
      s += path('M' + r1(bx) + ',' + r1(y) + ' Q' + r1(bx - 5) + ',' + r1(y - h * 0.5) + ' ' + r1(bx + 3) + ',' + r1(y - h), ALGAE, 3.2, ' stroke-linecap="round"');
    }
    return s;
  }
  function coral(cx, baseY, h) {
    return path('M' + r1(cx) + ',' + r1(baseY) + ' V' + r1(baseY - h * 0.5) +
      ' M' + r1(cx) + ',' + r1(baseY - h * 0.35) + ' L' + r1(cx - h * 0.35) + ',' + r1(baseY - h * 0.85) +
      ' M' + r1(cx) + ',' + r1(baseY - h * 0.45) + ' L' + r1(cx + h * 0.32) + ',' + r1(baseY - h * 0.9) +
      ' M' + r1(cx - h * 0.16) + ',' + r1(baseY - h * 0.6) + ' L' + r1(cx - h * 0.06) + ',' + r1(baseY - h),
      CORAL, 4.5, ' stroke-linecap="round"');
  }
  function fish(cx, cy, r, col) {
    return ellipse(cx, cy, r * 1.4, r * 0.72, col || '#38bdf8', BLUE, 1.5) +
      '<polygon points="' + r1(cx - r * 1.3) + ',' + r1(cy) + ' ' + r1(cx - r * 2.1) + ',' + r1(cy - r * 0.65) + ' ' + r1(cx - r * 2.1) + ',' + r1(cy + r * 0.65) + '" fill="' + (col || '#38bdf8') + '" stroke="' + BLUE + '" stroke-width="1.3"/>';
  }
  function seabed(x, y, w) {
    return rect(x, y, w, 24, ROCK, ROCK_DARK, 1.8, 6);
  }

  function resBox(ans) {
    var s = '<g class="found">' + rect(226, 26, 152, 134, '#f8fafc', SURF, 2.2, 10) +
      seabed(240, 126, 124);
    if (ans === 0) {
      s += coral(276, 126, 36) + coral(330, 126, 32) + algaeTuft(304, 126, 2, 14) +
        lab(302, 54, 'rong ít đi', 'less algae', GREEN);
    } else if (ans === 1) {
      s += coral(270, 126, 32) + algaeTuft(304, 126, 4, 24) + urchin(342, 124, 10) +
        lab(302, 50, 'gần như cũ', 'about same', BLUE);
    } else {
      s += algaeTuft(266, 126, 5, 32) + algaeTuft(304, 126, 6, 36) + algaeTuft(340, 126, 5, 30) +
        lab(302, 50, 'rong dày', 'more algae', RED);
    }
    return s + '</g>';
  }

  function drawG1(i, done) {
    var left = rect(22, 26, 158, 134, SEA, ROCK_DARK, 2, 10) + seabed(36, 126, 130);
    if (i === 0) {
      left += fish(76, 68, 11) + fish(126, 58, 11) + fish(116, 94, 11) + coral(68, 126, 24) + algaeTuft(136, 126, 3, 20);
    } else if (i === 1) {
      left += algaeTuft(70, 126, 4, 24) + algaeTuft(126, 126, 4, 24) +
        ellipse(100, 122, 12, 7, '#e2e8f0', ROCK_DARK, 1.6) + path('M88,108 L112,132 M112,108 L88,132', RED, 2.5);
    } else if (i === 2) {
      left += path('M58,40 L52,58 M88,40 L82,58 M118,40 L112,58 M146,40 L140,58', SURF, 2.4) +
        dot(74, 78, 5, AMBER) + dot(104, 82, 5, AMBER) + dot(134, 74, 5, AMBER) +
        algaeTuft(96, 126, 4, 24);
    } else if (i === 3) {
      left += rect(82, 42, 38, 22, '#facc15', AMBER, 2, 6) + path('M101,64 V126', ROCK_DARK, 2, ' stroke-dasharray="5 4"') +
        coral(68, 126, 24) + urchin(138, 124, 9);
    } else if (i === 4) {
      left += rect(62, 44, 78, 34, '#ffffff', BLUE, 2.2, 6) + path('M101,78 V126', LINE, 3) +
        coral(64, 126, 24) + urchin(140, 124, 9);
    } else {
      left += rect(46, 98, 42, 28, '#94a3b8', LINE, 1.8, 6) + rect(96, 102, 42, 24, '#94a3b8', LINE, 1.8, 6) +
        urchin(68, 124, 8) + urchin(118, 124, 8) + urchin(148, 124, 7);
    }
    var right = done ? resBox(GAMES[0].cases[i].answer) :
      rect(226, 26, 152, 134, '#ffffff', ROCK_DARK, 2, 10, ' stroke-dasharray="6 4"') + same(302, 104, '?', RED, 38);
    var foot = [
      lab(200, 198, 'cá ăn rong đông lên', 'more algae-eating fish', BLUE),
      lab(200, 198, 'cầu gai chết gần hết', 'urchins die off', RED),
      lab(200, 198, 'phân bón chảy ra rạn', 'fertiliser runoff', AMBER),
      lab(200, 198, 'sơn lại phao neo', 'repainted buoy', INK),
      lab(200, 198, 'thay bảng tên mới', 'new reserve sign', INK),
      lab(200, 198, 'xếp thêm khe đá', 'more rock crevices', GREEN)
    ][i];
    return '<rect width="400" height="240" rx="16" fill="#f1f5f9"/>' + left + go(186, 94, 218, 94, SURF, 4) + right + foot;
  }

  function drawG2(i, done) {
    var s = '<rect width="400" height="240" rx="16" fill="#f1f5f9"/>' +
      rect(24, 24, 352, 138, SEA, ROCK_DARK, 2, 10) + seabed(44, 126, 312);
    if (i === 0) {
      var sx = [120, 196, 272];
      for (var k = 0; k < sx.length; k++) {
        var cx = sx[k], cy = 138;
        s += path('M' + cx + ',' + (cy - 7) + ' L' + cx + ',' + (cy + 7) + ' M' + (cx - 6) + ',' + (cy - 4) + ' L' + (cx + 6) + ',' + (cy + 4) + ' M' + (cx - 6) + ',' + (cy + 4) + ' L' + (cx + 6) + ',' + (cy - 4), INK, 2);
      }
      s += urchin(316, 124, 10) + algaeTuft(84, 126, 3, 24);
    } else if (i === 1) {
      s += rect(44, 126, 312, 24, '#fef3c7', AMBER, 1.8, 6) +
        ellipse(196, 118, 22, 13, '#ffffff', ROCK_DARK, 2.2) + dot(196, 118, 4, ROCK_DARK) +
        path('M130,136 L146,134 M246,138 L264,135', URCHIN, 1.8);
    } else if (i === 2) {
      s += path('M200,52 V150', LINE, 3, ' stroke-dasharray="6 4"') +
        urchin(112, 124, 12) + urchin(156, 124, 11) + algaeTuft(82, 126, 2, 14) +
        algaeTuft(236, 126, 5, 42) + algaeTuft(276, 126, 5, 46) + algaeTuft(316, 126, 5, 40);
    } else if (i === 3) {
      s += rect(220, 62, 120, 64, '#94a3b8', LINE, 2, 8) +
        rect(220, 86, 48, 38, '#1e293b', LINE, 1.6, 4) +
        path('M224,96 L192,86 M224,104 L188,104 M224,112 L194,120', URCHIN, 2.4) +
        '<polygon points="78,96 184,78 184,124 78,108" fill="#fef08a" opacity="0.6"/>' +
        rect(54, 92, 26, 20, LINE, INK, 1.6, 4);
    } else if (i === 4) {
      s += algaeTuft(76, 126, 4, 34) + algaeTuft(324, 126, 4, 34) +
        dot(162, 122, 6, CORAL, CORAL_DARK) + dot(200, 122, 7, CORAL, CORAL_DARK) + dot(238, 122, 6, CORAL, CORAL_DARK);
    } else {
      s += urchin(92, 124, 11) + urchin(138, 124, 12) + urchin(186, 124, 11) +
        urchin(234, 124, 12) + urchin(282, 124, 11) + urchin(322, 124, 10) +
        path('M112,138 H292', '#f8fafc', 3, ' stroke-dasharray="10 6"');
    }
    var badge = done ? '<g class="found">' + rect(62, 32, 276, 56, '#ffffff', GREEN, 2.2, 8) + [
      lab(200, 56, 'răng cạo rong', 'teeth scrape algae', GREEN),
      lab(200, 56, 'vỏ rỗng đã chết', 'dead empty shell', BLUE),
      lab(200, 56, 'giữ rong thấp', 'urchins trim algae', GREEN),
      lab(200, 56, 'nấp chờ ban đêm', 'hides till night', BLUE),
      lab(200, 56, 'đá sạch có chỗ', 'bare rock to settle', GREEN),
      lab(200, 56, 'quá đông cạo rạn', 'too many graze reef', RED)
    ][i] + '</g>' : '';
    var cap = [
      lab(200, 198, 'vệt cạo hình sao trên đá', 'star scrape marks on rock', INK),
      lab(200, 198, 'vỏ rỗng hết gai trên cát', 'bare shell on the sand', INK),
      lab(200, 198, 'hai bên hàng rào lưới', 'two sides of a mesh fence', INK),
      lab(200, 198, 'đèn pin rọi khe ban ngày', 'torch into crevice by day', INK),
      lab(200, 198, 'san hô bé ở chỗ đá sạch', 'tiny corals on bare rock', INK),
      lab(200, 198, 'cầu gai đông, đá mòn trụi', 'crowded urchins, bare rock', INK)
    ][i];
    return s + badge + cap;
  }

  var G1_OPTS = [
    q('Rong ít đi', 'Less algae'),
    q('Gần như vẫn thế', 'About the same'),
    q('Rong nhiều lên', 'More algae')
  ];

  var GAMES = [
    {
      name: q('Rong trên rạn ít đi hay nhiều lên?', 'Does reef algae shrink or grow?'),
      rule: q('Mỗi câu giả sử đổi đúng một chi tiết so với rạn mẫu (vài cầu gai/m², ít cá ăn rong, nước trong, ít rong). Con đoán rong đổi ra sao.',
        'Each case changes one feature on a supposed model reef (few urchins/m², some grazing fish, clear water, low algae). Guess how algae shifts.'),
      task: 'b8dn-t1',
      cases: [
        { id: 'u1', answer: 0, opts: G1_OPTS,
          ask: q('Giả sử rạn mẫu cấm lưới bắt cá ăn rong nên đàn cá đông hẳn lên.', 'Suppose the model reef bans nets on algae-eating fish so their numbers rise.'),
          why: q('Thêm nhiều cá ăn rong cùng cạo với cầu gai nên lượng rong trên đá giảm đi.', 'More algae-eating fish graze alongside urchins, so algae cover drops.') },
        { id: 'u2', answer: 2, opts: G1_OPTS,
          ask: q('Giả sử một bệnh lạ lan qua rạn mẫu làm chết gần hết cầu gai.', 'Suppose a sudden disease sweeps the model reef and kills almost all sea urchins.'),
          why: q('Mất phần lớn loài ăn rong chính nên rong mọc nhanh phủ dày mặt đá.', 'Without its main grazer, fast-growing algae quickly spreads across the rock.') },
        { id: 'u3', answer: 2, opts: G1_OPTS,
          ask: q('Giả sử mưa lớn cuốn phân bón từ đất liền chảy ra rạn mẫu suốt mùa.', 'Suppose heavy rain washes fertiliser from land onto the model reef all season.'),
          why: q('Thêm chất dinh dưỡng kích thích rong mọc vượt nhanh hơn sức ăn của cầu gai.', 'Extra nutrients make algae grow faster than urchins can clear it.') },
        { id: 'u4', answer: 1, opts: G1_OPTS,
          ask: q('Giả sử người ta sơn lại mấy chiếc phao neo thuyền quanh rạn sang màu vàng.', 'Suppose boat mooring buoys around the model reef are repainted yellow.'),
          why: q('Màu sơn của phao neo trên mặt nước không đổi số cầu gai hay tốc độ mọc của rong.', 'Buoy paint colour at the surface changes neither grazers nor algae growth.') },
        { id: 'u5', answer: 1, opts: G1_OPTS,
          ask: q('Giả sử bảng tên của khu bảo tồn trên bờ đảo được thay tấm mới.', 'Suppose the marine reserve signboard on shore is replaced with a new board.'),
          why: q('Đổi tấm bảng trên bờ không tác động trực tiếp tới rong hay cầu gai dưới rạn.', 'Replacing a shore sign has no direct effect on underwater algae or urchins.') },
        { id: 'u6', answer: 0, opts: G1_OPTS,
          ask: q('Giả sử người ta xếp thêm đá có nhiều khe nấp nên cầu gai con ở lại nhiều hơn.', 'Suppose people add rocks with crevices so more young urchins stay on the reef.'),
          why: q('Nhiều khe trú giúp thêm cầu gai sống sót và ra ăn đêm, nên rong giảm bớt.', 'More shelters help more urchins survive and graze at night, reducing algae.') }
      ]
    },
    {
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế trên rạn san hô rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world reef clue, then pick Choice A, B or C that explains it best.'),
      task: 'b8dn-t2',
      cases: [
        { id: 'f1', answer: 1,
          ask: q('Trên mặt đá có nhiều vệt cạo ngắn hình sao ở chỗ vừa sạch rong.', 'Rock patches just cleared of algae show tiny star-shaped scrape marks.'),
          opts: [
            q('A. Sóng biển đập mạnh làm nứt bề mặt đá', 'A. Strong waves cracked the rock surface'),
            q('B. Răng cứng ở mặt dưới cầu gai đã cạo rong', 'B. Hard teeth under a sea urchin scraped algae'),
            q('C. San hô non mọc lên để lại vết trên đá', 'C. Young corals grew and left marks on rock')
          ],
          why: q('Miệng cầu gai nằm ở mặt dưới, có bộ răng cứng để cạo sạch lớp rong bám trên đá.', 'A sea urchin mouth sits underneath with hard teeth that scrape algae off rock.') },
        { id: 'f2', answer: 2,
          ask: q('Sáng sớm thấy một vỏ cầu gai tròn rỗng, hết sạch gai, nằm trên cát.', 'At dawn, an empty round urchin shell with no spines lies on the sand.'),
          opts: [
            q('A. Cầu gai vừa lột vỏ để lớn như cua', 'A. The urchin just moulted like a crab'),
            q('B. Cầu gai rụng gai vào mùa đông rồi mọc lại', 'B. The urchin sheds spines for winter'),
            q('C. Con ấy đã chết từ trước, gai rụng hết', 'C. That urchin died earlier and lost its spines')
          ],
          why: q('Cầu gai không lột bỏ vỏ tròn; vỏ rỗng trơ trụi trên cát là dấu con vật đã chết.', 'Urchins do not shed empty tests; a bare hollow shell means the animal died.') },
        { id: 'f3', answer: 2,
          ask: q('Hai bên một hàng rào lưới: bên có cầu gai đá thoáng, bên không có thì rong dày.', 'Across a mesh fence: rock with urchins stays open, while the urchin-free side grows thick algae.'),
          opts: [
            q('A. Hàng rào lưới chặn hết ánh sáng bên đá thoáng', 'A. The mesh fence blocked light on the open side'),
            q('B. Lưới làm nước biển chảy chậm bên rong dày', 'B. The mesh slowed water on the algae side'),
            q('C. Cầu gai đang giữ cho lớp rong ở mức thấp', 'C. Sea urchins are keeping the algae low')
          ],
          why: q('Khi giữ cùng nước và ánh sáng, bên còn cầu gai ít rong hơn chứng tỏ chúng đang ăn bớt rong.', 'With the same water and light, lower algae on the urchin side shows their grazing.') },
        { id: 'f4', answer: 0,
          ask: q('Ban ngày rọi đèn pin vào khe đá tối thấy đầy gai đen tím thò ra.', 'By day, shining a torch into a dark rock crevice reveals dark purple spines poking out.'),
          opts: [
            q('A. Cầu gai nấp trong khe ban ngày, chờ đêm ra ăn', 'A. Urchins hide in crevices by day and graze at night'),
            q('B. Cầu gai bị mắc kẹt trong khe đá không ra được', 'B. Urchins got stuck inside and cannot leave'),
            q('C. Cầu gai đang đẻ trứng kín trong khe đá', 'C. Urchins are packing the crevice with eggs')
          ],
          why: q('Ban ngày cầu gai nấp sâu trong khe để tránh kẻ ăn thịt, tối mới bò ra ăn rong.', 'Urchins shelter in crevices during daylight to avoid predators and come out at night.') },
        { id: 'f5', answer: 0,
          ask: q('Những cụm san hô non bé như cúc áo mọc đúng trên khoảng đá sạch rong.', 'Button-sized baby corals grow right on the bare rock patches cleared of algae.'),
          opts: [
            q('A. Đá sạch rong tạo chỗ trống và ánh sáng để bám', 'A. Bare rock gives open space and light to settle'),
            q('B. San hô non chỉ mọc được trên lớp rong dày', 'B. Baby corals only settle on thick algae'),
            q('C. Cầu gai đẻ ra các cụm san hô bé ấy', 'C. Sea urchins gave birth to those tiny corals')
          ],
          why: q('San hô con cần mặt đá cứng không bị rong che mới bám được và nhận đủ ánh sáng.', 'Young corals need bare hard rock free of thick algae so they can settle and get light.') },
        { id: 'f6', answer: 1,
          ask: q('Một khoảnh đáy có cầu gai dày đặc, đá mòn trơ trụi và chẳng thấy san hô non.', 'One patch has dense urchins, worn bare rock and no young corals at all.'),
          opts: [
            q('A. Càng nhiều cầu gai thì rạn càng mau hồi phục', 'A. The more urchins there are, the faster a reef heals'),
            q('B. Quá đông cầu gai khiến chúng cạo cả san hô non', 'B. Overcrowded urchins scrape baby corals too'),
            q('C. Nước ở khoảnh đó quá trong nên san hô biến mất', 'C. Water there is too clear so corals vanished')
          ],
          why: q('Khi quá đông mà thiếu rong, cầu gai cạo luôn cả lớp đá vôi và san hô non mới bám.', 'When overcrowded, urchins grind down limestone and tiny newly settled corals too.') }
      ]
    }
  ];

  var NEED = 4;
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-sea-urchin-w', '.b8dn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8dn .wk-seg{flex-wrap:wrap}.b8dn .wk-seg button{min-height:46px;min-width:48px}.b8dn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8dn'), redraw = [];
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

    var pic = KL.svg.create(400, 240, {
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
        return { pressed: !!s && s.pick === i, label: now().opts[i] };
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
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = st.game === 0 ? drawG1(st.at[0], !!st.shown[0]) : drawG2(st.at[1], !!st.shown[1]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-sea-urchin/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

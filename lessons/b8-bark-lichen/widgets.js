/* Widget: b8-bark-lichen/lab — Hai trò đoán trước về địa y trên thân cây */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309',
    RED = '#dc2626', LINE = '#334155', BARK = '#78350f', BARK2 = '#92400e',
    LICHEN = '#94a3b8', LICHEN_G = '#86efac', YELLOW = '#eab308', SMOKE = '#64748b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|mm|cm|kiểu|năm|phút|câu|cây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|mm|cm|types?|years?|min|cases?|trees?)(?![a-z²³])/g, '$1\u00a0$2');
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

  function lab(x, y, vi, en, fill, size) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function ell(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '"' : '') + '/>';
  }

  function trunk(x, y, w, h0, rough, peeled) {
    var s = rect(x, y, w, h0, peeled ? '#d6d3d1' : BARK, INK, 1.5, 6);
    if (!peeled) {
      s += path('M' + (x + 12) + ',' + (y + 10) + ' V' + (y + h0 - 10) +
        ' M' + (x + w - 14) + ',' + (y + 14) + ' V' + (y + h0 - 12), BARK2, 1.5);
    }
    if (rough) {
      s += path('M' + (x + 22) + ',' + (y + 12) + ' L' + (x + 18) + ',' + (y + 30) + ' L' + (x + 24) + ',' + (y + 52) + ' L' + (x + 19) + ',' + (y + 76) + ' L' + (x + 23) + ',' + (y + 96) +
        ' M' + (x + w - 24) + ',' + (y + 16) + ' L' + (x + w - 20) + ',' + (y + 36) + ' L' + (x + w - 25) + ',' + (y + 56) + ' L' + (x + w - 20) + ',' + (y + 82), '#451a03', 1.6);
    }
    if (peeled) {
      s += path('M' + (x + 8) + ',' + (y + 18) + ' L' + (x + 30) + ',' + (y + 28) + ' L' + (x + 12) + ',' + (y + 44) + ' Z', BARK, 1.2, BARK) +
        path('M' + (x + w - 10) + ',' + (y + 52) + ' L' + (x + w - 28) + ',' + (y + 64) + ' L' + (x + w - 8) + ',' + (y + 82) + ' Z', BARK, 1.2, BARK);
    }
    return s;
  }

  function patches(x, y, count) {
    var pts = [
      [18, 22, 11, 8, LICHEN],
      [44, 34, 10, 7, LICHEN_G],
      [24, 54, 12, 8, YELLOW],
      [48, 68, 11, 7, LICHEN],
      [22, 86, 10, 7, LICHEN_G],
      [46, 94, 9, 6, '#cbd5e1'],
      [34, 18, 8, 6, '#a7f3d0'],
      [36, 76, 9, 6, '#fde047'],
      [20, 38, 8, 6, '#bbf7d0']
    ];
    var s = '';
    for (var i = 0; i < count && i < pts.length; i++) {
      s += ell(x + pts[i][0], y + pts[i][1], pts[i][2], pts[i][3], pts[i][4], LINE, 1.1);
    }
    return s;
  }

  function roadSmoke(x, y) {
    return rect(x, y + 66, 92, 24, '#94a3b8', LINE, 1.3, 4) +
      path('M' + (x + 10) + ',' + (y + 78) + ' H' + (x + 82), '#ffffff', 1.8, 'none', ' stroke-dasharray="8 6"') +
      ell(x + 28, y + 44, 16, 11, SMOKE, LINE, 1.2) +
      ell(x + 48, y + 36, 18, 12, SMOKE, LINE, 1.2) +
      ell(x + 68, y + 44, 15, 10, SMOKE, LINE, 1.2);
  }

  function drops(x, y) {
    return path('M' + x + ',' + y + ' Q' + (x - 6) + ',' + (y + 12) + ' ' + x + ',' + (y + 18) + ' Q' + (x + 6) + ',' + (y + 12) + ' ' + x + ',' + y + ' Z', BLUE, 1.3, '#60a5fa') +
      path('M' + (x + 24) + ',' + (y + 10) + ' Q' + (x + 18) + ',' + (y + 22) + ' ' + (x + 24) + ',' + (y + 28) + ' Q' + (x + 30) + ',' + (y + 22) + ' ' + (x + 24) + ',' + (y + 10) + ' Z', BLUE, 1.3, '#60a5fa') +
      path('M' + (x + 48) + ',' + (y + 2) + ' Q' + (x + 42) + ',' + (y + 14) + ' ' + (x + 48) + ',' + (y + 20) + ' Q' + (x + 54) + ',' + (y + 14) + ' ' + (x + 48) + ',' + (y + 2) + ' Z', BLUE, 1.3, '#60a5fa');
  }

  function drawChange(c, revealed) {
    var inner = '<rect width="400" height="204" rx="16" fill="#f1f5f9"/>';
    if (c.id === 'g1') {
      inner += trunk(124, 16, 66, 110, false, false) +
        roadSmoke(224, 34) +
        (revealed ? patches(124, 16, 2) + '<g class="found">' + lab(200, 168, 'giả sử còn 2 kiểu', 'supposed: 2 types', RED, 22) + '</g>'
          : lab(200, 168, 'cây me sát ngã tư đông xe', 'tree beside busy junction', INK, 22));
    } else if (c.id === 'g2') {
      inner += trunk(166, 16, 68, 110, false, false) +
        drops(256, 36) +
        (revealed ? patches(166, 16, 9) + '<g class="found">' + lab(200, 168, 'giả sử có 9 kiểu', 'supposed: 9 types', GREEN, 22) + '</g>'
          : lab(200, 168, 'vườn xa đường, ẩm mát hơn', 'far garden, more humid air', INK, 22));
    } else if (c.id === 'g3') {
      inner += trunk(158, 16, 84, 110, true, false) +
        (revealed ? patches(166, 16, 9) + '<g class="found">' + lab(200, 168, 'giả sử có 9 kiểu', 'supposed: 9 types', GREEN, 22) + '</g>'
          : lab(200, 168, 'cây già hơn, vỏ nhám khe sâu', 'older tree, rough cracked bark', INK, 22));
    } else if (c.id === 'g4') {
      inner += trunk(166, 16, 68, 110, false, false) +
        '<circle cx="294" cy="48" r="18" fill="#fde047" stroke="#ca8a04" stroke-width="1.8"/>' +
        (revealed ? patches(166, 16, 6) + '<g class="found">' + lab(200, 168, 'giả sử vẫn 6 kiểu', 'supposed: still 6 types', BLUE, 22) + '</g>'
          : lab(200, 168, 'đếm lại vào buổi chiều', 'recount in the afternoon', INK, 22));
    } else if (c.id === 'g5') {
      inner += trunk(166, 16, 68, 110, false, false) +
        rect(176, 54, 48, 26, '#ffffff', LINE, 1.5, 4) +
        path('M184,67 H216', LINE, 1.6) +
        (revealed ? patches(166, 16, 6) + '<g class="found">' + lab(200, 168, 'giả sử vẫn 6 kiểu', 'supposed: still 6 types', BLUE, 22) + '</g>'
          : lab(200, 168, 'treo thêm bảng tên lên cây', 'hang a name tag on trunk', INK, 22));
    } else {
      inner += trunk(166, 16, 68, 110, false, true) +
        (revealed ? patches(166, 16, 2) + '<g class="found">' + lab(200, 168, 'giả sử còn 2 kiểu', 'supposed: 2 types', RED, 22) + '</g>'
          : lab(200, 168, 'vỏ cây vừa bong tróc gần hết', 'most outer bark peeled off', INK, 22));
    }
    return inner;
  }

  function drawSign(c, revealed) {
    var inner = '<rect width="400" height="204" rx="16" fill="#f1f5f9"/>';
    if (c.id === 's1') {
      inner += ell(116, 72, 42, 26, '#94a3b8', LINE, 1.6) +
        KL.svg.arrow(168, 72, 224, 72, BLUE, 3.2) +
        drops(174, 24) +
        ell(286, 72, 44, 28, '#4ade80', GREEN, 1.8) +
        (revealed ? '<g class="found">' + lab(200, 168, 'hút nước qua khắp mặt', 'soaks water all over', GREEN, 22) + '</g>'
          : lab(200, 168, 'khô xám, mưa xuống xanh mềm', 'dry grey turns green in rain', INK, 22));
    } else if (c.id === 's2') {
      inner += rect(82, 34, 108, 76, '#cbd5e1', LINE, 1.6, 14) +
        ell(136, 72, 22, 14, LICHEN_G, LINE, 1.3) +
        rect(218, 38, 102, 70, '#fdba74', AMBER, 1.6, 4) +
        path('M218,62 H320 M218,86 H320 M268,38 V62 M244,62 V86 M294,62 V86 M268,86 V108', AMBER, 1.3) +
        ell(268, 74, 18, 12, YELLOW, LINE, 1.3) +
        (revealed ? '<g class="found">' + lab(200, 168, 'không cần thân cây sống', 'needs no living tree', BLUE, 22) + '</g>'
          : lab(200, 168, 'mọc cả trên đá và tường gạch', 'grows on stone and brick', INK, 22));
    } else if (c.id === 's3') {
      inner += trunk(148, 16, 104, 110, false, false) +
        ell(200, 72, 38, 30, LICHEN, LINE, 1.8) +
        rect(268, 40, 16, 66, YELLOW, AMBER, 1.4, 2) +
        path('M268,52 H276 M268,66 H276 M268,80 H276 M268,94 H276', INK, 1.3) +
        (revealed ? '<g class="found">' + lab(200, 168, 'đã mọc nhiều năm', 'grew over many years', AMBER, 22) + '</g>'
          : lab(200, 168, 'mảng rộng bằng bàn tay', 'patch as wide as a hand', INK, 22));
    } else if (c.id === 's4') {
      inner += trunk(124, 16, 66, 110, false, false) +
        ell(156, 68, 14, 9, YELLOW, LINE, 1.3) +
        roadSmoke(224, 34) +
        (revealed ? '<g class="found">' + lab(200, 168, 'chỉ loài chịu khó còn lại', 'only hardy kinds remain', RED, 22) + '</g>'
          : lab(200, 168, 'sát đường chỉ còn lớp vàng', 'roadside shows only yellow', INK, 22));
    } else if (c.id === 's5') {
      inner += trunk(104, 20, 56, 98, false, false) +
        ell(132, 68, 12, 8, YELLOW, LINE, 1.2) +
        KL.svg.arrow(176, 70, 226, 70, GREEN, 3.2) +
        trunk(242, 20, 56, 98, false, false) +
        patches(242, 20, 5) +
        (revealed ? '<g class="found">' + lab(200, 168, 'không khí có thể khá hơn', 'air may have improved', GREEN, 22) + '</g>'
          : lab(200, 168, 'bớt khói vài năm, thêm kiểu', 'less smoke, more types later', INK, 22));
    } else {
      inner += rect(86, 20, 228, 102, '#f8fafc', LINE, 1.8, 12) +
        path('M100,40 Q150,28 200,44 Q250,56 300,38 M102,72 Q160,58 214,76 Q256,88 298,70 M100,104 Q158,92 212,106 Q254,114 298,98', '#64748b', 2.2) +
        '<circle cx="136" cy="54" r="9" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>' +
        '<circle cx="182" cy="84" r="9" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>' +
        '<circle cx="228" cy="54" r="9" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>' +
        '<circle cx="266" cy="86" r="9" fill="#22c55e" stroke="#15803d" stroke-width="1.3"/>' +
        (revealed ? '<g class="found">' + lab(200, 168, 'hai loài sống chung một mảng', 'two organisms in one patch', GREEN, 22) + '</g>'
          : lab(200, 168, 'chấm xanh giữa đám sợi xám', 'green dots among grey threads', INK, 22));
    }
    return inner;
  }

  var CHANGE_PICKS = [
    q('Nhiều kiểu hơn', 'More types'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ít kiểu hơn', 'Fewer types')
  ];

  var GAMES = [
    {
      id: 'change',
      task: 'b8lx-t1',
      name: q('Nhiều kiểu địa y hơn hay ít hơn?', 'More or fewer lichen types?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ so với cây me mẫu công viên (cách đường 100 m, có 6 kiểu). Đoán số kiểu địa y đổi ra sao.',
        'Each case changes one thing from a supposed park tamarind (100 m from road, 6 types). Guess how the type count changes.'),
      picks: CHANGE_PICKS,
      draw: drawChange,
      cases: [
        {
          id: 'g1', answer: 2,
          ask: q('Giả sử so với cây me mẫu công viên (6 kiểu), xem cây me cùng cỡ sát ngã tư hay kẹt xe. Số kiểu địa y sẽ ra sao?',
            'Compared to the supposed park tamarind (6 types), check a same-size tamarind by a jammed junction. How does the type count change?'),
          why: q('Giả sử còn 2 kiểu: không khí sát ngã tư đông xe bất lợi cho nhiều kiểu địa y.',
            'Supposed 2 types left: heavy roadside exhaust is harsh for many lichen types.')
        },
        {
          id: 'g2', answer: 0,
          ask: q('Giả sử so với cây me mẫu (6 kiểu), xem cây me trong vườn xa đường và ẩm mát hơn. Số kiểu địa y sẽ ra sao?',
            'Compared to the supposed park tree (6 types), check a tamarind in a humid garden far from roads. How does the type count change?'),
          why: q('Giả sử có 9 kiểu: chỗ xa đường, không khí ẩm mát thuận lợi cho nhiều kiểu địa y.',
            'Supposed 9 types: far from traffic with humid air suits more lichen types.')
        },
        {
          id: 'g3', answer: 0,
          ask: q('Giả sử so với cây me mẫu (6 kiểu), xem cây me già hơn cùng công viên, vỏ nhám nhiều khe. Số kiểu địa y ra sao?',
            'Compared to the supposed baseline (6 types), check an older tamarind with rough cracked bark. How does the type count change?'),
          why: q('Giả sử có 9 kiểu: vỏ nhám nhiều khe giúp mẩu địa y dễ bám và có thời gian mọc lâu hơn.',
            'Supposed 9 types: rough cracked bark catches fragments easily and has had longer to grow.')
        },
        {
          id: 'g4', answer: 1,
          ask: q('Giả sử trên chính cây me mẫu (6 kiểu), quay lại đếm vào buổi chiều thay vì buổi sáng. Số kiểu địa y ra sao?',
            'On the same supposed baseline tree (6 types), recount in the afternoon instead of morning. How does the type count change?'),
          why: q('Giả sử vẫn 6 kiểu: đổi buổi trong ngày không làm đổi số kiểu địa y trên thân cây.',
            'Supposed still 6 types: switching morning to afternoon does not change the lichen types on bark.')
        },
        {
          id: 'g5', answer: 1,
          ask: q('Giả sử trên cây me mẫu (6 kiểu), công viên treo thêm một bảng tên nhỏ lên thân. Số kiểu địa y quanh thân ra sao?',
            'On the supposed baseline tree (6 types), staff hang a small name plate on the trunk. How does the type count change?'),
          why: q('Giả sử vẫn 6 kiểu: bảng tên nhỏ không làm đổi điều kiện không khí quanh cây.',
            'Supposed still 6 types: a small name tag does not change the air around the tree.')
        },
        {
          id: 'g6', answer: 2,
          ask: q('Giả sử so với cây me mẫu (6 kiểu), xem cây me cùng cỡ nhưng lớp vỏ ngoài vừa bong tróc gần hết. Số kiểu địa y ra sao?',
            'Compared to the supposed baseline (6 types), check a same-size tree whose outer bark just peeled away. How does the type count change?'),
          why: q('Giả sử còn 2 kiểu: vỏ cây bong mất chỗ bám làm nhiều mảng địa y rụng theo.',
            'Supposed 2 types left: peeling bark removes the surface that lichens clung to.')
        }
      ]
    },
    {
      id: 'sign',
      task: 'b8lx-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ từng dấu hiệu thực tế về địa y rồi chọn ý giải thích đúng nhất.',
        'Read each real-world clue about lichens and pick the explanation that fits best.'),
      draw: drawSign,
      cases: [
        {
          id: 's1', answer: 0,
          ask: q('Mảng địa y đang khô xám, mưa xuống vài phút đã xanh và mềm lại. Dấu này nói gì?',
            'A dry grey lichen patch turns green and soft minutes after rain starts. What does this clue say?'),
          picks: [
            q('Nó hút nước qua khắp bề mặt', 'It absorbs water across its whole surface'),
            q('Nó hút nước từ thân cây lên', 'It draws water up from the tree trunk'),
            q('Bụi bám trên mặt nó vừa trôi đi', 'Dust on its surface has just washed off')
          ],
          why: q('Địa y hút nước trực tiếp qua khắp bề mặt nên gặp mưa là tươi mềm rất nhanh.',
            'Lichen absorbs water across its whole surface, turning green and soft quickly in rain.')
        },
        {
          id: 's2', answer: 2,
          ask: q('Ta thấy địa y mọc được cả trên tảng đá lẫn tường gạch cũ. Dấu này nói gì?',
            'We see lichens growing on bare rocks and old brick walls too. What does this clue say?'),
          picks: [
            q('Đá và gạch có chất nuôi như vỏ cây', 'Rock and brick feed it just as bark does'),
            q('Trên đá là rêu, không phải địa y', 'On rock it is moss, not a lichen'),
            q('Nó sống được mà không cần thân cây sống', 'It can live without a living tree trunk')
          ],
          why: q('Đá và gạch không có nhựa cây, chứng tỏ địa y chỉ cần chỗ bám chứ không cần thân cây sống.',
            'Stone and brick have no sap, showing lichens only need a surface, not a living tree.')
        },
        {
          id: 's3', answer: 2,
          ask: q('Trên một gốc cây già có mảng địa y tròn rộng bằng cả bàn tay. Dấu này nói gì?',
            'An old tree trunk holds a round lichen patch as wide as a hand. What does this clue say?'),
          picks: [
            q('Mùa này nó gặp nhiều mưa nên lớn nhanh', 'This rainy season made it grow quickly'),
            q('Cây ấy còn non nên địa y dễ lan', 'The tree is young, so lichens spread easily'),
            q('Nó đã mọc dần qua nhiều năm', 'It has grown slowly over many years')
          ],
          why: q('Địa y mỗi năm chỉ lan thêm vài milimét nên mảng rộng bằng bàn tay đã mọc rất nhiều năm.',
            'Lichens expand only a few millimetres each year, so a hand-wide patch took many years.')
        },
        {
          id: 's4', answer: 1,
          ask: q('Sát một con đường lớn đông xe, trên thân cây chỉ còn một kiểu địa y màu vàng. Dấu này nói gì?',
            'Beside a busy main road, tree bark shows only one yellow lichen type. What does this clue say?'),
          picks: [
            q('Khói bụi nhuộm vàng mọi kiểu địa y', 'Smoke has stained every kind yellow'),
            q('Chỉ vài loài chịu khó mới sống nổi sát đường', 'Only a few hardy kinds survive by the road'),
            q('Cây sát đường chỉ hợp với màu vàng', 'Roadside trees only suit yellow ones')
          ],
          why: q('Mỗi loài địa y chịu điều kiện khác nhau; sát đường đông xe thường chỉ còn loài chịu khó.',
            'Lichen species differ in tolerance; busy roadsides usually leave only hardy kinds.')
        },
        {
          id: 's5', answer: 1,
          ask: q('Một khu phố bớt khói bụi, vài năm sau thấy thêm nhiều kiểu địa y trên hàng cây. Dấu này nói gì?',
            'A district cuts smoke; several years later, more lichen types appear on its trees. What does this clue say?'),
          picks: [
            q('Hàng cây đã đổi sang loài cây khác', 'The trees were swapped for another kind'),
            q('Không khí ở đó có thể đã khá hơn', 'The air quality there may have improved'),
            q('Địa y cũ tự đổi thành nhiều kiểu mới', 'Old lichens turned into new kinds')
          ],
          why: q('Khi không khí bớt bẩn qua nhiều năm, nhiều kiểu địa y hơn có cơ hội xuất hiện trở lại.',
            'When air stays cleaner over the years, more lichen types can reappear on the bark.')
        },
        {
          id: 's6', answer: 0,
          ask: q('Cắt ngang mảng địa y soi dưới kính thấy chấm xanh nằm giữa đám sợi không màu. Dấu này nói gì?',
            'A thin slice under a microscope shows green dots woven inside colourless threads. What does this clue say?'),
          picks: [
            q('Hai loài sống chung trong một mảng', 'Two organisms live together in one patch'),
            q('Một loài rêu có lá rất nhỏ', 'One moss with very tiny leaves'),
            q('Hạt của cây chủ kẹt ở giữa', 'Seeds of the tree caught in the middle')
          ],
          why: q('Đám sợi là nấm và chấm xanh là tảo: hai loài sống chung tạo nên mảng địa y.',
            'The threads are fungus and the green dots are algae: two organisms living together.')
        }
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
    KL.ui.addStyle('b8-bark-lichen-w', '.b8lx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8lx .wk-seg{flex-wrap:wrap}.b8lx .wk-seg button{min-height:46px;min-width:48px}.b8lx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8lx'), redraw = [];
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

    var pic = KL.svg.create(400, 204, {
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
        var s = st.shown[st.game], g = GAMES[st.game], c = now();
        var picks = g.picks || c.picks;
        return { pressed: !!s && s.pick === i, label: picks[i] };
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
      pic.innerHTML = GAMES[st.game].draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('b8-bark-lichen/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

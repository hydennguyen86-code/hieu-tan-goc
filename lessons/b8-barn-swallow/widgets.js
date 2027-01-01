/* Interactive lab for b8-barn-swallow: two predict-then-see games.
 * Game 1: "Nhiều chim non lớn hơn hay ít hơn?" (compared with a supposed 60-fledgling village model)
 *   answers [2, 0, 0, 1, 1, 2]
 * Game 2: "Dấu này nói gì?" (field observations of barn swallows)
 *   answers [1, 2, 2, 0, 0, 1]
 * Rule: reveal result and message ONLY after the learner picks; first guess only counts;
 * wrong first guess locks that case until another case is guessed right (or all wrong resets). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', ROOF = '#92400e', ROOF_S = '#78350f', WALL = '#fef3c7', WALL_S = '#d97706',
    NEST = '#78350f', NEST_S = '#451a03', BIRD = '#1e3a8a', BEAK = '#facc15',
    BORDER = '#64748b', RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706',
    BLUE = '#1d4ed8', BG = '#f8fafc', LINE = '#334155', SKY = '#e0f2fe';

  function path(d, stroke, sw, ex) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + sw +
      '" stroke-linecap="round" stroke-linejoin="round"' + (ex || '') + '/>';
  }
  function rect(x, y, w, hh, f, s, sw, rx, ex) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" fill="' + f +
      '" stroke="' + s + '" stroke-width="' + sw + '"' + (rx ? ' rx="' + rx + '"' : '') + (ex || '') + '/>';
  }
  function dot(cx, cy, r, f, s, sw, ex) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + f +
      '" stroke="' + (s || 'none') + '" stroke-width="' + (sw || 0) + '"' + (ex || '') + '/>';
  }
  function poly(pts, f, s, sw) {
    return '<polygon points="' + pts + '" fill="' + f + '" stroke="' + s + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
  }
  function t(x, y, vi, en, opts) {
    var o = opts || {};
    return S.t(x, y, vi, en, { size: o.size || 22, weight: o.weight || 700, fill: o.fill || INK, anchor: o.anchor || 'middle' });
  }

  /* Eave overhang + light yellow wall + optional mud cup nest */
  function eaveWall(x, y, w, hh, overhang, withNest) {
    var s = rect(x, y + 14, Math.round(w * 0.38), hh - 14, WALL, WALL_S, 1.8, 3);
    s += rect(x, y, overhang || Math.round(w * 0.85), 16, ROOF, ROOF_S, 1.8, 3);
    if (withNest) {
      var nx = x + Math.round(w * 0.38);
      var ny = y + 32;
      s += '<path d="M' + nx + ',' + ny + ' Q' + (nx + 26) + ',' + ny + ' ' + (nx + 24) + ',' + (ny + 20) +
        ' Q' + (nx + 12) + ',' + (ny + 30) + ' ' + nx + ',' + (ny + 24) + ' Z" fill="' + NEST + '" stroke="' + NEST_S + '" stroke-width="1.8"/>';
      s += dot(nx + 7, ny + 8, 2.5, '#a16207') + dot(nx + 15, ny + 12, 2.5, '#a16207') + dot(nx + 10, ny + 18, 2.5, '#a16207');
    }
    return s;
  }
  /* Swallow silhouette: dark blue body, white belly, forked tail */
  function swallow(cx, cy, dir) {
    var d = dir || 1;
    var s = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="14" ry="7" fill="' + BIRD + '" stroke="' + INK + '" stroke-width="1.2"/>';
    s += '<ellipse cx="' + (cx + d * 2) + '" cy="' + (cy + 3) + '" rx="8" ry="3.5" fill="#ffffff"/>';
    s += path('M' + (cx - d * 12) + ',' + cy + ' L' + (cx - d * 24) + ',' + (cy - 7) +
      ' M' + (cx - d * 12) + ',' + cy + ' L' + (cx - d * 24) + ',' + (cy + 7), BIRD, 2.6);
    s += path('M' + (cx - d * 2) + ',' + (cy - 4) + ' Q' + (cx + d * 4) + ',' + (cy - 18) + ' ' + (cx - d * 10) + ',' + (cy - 16), BIRD, 2.8);
    return s;
  }
  /* Tiny insect: black dot + two tiny wings */
  function insect(cx, cy) {
    return dot(cx, cy, 2.8, INK) +
      path('M' + (cx - 1) + ',' + (cy - 2) + ' L' + (cx - 6) + ',' + (cy - 6) +
        ' M' + (cx + 1) + ',' + (cy - 2) + ' L' + (cx + 6) + ',' + (cy - 6), BORDER, 1.3);
  }
  /* Chick heads with open yellow beaks */
  function chicks(x, y) {
    return dot(x, y, 5, '#64748b', INK, 1) + poly((x + 3) + ',' + (y - 3) + ' ' + (x + 12) + ',' + (y - 6) + ' ' + (x + 10) + ',' + (y + 1), BEAK, AMBER, 1) +
      dot(x + 11, y - 2, 5, '#64748b', INK, 1) + poly((x + 14) + ',' + (y - 5) + ' ' + (x + 23) + ',' + (y - 8) + ' ' + (x + 21) + ',' + (y - 1), BEAK, AMBER, 1);
  }

  function meter(fledglings, col) {
    var bars = '';
    var count = fledglings === 85 ? 6 : (fledglings === 60 ? 4 : 2);
    for (var i = 0; i < count; i++) {
      bars += rect(224 + i * 24, 56, 18, 36, col, INK, 1.2, 3);
    }
    return '<g class="found">' +
      rect(210, 16, 174, 114, '#f1f5f9', col, 2.2, 10) +
      bars +
      t(297, 162, fledglings + '\u00a0chim non', fledglings + '\u00a0chicks', { size: 22, weight: 800, fill: col }) +
      '</g>';
  }

  function g1Draw(c, show) {
    var left = rect(14, 16, 184, 114, BG, BORDER, 1.8, 10);
    if (c === 0) {
      left += eaveWall(36, 26, 128, 92, 96, true) +
        path('M118,112 Q108,96 122,82 Q132,70 116,58', '#15803d', 4.5) +
        t(106, 162, 'rắn leo tới', 'snakes climb', { size: 22, fill: RED });
    } else if (c === 1) {
      left += eaveWall(28, 28, 72, 86, 58, false) + eaveWall(112, 28, 72, 86, 58, false) +
        t(106, 162, 'thêm mái', 'more eaves', { size: 22, fill: GREEN });
    } else if (c === 2) {
      left += rect(46, 36, 120, 80, '#ffffff', LINE, 2, 6) +
        dot(106, 84, 14, '#cbd5e1', LINE, 1.8) +
        poly('94,74 98,62 104,72', '#cbd5e1', LINE, 1.4) +
        poly('118,74 114,62 108,72', '#cbd5e1', LINE, 1.4) +
        t(106, 162, 'mèo ở nhà', 'cats indoors', { size: 22, fill: GREEN });
    } else if (c === 3) {
      left += eaveWall(36, 28, 120, 88, 90, true) +
        rect(144, 58, 24, 30, '#ffffff', LINE, 1.8, 3) +
        t(106, 162, 'đổi người', 'new counter', { size: 22, fill: AMBER });
    } else if (c === 4) {
      left += rect(48, 42, 16, 74, '#fb923c', LINE, 1.8, 2) +
        rect(148, 42, 16, 74, '#fb923c', LINE, 1.8, 2) +
        rect(42, 30, 128, 16, '#fb923c', LINE, 1.8, 3) +
        t(106, 162, 'sơn cổng', 'paint gate', { size: 22, fill: AMBER });
    } else {
      left += eaveWall(36, 26, 120, 88, 86, false) +
        path('M112,48 L156,42 M118,64 L164,58 M112,80 L158,74', '#0284c7', 3) +
        dot(126, 102, 8, NEST, NEST_S, 1.6) +
        t(106, 162, 'bão rớt tổ', 'storm hits', { size: 22, fill: RED });
    }
    var right;
    if (!show) {
      right = rect(210, 16, 174, 114, BG, BORDER, 2, 10, ' stroke-dasharray="6 4"') +
        t(297, 88, '?', '?', { size: 40, weight: 800, fill: RED });
    } else {
      var os = [35, 85, 85, 60, 60, 35];
      var cols = [RED, GREEN, GREEN, AMBER, AMBER, RED];
      right = meter(os[c], cols[c]);
    }
    return S.card(left + right + t(200, 212, 'Mẫu: 60\u00a0chim non (giả sử)', 'Model: 60\u00a0chicks (supposed)', { size: 22, fill: BORDER }), 256);
  }

  function g2Draw(c, show) {
    var left = rect(14, 16, 184, 114, BG, BORDER, 1.8, 10);
    if (c === 0) {
      left += eaveWall(44, 24, 120, 92, 92, true) +
        dot(96, 62, 3.5, '#a16207') + dot(106, 66, 3.5, '#a16207') + dot(100, 74, 3.5, '#a16207') +
        t(106, 162, 'vách sần', 'bumpy wall', { size: 22, fill: NEST });
    } else if (c === 1) {
      left += rect(28, 86, 156, 28, '#dcfce7', GREEN, 1.6, 3) +
        swallow(82, 58, 1) + insect(136, 54) + insect(154, 66) +
        t(106, 162, 'bay sà', 'low swoop', { size: 22, fill: BIRD });
    } else if (c === 2) {
      left += eaveWall(44, 28, 120, 88, 90, true) + chicks(94, 58) +
        t(106, 162, 'mỏ vàng', 'open beaks', { size: 22, fill: AMBER });
    } else if (c === 3) {
      left += rect(28, 28, 156, 86, SKY, '#0284c7', 1.4, 4) + swallow(116, 70, 1) +
        t(106, 162, 'đuôi chẻ', 'forked tail', { size: 22, fill: BIRD });
    } else if (c === 4) {
      left += eaveWall(34, 26, 110, 90, 84, true) + swallow(148, 56, -1) +
        t(106, 162, 'bay hoài', 'nonstop trips', { size: 22, fill: BLUE });
    } else {
      left += eaveWall(44, 28, 120, 88, 90, true) +
        path('M92,62 Q102,56 110,62 M94,68 Q104,62 112,68', '#ffffff', 3) +
        t(106, 162, 'lông mềm', 'soft feathers', { size: 22, fill: LINE });
    }
    var right;
    if (!show) {
      right = rect(210, 16, 174, 114, BG, BORDER, 2, 10, ' stroke-dasharray="6 4"') +
        t(297, 88, '?', '?', { size: 40, weight: 800, fill: RED });
    } else {
      var box = rect(210, 16, 174, 114, '#f1f5f9', GREEN, 2.2, 10);
      var pic = '';
      if (c === 0) {
        pic = dot(268, 72, 7, NEST, NEST_S, 1.5) + dot(296, 62, 7, NEST, NEST_S, 1.5) + dot(324, 74, 7, NEST, NEST_S, 1.5) +
          t(297, 162, 'viên bùn', 'mud pellets', { size: 22, fill: GREEN });
      } else if (c === 1) {
        pic = swallow(278, 70, 1) + insect(324, 62) + insect(338, 76) +
          t(297, 162, 'bắt mồi', 'catching', { size: 22, fill: GREEN });
      } else if (c === 2) {
        pic = chicks(282, 74) + insect(328, 56) +
          t(297, 162, 'đòi ăn', 'begging', { size: 22, fill: GREEN });
      } else if (c === 3) {
        pic = swallow(296, 72, 1) + path('M244,50 Q268,36 292,50', BORDER, 2.4, ' stroke-dasharray="4 3"') +
          t(297, 162, 'quẹo mau', 'sharp turn', { size: 22, fill: GREEN });
      } else if (c === 4) {
        pic = eaveWall(234, 30, 114, 84, 84, true) + chicks(282, 60) +
          t(297, 162, 'nuôi con', 'feeding', { size: 22, fill: GREEN });
      } else {
        pic = dot(282, 74, 9, '#ffffff', BORDER, 1.8) + dot(308, 74, 9, '#ffffff', BORDER, 1.8) +
          t(297, 162, 'giữ ấm', 'keeps warm', { size: 22, fill: GREEN });
      }
      right = '<g class="found">' + box + pic + '</g>';
    }
    return S.card(left + right + t(200, 212, 'Đoán trước khi xem', 'Guess before seeing', { size: 22, fill: BORDER }), 256);
  }

  var GAMES = [
    {
      task: 'b8en-t1',
      name: { vi: 'Nhiều chim non lớn hơn hay ít hơn?', en: 'More fledglings or fewer?' },
      picks: [
        { vi: 'Nhiều hơn 60', en: 'More than 60' },
        { vi: 'Gần như vẫn thế', en: 'About the same' },
        { vi: 'Ít hơn 60', en: 'Fewer than 60' }
      ],
      cases: [
        { label: { vi: 'Rắn leo tổ', en: 'Snakes reach nests' }, answer: 2,
          ask: { vi: 'Giả sử rắn leo tới được nhiều tổ chim én trong xóm mẫu. Số chim non bay khỏi tổ ra sao?', en: 'Suppose snakes reach many nests in the model village. What happens to fledglings?' },
          why: { vi: 'Giả sử còn 35 chim non: rắn ăn trứng và chim non làm ít con lớn nổi.', en: 'Down to 35 chicks (model): snakes eat eggs and chicks so fewer fledge.' } },
        { label: { vi: 'Thêm mái cao', en: 'More high eaves' }, answer: 0,
          ask: { vi: 'Giả sử xóm mẫu có thêm nhiều mái hiên cao để trống cho én chọn. Số chim non ra sao?', en: 'Suppose the model village adds many open high eaves. What happens to fledglings?' },
          why: { vi: 'Giả sử lên 85 chim non: thêm chỗ làm tổ an toàn giúp nhiều đôi nuôi con hơn.', en: 'Up to 85 chicks (model): more safe nesting eaves let more pairs raise young.' } },
        { label: { vi: 'Giữ mèo trong nhà', en: 'Cats kept indoors' }, answer: 0,
          ask: { vi: 'Giả sử mèo trong xóm mẫu được giữ trong nhà suốt mùa nuôi con. Số chim non ra sao?', en: 'Suppose cats in the model village stay indoors all season. What happens to fledglings?' },
          why: { vi: 'Giả sử lên 85 chim non: bớt kẻ săn mồi quanh sân nên nhiều chim non tập bay an toàn hơn.', en: 'Up to 85 chicks (model): fewer predators near yards help more young birds survive.' } },
        { label: { vi: 'Đổi người đếm', en: 'New counter' }, answer: 1,
          ask: { vi: 'Giả sử đổi người đứng đếm số chim non bay khỏi tổ, xóm giữ y nguyên. Kết quả ra sao?', en: 'Suppose a different person counts the fledglings in the same village. What happens?' },
          why: { vi: 'Giả sử vẫn 60 chim non: đổi người đếm không làm đổi số tổ hay số chim lớn lên.', en: 'Still 60 chicks (model): changing who counts does not alter the birds.' } },
        { label: { vi: 'Sơn cổng làng', en: 'Paint village gate' }, answer: 1,
          ask: { vi: 'Giả sử người ta sơn lại cổng làng sang màu khác, còn mọi mái hiên giữ nguyên. Số chim non ra sao?', en: 'Suppose the village gate is painted a new colour while eaves stay the same. What happens?' },
          why: { vi: 'Giả sử vẫn 60 chim non: màu sơn cổng làng không ảnh hưởng tới tổ dưới mái hiên.', en: 'Still 60 chicks (model): gate paint does not affect nests under house eaves.' } },
        { label: { vi: 'Bão làm rớt tổ', en: 'Storm drops nests' }, answer: 2,
          ask: { vi: 'Giả sử một trận bão lớn làm rớt nhiều tổ đang có trứng trong xóm mẫu. Số chim non ra sao?', en: 'Suppose a fierce storm knocks down many nests with eggs. What happens to fledglings?' },
          why: { vi: 'Giả sử còn 35 chim non: mất nhiều ổ trứng khiến số chim nở và lớn lên giảm mạnh.', en: 'Down to 35 chicks (model): losing clutches of eggs sharply lowers fledgling counts.' } }
      ]
    },
    {
      task: 'b8en-t2',
      name: { vi: 'Dấu này nói gì?', en: 'What does this clue say?' },
      picks: [
        { vi: 'A', en: 'A' },
        { vi: 'B', en: 'B' },
        { vi: 'C', en: 'C' }
      ],
      cases: [
        { label: { vi: 'Vách sần sùi', en: 'Bumpy nest wall' }, answer: 1,
          ask: { vi: 'Vách tổ én sần sùi như ghép từ nhiều viên tròn nhỏ. A: tường bong tróc dính vô. B: én tha bùn từng viên bằng mỏ. C: vỏ hạt đậu khô dán lại.',
            en: 'A swallow nest wall looks bumpy like tiny pellets. A: peeling wall paint. B: swallows carry mud pellet by pellet. C: glued dry bean shells.' },
          why: { vi: 'Đôi én tha từng viên bùn nhỏ bằng mỏ rồi đắp chồng lên nhau để khô cứng thành tổ.', en: 'Both parents carry tiny mud pellets in their beaks and stack them to dry hard.' } },
        { label: { vi: 'Bay sà mặt ruộng', en: 'Swoops low' }, answer: 2,
          ask: { vi: 'Én bay sà sát mặt ruộng, đổi hướng liên tục. A: tập đáp xuống nước. B: tìm hạt lúa rơi dưới đất. C: đang đuổi bắt côn trùng bay.',
            en: 'Swallows swoop low over fields, twisting nonstop. A: practicing water landings. B: hunting fallen rice grains. C: chasing flying insects.' },
          why: { vi: 'Én là chim ăn côn trùng, bắt mồi ngay lúc đang bay nên hay lượn ngoặt sát mặt ruộng.', en: 'Swallows catch flying insects on the wing, twisting swiftly low over open fields.' } },
        { label: { vi: 'Mỏ vàng há to', en: 'Yellow beaks' }, answer: 2,
          ask: { vi: 'Mấy cái mỏ vàng há to chìa ra miệng tổ. A: chim non đang tập hót. B: chim non sắp ngủ say. C: chim non đang đòi ăn.',
            en: 'Wide yellow beaks poke over the nest rim. A: chicks practicing songs. B: chicks falling asleep. C: chicks begging for food.' },
          why: { vi: 'Chim non mới nở chưa tự kiếm ăn nên cứ nghe cha mẹ về là há to mỏ vàng đòi mồi.', en: 'Nestlings cannot hunt yet, so they gape their bright yellow beaks for food.' } },
        { label: { vi: 'Đuôi dài chẻ đôi', en: 'Forked tail' }, answer: 0,
          ask: { vi: 'Đuôi én dài chẻ đôi xoè ra mỗi khi quẹo. A: giúp lượn và đổi hướng mau. B: để quét bụi trên tường. C: để bơi nhanh dưới ao.',
            en: 'Its long forked tail fans out on turns. A: helps steer and turn quickly. B: sweeps dust off walls. C: paddles fast in ponds.' },
          why: { vi: 'Đuôi dài chẻ đôi như bánh lái giúp chim én lượn gọn và đổi hướng cực nhanh khi săn mồi.', en: 'The forked tail acts like a rudder for sharp, quick turns while chasing insects.' } },
        { label: { vi: 'Bay vô ra suốt ngày', en: 'Trips all day' }, answer: 0,
          ask: { vi: 'Chim cha mẹ bay ra bay vô hoài từ sáng tới chiều. A: trong tổ có chim non đang lớn. B: chim quên đường về rừng. C: tổ bị thủng đáy.',
            en: 'Parents fly in and out nonstop all day. A: growing chicks are inside. B: they forgot the way to the forest. C: the nest bottom broke.' },
          why: { vi: 'Chim non lớn nhanh và ăn rất nhiều nên cha mẹ phải thay nhau tha mồi về hàng trăm chuyến mỗi ngày.', en: 'Growing chicks need constant food, so parents make hundreds of feeding trips daily.' } },
        { label: { vi: 'Lớp lông mềm', en: 'Soft feathers' }, answer: 1,
          ask: { vi: 'Bên trong lòng tổ bùn có lót lớp lông mềm. A: để tổ nặng hơn khỏi bay. B: giữ ấm và êm cho trứng. C: để côn trùng tự chui vô.',
            en: 'Soft feathers line the inside of the mud cup. A: to make the nest heavier. B: to keep eggs warm and cushioned. C: to lure insects inside.' },
          why: { vi: 'Vách bùn khô cứng nên lớp lông mềm bên trong giúp lót êm và giữ ấm cho trứng cùng chim non.', en: 'Dried mud is hard, so a feather lining cushions and keeps eggs and chicks warm.' } }
      ]
    }
  ];

  function setBi(el, obj) {
    var h = KL.ui.h;
    el.innerHTML = '';
    el.appendChild(h('span', { class: 'vi' }, obj.vi));
    el.appendChild(h('span', { class: 'en' }, obj.en));
  }

  var model = {
    NEED: 4,
    GAMES: GAMES,
    draw: { path: path, rect: rect, dot: dot, poly: poly, eaveWall: eaveWall, swallow: swallow, insect: insect, chicks: chicks }
  };

  function mount(el, ctx) {
    var h = KL.ui.h;
    var mode = 0, cur = 0;
    var right = [{}, {}], lock = [{}, {}], seen = [{}, {}];
    var done = [false, false];

    var modeBar = h('div.wk-seg', { 'data-role': 'mode' });
    var caseBar = h('div.wk-seg', { 'data-role': 'case' });
    var pic = h('div', { 'data-role': 'picture' });
    var msg = h('div.wk-msg', { 'data-role': 'msg' });
    var pickBar = h('div.wk-seg', { 'data-role': 'pick' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { mode = i; cur = 0; render(); } });
      setBi(b, g.name);
      modeBar.appendChild(b);
      return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { cur = i; render(); } });
      caseBar.appendChild(b);
      return b;
    });

    var pickBtns = [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { onPick(i); } });
      pickBar.appendChild(b);
      return b;
    });

    el.appendChild(modeBar);
    el.appendChild(caseBar);
    el.appendChild(pic);
    el.appendChild(msg);
    el.appendChild(pickBar);

    var note = null;

    function unlockAll(m) {
      var unlocked = false;
      Object.keys(lock[m]).forEach(function (k) {
        if (lock[m][k]) { lock[m][k] = false; seen[m][k] = false; unlocked = true; }
      });
      return unlocked;
    }

    function onPick(p) {
      var g = GAMES[mode], c = g.cases[cur], id = cur;
      if (seen[mode][id]) {
        note = {
          vi: 'Câu này đã hiện kết quả rồi: ' + c.why.vi + ' Con chọn câu khác để đoán nhé.',
          en: 'This case already showed its result: ' + c.why.en + ' Pick another case to guess.'
        };
        render(true);
        return;
      }
      seen[mode][id] = true;
      if (p === c.answer) {
        right[mode][id] = true;
        var reopened = unlockAll(mode);
        var cnt = Object.keys(right[mode]).length;
        if (cnt >= model.NEED && !done[mode]) {
          done[mode] = true;
          if (ctx && ctx.done) ctx.done(g.task);
        }
        note = {
          vi: c.why.vi + (reopened ? ' Các câu sai trước đã mở lại để con đoán lại.' : ''),
          en: c.why.en + (reopened ? ' Earlier missed cases are open again.' : '')
        };
      } else {
        lock[mode][id] = true;
        var allDoneOrLocked = g.cases.every(function (_, idx) { return right[mode][idx] || lock[mode][idx]; });
        if (allDoneOrLocked) {
          unlockAll(mode);
          note = {
            vi: 'Chưa khớp. ' + c.why.vi + ' Mọi câu đã mở lại, con bấm thử lại nhé.',
            en: 'Not a match. ' + c.why.en + ' All cases are open again—try once more.'
          };
        } else {
          note = {
            vi: 'Chưa khớp. ' + c.why.vi + ' Câu này tạm khoá; đoán đúng một câu khác để mở lại.',
            en: 'Not a match. ' + c.why.en + ' This case is locked; get another right to reopen it.'
          };
        }
      }
      render(true);
    }

    function render(keepNote) {
      var g = GAMES[mode], c = g.cases[cur];
      if (!keepNote) note = null;
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === mode)); });
      caseBtns.forEach(function (b, i) {
        setBi(b, g.cases[i].label);
        b.setAttribute('aria-pressed', String(i === cur));
        b.setAttribute('data-mark', right[mode][i] ? 'ok' : (lock[mode][i] ? 'lock' : ''));
      });
      pickBtns.forEach(function (b, i) { setBi(b, g.picks[i]); });
      var show = !!seen[mode][cur];
      pic.innerHTML = mode === 0 ? g1Draw(cur, show) : g2Draw(cur, show);
      if (note) {
        setBi(msg, note);
      } else if (show) {
        setBi(msg, c.why);
      } else {
        setBi(msg, c.ask);
      }
    }

    render();
  }

  mount.model = model;
  KL.registerWidget('b8-barn-swallow/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

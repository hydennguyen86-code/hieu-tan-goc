/* Widget: p8-water-level/lab — Hai trò đoán trước về ống nước lấy mực ngang:
 * 1) "Mặt nước so với vạch dán" (6 ca giả sử, mỗi ca đổi đúng một thứ so với vạch 50 cm ở đầu phải)
 * 2) "Dấu này nói gì?" (6 dấu hiệu đời thực khi thợ dùng ống nước lấy mực ngang)
 * Tất cả hình đều dùng KL.svg (SVG tự vẽ, cỡ chữ >= 22). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    SKY = '#e0f2fe', WATER = '#bae6fd', WALL = '#fef3c7', GROUND = '#92400e',
    TUBE = '#f8fafc', MARK = '#dc2626', SURF = '#1d4ed8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|mm|m|g|°C|lít|câu|lần|thợ|cột|vạch|chai|kiểu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|mm|m|g|°C|L|cases?|times?|builders?|posts?|marks?|bottles?|ways?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) +
      '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, ht, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht +
      '" rx="' + (rx || 0) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '" stroke="' + (stroke || INK) +
      '" stroke-width="' + (sw || 1.6) + '" stroke-linejoin="round"/>';
  }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }

  /* Pale yellow brick wall post */
  function brickPost(x, y, w, ht) {
    var s = rect(x, y, w, ht, WALL, '#b45309', 1.6, 3);
    for (var yy = y + 18; yy < y + ht - 4; yy += 18) {
      s += path('M' + x + ',' + yy + ' H' + (x + w), '#d97706', 1);
    }
    return s;
  }

  /* Clear U-shaped water hose with gray rim, light blue water, dark blue surface marks,
   * brown ground line, open ends (unless capped). */
  function waterHose(opts) {
    opts = opts || {};
    var lx = opts.lx || 78, rx = opts.rx || 322;
    var lyTop = opts.lyTop || 44, ryTop = opts.ryTop || 44;
    var yBot = opts.yBot || 152;
    var lSurf = opts.lSurf || 88, rSurf = opts.rSurf || 88;
    var wCol = opts.tinted ? '#93c5fd' : WATER;
    var s = '';
    /* Ground line */
    if (!opts.noGround) {
      s += path('M22,' + (yBot + 14) + ' H378', GROUND, 3.5);
    }
    /* Optional brick wall between ends */
    if (opts.wall) {
      s += brickPost(174, 38, 52, yBot - 24);
    }
    /* Optional posts at ends */
    if (opts.posts) {
      s += brickPost(lx - 34, 30, 22, yBot - 16) + brickPost(rx + 12, 30, 22, yBot - 16);
    }
    /* Hose outer path */
    var dOuter = opts.coiled
      ? 'M' + lx + ',' + lyTop + ' V' + (yBot - 14) + ' Q' + lx + ',' + yBot + ' ' + (lx + 26) + ',' + yBot +
        ' C' + (lx + 70) + ',' + yBot + ' ' + (lx + 70) + ',' + (yBot - 26) + ' ' + ((lx + rx) / 2) + ',' + (yBot - 26) +
        ' C' + (rx - 70) + ',' + (yBot - 26) + ' ' + (rx - 70) + ',' + yBot + ' ' + (rx - 26) + ',' + yBot +
        ' Q' + rx + ',' + yBot + ' ' + rx + ',' + (yBot - 14) + ' V' + ryTop
      : 'M' + lx + ',' + lyTop + ' V' + (yBot - 18) + ' Q' + lx + ',' + yBot + ' ' + (lx + 24) + ',' + yBot +
        ' H' + (rx - 24) + ' Q' + rx + ',' + yBot + ' ' + rx + ',' + (yBot - 18) + ' V' + ryTop;
    /* Outer gray tube rim and clear interior */
    s += path(dOuter, SLATE, 18, 'none') + path(dOuter, TUBE, 13, 'none');
    /* Water inside hose */
    var dWater = opts.coiled
      ? 'M' + lx + ',' + lSurf + ' V' + (yBot - 14) + ' Q' + lx + ',' + yBot + ' ' + (lx + 26) + ',' + yBot +
        ' C' + (lx + 70) + ',' + yBot + ' ' + (lx + 70) + ',' + (yBot - 26) + ' ' + ((lx + rx) / 2) + ',' + (yBot - 26) +
        ' C' + (rx - 70) + ',' + (yBot - 26) + ' ' + (rx - 70) + ',' + yBot + ' ' + (rx - 26) + ',' + yBot +
        ' Q' + rx + ',' + yBot + ' ' + rx + ',' + (yBot - 14) + ' V' + rSurf
      : 'M' + lx + ',' + lSurf + ' V' + (yBot - 18) + ' Q' + lx + ',' + yBot + ' ' + (lx + 24) + ',' + yBot +
        ' H' + (rx - 24) + ' Q' + rx + ',' + yBot + ' ' + rx + ',' + (yBot - 18) + ' V' + rSurf;
    s += path(dWater, wCol, 12, 'none');
    /* Water surface lines (dark blue) */
    s += path('M' + (lx - 7) + ',' + lSurf + ' H' + (lx + 7), SURF, 3.2) +
      path('M' + (rx - 7) + ',' + rSurf + ' H' + (rx + 7), SURF, 3.2);
    /* Optional wall marks (red) */
    if (opts.marks) {
      s += path('M' + (lx - 32) + ',' + lSurf + ' H' + (lx - 14), MARK, 3) +
        path('M' + (rx + 14) + ',' + rSurf + ' H' + (rx + 32), MARK, 3);
    }
    /* Optional right tape mark */
    if (opts.tapeY) {
      s += path('M' + (rx - 14) + ',' + opts.tapeY + ' H' + (rx + 14), MARK, 3);
    }
    /* Optional dashed level line */
    if (opts.levelLine) {
      s += path('M' + (lx - 10) + ',' + lSurf + ' H' + (rx + 10), SURF, 1.6, 'none', ' stroke-dasharray="5 4"');
    }
    /* Optional cap on right end */
    if (opts.capRight) {
      s += rect(rx - 11, ryTop - 8, 22, 10, '#475569', INK, 1.5, 3);
    }
    /* Optional air bubble in middle */
    if (opts.bubble) {
      s += oval((lx + rx) / 2, yBot, 16, 6, '#ffffff', SLATE, 1.6);
    }
    return s;
  }

  /* Game 1 pictures: BEFORE guess shows only the change; AFTER guess shows result vs 50 cm tape mark */
  function g1Pic(ci, revealed) {
    var s = rect(14, 16, 372, 174, '#f8fafc', LINE, 2, 10);
    if (!revealed) {
      if (ci === 0) {
        /* Pour more water into hose */
        s += waterHose({ lx: 86, rx: 314, lyTop: 48, ryTop: 48, yBot: 162, lSurf: 102, rSurf: 102, tapeY: 102 }) +
          S.arrow(86, 20, 86, 42, BLUE, 4) +
          lab(200, 226, 'đổ thêm nước vô ống', 'pour more water in', BLUE);
      } else if (ci === 1) {
        /* Lift right end higher, left still */
        s += waterHose({ lx: 86, rx: 314, lyTop: 58, ryTop: 32, yBot: 162, lSurf: 104, rSurf: 104, tapeY: 78 }) +
          S.arrow(346, 86, 346, 40, AMBER, 4) +
          lab(200, 226, 'nhấc đầu phải lên cao', 'lift right end up', AMBER);
      } else if (ci === 2) {
        /* Drain some water out */
        s += waterHose({ lx: 86, rx: 314, lyTop: 48, ryTop: 48, yBot: 162, lSurf: 102, rSurf: 102, tapeY: 102 }) +
          S.arrow(86, 44, 54, 24, RED, 4) +
          lab(200, 226, 'rút bớt nước ra ngoài', 'drain some water out', RED);
      } else if (ci === 3) {
        /* Coil middle hose on flat ground */
        s += waterHose({ lx: 86, rx: 314, lyTop: 48, ryTop: 48, yBot: 162, lSurf: 102, rSurf: 102, tapeY: 102, coiled: true }) +
          lab(200, 226, 'uốn khúc giữa trên đất', 'coil hose on flat ground', BLUE);
      } else if (ci === 4) {
        /* Add drop of food colouring */
        s += waterHose({ lx: 86, rx: 314, lyTop: 48, ryTop: 48, yBot: 162, lSurf: 102, rSurf: 102, tapeY: 102, tinted: true }) +
          dot(86, 30, 6, '#3b82f6', BLUE) +
          lab(200, 226, 'nhỏ chút màu thực phẩm', 'add food colouring', BLUE);
      } else {
        /* Lower right end, left still */
        s += waterHose({ lx: 86, rx: 314, lyTop: 38, ryTop: 64, yBot: 162, lSurf: 104, rSurf: 104, tapeY: 124 }) +
          S.arrow(346, 54, 346, 100, AMBER, 4) +
          lab(200, 226, 'hạ đầu phải thấp xuống', 'lower right end down', AMBER);
      }
      return S.card(s, 260);
    }
    /* Revealed results (class="found") */
    var out = '<g class="found">';
    if (ci === 0) {
      out += waterHose({ lx: 86, rx: 314, lyTop: 48, ryTop: 48, yBot: 162, lSurf: 82, rSurf: 82, tapeY: 104, levelLine: true }) +
        lab(200, 226, 'cao hơn vạch (56 cm)', 'above mark (56 cm)', GREEN);
    } else if (ci === 1) {
      out += waterHose({ lx: 86, rx: 314, lyTop: 58, ryTop: 32, yBot: 162, lSurf: 104, rSurf: 104, tapeY: 78, levelLine: true }) +
        lab(200, 226, 'thấp hơn vạch (42 cm)', 'below mark (42 cm)', BLUE);
    } else if (ci === 2) {
      out += waterHose({ lx: 86, rx: 314, lyTop: 48, ryTop: 48, yBot: 162, lSurf: 122, rSurf: 122, tapeY: 100, levelLine: true }) +
        lab(200, 226, 'thấp hơn vạch (44 cm)', 'below mark (44 cm)', BLUE);
    } else if (ci === 3) {
      out += waterHose({ lx: 86, rx: 314, lyTop: 48, ryTop: 48, yBot: 162, lSurf: 102, rSurf: 102, tapeY: 102, coiled: true, levelLine: true }) +
        lab(200, 226, 'vẫn ngay vạch (50 cm)', 'at mark (50 cm)', GREEN);
    } else if (ci === 4) {
      out += waterHose({ lx: 86, rx: 314, lyTop: 48, ryTop: 48, yBot: 162, lSurf: 102, rSurf: 102, tapeY: 102, tinted: true, levelLine: true }) +
        lab(200, 226, 'vẫn ngay vạch (50 cm)', 'at mark (50 cm)', GREEN);
    } else {
      out += waterHose({ lx: 86, rx: 314, lyTop: 38, ryTop: 64, yBot: 162, lSurf: 104, rSurf: 104, tapeY: 124, levelLine: true }) +
        lab(200, 226, 'cao hơn vạch (58 cm)', 'above mark (58 cm)', GREEN);
    }
    out += '</g>';
    return S.card(s + out, 260);
  }

  /* Game 2 pictures: field clues */
  function g2Pic(ci, revealed) {
    var s = rect(14, 16, 372, 174, '#f8fafc', LINE, 2, 10);
    if (ci === 0) {
      /* Two ends held together side by side, water surfaces level */
      s += waterHose({ lx: 164, rx: 236, lyTop: 44, ryTop: 44, yBot: 162, lSurf: 94, rSurf: 94, levelLine: revealed });
    } else if (ci === 1) {
      /* Water surfaces still bobbing up and down */
      s += waterHose({ lx: 90, rx: 310, lyTop: 44, ryTop: 44, yBot: 162, lSurf: 84, rSurf: 108 }) +
        S.arrow(114, 72, 114, 100, AMBER, 3.5) + S.arrow(286, 118, 286, 90, AMBER, 3.5);
    } else if (ci === 2) {
      /* Clear hose vs opaque hose */
      s += waterHose({ lx: 76, rx: 164, lyTop: 48, ryTop: 48, yBot: 158, lSurf: 96, rSurf: 96, noGround: true }) +
        path('M236,48 V142 Q236,158 256,158 H304 Q324,158 324,142 V48', '#475569', 18, 'none') +
        path('M236,48 V142 Q236,158 256,158 H304 Q324,158 324,142 V48', '#94a3b8', 13, 'none');
    } else if (ci === 3) {
      /* Hose routed behind brick wall */
      s += waterHose({ lx: 84, rx: 316, lyTop: 46, ryTop: 46, yBot: 162, lSurf: 96, rSurf: 96, wall: true, marks: revealed });
    } else if (ci === 4) {
      /* Left drops while right rises */
      s += waterHose({ lx: 88, rx: 312, lyTop: 44, ryTop: 44, yBot: 162, lSurf: 108, rSurf: 84 }) +
        S.arrow(116, 76, 116, 114, BLUE, 4) + S.arrow(284, 114, 284, 76, BLUE, 4);
    } else {
      /* Checked against laser level, two marks match */
      s += waterHose({ lx: 86, rx: 314, lyTop: 46, ryTop: 46, yBot: 162, lSurf: 96, rSurf: 96, posts: true, marks: true }) +
        path('M64,96 H336', RED, 2, 'none', ' stroke-dasharray="6 4"');
    }
    var cap = revealed
      ? '<g class="found">' + lab(200, 226,
        ['ống đang dùng được', 'đợi nước đứng yên', 'để thấy mặt nước', 'chỉ cần nước nối liền', 'nước đang chảy qua', 'cùng một mực ngang'][ci],
        ['hose is ready to use', 'wait for water to settle', 'to see water surface', 'water just stays linked', 'water is flowing across', 'same level line'][ci],
        GREEN) + '</g>'
      : lab(200, 226, 'dấu này cho biết gì?', 'what does this clue say?', BLUE);
    return S.card(s + cap, 260);
  }

  var GAMES = [
    {
      name: q('Mặt nước so với vạch dán', 'Water level vs tape mark'),
      picks: [
        q('Thấp hơn vạch dán', 'Lower than mark'),
        q('Gần như vẫn thế', 'Almost the same'),
        q('Cao hơn vạch dán', 'Higher than mark')
      ],
      cases: [
        { id: 'c0', answer: 2,
          ask: q('Giả sử đầu phải đang ở vạch 50 cm. Đổ thêm nước vô ống thì mặt nước ở đầu phải ra sao?', 'Suppose the right end is at the 50 cm mark. Pour more water in: where is the water level?'),
          why: q('Giả sử mặt nước dâng lên 56 cm: thêm nước làm cả hai mặt nước cùng dâng cao hơn vạch dán.', 'Suppose it rises to 56 cm: adding water raises both open surfaces above the tape mark.') },
        { id: 'c1', answer: 0,
          ask: q('Giả sử đầu phải đang ở vạch 50 cm. Nhấc đầu phải cao lên, đầu trái giữ yên thì mặt nước so với vạch dán ra sao?', 'Suppose the right end is at 50 cm. Lift the right end while holding the left still: where is the water vs the mark?'),
          why: q('Giả sử mặt nước tụt xuống vạch 42 cm: vạch dán đi lên theo ống còn hai mặt nước vẫn giữ ngang nhau.', 'Suppose it drops to 42 cm: the tape moves up with the hose while both water surfaces stay level.') },
        { id: 'c2', answer: 0,
          ask: q('Giả sử đầu phải đang ở vạch 50 cm. Rút bớt nước ra khỏi ống thì mặt nước ở đầu phải ra sao?', 'Suppose the right end is at 50 cm. Drain some water out: where is the water level?'),
          why: q('Giả sử mặt nước tụt xuống 44 cm: bớt nước làm cả hai mặt nước cùng hạ thấp hơn vạch dán.', 'Suppose it drops to 44 cm: removing water lowers both open surfaces below the tape mark.') },
        { id: 'c3', answer: 1,
          ask: q('Giả sử đầu phải đang ở vạch 50 cm. Uốn khúc ống giữa lượn thêm trên đất bằng thì mặt nước ra sao?', 'Suppose the right end is at 50 cm. Coil the middle hose more on flat ground: where is the water level?'),
          why: q('Giả sử mặt nước vẫn quanh vạch 50 cm: uốn khúc giữa không đổi tổng lượng nước hay độ cao hai đầu.', 'Suppose it stays near 50 cm: coiling the middle changes neither water volume nor the level line.') },
        { id: 'c4', answer: 1,
          ask: q('Giả sử đầu phải đang ở vạch 50 cm. Nhỏ vô ống chút màu thực phẩm thì mặt nước so với vạch dán ra sao?', 'Suppose the right end is at 50 cm. Add a drop of food colouring: where is the water vs the mark?'),
          why: q('Giả sử mặt nước vẫn quanh vạch 50 cm: một giọt màu hầu như không đổi mực nước.', 'Suppose it stays near 50 cm: a drop of food colouring barely changes the water level.') },
        { id: 'c5', answer: 2,
          ask: q('Giả sử đầu phải đang ở vạch 50 cm. Hạ đầu phải thấp xuống, đầu trái giữ yên thì mặt nước so với vạch dán ra sao?', 'Suppose the right end is at 50 cm. Lower the right end while holding the left still: where is the water vs the mark?'),
          why: q('Giả sử mặt nước dâng lên vạch 58 cm: vạch dán đi xuống theo ống còn hai mặt nước vẫn ngang nhau.', 'Suppose it rises to 58 cm: the tape moves down with the hose while both water surfaces stay level.') }
      ],
      pic: g1Pic
    },
    {
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      picks: [q('A', 'A'), q('B', 'B'), q('C', 'C')],
      cases: [
        { id: 'd0', answer: 0,
          ask: q('Áp sát hai đầu ống hở thấy hai mặt nước ngang bằng nhau.', 'Holding both open ends together shows both water surfaces at the same height.'),
          choices: [
            q('Ống đang thông suốt, dùng để lấy mực được', 'The hose is clear and ready to measure level'),
            q('Ống đã cạn nước nên hai mặt mới đứng yên', 'The hose ran dry so both surfaces stopped moving'),
            q('Nước trong ống đã nặng hơn nước ngoài trời', 'Water inside the hose is heavier than outside water')
          ],
          why: q('Áp sát hai đầu mà hai mặt nước khớp nhau chứng tỏ nước trong ống thông suốt, sẵn sàng đo.', 'Matching levels when both ends are held together confirms the water connects freely and is ready.') },
        { id: 'd1', answer: 1,
          ask: q('Hai mặt nước trong ống vẫn còn nhấp nhô lên xuống.', 'Both water surfaces in the hose are still bobbing up and down.'),
          choices: [
            q('Ống bị thủng nên nước đang tụt nhanh', 'The hose is leaking so water is draining fast'),
            q('Nước chưa đứng yên, thợ phải đợi rồi mới kẻ vạch', 'Water has not settled yet; wait before marking'),
            q('Hai đầu ống đang chịu hai bầu khí quyển khác nhau', 'The two ends face two different atmospheres')
          ],
          why: q('Khi nước còn dao động thì mực chưa ổn định; thợ cần giữ yên ống tới khi mặt nước phẳng lặng.', 'While water is still oscillating the level is unsettled; builders wait until it sits still.') },
        { id: 'd2', answer: 1,
          ask: q('Thợ chọn ống nhựa trong suốt chứ không chọn ống cao su đục.', 'The builder picks a clear plastic hose instead of an opaque rubber hose.'),
          choices: [
            q('Vì ống trong luôn nặng hơn ống đục', 'Because a clear hose is always heavier than an opaque one'),
            q('Để nhìn rõ mặt nước bên trong mà kẻ vạch chuẩn', 'To see the water surface clearly and mark accurately'),
            q('Vì nước chỉ chịu chảy qua ống trong suốt', 'Because water only flows through transparent tubes')
          ],
          why: q('Nước chảy trong ống nào cũng vậy, nhưng chỉ ống trong suốt mới giúp thợ nhìn thấy chính xác mặt nước.', 'Water flows in any hose, but only a clear hose lets builders see the exact water surface.') },
        { id: 'd3', answer: 2,
          ask: q('Ống kéo vòng ra sau bức tường che khuất mà hai thợ vẫn kẻ được hai vạch ngang nhau.', 'The hose loops behind a solid wall, yet two builders still mark two level points.'),
          choices: [
            q('Vì bức tường truyền ánh sáng đi xuyên qua', 'Because the brick wall lets light pass straight through'),
            q('Vì nước tự nhớ vị trí bức tường trước đó', 'Because water remembers where the first wall stood'),
            q('Vì chỉ cần nước nối liền, hai đầu không cần nhìn thấy nhau', 'Because linked water finds level without line of sight')
          ],
          why: q('Miễn hai đầu cùng hở và nước nối liền nhau, hai mặt nước luôn tự ngang nhau dù bị tường che khuất.', 'As long as both ends stay open and water connects freely, surfaces match even around corners.') },
        { id: 'd4', answer: 2,
          ask: q('Thợ thấy mặt nước đầu này đang tụt xuống còn mặt nước đầu kia đang dâng lên.', 'A builder sees one water surface dropping while the other surface rises.'),
          choices: [
            q('Nước đầu này đang bốc hơi hết trong một giây', 'Water at this end is evaporating away in one second'),
            q('Vỏ ống nhựa đang tự co ngắn lại một bên', 'The plastic hose wall is shrinking on one side'),
            q('Nước đang chảy từ bên cao sang bên thấp để ngang mực', 'Water is flowing from the higher side to level out')
          ],
          why: q('Khi một bên cao hơn, áp suất đáy lớn hơn đẩy nước chảy sang bên kia tới khi hai mặt ngang nhau.', 'Higher water creates greater bottom pressure, pushing water across until both surfaces match.') },
        { id: 'd5', answer: 0,
          ask: q('Đo lại hai vạch vừa kẻ bằng máy laser thấy tia laser đi đúng qua cả hai vạch.', 'Checking the two pencil marks with a laser level shows the beam hitting both marks.'),
          choices: [
            q('Cả ống nước lẫn máy laser đều cho ra cùng một mực ngang', 'Both the water hose and laser give the same level line'),
            q('Tia laser đã đẩy mặt nước trong ống dâng lên khớp vạch', 'The laser beam pushed the hose water up to match'),
            q('Chỉ có máy laser mới đo được mực ngang trên tường', 'Only a laser level can ever find a horizontal line')
          ],
          why: q('Hai vạch khớp với tia laser cho thấy cách lấy mực bằng nước nối liền cho độ ngang rất tin cậy.', 'Matching the laser beam confirms that connected water in a clear hose gives a reliable level line.') }
      ],
      pic: g2Pic
    }
  ];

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

  var NEED = 4, TASKS = ['p8kg-t1', 'p8kg-t2'];
  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-water-level-w', '.p8kg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8kg .wk-seg{flex-wrap:wrap}.p8kg .wk-seg button{min-height:46px;min-width:48px}.p8kg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8kg'), redraw = [];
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

    var pic = KL.svg.create(400, 260, {
      alt: q('Hình ống nước giả sử hoặc dấu hiệu lấy mực ngang cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed water hose or levelling clue picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game], c = now(), g = GAMES[st.game];
      return { pressed: !!s && s.pick === i, label: c.choices ? c.choices[i] : g.picks[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(TASKS[g]);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(now().ask));
      var raw = GAMES[st.game].pic(st.at[st.game], !!st.shown[st.game]);
      var inner = raw.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
      pic.innerHTML = inner;
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, oval: oval, poly: poly, brickPost: brickPost, waterHose: waterHose }
  };
  KL.registerWidget('p8-water-level/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

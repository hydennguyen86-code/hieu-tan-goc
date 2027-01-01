/* Widget: p8-ballpoint/lab — Phòng thử Bút bi viết ngửa / Ballpoint pen lab
 * Hai trò đoán trước:
 *  - Trò 0 "Viết được nhiều chữ hơn hay mau tắc hơn?" (6 ca × 3 chọn, cần 4): [0, 1, 1, 2, 2, 0]
 *  - Trò 1 "Dấu này nói gì?" (6 ca × 3 chọn, cần 4): [1, 0, 0, 2, 2, 1]
 * Số chữ và tình huống ở trò 0 đều là mô hình giả sử (mẫu viết ngửa được 20 chữ thì tắc).
 * Toàn bộ hình SVG tự vẽ, không dùng lại tài sản bên ngoài. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', DARK_BLUE = '#1e3a8a', RED = '#dc2626',
    GREEN = '#15803d', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    TIP = '#475569', BALL = '#cbd5e1', TUBE = '#f8fafc', PAPER = '#ffffff',
    BG = '#f8fafc', GREASE = '#fef08a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|Pa|kPa|chữ|lần|cây|đường|ngày|giọt|N\/m³)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|m|Pa|kPa|words?|times?|pens?|lines?|days?|drops?|N\/m³)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function bi(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function t(x, y, vi, en, opts) { return S.t(x, y, nbVi(vi), nbEn(en), opts); }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function lab(x, y, vi, en, fill) {
    return t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK });
  }

  /* ---------- reusable SVG drawing primitives (only M L H V Q C A Z) ---------- */
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2.4) + '"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw, extra) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || LINE) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + (fill || TIP) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }

  function penRefill(cx, cy, opts) {
    var o = opts || {};
    var dir = o.dir || 'down';
    var len = o.len || 86;
    var w = o.w || 16;
    var inkRatio = o.inkRatio !== undefined ? o.inkRatio : 0.65;
    var inkGap = o.inkGap || 0;
    var gas = !!o.gas;
    var grease = !!o.grease;
    var barrel = o.barrel || null;
    var angle = dir === 'up' ? 180 : (dir === 'tiltDown' ? -55 : (o.angle || 0));
    var halfW = w / 2;
    var topY = -len / 2;
    var botY = len / 2;
    var inkLen = Math.max(10, Math.round((len - 18) * inkRatio));
    var inkBot = botY - inkGap;
    var inkTop = Math.max(topY + 4, inkBot - inkLen);
    var s = '';
    if (barrel) {
      s += rect(-halfW - 5, topY - 4, w + 10, len + 12, barrel, LINE, 1.8, 5);
    }
    s += rect(-halfW, topY, w, len, TUBE, SLATE, 1.8, 3);
    if (gas) {
      s += rect(-halfW + 1.5, topY + 2, w - 3, Math.max(8, inkTop - topY - 4), '#dbeafe', BLUE, 1.2, 2);
      s += rect(-halfW + 1.5, inkTop - 4, w - 3, 5, AMBER, LINE, 1.1, 1);
    }
    if (grease) {
      s += rect(-halfW + 1.5, inkTop - 10, w - 3, 10, GREASE, AMBER, 1.2, 1);
    }
    s += rect(-halfW + 1.5, inkTop, w - 3, Math.max(6, inkBot - inkTop), DARK_BLUE, null, 0, 1);
    s += poly((-halfW) + ',' + botY + ' ' + halfW + ',' + botY + ' 4,' + (botY + 18) + ' -4,' + (botY + 18), TIP, LINE, 1.6);
    s += dot(0, botY + 20, 4.5, BALL, LINE, 1.5);
    return '<g transform="translate(' + cx + ',' + cy + ') rotate(' + angle + ')">' + s + '</g>';
  }

  function paperStrip(x, y, w, h, strokeKind) {
    var s = rect(x, y, w, h, PAPER, SLATE, 1.8, 4);
    if (strokeKind === 'solid') {
      s += path('M' + (x + 12) + ',' + (y + h / 2) + ' H' + (x + w - 12), BLUE, 3.2, ' stroke-linecap="round"');
    } else if (strokeKind === 'fade') {
      s += path('M' + (x + 12) + ',' + (y + h / 2) + ' H' + (x + Math.round(w * 0.45)), BLUE, 3, ' stroke-linecap="round"') +
        path('M' + (x + Math.round(w * 0.5)) + ',' + (y + h / 2) + ' H' + (x + Math.round(w * 0.72)), '#93c5fd', 2.2, ' stroke-dasharray="5 5"');
    } else if (strokeKind === 'broken') {
      s += path('M' + (x + 12) + ',' + (y + h / 2) + ' H' + (x + w - 12), BLUE, 2.8, ' stroke-dasharray="9 9" stroke-linecap="round"');
    } else if (strokeKind === 'paleStart') {
      s += path('M' + (x + 12) + ',' + (y + h / 2) + ' H' + (x + Math.round(w * 0.46)), '#93c5fd', 2.2, ' stroke-linecap="round"') +
        path('M' + (x + Math.round(w * 0.52)) + ',' + (y + h / 2) + ' H' + (x + w - 12), BLUE, 3.2, ' stroke-linecap="round"');
    }
    return s;
  }

  function tipCloseup(cx, cy, opts) {
    var o = opts || {};
    var s = '';
    s += poly((cx - 26) + ',' + (cy - 34) + ' ' + (cx + 26) + ',' + (cy - 34) + ' ' + (cx + 16) + ',' + (cy + 8) + ' ' + (cx - 16) + ',' + (cy + 8), TIP, LINE, 2);
    s += dot(cx, cy + 12, 16, BALL, LINE, 2);
    s += dot(cx - 5, cy + 7, 4, '#ffffff', null, 0);
    if (o.blob) {
      s += dot(cx + 13, cy + 20, 7, DARK_BLUE, LINE, 1.4) + dot(cx + 7, cy + 24, 4, DARK_BLUE, null, 0);
    }
    if (o.magnify) {
      s += dot(cx, cy + 10, 32, 'none', BLUE, 3) + path('M' + (cx + 23) + ',' + (cy + 33) + ' L' + (cx + 42) + ',' + (cy + 50), BLUE, 5, ' stroke-linecap="round"');
    }
    return s;
  }

  /* ---------- Game 1 (mode 0): More words or quits sooner? [0, 1, 1, 2, 2, 0] ---------- */
  var OPTS_G1 = [
    bi('Nhiều hơn 20 chữ', 'More than 20 words'),
    bi('Gần như vẫn thế', 'About the same'),
    bi('Ít hơn 20 chữ', 'Fewer than 20 words')
  ];

  function drawG1(c, revealed) {
    var s = rect(14, 16, 174, 148, BG, SLATE, 1.8, 10) +
      rect(212, 16, 174, 148, revealed ? '#eff6ff' : BG, revealed ? BLUE : SLATE, 1.8, 10);
    s += paperStrip(36, 26, 130, 20, 'fade') +
      penRefill(101, 104, { dir: 'up', len: 74, inkRatio: 0.65, inkGap: 14 });
    if (c.id === 'tilt') {
      s += paperStrip(234, 134, 130, 20, revealed ? 'solid' : 'none') +
        penRefill(294, 82, { dir: 'tiltDown', len: 74, inkRatio: 0.65, inkGap: 0 });
    } else if (c.id === 'barrel') {
      s += paperStrip(234, 26, 130, 20, revealed ? 'fade' : 'none') +
        penRefill(299, 104, { dir: 'up', len: 74, inkRatio: 0.65, inkGap: 14, barrel: '#f59e0b' });
    } else if (c.id === 'counter') {
      s += paperStrip(234, 26, 130, 20, revealed ? 'fade' : 'none') +
        penRefill(282, 104, { dir: 'up', len: 74, inkRatio: 0.65, inkGap: 14 }) +
        dot(348, 86, 12, '#fde68a', LINE, 1.6) +
        path('M332,126 Q348,104 364,126', LINE, 2.2);
    } else if (c.id === 'bigwords') {
      s += paperStrip(234, 26, 130, 20, revealed ? 'fade' : 'none') +
        penRefill(280, 104, { dir: 'up', len: 74, inkRatio: 0.65, inkGap: 14 }) +
        same(346, 114, 'AA', BLUE, 28);
    } else if (c.id === 'shake') {
      s += paperStrip(234, 26, 130, 20, revealed ? 'fade' : 'none') +
        penRefill(299, 104, { dir: 'up', len: 74, inkRatio: 0.5, inkGap: 28 }) +
        S.arrow(344, 72, 344, 128, SLATE, 3.6);
    } else if (c.id === 'gas') {
      s += paperStrip(234, 26, 130, 20, revealed ? 'solid' : 'none') +
        penRefill(299, 104, { dir: 'up', len: 74, inkRatio: 0.62, inkGap: 0, gas: true });
    }
    if (revealed) {
      var col = c.answer === 0 ? GREEN : (c.answer === 2 ? RED : AMBER);
      s += '<g class="found"><g class="badge" data-ans="' + c.answer + '">' +
        rect(220, 174, 160, 58, '#ffffff', col, 2.2, 8) +
        lab(300, 198, c.badge.vi, c.badge.en, col) +
        '</g></g>';
    } else {
      s += lab(300, 198, c.label.vi, c.label.en, BLUE);
    }
    s += lab(101, 198, 'mẫu: 20 chữ', 'base: 20 words', SLATE);
    return s;
  }

  var CASES_G1 = [
    {
      id: 'tilt', answer: 0, opts: OPTS_G1,
      title: bi('Nghiêng đầu chúc nhẹ', 'Tip tilted down'),
      label: bi('đầu hơi chúc', 'slightly down'),
      badge: bi('~45 chữ', '~45 words'),
      ask: bi('Giả sử mẫu viết ngửa thẳng được 20 chữ thì tắc. Đổi sang nằm nghiêng cho đầu bút hơi chúc xuống thì sao?', 'Base upward model quits at 20 words. What if you lie sideways so the tip tilts slightly down?'),
      why: bi('Giả sử viết được khoảng 45 chữ: đầu bút hơi chúc xuống nên trọng lượng kéo mực áp sát viên bi.', 'Model gives about 45 words: tilting the tip slightly down lets weight press ink onto the ball.')
    },
    {
      id: 'barrel', answer: 1, opts: OPTS_G1,
      title: bi('Đổi vỏ bút màu khác', 'Different barrel colour'),
      label: bi('đổi vỏ ngoài', 'new barrel'),
      badge: bi('~20 chữ', '~20 words'),
      ask: bi('Giữ nguyên ruột bút và tư thế viết ngửa thẳng lên, chỉ thay vỏ ngoài màu khác. Số chữ viết được ra sao?', 'Keep the same refill and upward angle, changing only the outer barrel colour. What happens?'),
      why: bi('Giả sử vẫn khoảng 20 chữ: vỏ nhựa bên ngoài không làm đổi phần mực bám quanh viên bi.', 'Model stays around 20 words: changing the outer plastic barrel does not change the ink at the ball.')
    },
    {
      id: 'counter', answer: 1, opts: OPTS_G1,
      title: bi('Đổi người đếm chữ', 'Different counter'),
      label: bi('đổi người đếm', 'new counter'),
      badge: bi('~20 chữ', '~20 words'),
      ask: bi('Vẫn cây bút ấy và cách viết ngửa ấy, chỉ nhờ bạn khác ngồi bên cạnh đếm số chữ. Số chữ viết được ra sao?', 'Same pen and upward writing, only another friend counts the words beside you. What happens?'),
      why: bi('Giả sử vẫn khoảng 20 chữ: đổi người đếm không tác động gì tới viên bi hay cột mực trong ruột.', 'Model stays around 20 words: who counts has no effect on the ball or the ink column inside.')
    },
    {
      id: 'bigwords', answer: 2, opts: OPTS_G1,
      title: bi('Viết chữ to gấp đôi', 'Twice as big letters'),
      label: bi('chữ to gấp 2', '2x big text'),
      badge: bi('~10 chữ', '~10 words'),
      ask: bi('Vẫn viết ngửa thẳng lên, nhưng con viết mỗi chữ to gấp đôi bình thường. Số chữ viết được trước khi tắc ra sao?', 'Still writing straight up, you write each word twice as big. How many words before it quits?'),
      why: bi('Giả sử chỉ còn khoảng 10 chữ: mỗi chữ to lấy đi nhiều mực quanh viên bi hơn nên mau hết lớp mực bám.', 'Model drops to about 10 words: bigger letters use up the thin coat of ink around the ball sooner.')
    },
    {
      id: 'shake', answer: 2, opts: OPTS_G1,
      title: bi('Lắc dồn mực về đuôi', 'Shaken toward tail'),
      label: bi('mực dồn đuôi', 'ink at tail'),
      badge: bi('~6 chữ', '~6 words'),
      ask: bi('Trước khi viết ngửa, con lắc mạnh làm mực dồn hẳn về phía đuôi ruột. Số chữ viết được ra sao?', 'Before writing upward, you shake the pen so ink shifts back toward the tail. How many words now?'),
      why: bi('Giả sử chỉ còn khoảng 6 chữ: mực đã rời xa viên bi ngay từ đầu nên chỉ còn rất ít mực bám.', 'Model drops to about 6 words: ink starts farther from the ball, leaving very little clinging ink.')
    },
    {
      id: 'gas', answer: 0, opts: OPTS_G1,
      title: bi('Ruột có khí nén đẩy', 'Pressurized refill'),
      label: bi('có khí nén', 'pressurized'),
      badge: bi('~60 chữ', '~60 words'),
      ask: bi('Vẫn viết ngửa thẳng lên, nhưng đổi sang ruột bút kín có khí nitrogen nén ở đuôi đẩy mực. Số chữ viết được ra sao?', 'Still writing straight up, you switch to a sealed refill with compressed nitrogen pushing the ink. What happens?'),
      why: bi('Giả sử vượt qua 60 chữ: khí nén ở đuôi đẩy mực áp sát viên bi dù đầu bút chĩa thẳng lên.', 'Model passes 60 words: compressed gas at the tail pushes ink onto the ball even upside down.')
    }
  ];

  /* ---------- Game 2 (mode 1): What does this clue say? [1, 0, 0, 2, 2, 1] ---------- */
  function drawG2(c, revealed) {
    var s = rect(14, 16, 224, 148, BG, SLATE, 1.8, 10) +
      rect(252, 16, 134, 148, revealed ? '#f0fdf4' : BG, revealed ? GREEN : SLATE, 1.8, 10, revealed ? '' : ' stroke-dasharray="6 4"');
    if (c.id === 'mark05') {
      s += rect(34, 58, 184, 64, '#e2e8f0', LINE, 2, 10) +
        poly('218,74 234,90 218,106', TIP, LINE, 1.6) +
        dot(236, 90, 3.5, BALL, LINE, 1.2) +
        t(126, 82, '0,5', '0.5', { size: 22, weight: 800, fill: BLUE });
    } else if (c.id === 'dot') {
      s += tipCloseup(114, 82, { magnify: true });
    } else if (c.id === 'oily') {
      s += paperStrip(36, 106, 180, 38, 'broken') +
        dot(90, 125, 10, '#fef08a', AMBER, 1.2) +
        dot(158, 122, 11, '#fef08a', AMBER, 1.2) +
        penRefill(126, 58, { dir: 'tiltDown', len: 54, inkRatio: 0.65 });
    } else if (c.id === 'grease') {
      s += penRefill(126, 88, { dir: 'down', len: 92, inkRatio: 0.55, grease: true }) +
        S.arrow(176, 62, 142, 62, AMBER, 3.6);
    } else if (c.id === 'pale') {
      s += paperStrip(36, 96, 180, 36, 'paleStart') +
        penRefill(172, 54, { dir: 'tiltDown', len: 48, inkRatio: 0.6 });
    } else if (c.id === 'blob') {
      s += tipCloseup(124, 84, { blob: true });
    }
    if (revealed) {
      s += '<g class="found">' +
        same(319, 104, 'ABC'[c.answer], GREEN, 42) +
        '</g>';
    } else {
      s += same(319, 104, '?', RED, 40);
    }
    s += lab(200, 198, c.label.vi, c.label.en, BLUE);
    return s;
  }

  var CASES_G2 = [
    {
      id: 'mark05', answer: 1,
      title: bi('Chữ 0.5 trên thân bút', '0.5 on barrel'),
      label: bi('trên thân ghi 0.5', '0.5 on the barrel'),
      ask: bi('Trên thân cây bút bi có in số 0.5. Con số này cho biết điều gì?', 'A ballpoint pen barrel has 0.5 printed on it. What does that number tell you?'),
      opts: [
        bi('A. Bút viết được 0,5 km thì hết mực', 'A. The pen writes 0.5 km before emptying'),
        bi('B. Đường kính viên bi là 0,5 mm', 'B. The tip ball is 0.5 mm wide'),
        bi('C. Chiều dài ruột mực là 0,5 m', 'C. The ink refill is 0.5 m long')
      ],
      why: bi('Đáp án B: các số 0.5, 0.7 hay 1.0 trên thân bút chỉ đường kính viên bi ở đầu bút tính bằng mm.', 'Answer B: numbers like 0.5, 0.7 or 1.0 on a pen barrel tell the ball diameter in millimetres.')
    },
    {
      id: 'dot', answer: 0,
      title: bi('Chấm tròn sáng ở đầu', 'Shiny dot at tip'),
      label: bi('chấm sáng đầu bút', 'shiny dot at tip'),
      ask: bi('Soi kính lúp ngay đầu nhọn bút bi thấy một chấm tròn sáng bóng. Đó là gì?', 'Under a magnifying glass, the pen tip shows a tiny shiny round dot. What is it?'),
      opts: [
        bi('A. Viên bi nhỏ nằm trong ổ kim loại', 'A. The tiny ball held in its socket'),
        bi('B. Giọt nước đọng bên ngoài đầu bút', 'B. A water drop stuck on the tip'),
        bi('C. Hạt bụi rơi từ giấy bám vào ống', 'C. A speck of paper dust in the tube')
      ],
      why: bi('Đáp án A: chấm tròn sáng đó chính là viên bi nhỏ kẹp vừa khít trong ổ kim loại để xoay khi viết.', 'Answer A: that tiny shiny dot is the ball held snugly in the metal socket so it can roll.')
    },
    {
      id: 'oily', answer: 0,
      title: bi('Nét đứt trên giấy dầu', 'Skips on oily paper'),
      label: bi('giấy thấm dầu', 'oily paper'),
      ask: bi('Bút còn nhiều mực và viết bình thường, nhưng quẹt lên tờ giấy thấm dầu thì nét đứt khúc. Dấu này nói gì?', 'The pen has plenty of ink and writes fine elsewhere, yet skips on oily paper. What does this show?'),
      opts: [
        bi('A. Giấy trơn làm viên bi trượt, ít lăn', 'A. Slick paper makes the ball slide, not roll'),
        bi('B. Giấy dầu hút ngược hết mực lên đuôi', 'B. Oily paper pulls ink back to the tail'),
        bi('C. Dầu làm viên bi nở to kẹt cứng ổ', 'C. Oil swells the ball so it jams')
      ],
      why: bi('Đáp án A: mặt giấy dính dầu quá trơn làm giảm lực ma sát nên viên bi bị trượt thay vì lăn đều.', 'Answer A: oil lowers friction so the ball slides instead of rolling smoothly to transfer ink.')
    },
    {
      id: 'grease', answer: 2,
      title: bi('Khúc trong trên cột mực', 'Clear plug above ink'),
      label: bi('khúc chất trong', 'clear plug'),
      ask: bi('Nhìn phía trên cột mực trong ruột bút có một khúc chất trong như mỡ. Nó để làm gì?', 'Above the ink column in a refill sits a clear grease-like plug. What is it for?'),
      opts: [
        bi('A. Báo hiệu ruột bút đã bị hỏng', 'A. It warns that the refill is broken'),
        bi('B. Đổ thêm để làm ruột bút nặng hơn', 'B. Added just to make the pen heavier'),
        bi('C. Giữ mực khỏi khô và khỏi chảy ngược', 'C. Keeps ink from drying or leaking back')
      ],
      why: bi('Đáp án C: lớp chất trong như mỡ bịt sát mặt trên cột mực, tụt theo mực để giữ mực khỏi khô và khỏi chảy ngược.', 'Answer C: the clear follower plug moves down with the ink, keeping it from drying out or flowing backward.')
    },
    {
      id: 'pale', answer: 2,
      title: bi('Nét đầu bị nhạt màu', 'Pale first stroke'),
      label: bi('nét đầu bị nhạt', 'pale first line'),
      ask: bi('Bút bỏ quên vài ngày không đậy nắp, nét đầu tiên bị nhạt rồi mới đậm lại. Vì sao?', 'A pen left uncapped for days starts with a pale stroke before turning dark again. Why?'),
      opts: [
        bi('A. Trọng lượng cột mực vừa mới phục hồi', 'A. The ink column weight just came back'),
        bi('B. Giấy ban đầu chưa hút được mực đặc', 'B. Paper at first cannot hold thick ink'),
        bi('C. Lớp mực mỏng ngoài viên bi đã khô bớt', 'C. The thin ink coat on the ball dried')
      ],
      why: bi('Đáp án C: lớp mực mỏng lộ ra ngoài viên bi khô bớt khi để hở; lăn vài vòng thì lớp mực mới bên trong ra theo.', 'Answer C: the exposed thin coat on the ball dries slightly; rolling brings fresh ink from inside.')
    },
    {
      id: 'blob', answer: 1,
      title: bi('Cục mực đọng đầu bút', 'Ink blob at tip'),
      label: bi('cục mực nhỏ', 'small ink blob'),
      ask: bi('Viết lâu thấy quanh đầu bút đọng một cục mực nhỏ dễ làm lem tay. Đó là gì?', 'After long writing, a tiny blob of ink builds up around the pen tip and smudges. What is it?'),
      opts: [
        bi('A. Viên bi bằng kim loại đã tan ra', 'A. The metal ball has melted away'),
        bi('B. Mực thừa gom lại quanh miệng ổ bi', 'B. Extra ink gathered around the socket rim'),
        bi('C. Không khí ngoài trời đông thành mực', 'C. Outside air turned into solid ink')
      ],
      why: bi('Đáp án B: khi viết lâu, một ít mực đặc bám dư trên viên bi gom lại quanh miệng ổ kim loại thành cục nhỏ.', 'Answer B: over time, surplus thick ink on the rolling ball collects around the rim of the socket.')
    }
  ];

  var GAMES = [
    { id: 'more', name: bi('Viết được nhiều chữ hơn hay mau tắc hơn?', 'More words or quits sooner?'), task: 'p8nb-t1', cases: CASES_G1, draw: drawG1 },
    { id: 'clue', name: bi('Dấu này nói gì?', 'What does this clue say?'), task: 'p8nb-t2', cases: CASES_G2, draw: drawG2 }
  ];
  var NEED = 4;

  var model = {
    GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      penRefill: penRefill, paperStrip: paperStrip, tipCloseup: tipCloseup
    }
  };

  function mount(el, ctx) {
    var h = KL.ui.h;
    var mode = 0, idx = 0;
    var done = {}, lock = {}, picked = {};

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var picBox = S.el('svg', { 'data-role': 'picture', viewBox: '0 0 400 244', class: 'wk-svg' });
    var askEl = h('p.wk-ask');
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var msgEl = h('div.wk-msg', { 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, gi) {
      var b = h('button.wk-btn', { type: 'button', 'data-value': String(gi) });
      setBi(b, g.name);
      b.addEventListener('click', function () { mode = gi; idx = 0; render(); });
      modeRow.appendChild(b);
      return b;
    });
    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (ci) {
      var b = h('button.wk-btn', { type: 'button', 'data-value': String(ci) });
      b.addEventListener('click', function () { idx = ci; render(); });
      caseRow.appendChild(b);
      return b;
    });
    var pickBtns = [0, 1, 2].map(function (pi) {
      var b = h('button.wk-btn', { type: 'button', 'data-value': String(pi) });
      b.addEventListener('click', function () { onPick(pi); });
      pickRow.appendChild(b);
      return b;
    });

    el.appendChild(modeRow);
    el.appendChild(caseRow);
    el.appendChild(picBox);
    el.appendChild(askEl);
    el.appendChild(pickRow);
    el.appendChild(msgEl);

    function key(g, i) { return g + ':' + i; }
    function countDone(g) {
      var n = 0;
      GAMES[g].cases.forEach(function (_, i) { if (done[key(g, i)]) n++; });
      return n;
    }
    function unlockLocked(g, exceptKey) {
      var unlocked = false;
      GAMES[g].cases.forEach(function (_, i) {
        var k = key(g, i);
        if (k !== exceptKey && lock[k]) {
          delete lock[k];
          delete picked[k];
          unlocked = true;
        }
      });
      return unlocked;
    }

    var lastNotice = null;

    function onPick(pi) {
      var g = GAMES[mode], c = g.cases[idx], id = key(mode, idx);
      if (done[id] || lock[id]) {
        lastNotice = bi('Câu này đã hiện kết quả rồi. Con chọn câu khác nhé.', 'This case already showed its result. Try another case.');
        render();
        return;
      }
      picked[id] = pi;
      if (pi === c.answer) {
        done[id] = true;
        var reopened = unlockLocked(mode, id);
        var n = countDone(mode);
        if (n >= NEED && ctx && ctx.done) ctx.done(g.task);
        lastNotice = bi(
          c.why.vi + (reopened ? ' Câu sai trước đó đã mở lại rồi.' : '') + ' (' + n + '/' + NEED + ')',
          c.why.en + (reopened ? ' Your earlier locked case is open again.' : '') + ' (' + n + '/' + NEED + ')'
        );
      } else {
        lock[id] = true;
        var allLocked = g.cases.every(function (_, i) { var ki = key(mode, i); return done[ki] || lock[ki]; });
        if (allLocked) {
          unlockLocked(mode, null);
          lastNotice = bi(
            c.why.vi + ' Các câu đã mở lại, con bấm thử lại một câu nhé.',
            c.why.en + ' Cases are open again—pick one to try again.'
          );
        } else {
          lastNotice = bi(
            c.why.vi + ' Đoán đúng một câu khác để mở lại câu này.',
            c.why.en + ' Get another case right to unlock this one.'
          );
        }
      }
      render();
    }

    function setBi(node, obj) {
      node.innerHTML = '';
      node.appendChild(h('span', { class: 'vi' }, obj.vi));
      node.appendChild(h('span', { class: 'en' }, obj.en));
    }

    function render() {
      var g = GAMES[mode], c = g.cases[idx], k = key(mode, idx);
      var revealed = !!(done[k] || lock[k]);
      modeBtns.forEach(function (b, gi) {
        b.setAttribute('aria-pressed', gi === mode ? 'true' : 'false');
      });
      caseBtns.forEach(function (b, ci) {
        var ki = key(mode, ci);
        b.setAttribute('aria-pressed', ci === idx ? 'true' : 'false');
        b.setAttribute('data-mark', done[ki] ? 'ok' : (lock[ki] ? 'lock' : ''));
        setBi(b, g.cases[ci].title);
      });
      pickBtns.forEach(function (b, pi) {
        setBi(b, c.opts[pi]);
        b.setAttribute('aria-pressed', picked[k] === pi ? 'true' : 'false');
      });
      picBox.innerHTML = g.draw(c, revealed);
      setBi(askEl, c.ask);
      if (lastNotice) {
        setBi(msgEl, lastNotice);
        lastNotice = null;
      } else if (revealed) {
        setBi(msgEl, c.why);
      } else {
        setBi(msgEl, bi('Con đoán trước rồi bấm chọn nhé.', 'Make your guess first, then press an option.'));
      }
    }

    render();
  }
  mount.model = model;
  KL.widgets['p8-ballpoint/lab'] = mount;
})(typeof window !== 'undefined' ? window : globalThis);

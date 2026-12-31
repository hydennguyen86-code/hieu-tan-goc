/* Interactive widget for c8-incense-coil: two predict-first games (faster/slower burn & coil clues).
 * Game 1 changes one feature on an assumed sample incense stick/coil; Game 2 reads six real clues. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', RED = '#dc2626', ORANGE = '#f97316', BLUE = '#1d4ed8', GREEN = '#15803d',
    BROWN = '#92400e', ASH = '#94a3b8', LINE = '#334155', SKY = '#e0f2fe', SURF = '#0284c7',
    SLATE = '#64748b', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m\/s|m|°C|giờ|phút|câu|lần|vòng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m\/s|m|°C|hours?|min|cases?|times?|rings?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Horizontal incense stick with brown body, glowing red-orange tip, grey ash & smoke wisp */
  function stick(x, y, len, opts) {
    opts = opts || {};
    var stem = opts.stemColor || '#d97706';
    var s = path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + 22), stem, 3.5, ' stroke-linecap="round"') +
      path('M' + r1(x + 22) + ',' + r1(y) + ' H' + r1(x + 22 + len), BROWN, 5.5, ' stroke-linecap="round"');
    var tx = x + 22 + len;
    if (!opts.out) {
      s += dot(tx + 2, y, 4.2, ORANGE) + dot(tx + 2, y, 2.2, RED) +
        path('M' + r1(tx + 4) + ',' + r1(y - 6) + ' Q' + r1(tx + 10) + ',' + r1(y - 18) + ' ' + r1(tx + 2) + ',' + r1(y - 28), ASH, 2);
    }
    return s;
  }

  /* Flat spiral coil made of non-touching circular arcs (rx === ry for Rule 91) */
  function coil(cx, cy, rOut, opts) {
    opts = opts || {};
    var c1 = opts.allAsh ? ASH : BROWN;
    var s = '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(rOut) + '" fill="none" stroke="' + c1 + '" stroke-width="4" stroke-dasharray="170 28"/>' +
      '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(rOut - 10) + '" fill="none" stroke="' + c1 + '" stroke-width="4"/>' +
      '<circle cx="' + r1(cx) + '" cy="' + r1(cy) + '" r="' + r1(rOut - 20) + '" fill="none" stroke="' + c1 + '" stroke-width="3.6"/>' +
      dot(cx, cy, 3.5, SLATE);
    if (opts.glow) {
      s += dot(cx + rOut, cy - 2, 4.2, ORANGE) + dot(cx + rOut, cy - 2, 2.2, RED);
    }
    if (opts.twoGlow) {
      s += dot(cx + rOut, cy - 2, 4.2, ORANGE) + dot(cx + rOut - 10, cy - 2, 4.2, RED);
    }
    return s;
  }

  function resBox(ans) {
    var s = '<g class="found">' + rect(222, 26, 158, 134, '#f8fafc', SURF, 2.2, 10);
    if (ans === 0) {
      s += stick(250, 114, 62) + dot(322, 106, 4.5, RED) +
        lab(301, 52, 'nhanh hơn', 'faster', GREEN);
    } else if (ans === 1) {
      s += stick(250, 114, 62) +
        lab(301, 52, 'như cũ', 'same', BLUE);
    } else {
      s += stick(250, 114, 62, { out: true }) + dot(314, 114, 3.5, SLATE) +
        lab(301, 52, 'chậm/tắt', 'slower/out', RED);
    }
    return s + '</g>';
  }

  /* Game 1: "Nhang cháy nhanh hơn hay chậm hơn?" — [1, 2, 2, 0, 0, 1] */
  function drawG1(i, done) {
    var left = rect(22, 26, 158, 134, SKY, SLATE, 2, 10);
    if (i === 0) {
      /* Blue-dyed bamboo stem, same brown powder */
      left += stick(46, 108, 66, { stemColor: GREEN });
    } else if (i === 1) {
      /* Damp incense with water drops */
      left += stick(46, 114, 66) +
        dot(78, 86, 4, BLUE) + dot(98, 76, 4, BLUE) + dot(116, 88, 4, BLUE);
    } else if (i === 2) {
      /* Covered inside closed glass jar */
      left += rect(54, 46, 94, 96, '#ffffff', SLATE, 2.2, 10) +
        rect(74, 38, 54, 10, SLATE, LINE, 1.5, 3) +
        stick(66, 112, 46);
    } else if (i === 3) {
      /* Gentle steady breeze toward glowing tip */
      left += stick(44, 114, 64) +
        go(162, 102, 138, 102, BLUE, 3.5) + go(162, 120, 138, 120, BLUE, 3.5);
    } else if (i === 4) {
      /* Oxygen-rich jar with many blue oxygen dots */
      left += rect(46, 42, 110, 104, '#eff6ff', BLUE, 2, 10) +
        stick(56, 112, 54) +
        dot(76, 64, 3.5, BLUE) + dot(102, 58, 3.5, BLUE) + dot(130, 68, 3.5, BLUE) +
        dot(140, 92, 3.5, BLUE) + dot(126, 84, 3.5, BLUE);
    } else {
      /* Porcelain dish swapped from white to blue */
      left += stick(46, 96, 66) +
        ellipse(100, 134, 52, 12, '#bfdbfe', BLUE, 2);
    }
    var right = done ? resBox(GAMES[0].cases[i].answer) :
      rect(222, 26, 158, 134, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="6 4"') + same(301, 104, '?', RED, 38);
    var foot = [
      lab(200, 198, 'nhuộm chân tăm', 'dyed bamboo stem', INK),
      lab(200, 198, 'nhang hút ẩm', 'damp incense', BLUE),
      lab(200, 198, 'úp kín trong lọ', 'sealed in jar', RED),
      lab(200, 198, 'quạt gió rất nhẹ', 'gentle breeze', GREEN),
      lab(200, 198, 'bình giàu oxygen', 'oxygen-rich jar', GREEN),
      lab(200, 198, 'đổi đĩa sứ xanh', 'blue ash dish', INK)
    ][i];
    return '<rect width="400" height="240" rx="16" fill="#f1f5f9"/>' + left + go(186, 94, 216, 94, SURF, 4) + right + foot;
  }

  /* Game 2: "Dấu này nói gì?" — [2, 0, 0, 1, 1, 2] */
  function drawG2(i, done) {
    var s = '<rect width="400" height="240" rx="16" fill="#f1f5f9"/>' +
      rect(24, 24, 352, 138, SKY, SLATE, 2, 10);
    if (i === 0) {
      /* Full grey spiral of ash on white dish */
      s += ellipse(200, 134, 78, 18, '#ffffff', SLATE, 2) +
        coil(200, 104, 30, { allAsh: true });
    } else if (i === 1) {
      /* Unburned brown segment with blackened dead tip */
      s += ellipse(200, 136, 78, 16, '#ffffff', SLATE, 2) +
        path('M130,112 H214', ASH, 5, ' stroke-linecap="round"') +
        path('M214,112 H274', BROWN, 5.5, ' stroke-linecap="round"') +
        dot(214, 112, 4.5, INK);
    } else if (i === 2) {
      /* Gentle blow makes red dot glow brighter */
      s += stick(110, 116, 86) + dot(220, 116, 7, ORANGE) + dot(220, 116, 4, RED) +
        go(286, 116, 246, 116, BLUE, 4);
    } else if (i === 3) {
      /* Cold glass cup held high above shows water mist */
      s += stick(106, 136, 76) +
        rect(178, 44, 62, 54, '#ffffff', SLATE, 2, 6) +
        dot(194, 78, 3, BLUE) + dot(208, 72, 3, BLUE) + dot(224, 80, 3, BLUE) +
        path('M204,126 Q212,112 204,102', ASH, 2);
    } else if (i === 4) {
      /* Balance scale: ash pan is much lighter than whole coil */
      s += path('M120,116 L280,92', LINE, 3.5) + path('M200,104 V146 M174,146 H226', LINE, 3) +
        rect(104, 118, 36, 12, BROWN, LINE, 1.5, 3) +
        rect(262, 94, 34, 8, ASH, SLATE, 1.5, 3);
    } else {
      /* Two glowing dots on two adjacent rings touching */
      s += coil(200, 108, 32, { twoGlow: true });
    }
    var badge = done ? '<g class="found">' + rect(62, 32, 276, 56, '#ffffff', GREEN, 2.2, 8) + [
      lab(200, 56, 'cháy lần lượt hết', 'burned in order', GREEN),
      lab(200, 56, 'đã tắt nửa chừng', 'went out midway', RED),
      lab(200, 56, 'thêm oxygen: nhanh', 'more oxygen: fast', ORANGE),
      lab(200, 56, 'cháy sinh hơi nước', 'makes water vapour', BLUE),
      lab(200, 56, 'khí và khói bay đi', 'gas & smoke left', SLATE),
      lab(200, 56, 'hai vòng chạm nhau', 'two rings touched', RED)
    ][i] + '</g>' : '';
    var cap = [
      lab(200, 198, 'vòng tàn xám nguyên', 'full grey ash coil', INK),
      lab(200, 198, 'đoạn nâu đầu đen', 'brown stub, black tip', INK),
      lab(200, 198, 'thổi nhẹ: sáng rực', 'gentle blow: bright', INK),
      lab(200, 198, 'cốc lạnh mờ hơi', 'cold glass fogs up', INK),
      lab(200, 198, 'tàn nhẹ hơn hẳn', 'ash much lighter', INK),
      lab(200, 198, 'hai chấm đỏ cạnh nhau', 'two glows side by side', INK)
    ][i];
    return s + badge + cap;
  }

  var G1_OPTS = [
    q('Cháy nhanh hơn', 'Burns faster'),
    q('Gần như vẫn thế', 'About the same'),
    q('Cháy chậm hơn hoặc tắt', 'Burns slower or goes out')
  ];

  var GAMES = [
    {
      name: q('Nhang cháy nhanh hơn hay chậm hơn?', 'Faster or slower burn?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ so với sợi nhang mẫu (bột ép vừa, khô, phòng lặng gió). Con đoán tốc độ cháy đổi ra sao.',
        'Each case changes one feature on an assumed sample stick (medium-packed, dry, still air). Guess how burning speed changes.'),
      task: 'c8nh-t1',
      cases: [
        { id: 'm1', answer: 1, opts: G1_OPTS,
          ask: q('Giả sử nhuộm phần chân tăm tre của sợi nhang mẫu sang màu xanh, phần bột giữ nguyên.', 'Suppose the bamboo base of the sample stick is dyed green while the powder stays the same.'),
          why: q('Màu nhuộm ở chân tăm không đổi diện tích tiếp xúc hay oxygen ở đầu bột nên tốc độ cháy gần như vẫn thế.', 'Dye on the bare bamboo stem does not change oxygen or powder packing, so burn speed stays about the same.') },
        { id: 'm2', answer: 2, opts: G1_OPTS,
          ask: q('Giả sử để sợi nhang mẫu hút ẩm ngoài không khí suốt mấy ngày mưa.', 'Suppose the sample incense absorbs moisture in the air over several rainy days.'),
          why: q('Bột ẩm tốn nhiệt để làm bay hơi nước nên đầu nhang hạ nhiệt, cháy chậm lại hoặc tắt.', 'Damp powder uses up heat evaporating water, cooling the tip so it slows down or goes out.') },
        { id: 'm3', answer: 2, opts: G1_OPTS,
          ask: q('Giả sử úp sợi nhang mẫu vào trong một chiếc lọ đậy kín, chỉ còn ít không khí.', 'Suppose the sample incense is sealed inside a closed jar with very little air left.'),
          why: q('Không khí trong lọ kín nhanh hết oxygen nên phản ứng cháy chậm dần rồi tắt hẳn.', 'A sealed jar soon runs short of oxygen, so the glowing reaction slows down and goes out.') },
        { id: 'm4', answer: 0, opts: G1_OPTS,
          ask: q('Giả sử quạt rất nhẹ một luồng gió đều thổi tới đầu chấm đỏ của sợi nhang mẫu.', 'Suppose a very gentle steady breeze blows onto the glowing tip of the sample stick.'),
          why: q('Gió nhẹ đưa thêm oxygen mới tới bề mặt chấm đỏ mà chưa kịp thổi nguội nên cháy nhanh hơn một ít.', 'A gentle breeze brings fresh oxygen to the tip without cooling it too much, speeding up the burn slightly.') },
        { id: 'm5', answer: 0, opts: G1_OPTS,
          ask: q('Giả sử người lớn đưa sợi nhang mẫu vào bình có nhiều oxygen hơn không khí trong phòng thí nghiệm.', 'Suppose an adult places the sample stick into a lab jar richer in oxygen than normal air.'),
          why: q('Nồng độ oxygen cao hơn làm phản ứng cháy ở bề mặt xảy ra mạnh và nhanh hơn rõ rệt.', 'Higher oxygen concentration makes the surface burning reaction noticeably hotter and faster.') },
        { id: 'm6', answer: 1, opts: G1_OPTS,
          ask: q('Giả sử đổi chiếc đĩa sứ hứng tàn phía dưới từ màu trắng sang màu xanh.', 'Suppose the porcelain ash dish underneath is swapped from white to blue.'),
          why: q('Chiếc đĩa chỉ hứng tàn phía dưới, không đổi gió, độ ẩm hay oxygen nên nhang cháy gần như vẫn thế.', 'The dish only catches ash below and changes neither air nor moisture, so burn speed stays the same.') }
      ]
    },
    {
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế quanh cuộn nhang rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real incense clue carefully, then pick Choice A, B or C that explains it best.'),
      task: 'c8nh-t2',
      cases: [
        { id: 'c1', answer: 2,
          ask: q('Sáng ra trên đĩa sứ còn một vòng tàn xám mảnh nằm nguyên hình xoắn ốc.', 'By morning, a thin grey ring of ash lies in a complete spiral on the porcelain dish.'),
          opts: [
            q('A. Cả cuộn nhang bùng cháy cùng một lúc rồi tắt ngay', 'A. The whole coil burst into flame all at once'),
            q('B. Bột nhang chưa cháy mà chỉ đổi màu sang xám vì ẩm', 'B. The powder never burned and just turned grey from damp'),
            q('C. Chấm đỏ đã cháy âm ỉ lần lượt từ đầu ngoài tới cuối vòng', 'C. The glowing tip burned steadily in turn from outer tip to end')
          ],
          why: q('Vòng tàn giữ nguyên dáng xoắn ốc cho thấy nhang cháy êm, lần lượt từng đoạn nhỏ suốt đêm.', 'An intact ash spiral shows the coil glowed steadily piece by piece from start to finish.') },
        { id: 'c2', answer: 0,
          ask: q('Sáng hôm sau thấy giữa vòng vẫn còn một đoạn bột nâu chưa cháy, đầu đoạn ấy đen.', 'Next morning, a brown unburned stretch remains inside the coil with a blackened tip.'),
          opts: [
            q('A. Nhang đã tắt nửa chừng vì nhiệt mất nhanh hơn nhiệt sinh ra', 'A. The coil went out midway as heat left faster than it formed'),
            q('B. Đoạn nâu đó làm bằng đất sét nên không bao giờ cháy được', 'B. That brown stretch is clay so it can never burn at all'),
            q('C. Chấm đỏ nhảy ngược ra đầu ngoài nên bỏ sót đoạn giữa', 'C. The glowing tip jumped backward and skipped the middle')
          ],
          why: q('Đầu đoạn bột đen nhưng không còn đỏ cho thấy nhang tắt giữa chừng khi đầu nhang mất nhiệt.', 'A darkened tip on unburned brown powder shows the smouldering reaction died out midway.') },
        { id: 'c3', answer: 0,
          ask: q('Khi thổi thật nhẹ vào đầu nhang đang cháy âm ỉ, chấm đỏ liền sáng rực lên.', 'When someone blows very gently on a glowing tip, the red dot brightens up.'),
          opts: [
            q('A. Luồng khí nhẹ đưa thêm oxygen tới bề mặt nên phản ứng nhanh hơn', 'A. Gentle air brings extra oxygen so the reaction speeds up'),
            q('B. Hơi thở làm nguội đầu nhang nên chấm đỏ đổi màu sáng hơn', 'B. Breath cools the tip down so the dot looks brighter'),
            q('C. Luồng khí nén bột chặt hơn nên nhiệt toả ra nhiều hơn', 'C. Air packs the powder tighter so more heat comes out')
          ],
          why: q('Thổi nhẹ cung cấp thêm oxygen cho lớp bột nóng trên bề mặt, làm tốc độ phản ứng tăng nên chấm đỏ sáng hơn.', 'Gentle air supplies fresh oxygen to the hot surface, speeding up the reaction and brightening the glow.') },
        { id: 'c4', answer: 1,
          ask: q('Người lớn giơ một cái cốc thuỷ tinh lạnh ở cao phía trên cuộn nhang đang cháy, thành cốc mờ hơi nước.', 'An adult holds a cool glass cup high above a glowing coil, and mist forms on the glass.'),
          opts: [
            q('A. Chiếc đĩa sứ bên dưới bốc nước lên làm mờ thành cốc', 'A. Water rose up from the dry porcelain dish onto the cup'),
            q('B. Phản ứng cháy của nhang có sinh ra hơi nước bay lên cùng khói', 'B. Burning incense produces water vapour rising with the smoke'),
            q('C. Cốc thuỷ tinh tự tan chảy một lớp mỏng khi gặp khói ấm', 'C. The glass cup melted a thin layer in the warm smoke')
          ],
          why: q('Bột gỗ phản ứng với oxygen sinh ra khí carbon dioxide và hơi nước; gặp thành cốc lạnh, hơi nước ngưng tụ làm mờ.', 'Wood powder reacts with oxygen to form carbon dioxide and water vapour, which condenses on cool glass.') },
        { id: 'c5', answer: 1,
          ask: q('Cân cuộn nhang trước khi thắp rồi cân chỗ tàn xám sau khi cháy hết, thấy tàn nhẹ hơn hẳn.', 'Weighing a coil before lighting and its grey ash afterward shows the ash is far lighter.'),
          opts: [
            q('A. Vật chất đã biến mất hoàn toàn vì nhiệt làm mất khối lượng', 'A. Matter vanished completely because heat destroys mass'),
            q('B. Phần lớn khối lượng đã biến thành khí carbon dioxide, hơi nước và khói bay đi', 'B. Most of the mass turned into carbon dioxide, water vapour and smoke'),
            q('C. Một nửa lượng bột rơi xuyên qua đĩa sứ xuống bàn', 'C. Half of the powder leaked right through the porcelain dish')
          ],
          why: q('Khi cháy, phần lớn chất trong bột gỗ tạo thành khí và khói bay vào không khí, chỉ còn ít tàn rắn ở lại đĩa.', 'Most of the wood powder becomes gases and smoke drifting into the air, leaving only light solid ash.') },
        { id: 'c6', answer: 2,
          ask: q('Quan sát cuộn nhang thấy hai chấm đỏ cùng đang cháy song song trên hai vòng sát cạnh nhau.', 'Looking at the coil, two glowing red dots are burning side by side on neighbouring rings.'),
          opts: [
            q('A. Nhang vòng bình thường luôn tự tách thành hai chấm đỏ', 'A. Normal coils always split into two glowing tips on their own'),
            q('B. Gió nhẹ đã thổi chấm đỏ vỡ đôi bay sang vòng trong', 'B. A gentle breeze blew the glowing dot in half onto the inner ring'),
            q('C. Hai vòng nhang đã chạm vào nhau nên lửa âm nhảy sang vòng kế', 'C. Two rings touched so the smouldering glow jumped across')
          ],
          why: q('Các vòng phải cách nhau một khoảng; nếu chạm nhau, nhiệt ở chấm đỏ truyền thẳng sang làm vòng kế cùng cháy.', 'Coil rings must stay separated; where two rings touch, heat passes across and starts a second glowing spot.') }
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
    KL.ui.addStyle('c8-incense-coil-w', '.c8nh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8nh .wk-seg{flex-wrap:wrap}.c8nh .wk-seg button{min-height:46px;min-width:48px}.c8nh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8nh'), redraw = [];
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
  KL.registerWidget('c8-incense-coil/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

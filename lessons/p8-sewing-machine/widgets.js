/* Widget: p8-sewing-machine/lab — hai trò đoán trước (nhóm nút chuẩn wk-seg / wk-msg). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card, t = S.t, ar = S.arrow;

  var INK = '#0f172a', BORDER = '#64748b', BG = '#f8fafc', LINE = '#334155',
    FABRIC1 = '#fef3c7', FABRIC2 = '#fde68a', FABRIC_S = '#d97706',
    NEEDLE = '#94a3b8', NEEDLE_S = '#475569',
    TOP_T = '#dc2626', BOT_T = '#1d4ed8', HOOK = '#ea580c',
    FOOT = '#475569', FEED = '#92400e',
    RED = '#dc2626', GREEN = '#15803d', BLUE = '#1d4ed8', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|mũi|phút|giây|cuộn|câu|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|stitches?|min|s|spools?|cases?|times?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  function path(d, stroke, w, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }

  /* Two layered light-yellow fabric strips */
  function fabric(x, y, w) {
    return rect(x, y, w, 12, FABRIC1, FABRIC_S, 1.4, 2) +
      rect(x, y + 12, w, 12, FABRIC2, FABRIC_S, 1.4, 2);
  }
  /* Grey needle pointing down with eye near tip */
  function needle(cx, yTop, yTip, eyeNearTip) {
    var eyeY = eyeNearTip ? yTip - 14 : yTop + 12;
    return poly((cx - 4) + ',' + yTop + ' ' + (cx + 4) + ',' + yTop + ' ' + (cx + 4) + ',' + (yTip - 12) + ' ' + cx + ',' + yTip + ' ' + (cx - 4) + ',' + (yTip - 12), NEEDLE, NEEDLE_S, 1.5) +
      dot(cx, eyeY, 2.2, '#ffffff', NEEDLE_S, 1.2);
  }
  /* Presser foot (dark grey) pressing on fabric */
  function foot(x, y) {
    return rect(x, y - 24, 8, 22, FOOT, LINE, 1.2, 2) +
      rect(x - 14, y - 6, 36, 7, FOOT, LINE, 1.4, 2);
  }
  /* Feed dogs (brown sawtooth) under fabric */
  function feedDogs(x, y, count) {
    var s = '', n = count || 5;
    for (var i = 0; i < n; i++) {
      var bx = x + i * 14;
      s += poly(bx + ',' + (y + 10) + ' ' + (bx + 7) + ',' + y + ' ' + (bx + 14) + ',' + (y + 10), FEED, '#451a03', 1.2);
    }
    return s;
  }
  /* Bobbin (round spool with blue lower thread) */
  function bobbin(cx, cy, r) {
    var rr = r || 18;
    return dot(cx, cy, rr, '#e2e8f0', LINE, 1.8) +
      dot(cx, cy, rr - 5, BOT_T, '#1e3a8a', 1.4) +
      dot(cx, cy, 5, '#ffffff', LINE, 1.4);
  }
  /* Rotary hook (orange curved blade) */
  function hookBlade(cx, cy) {
    return path('M' + (cx - 20) + ',' + (cy + 10) + ' A22,22 0 1,1 ' + (cx + 18) + ',' + (cy - 10) + ' L' + (cx + 10) + ',' + (cy - 2), HOOK, 4.5);
  }
  /* Seam preview bar with stitches of given length */
  function seamBar(x, y, lenPx, stitchStep, color, attr) {
    var s = rect(x, y, lenPx, 16, FABRIC1, FABRIC_S, 1.4, 3, attr || '');
    for (var sx = x + 6; sx < x + lenPx - 6; sx += stitchStep) {
      var ex = Math.min(sx + stitchStep * 0.6, x + lenPx - 5);
      s += path('M' + sx + ',' + (y + 8) + ' H' + ex, color || TOP_T, 2.6);
    }
    return s;
  }

  function badge(ans) {
    var c = ans === 0 ? GREEN : (ans === 1 ? AMBER : BLUE);
    var vi = ans === 0 ? 'Dài hơn' : (ans === 1 ? 'Vẫn 1 m' : 'Ngắn hơn');
    var en = ans === 0 ? 'Longer' : (ans === 1 ? 'Still 1 m' : 'Shorter');
    return rect(240, 14, 146, 130, '#ffffff', c, 2.5, 12, ' class="badge" data-ans="' + ans + '"') +
      t(313, 86, nbVi(vi), nbEn(en), { size: 22, weight: 800, fill: c });
  }

  function unknownBox() {
    return rect(240, 14, 146, 130, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') +
      t(313, 94, '?', '?', { size: 40, weight: 800, fill: RED });
  }

  function lab(x, y, vi, en, fill) {
    return t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK });
  }

  function drawGame0(c, revealed) {
    var scene = rect(14, 14, 214, 130, BG, BORDER, 1.8, 10);
    if (c.id === 'fast') {
      scene += seamBar(26, 38, 92, 14, TOP_T, ' data-len="100"') +
        seamBar(26, 86, revealed ? 148 : 92, 14, TOP_T, ' data-len="' + (revealed ? 160 : 100) + '"') +
        path('M130,46 H170 M154,38 L170,46 L154,54', BLUE, 2.4) +
        path('M182,80 L198,94 L182,108', GREEN, 3);
    } else if (c.id === 'short') {
      scene += seamBar(26, 38, 112, 18, TOP_T, ' data-len="100"') +
        seamBar(26, 86, revealed ? 56 : 112, 9, TOP_T, ' data-len="' + (revealed ? 50 : 100) + '"');
    } else if (c.id === 'slow') {
      scene += seamBar(26, 38, 112, 16, TOP_T, ' data-len="100"') +
        seamBar(26, 86, revealed ? 68 : 112, 16, TOP_T, ' data-len="' + (revealed ? 60 : 100) + '"');
    } else if (c.id === 'color') {
      scene += seamBar(26, 38, 112, 16, BOT_T, ' data-len="100"') +
        seamBar(26, 86, 112, 16, TOP_T, ' data-len="100"');
    } else if (c.id === 'spool') {
      scene += rect(42, 46, 22, 34, TOP_T, '#991b1b', 1.4, 3) +
        rect(42, 86, 40, 44, TOP_T, '#991b1b', 1.4, 4) +
        seamBar(96, 62, 118, 16, TOP_T, ' data-len="100"');
    } else {
      scene += seamBar(26, 38, 92, 14, TOP_T, ' data-len="100"') +
        seamBar(26, 86, revealed ? 138 : 92, 22, TOP_T, ' data-len="' + (revealed ? 150 : 100) + '"');
    }
    var right = revealed ? badge(c.answer) + '<g class="found"></g>' : unknownBox();
    return card(scene + right + lab(200, 178, c.cap.vi, c.cap.en, BLUE) + lab(200, 224, c.sub.vi, c.sub.en, LINE), 266);
  }

  function drawGame1(c, revealed) {
    var scene = rect(14, 14, 214, 130, BG, BORDER, 1.8, 10);
    if (c.id === 'eye') {
      scene += fabric(36, 74, 170) + needle(120, 24, 114, true) + path('M112,30 V100 Q120,104 128,100', TOP_T, 2.5);
    } else if (c.id === 'two') {
      scene += fabric(36, 64, 170) +
        path('M56,68 H186', TOP_T, 3, ' stroke-dasharray="12 6"') +
        path('M56,84 H186', BOT_T, 3, ' stroke-dasharray="12 6"') +
        bobbin(120, 118, 16);
    } else if (c.id === 'feed') {
      scene += fabric(36, 66, 170) + feedDogs(84, 92, 5);
    } else if (c.id === 'groove') {
      scene += rect(108, 24, 24, 104, NEEDLE, NEEDLE_S, 1.8, 4) +
        rect(116, 28, 8, 92, '#ffffff', LINE, 1.2, 2) +
        path('M120,30 V116', TOP_T, 2.8);
    } else if (c.id === 'foot') {
      scene += fabric(36, 86, 170) + foot(120, 86);
    } else {
      scene += dot(78, 78, 34, '#e2e8f0', LINE, 2.4) + dot(78, 78, 8, LINE) +
        path('M112,78 H164', LINE, 4) + needle(174, 34, 122, true);
    }
    var right = revealed
      ? rect(240, 14, 146, 130, '#ffffff', GREEN, 2.5, 12, ' class="found"') +
        t(313, 94, 'ABC'[c.answer], 'ABC'[c.answer], { size: 42, weight: 800, fill: GREEN })
      : unknownBox();
    return card(scene + right + lab(200, 178, c.cap.vi, c.cap.en, BLUE) + lab(200, 224, c.sub.vi, c.sub.en, LINE), 266);
  }

  var MODEL = {
    NEED: 4,
    draw: { path: path, rect: rect, dot: dot, poly: poly, fabric: fabric, needle: needle, foot: foot, feedDogs: feedDogs, bobbin: bobbin, hookBlade: hookBlade, seamBar: seamBar },
    GAMES: [
      {
        id: 'seam',
        task: 'p8mk-t1',
        name: q('Đường may dài hơn hay ngắn hơn?', 'Longer seam or shorter?'),
        cases: [
          {
            id: 'fast',
            cap: q('Đạp nhanh 800/phút', 'Faster: 800/min'),
            sub: q('mũi vẫn 2 mm', 'still 2 mm each'),
            opts: [q('Dài hơn 1 m', 'Longer than 1 m'), q('Vẫn 1 m', 'Still 1 m'), q('Ngắn hơn 1 m', 'Shorter than 1 m')],
            answer: 0,
            why: q('800 × 2 mm = 1 600 mm = 1,6 m, dài hơn 1 m vì nhiều mũi hơn trong một phút.', '800 × 2 mm = 1 600 mm = 1.6 m, longer than 1 m with more stitches per minute.')
          },
          {
            id: 'short',
            cap: q('Chỉnh mũi còn 1 mm', 'Stitch set to 1 mm'),
            sub: q('vẫn 500/phút', 'still 500/min'),
            opts: [q('Dài hơn 1 m', 'Longer than 1 m'), q('Vẫn 1 m', 'Still 1 m'), q('Ngắn hơn 1 m', 'Shorter than 1 m')],
            answer: 2,
            why: q('500 × 1 mm = 500 mm = 0,5 m, ngắn hơn 1 m vì mỗi mũi ngắn đi một nửa.', '500 × 1 mm = 500 mm = 0.5 m, shorter than 1 m with half-length stitches.')
          },
          {
            id: 'slow',
            cap: q('Đạp chậm 300/phút', 'Slower: 300/min'),
            sub: q('mũi vẫn 2 mm', 'still 2 mm each'),
            opts: [q('Dài hơn 1 m', 'Longer than 1 m'), q('Vẫn 1 m', 'Still 1 m'), q('Ngắn hơn 1 m', 'Shorter than 1 m')],
            answer: 2,
            why: q('300 × 2 mm = 600 mm = 0,6 m, ngắn hơn 1 m vì số mũi mỗi phút ít đi.', '300 × 2 mm = 600 mm = 0.6 m, shorter than 1 m with fewer stitches per minute.')
          },
          {
            id: 'color',
            cap: q('Đổi chỉ xanh sang đỏ', 'Switch blue to red'),
            sub: q('cùng loại, 500 mũi/phút', 'same type, 500/min'),
            opts: [q('Dài hơn 1 m', 'Longer than 1 m'), q('Vẫn 1 m', 'Still 1 m'), q('Ngắn hơn 1 m', 'Shorter than 1 m')],
            answer: 1,
            why: q('Vẫn 500 × 2 mm = 1 000 mm = 1 m; màu chỉ không đổi tốc độ hay độ dài mũi.', 'Still 500 × 2 mm = 1 000 mm = 1 m; thread colour changes neither speed nor stitch length.')
          },
          {
            id: 'spool',
            cap: q('Thay cuộn chỉ to hơn', 'Put on a bigger spool'),
            sub: q('cùng loại, 500 mũi/phút', 'same type, 500/min'),
            opts: [q('Dài hơn 1 m', 'Longer than 1 m'), q('Vẫn 1 m', 'Still 1 m'), q('Ngắn hơn 1 m', 'Shorter than 1 m')],
            answer: 1,
            why: q('Vẫn 500 × 2 mm = 1 000 mm = 1 m; cuộn to chỉ chứa thêm chỉ để may lâu hơn.', 'Still 500 × 2 mm = 1 000 mm = 1 m; a larger spool simply holds more thread.')
          },
          {
            id: 'long',
            cap: q('Chỉnh mũi thành 3 mm', 'Stitch set to 3 mm'),
            sub: q('vẫn 500 mũi/phút', 'still 500/min'),
            opts: [q('Dài hơn 1 m', 'Longer than 1 m'), q('Vẫn 1 m', 'Still 1 m'), q('Ngắn hơn 1 m', 'Shorter than 1 m')],
            answer: 0,
            why: q('500 × 3 mm = 1 500 mm = 1,5 m, dài hơn 1 m vì mỗi bước đẩy vải dài hơn.', '500 × 3 mm = 1 500 mm = 1.5 m, longer than 1 m with longer steps per stitch.')
          }
        ]
      },
      {
        id: 'clues',
        task: 'p8mk-t2',
        name: q('Dấu này nói gì?', 'What does this clue say?'),
        cases: [
          {
            id: 'eye',
            cap: q('Lỗ kim nằm gần mũi', 'Eye sits near tip'),
            sub: q('khác kim khâu tay', 'unlike hand needles'),
            opts: [
              q('A. Để kim dễ gãy làm đôi khi đụng nút áo', 'A. So the needle snaps easily on buttons'),
              q('B. Để người may dễ xỏ hai sợi chỉ vào một lỗ', 'B. So sewers can thread two strands at once'),
              q('C. Kim đưa chỉ xuống dưới vải mà không cần chui hẳn qua', 'C. The needle brings thread below cloth without passing through')
            ],
            answer: 2,
            why: q('Lỗ ở gần mũi giúp kim chỉ đâm xuống một đoạn là đã đưa chỉ qua mặt dưới vải.', 'An eye near the tip carries thread under the fabric without the whole needle going through.')
          },
          {
            id: 'two',
            cap: q('Mặt dưới có chỉ màu khác', 'Other colour underneath'),
            sub: q('lật vải lên nhìn thấy', 'seen when flipped'),
            opts: [
              q('A. Có sợi chỉ thứ hai quấn trong suốt nằm bên dưới', 'A. A second thread sits in a bobbin underneath'),
              q('B. Sợi chỉ trên tự đổi màu khi đi qua lớp vải dày', 'B. The top thread changes colour inside thick cloth'),
              q('C. Máy phun thêm mực xanh lên mặt dưới của vải', 'C. The machine sprays blue ink onto the underside')
            ],
            answer: 0,
            why: q('Máy may dùng hai sợi chỉ: một cuộn ở trên và một cuộn quấn trong suốt bên dưới.', 'A sewing machine uses two threads: one spool on top and a second bobbin underneath.')
          },
          {
            id: 'feed',
            cap: q('Vải tự nhích đi đều', 'Cloth inches along'),
            sub: q('tay chỉ đặt nhẹ lên', 'hands rest lightly'),
            opts: [
              q('A. Hàng răng cưa bên dưới đẩy vải đi sau mỗi mũi', 'A. Sawtooth feed dogs beneath push the cloth along'),
              q('B. Cây kim tự nghiêng sang bên để kéo vải chạy tới', 'B. The needle tilts sideways to pull the fabric along'),
              q('C. Mặt bàn máy trơn nên vải tự trượt do dốc nghiêng', 'C. The smooth table slopes so fabric slides by itself')
            ],
            answer: 0,
            why: q('Hàng răng bên dưới nhô lên tì vào vải rồi đẩy vải nhích đi một đoạn sau mỗi mũi.', 'Feed dogs beneath grip the fabric and move it forward one step after each stitch.')
          },
          {
            id: 'groove',
            cap: q('Thân kim có rãnh dọc', 'Long groove on needle'),
            sub: q('nằm dọc một mặt kim', 'runs along one side'),
            opts: [
              q('A. Để chứa dầu máy bôi trơn cho vải khỏi bám bụi', 'A. To store machine oil so dust stays off cloth'),
              q('B. Sợi chỉ nằm gọn trong rãnh nên ít cọ vào vải', 'B. The thread tucks in the groove with less rubbing'),
              q('C. Để làm kim nhẹ hơn nên đâm chậm lại khi may', 'C. To make the needle lighter so it moves slower')
            ],
            answer: 1,
            why: q('Sợi chỉ nằm lọt trong rãnh dọc nên ít cọ xát vào vải dày khi kim đâm xuống.', 'Tucking into the groove shields the thread from rubbing hard against fabric as the needle drops.')
          },
          {
            id: 'foot',
            cap: q('Hạ chân vịt xuống vải', 'Lower the presser foot'),
            sub: q('vải hết trượt lung tung', 'cloth stops slipping'),
            opts: [
              q('A. Chân vịt kẹp chặt làm vải đứng im không đi nữa', 'A. The foot locks the cloth so it cannot move at all'),
              q('B. Chân vịt ép vải nằm sát để không bị nhấc theo kim', 'B. The foot presses cloth flat so it stays down'),
              q('C. Chân vịt tự cắt bớt mép vải thừa ở hai bên', 'C. The foot trims away extra fabric edges automatically')
            ],
            answer: 1,
            why: q('Chân vịt đè vải nằm yên sát mặt bàn nên vải không bị kéo nhấc lên theo mũi kim.', 'The presser foot holds fabric flat against the plate so the rising needle does not lift it.')
          },
          {
            id: 'wheel',
            cap: q('Quay bánh bên hông máy', 'Turn the side handwheel'),
            sub: q('kim cũng lên rồi xuống', 'needle goes up and down'),
            opts: [
              q('A. Bánh quay tạo gió thổi làm cây kim rung lên xuống', 'A. The wheel blows air that pushes the needle down'),
              q('B. Bánh quay chỉ để vặn chỉnh độ rộng của bàn máy', 'B. The wheel only adjusts the width of the table'),
              q('C. Bánh nối trục, đổi chuyển động quay thành lên xuống', 'C. The wheel drives a shaft turning rotation into up-down motion')
            ],
            answer: 2,
            why: q('Bánh bên hông nối vào trục chính; tay quay và thanh nối đổi chuyển động quay thành lên xuống.', 'The handwheel connects to the main shaft, converting rotational motion into up-down needle travel.')
          }
        ]
      }
    ]
  };

  function mount(el, ctx) {
    var h = KL.ui.h;
    var gameIdx = 0, caseIdx = 0;
    var doneMap = [{}, {}], lockMap = [{}, {}], seenMap = [{}, {}];
    var lastMsg = q('Chọn câu rồi đoán trước khi xem kết quả nhé.', 'Pick a case and guess before seeing the result.');

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var picBox = h('div.wk-pic', { 'data-role': 'picture' });
    var msgBox = h('div.wk-msg', { 'data-role': 'msg' });

    function setBi(node, bi) {
      node.textContent = '';
      node.appendChild(h('span.vi', null, bi.vi));
      node.appendChild(h('span.en', null, bi.en));
    }

    var modeBtns = MODEL.GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      setBi(b, g.name);
      b.addEventListener('click', function () {
        gameIdx = i;
        caseIdx = 0;
        lastMsg = q('Đoán trước rồi mới thấy kết quả. Mỗi câu chỉ tính lần đoán đầu.', 'Guess first to see the result. Only your first guess counts.');
        render();
      });
      modeRow.appendChild(b);
      return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      setBi(b, q('Câu ' + (i + 1), 'Case ' + (i + 1)));
      b.addEventListener('click', function () {
        caseIdx = i;
        var c = MODEL.GAMES[gameIdx].cases[caseIdx];
        if (seenMap[gameIdx][c.id]) {
          lastMsg = q('Câu này đã hiện kết quả rồi. Con chọn câu khác nhé.', 'This case already showed its result. Try another case.');
        } else {
          lastMsg = q('Đoán trước xem điều gì xảy ra rồi bấm lựa chọn bên dưới.', 'Predict what happens, then pick an option below.');
        }
        render();
      });
      caseRow.appendChild(b);
      return b;
    });

    var pickBtns = [0, 1, 2].map(function (p) {
      var b = h('button', { type: 'button', 'data-value': String(p) });
      b.addEventListener('click', function () {
        var g = MODEL.GAMES[gameIdx];
        var c = g.cases[caseIdx];
        var id = c.id;
        var done = doneMap[gameIdx], lock = lockMap[gameIdx], seen = seenMap[gameIdx];
        if (seen[id]) {
          lastMsg = q('Câu này đã hiện kết quả rồi. Con chọn câu khác nhé.', 'This case already showed its result. Try another case.');
          render();
          return;
        }
        seen[id] = true;
        if (p === c.answer) {
          var reopened = false;
          Object.keys(lock).forEach(function (k) {
            if (k !== id && lock[k]) {
              delete lock[k];
              delete seen[k];
              reopened = true;
            }
          });
          done[id] = true;
          var count = Object.keys(done).length;
          if (count >= MODEL.NEED && ctx && ctx.done) ctx.done(g.task);
          lastMsg = q(
            c.why.vi + (reopened ? ' Câu khoá trước đó đã mở lại rồi.' : '') + ' (' + count + '/' + MODEL.NEED + ')',
            c.why.en + (reopened ? ' The earlier locked case is open again.' : '') + ' (' + count + '/' + MODEL.NEED + ')'
          );
        } else {
          lock[id] = true;
          var allDoneOrLocked = g.cases.every(function (x) { return done[x.id] || lock[x.id]; });
          if (allDoneOrLocked) {
            Object.keys(lock).forEach(function (k) { delete lock[k]; delete seen[k]; });
            lastMsg = q(
              'Chưa trúng lần đầu: ' + c.why.vi + ' Các câu sai đã mở lại, con bấm thử lại nhé.',
              'Not on the first try: ' + c.why.en + ' Missed cases are open again—try them again.'
            );
          } else {
            lastMsg = q(
              'Chưa trúng lần đầu: ' + c.why.vi + ' Làm câu khác để mở lại câu này.',
              'Not on the first try: ' + c.why.en + ' Try another case to reopen this one.'
            );
          }
        }
        render();
      });
      pickRow.appendChild(b);
      return b;
    });

    function render() {
      var g = MODEL.GAMES[gameIdx];
      var c = g.cases[caseIdx];
      var done = doneMap[gameIdx], lock = lockMap[gameIdx], seen = seenMap[gameIdx];
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === gameIdx ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        var cid = g.cases[i].id;
        b.setAttribute('aria-pressed', i === caseIdx ? 'true' : 'false');
        b.setAttribute('data-mark', done[cid] ? 'ok' : (lock[cid] ? 'lock' : ''));
      });
      pickBtns.forEach(function (b, i) { setBi(b, c.opts[i]); });
      picBox.innerHTML = gameIdx === 0 ? drawGame0(c, !!seen[c.id]) : drawGame1(c, !!seen[c.id]);
      setBi(msgBox, lastMsg);
    }

    el.appendChild(modeRow);
    el.appendChild(caseRow);
    el.appendChild(picBox);
    el.appendChild(pickRow);
    el.appendChild(msgBox);
    render();
  }

  mount.model = MODEL;
  KL.registerWidget('p8-sewing-machine/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

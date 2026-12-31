/* Widget: c8-melon-candy/lab — hai trò đoán trước cho bài Mứt bí ngày Tết
 * Trò 1 (Đoán cứng hơn hay mềm hơn): dãy đáp án [2, 0, 0, 1, 1, 2]
 * Trò 2 (Dấu này nói gì?):           dãy đáp án [1, 0, 0, 2, 2, 1]
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626',
    AMBER = '#f59e0b', SLATE = '#64748b', SKY = '#e0f2fe', LINE = '#334155',
    MELON = '#f1f5f9', SKIN = '#166534', ORANGE = '#f97316', PURPLE = '#7e22ce',
    LIME = '#e2e8f0', CLAY = '#b45309';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|phút|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (hours?|min|minutes?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || BLUE, w || 4); }

  function melonBar(x, y, w, h, opts) {
    var o = opts || {};
    var out = rect(x, y, w, h, MELON, o.firm ? GREEN : (o.soft ? RED : LINE), 2, 4);
    if (o.holes) {
      for (var hx = x + 12; hx < x + w - 8; hx += 16) {
        out += dot(hx, y + h / 2, 2.5, ORANGE);
      }
    }
    if (o.soft) {
      out += path('M' + r1(x + 12) + ',' + r1(y + 4) + ' L' + r1(x + 18) + ',' + r1(y + h - 4), RED, 2) +
        path('M' + r1(x + w - 16) + ',' + r1(y + 4) + ' L' + r1(x + w - 22) + ',' + r1(y + h - 4), RED, 2);
    }
    if (o.firm) {
      out += rect(x + 4, y + 4, w - 8, h - 8, '#dcfce7', GREEN, 1.3, 2);
    }
    return out;
  }

  function basin(x, y, w, h, opts) {
    var o = opts || {};
    var out = rect(x, y, w, h, o.water || SKY, o.rim || SLATE, 2.4, 8);
    if (o.sediment) {
      out += rect(x + 2, y + h - 22, w - 4, 20, '#ffffff', SLATE, 1.2, 4);
    }
    if (o.film) {
      out += rect(x + 2, y + 2, w - 4, 8, '#ffffff', SLATE, 1.2, 2);
    }
    return out;
  }

  function drawChange(idx, revealed) {
    var left = rect(16, 18, 174, 126, '#f8fafc', SLATE, 2, 10);
    if (idx === 0) {
      left += basin(38, 44, 130, 74, { water: '#bae6fd', rim: BLUE }) +
        melonBar(62, 70, 82, 24) +
        lab(103, 174, 'nước máy', 'tap water', BLUE);
    } else if (idx === 1) {
      left += basin(38, 44, 130, 74, { water: SKY, rim: SLATE }) +
        melonBar(62, 70, 82, 24) +
        dot(148, 38, 14, '#ffffff', BLUE) +
        path('M148,38 V29 M148,38 L155,42', BLUE, 2) +
        lab(103, 174, 'ngâm lâu hơn', 'soak longer', GREEN);
    } else if (idx === 2) {
      left += basin(38, 44, 130, 74, { water: SKY, rim: SLATE }) +
        melonBar(62, 70, 82, 24, { holes: true }) +
        lab(103, 174, 'xăm lỗ nhỏ', 'prick holes', ORANGE);
    } else if (idx === 3) {
      left += basin(34, 50, 62, 62, { water: SKY, rim: CLAY }) +
        go(99, 81, 114, 81, SLATE, 3) +
        basin(117, 50, 62, 62, { water: SKY, rim: '#0284c7' }) +
        lab(103, 174, 'đổi chậu', 'swap bowl', SLATE);
    } else if (idx === 4) {
      left += rect(46, 66, 114, 34, '#ffffff', SLATE, 1.8, 6) +
        dot(82, 52, 5, AMBER) + dot(103, 44, 5, AMBER) + dot(124, 52, 5, AMBER) +
        lab(103, 174, 'rắc hương', 'add scent', AMBER);
    } else {
      left += basin(38, 44, 130, 74, { water: SKY, rim: SLATE }) +
        melonBar(62, 50, 82, 22) +
        go(103, 80, 103, 28, RED, 4) +
        lab(103, 174, 'nhúng rồi vớt', 'quick dip', RED);
    }

    var right = rect(210, 18, 174, 126, revealed ? '#f0fdf4' : '#ffffff', revealed ? GREEN : SLATE, 2, 10, revealed ? '' : ' stroke-dasharray="6 4"');
    if (!revealed) {
      right += S.t(297, 94, '?', '?', { size: 36, weight: 800, fill: RED }) +
        lab(297, 174, 'đoán trước', 'guess first', SLATE);
    } else {
      var ans = GAMES[0].cases[idx].answer;
      right += '<g class="found">';
      if (ans === 0) {
        right += melonBar(244, 64, 106, 30, { firm: true }) +
          lab(297, 174, 'cứng hơn', 'firmer', GREEN);
      } else if (ans === 1) {
        right += melonBar(244, 64, 106, 30) +
          lab(297, 174, 'như cũ', 'same', BLUE);
      } else {
        right += melonBar(244, 64, 106, 30, { soft: true }) +
          lab(297, 174, 'mềm hơn', 'softer', RED);
      }
      right += '</g>';
    }
    return S.card(left + right, 214);
  }

  function drawClue(idx, revealed) {
    var left = rect(16, 18, 174, 126, '#f8fafc', SLATE, 2, 10);
    if (idx === 0) {
      left += basin(38, 40, 130, 80, { water: SKY, rim: SLATE, sediment: true }) +
        lab(103, 174, 'hai lớp rõ', 'two layers', BLUE);
    } else if (idx === 1) {
      left += basin(38, 40, 130, 80, { water: SKY, rim: SLATE, film: true }) +
        lab(103, 174, 'màng trắng', 'white film', SLATE);
    } else if (idx === 2) {
      left += basin(46, 54, 114, 62, { water: SKY, rim: SLATE }) +
        rect(96, 32, 14, 34, PURPLE, INK, 1.2, 2) +
        rect(96, 66, 14, 24, BLUE, INK, 1.2, 2) +
        lab(103, 174, 'quỳ hoá xanh', 'turns blue', BLUE);
    } else if (idx === 3) {
      left += melonBar(34, 52, 64, 24, { soft: true }) +
        melonBar(108, 52, 64, 24, { firm: true }) +
        lab(103, 174, 'rã hay nguyên', 'soft vs firm', GREEN);
    } else if (idx === 4) {
      left += basin(46, 54, 114, 62, { water: '#e0f2fe', rim: BLUE }) +
        rect(96, 34, 14, 54, PURPLE, INK, 1.2, 2) +
        lab(103, 174, 'quỳ giữ tím', 'stays purple', PURPLE);
    } else {
      left += rect(46, 62, 114, 32, '#ffffff', AMBER, 2, 6) +
        dot(72, 58, 4, '#38bdf8') + dot(103, 54, 4, '#38bdf8') + dot(134, 58, 4, '#38bdf8') +
        lab(103, 174, 'mứt ướt dính', 'sticky candy', AMBER);
    }

    var right = rect(210, 18, 174, 126, revealed ? '#f0fdf4' : '#ffffff', revealed ? GREEN : SLATE, 2, 10, revealed ? '' : ' stroke-dasharray="6 4"');
    if (!revealed) {
      right += S.t(297, 94, '?', '?', { size: 36, weight: 800, fill: RED }) +
        lab(297, 174, 'chọn ý đúng', 'pick clue', SLATE);
    } else {
      var tags = [
        q('tan rất ít', 'very little'),
        q('gặp CO₂ khí', 'met air CO₂'),
        q('có chất base', 'has a base'),
        q('keo nối chắc', 'glue linked'),
        q('vôi đã trôi', 'lime rinsed'),
        q('đường hút ẩm', 'draws water')
      ];
      right += '<g class="found">' +
        dot(297, 74, 24, '#dcfce7', GREEN) +
        path('M286,74 L294,82 L310,64', GREEN, 4) +
        lab(297, 174, tags[idx].vi, tags[idx].en, GREEN) +
        '</g>';
    }
    return S.card(left + right, 214);
  }

  var NEED = 4;
  var GAMES = [
    {
      task: 'c8mb-t1',
      name: q('Luộc xong miếng bí cứng hơn hay mềm hơn?', 'Firmer or softer after boiling?'),
      prompt: q('So với mẻ mẫu giả sử (miếng vừa, ngâm mấy giờ mới ngấm vỏ ngoài, xả rồi luộc 3 phút), đổi một thứ này làm bí cứng hơn, gần như vẫn thế hay mềm hơn?',
        'Compared with the assumed sample (medium piece, soaked a few hours at the rim, rinsed, boiled 3 min), does this change leave it firmer, about the same, or softer?'),
      picks: [
        q('Cứng hơn', 'Firmer'),
        q('Gần như vẫn thế', 'About the same'),
        q('Mềm hơn', 'Softer')
      ],
      draw: drawChange,
      cases: [
        {
          label: q('Dùng nước máy', 'Use tap water'),
          text: q('Thay chậu nước vôi trong bằng nước máy sạch, giữ nguyên thời gian ngâm và luộc.', 'Swap limewater for plain tap water, keeping soak and boil times equal.'),
          answer: 2,
          why: q('Nước máy không có calcium nối sợi pectin nên luộc xong miếng bí mềm hơn rõ.', 'Tap water lacks calcium to link pectin strands, so the boiled piece turns softer.')
        },
        {
          label: q('Ngâm lâu thêm', 'Soak much longer'),
          text: q('Ngâm thêm nhiều giờ trong nước vôi trong thay vì chỉ ngâm ngắn ở lớp ngoài.', 'Soak for several extra hours in limewater instead of just coating the rim.'),
          answer: 0,
          why: q('Thêm thời gian giúp calcium ngấm sâu hơn vào trong thịt bí nên luộc xong cứng hơn.', 'Extra time lets calcium seep deeper into the flesh, making it firmer after boiling.')
        },
        {
          label: q('Xăm lỗ nhỏ', 'Prick tiny holes'),
          text: q('Xăm nhiều lỗ nhỏ đều khắp mặt miếng bí trước khi thả vào nước vôi trong.', 'Prick tiny holes over the melon piece before soaking in limewater.'),
          answer: 0,
          why: q('Các lỗ nhỏ mở lối cho nước vôi thấm nhanh vào sâu nên miếng bí cứng hơn.', 'Tiny holes let limewater seep inward faster, leaving the piece firmer.')
        },
        {
          label: q('Đổi chậu ngâm', 'Swap the bowl'),
          text: q('Đổi từ chậu sành sang chậu thuỷ tinh sạch, giữ nguyên nước vôi trong và giờ ngâm.', 'Switch from a ceramic basin to a clean glass bowl, keeping limewater and time equal.'),
          answer: 1,
          why: q('Cả sành lẫn thuỷ tinh đều không phản ứng với nước vôi nên độ cứng gần như vẫn thế.', 'Neither ceramic nor glass reacts with limewater, so firmness stays about the same.')
        },
        {
          label: q('Rắc hương nguội', 'Scent when cool'),
          text: q('Luộc và để nguội xong mới rắc vài giọt hương hoa bưởi lên bề mặt miếng bí.', 'After boiling and cooling, sprinkle a few drops of pomelo blossom scent on top.'),
          answer: 1,
          why: q('Hương hoa bưởi rắc lúc đã nguội chỉ tạo mùi thơm, không đổi độ cứng của thịt bí.', 'Adding scent after cooling only changes aroma, leaving melon firmness about the same.')
        },
        {
          label: q('Nhúng rồi vớt', 'Dip and lift out'),
          text: q('Vừa nhúng miếng bí vào chậu nước vôi trong đã vớt ngay ra đi xả và luộc.', 'Dip the melon piece briefly into limewater and lift it straight out to rinse and boil.'),
          answer: 2,
          why: q('Chưa kịp có thời gian cho calcium ngấm vào thịt bí nên luộc lên miếng bí mềm hơn.', 'Without time for calcium to seep into the flesh, boiling leaves the piece softer.')
        }
      ]
    },
    {
      task: 'c8mb-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      prompt: q('Quan sát dấu hiệu rồi chọn kết luận đúng nhất.', 'Observe the clue and pick the best conclusion.'),
      draw: drawClue,
      cases: [
        {
          label: q('Chậu tách lớp', 'Two bowl layers'),
          text: q('Chậu vôi khuấy xong để yên tách rõ hai lớp: đáy trắng đục, phần trên trong vắt.', 'A stirred lime basin settles into two layers: cloudy white bottom, clear top.'),
          picks: [
            q('A. Vôi tan hết sạch nên đáy là cát bụi', 'A. Lime dissolved fully; the bottom is sand'),
            q('B. Vôi tan rất ít, phần dư không tan lắng xuống', 'B. Very little lime dissolves; excess settles out'),
            q('C. Phần nước trên chỉ là nước máy không có vôi', 'C. The clear top layer is plain water with no lime')
          ],
          answer: 1,
          why: q('Vôi tôi tan rất ít trong nước; khi nước đã hoà tan hết mức thì phần dư lắng xuống đáy.', 'Slaked lime dissolves very little; once the water is saturated, extra solid settles.')
        },
        {
          label: q('Màng trắng mỏng', 'Thin white film'),
          text: q('Bát nước vôi trong để hở qua đêm xuất hiện một lớp màng trắng mỏng trên mặt.', 'A bowl of clear limewater left open overnight forms a thin white surface film.'),
          picks: [
            q('A. Nước vôi phản ứng với carbon dioxide trong không khí', 'A. Limewater reacted with carbon dioxide in air'),
            q('B. Đường từ bếp bay sang đóng váng trên mặt bát', 'B. Kitchen sugar drifted over and formed a crust'),
            q('C. Nước lạnh đi làm vôi nổi lên thành băng mỏng', 'C. Cool night air froze lime into thin ice')
          ],
          answer: 0,
          why: q('Calcium hydroxide trong nước vôi gặp carbon dioxide trong không khí tạo calcium carbonate trắng không tan.', 'Calcium hydroxide meets carbon dioxide in air to form insoluble white calcium carbonate.')
        },
        {
          label: q('Quỳ hoá xanh', 'Litmus turns blue'),
          text: q('Nhỏ một giọt nước ngâm bí trong suốt lên giấy quỳ tím, mẩu giấy hoá xanh ngay.', 'A drop of clear soaking water on purple litmus paper turns it blue right away.'),
          picks: [
            q('A. Trong phần nước trong suốt đó có hoà tan base', 'A. That clear water contains a dissolved base'),
            q('B. Nước ngâm có tính acid mạnh giống nước chanh', 'B. The soaking water is a strong acid like lemon'),
            q('C. Mẩu giấy quỳ bị ướt nên tự đổi sang màu xanh', 'C. Any wet paper turns blue from plain water')
          ],
          answer: 0,
          why: q('Giấy quỳ tím hoá xanh chứng tỏ dung dịch có tính base, dù nhìn bằng mắt rất trong.', 'Purple litmus turning blue proves a dissolved base is present even though the liquid looks clear.')
        },
        {
          label: q('Cạnh còn nguyên', 'Sharp edges hold'),
          text: q('Hai miếng bí cùng luộc: miếng ngâm nước thường rã khi gắp, miếng kia vẫn vuông cạnh.', 'Two boiled pieces: the plain-water piece falls apart, while the other keeps sharp edges.'),
          picks: [
            q('A. Miếng còn nguyên chưa chín tới nên vẫn còn sống', 'A. The sharp-edged piece is still raw inside'),
            q('B. Đũa gắp miếng đầu mạnh tay hơn hẳn miếng sau', 'B. Chopsticks squeezed the first piece much harder'),
            q('C. Lớp keo pectin của miếng kia đã được nối chắc hơn', 'C. Pectin glue in the firmer piece was linked stronger')
          ],
          answer: 2,
          why: q('Calcium đã nối các sợi pectin thành chất không tan bền hơn nên miếng bí chịu được nhiệt.', 'Calcium linked pectin strands into a tougher insoluble network that holds up during boiling.')
        },
        {
          label: q('Quỳ giữ tím', 'Litmus stays purple'),
          text: q('Nhúng giấy quỳ tím vào chậu nước xả bí lần cuối, giấy giữ nguyên màu tím.', 'Dipping purple litmus into the final rinse basin leaves the paper purple.'),
          picks: [
            q('A. Toàn bộ calcium gắn trong thịt bí đã trôi sạch', 'A. All calcium bound inside the melon washed out'),
            q('B. Giấy quỳ đã cũ hỏng nên không nhận ra nước vôi', 'B. The litmus paper broke and stopped sensing lime'),
            q('C. Phần lớn vôi thừa bám ngoài đã trôi theo nước xả', 'C. Most leftover excess lime has rinsed away')
          ],
          answer: 2,
          why: q('Nước xả không còn làm quỳ hoá xanh cho thấy phần lớn vôi thừa đã trôi, sẵn sàng nấu.', 'Rinse water no longer turning litmus blue shows most excess lime is gone and cooking can start.')
        },
        {
          label: q('Mứt ướt dính', 'Sticky open candy'),
          text: q('Đĩa mứt bí đã khô ráo nhưng để hở ngoài trời nồm mấy hôm thì bề mặt ướt dính.', 'Dry winter melon candy left uncovered in humid air for days turns wet and sticky.'),
          picks: [
            q('A. Nước vôi bên trong miếng bí tự chảy ngược ra ngoài', 'A. Limewater inside the melon leaked back out'),
            q('B. Lớp đường phủ ngoài đã hút hơi nước từ không khí', 'B. The sugar coating absorbed water vapour from air'),
            q('C. Thịt bí tự biến đổi hoá học sinh ra nước mới', 'C. Melon flesh chemically turned back into water')
          ],
          answer: 1,
          why: q('Đường hút ẩm từ không khí ẩm nên lớp áo đường tan ướt, vì vậy mứt cần đậy kín.', 'Sugar draws moisture from humid air so its dry coat turns sticky, which is why candy stays sealed.')
        }
      ]
    }
  ];

  function el(tag, cls, attrs) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }
  function setBi(node, text) {
    node.textContent = '';
    var s1 = el('span', 'vi'); s1.textContent = text.vi;
    var s2 = el('span', 'en'); s2.textContent = text.en;
    node.appendChild(s1); node.appendChild(s2);
  }

  function make(host, ctx) {
    var done = typeof ctx === 'function' ? ctx : (ctx && ctx.done);
    var mode = 0, cur = 0;
    var solved = [{}, {}], locked = [{}, {}], revealed = [{}, {}], finished = [false, false];

    var wrap = el('div', 'kl-lab');
    var modeBar = el('div', 'kl-modes kl-btn-row', { 'data-role': 'mode' });
    var promptEl = el('p', 'kl-prompt');
    var caseBar = el('div', 'kl-cases kl-btn-row', { 'data-role': 'case' });
    var descEl = el('p', 'kl-desc');
    var picEl = el('div', 'kl-pic', { 'data-role': 'picture' });
    var pickBar = el('div', 'kl-picks kl-btn-row', { 'data-role': 'pick' });
    var msgEl = el('div', 'kl-msg', { 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = el('button', 'kl-btn', { type: 'button', 'data-value': String(i) });
      setBi(b, g.name);
      b.addEventListener('click', function () { mode = i; cur = 0; render(); });
      modeBar.appendChild(b);
      return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = el('button', 'kl-btn', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { cur = i; render(); });
      caseBar.appendChild(b);
      return b;
    });

    var pickBtns = [0, 1, 2].map(function (i) {
      var b = el('button', 'kl-btn', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { onPick(i); });
      pickBar.appendChild(b);
      return b;
    });

    wrap.appendChild(modeBar);
    wrap.appendChild(promptEl);
    wrap.appendChild(caseBar);
    wrap.appendChild(descEl);
    wrap.appendChild(picEl);
    wrap.appendChild(pickBar);
    wrap.appendChild(msgEl);
    host.appendChild(wrap);

    function unlockLocked(g) {
      var any = false;
      Object.keys(locked[g]).forEach(function (k) {
        if (locked[g][k]) {
          delete locked[g][k];
          delete revealed[g][k];
          any = true;
        }
      });
      return any;
    }

    function onPick(p) {
      var g = mode, id = cur, c = GAMES[g].cases[id];
      if (locked[g][id]) {
        setBi(msgEl, q('Ca này đã hiện kết quả sau lần đoán đầu. Con đoán đúng một ca khác để mở lại ca này nhé.',
          'This case already showed the result after your first guess. Get another case right to unlock it.'));
        return;
      }
      if (solved[g][id]) {
        setBi(msgEl, q('Ca này con đã ghi điểm ở lần đoán đầu rồi. ' + c.why.vi,
          'You already scored on this case on your first guess. ' + c.why.en));
        return;
      }
      var ok = (p === c.answer);
      revealed[g][id] = true;
      var noteVi = '', noteEn = '';
      if (ok) {
        solved[g][id] = true;
        if (unlockLocked(g)) {
          noteVi = ' Các ca bị khoá trước đó đã mở lại.';
          noteEn = ' Previously locked cases are now unlocked.';
        }
        var count = Object.keys(solved[g]).length;
        if (count >= NEED && !finished[g]) {
          finished[g] = true;
          if (done) done(GAMES[g].task);
        }
        setBi(msgEl, q('Chuẩn xác! ' + c.why.vi + noteVi, 'Spot on! ' + c.why.en + noteEn));
      } else {
        locked[g][id] = true;
        var openCount = 0;
        for (var k = 0; k < 6; k++) {
          if (!solved[g][k] && !locked[g][k]) openCount++;
        }
        if (openCount === 0) {
          unlockLocked(g);
          noteVi = ' Không còn ca mới nào, các ca khoá đã mở lại, con bấm thử lại nhé.';
          noteEn = ' No fresh cases left, so locked cases are unlocked again—try them now.';
        } else {
          noteVi = ' Ca này đã hiện kết quả và tạm khoá; đoán đúng một ca khác để mở lại.';
          noteEn = ' Result shown and case locked; get another case right to unlock it.';
        }
        setBi(msgEl, q('Chưa khớp lần đầu. ' + c.why.vi + noteVi, 'Not quite on first try. ' + c.why.en + noteEn));
      }
      render(true);
    }

    function render(keepMsg) {
      var g = mode, G = GAMES[g], c = G.cases[cur];
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === g ? 'true' : 'false'); });
      setBi(promptEl, G.prompt);
      caseBtns.forEach(function (b, i) {
        setBi(b, G.cases[i].label);
        b.setAttribute('aria-pressed', i === cur ? 'true' : 'false');
        var mark = solved[g][i] ? 'ok' : (locked[g][i] ? 'lock' : '');
        b.setAttribute('data-mark', mark);
      });
      setBi(descEl, c.text);
      picEl.innerHTML = G.draw(cur, !!revealed[g][cur]);
      var picks = c.picks || G.picks;
      pickBtns.forEach(function (b, i) { setBi(b, picks[i]); });
      if (!keepMsg) {
        if (solved[g][cur]) {
          setBi(msgEl, q('Con đã hoàn thành ca này: ' + c.why.vi, 'Completed case: ' + c.why.en));
        } else if (locked[g][cur]) {
          setBi(msgEl, q('Ca này đã hiện kết quả và đang khoá. Hãy chọn và đoán đúng một ca khác để mở lại.',
            'This case already showed the result and is locked. Pick and solve another case to unlock it.'));
        } else {
          setBi(msgEl, q('Chọn một phương án bên dưới để đoán trước kết quả.',
            'Pick one option below to predict the result first.'));
        }
      }
    }

    render(false);
  }

  make.model = { GAMES: GAMES, NEED: NEED };
  KL.registerWidget('c8-melon-candy/lab', make);
})(typeof window !== 'undefined' ? window : globalThis);

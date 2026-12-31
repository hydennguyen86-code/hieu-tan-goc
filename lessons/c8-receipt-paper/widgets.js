/* Widget: c8-receipt-paper/lab — Phòng thử Tờ hoá đơn không mực / Thermal receipt lab
 * Hai trò đoán trước:
 *  - Trò 0 "Chấm chữ đậm hơn hay nhạt hơn?" (6 ca × 3 chọn, cần 4): [2, 0, 0, 1, 1, 2]
 *  - Trò 1 "Dấu này nói gì?" (6 ca × 3 chọn, cần 4): [0, 2, 2, 1, 1, 0]
 * Mức đậm 60 điểm và 6 ca ở trò 0 đều là mô hình giả sử.
 * Toàn bộ hình SVG tự vẽ, không dùng lại tài sản bên ngoài. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', HEAD = '#991b1b',
    GREEN = '#15803d', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    PAPER = '#ffffff', COAT = '#fef3c7', WAX = '#bae6fd', ACID = '#facc15',
    BG = '#f8fafc';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|g|°C|năm|điểm|lần|tờ|tuần|tháng|vệt)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (mm|cm|m|g|°C|yr|yrs|years?|pts?|points?|times?|sheets?|weeks?|months?|marks?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Thermal paper cross-section: white paper + cream coating + dye (hollow grey), acid (yellow), wax (light blue), dark dot (black) */
  function paperLayer(x, y, w, opts) {
    var o = opts || {};
    var coatH = o.thick ? 26 : 16;
    var s = rect(x, y + coatH, w, 24, PAPER, SLATE, 2, 3) +
      rect(x, y, w, coatH, COAT, AMBER, 1.6, 2);
    if (o.particles !== false) {
      var n = o.thick ? 4 : 3;
      var step = Math.round((w - 20) / n);
      for (var i = 0; i < n; i++) {
        var px = x + 16 + i * step;
        var py = y + Math.round(coatH / 2);
        s += rect(px - 6, py - 4, 8, 8, WAX, '#0284c7', 1.1, 1);
        if (o.dark && i === Math.floor(n / 2)) {
          s += dot(px + 9, py, 5, INK, INK, 1);
        } else {
          s += dot(px + 8, py, 3.6, PAPER, '#475569', 1.3);
          s += dot(px + 17, py, 3.2, ACID, '#a16207', 1.1);
        }
      }
    }
    return s;
  }

  function printHead(cx, y, opts) {
    var o = opts || {};
    var fill = o.warm ? '#f87171' : HEAD;
    var s = rect(cx - 24, y, 48, 22, fill, LINE, 1.8, 4);
    if (o.waves) {
      s += path('M' + (cx - 10) + ',' + (y + 26) + ' Q' + (cx - 14) + ',' + (y + 32) + ' ' + (cx - 10) + ',' + (y + 38), RED, 2) +
        path('M' + (cx + 10) + ',' + (y + 26) + ' Q' + (cx + 14) + ',' + (y + 32) + ' ' + (cx + 10) + ',' + (y + 38), RED, 2);
    }
    return s;
  }

  function printerBox(x, y, w, h, opts) {
    var o = opts || {};
    var body = o.white ? '#f8fafc' : '#cbd5e1';
    var s = rect(x, y + 26, w, h - 26, body, LINE, 2, 8) +
      rect(x + 16, y + 34, w - 32, 8, '#334155', null, 0, 2) +
      rect(x + 22, y, w - 44, 34, PAPER, SLATE, 1.8, 2);
    if (o.lines) {
      s += path('M' + (x + 30) + ',' + (y + 12) + ' H' + (x + w - 30), INK, 2.2) +
        path('M' + (x + 30) + ',' + (y + 22) + ' H' + (x + w - 42), INK, 2.2);
    }
    if (o.warm) {
      s += path('M' + (x + 34) + ',' + (y - 4) + ' Q' + (x + 30) + ',' + (y - 10) + ' ' + (x + 34) + ',' + (y - 16), RED, 2) +
        path('M' + (x + w - 34) + ',' + (y - 4) + ' Q' + (x + w - 38) + ',' + (y - 10) + ' ' + (x + w - 34) + ',' + (y - 16), RED, 2);
    }
    return s;
  }

  /* ---------- Game 1 (mode 0): Darker or lighter dot? [2, 0, 0, 1, 1, 2] ---------- */
  var OPTS_G1 = [
    bi('Đậm hơn 60 điểm', 'Darker than 60 pts'),
    bi('Gần như vẫn thế', 'About the same'),
    bi('Nhạt hơn 60 điểm', 'Lighter than 60 pts')
  ];

  function drawG1(c, revealed) {
    var s = rect(14, 16, 174, 148, BG, SLATE, 1.8, 10) +
      rect(212, 16, 174, 148, revealed ? '#eff6ff' : BG, revealed ? BLUE : SLATE, 1.8, 10);
    s += printHead(101, 34, { waves: true }) +
      paperLayer(34, 86, 134, { dark: true });
    if (c.id === 'warm') {
      s += printHead(299, 34, { warm: true }) +
        paperLayer(232, 86, 134, { dark: false });
    } else if (c.id === 'longer') {
      s += printHead(299, 34, { waves: true }) +
        paperLayer(232, 86, 134, { dark: revealed }) +
        dot(352, 46, 14, PAPER, LINE, 1.8) +
        path('M352,38 V46 L358,50', RED, 2);
    } else if (c.id === 'thick') {
      s += printHead(299, 34, { waves: true }) +
        paperLayer(232, 76, 134, { thick: true, dark: revealed });
    } else if (c.id === 'case') {
      s += printerBox(246, 46, 106, 92, { white: true, lines: revealed });
    } else if (c.id === 'person') {
      s += printerBox(234, 52, 84, 82, { lines: revealed }) +
        dot(352, 72, 12, '#fde68a', LINE, 1.6) +
        path('M336,118 Q352,92 368,118', LINE, 2.2);
    } else if (c.id === 'fast') {
      s += printHead(299, 34, { waves: true }) +
        paperLayer(232, 86, 134, { dark: false }) +
        S.arrow(244, 142, 354, 142, BLUE, 4);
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
    s += lab(101, 198, 'mẫu: 60 điểm', 'base: 60 pts', SLATE);
    return s;
  }

  var CASES_G1 = [
    {
      id: 'warm', answer: 2, opts: OPTS_G1,
      title: bi('Đầu máy chỉ âm ấm', 'Head only lukewarm'),
      label: bi('đầu chỉ ấm', 'barely warm'),
      badge: bi('~28 điểm', '~28 pts'),
      ask: bi('Giả sử máy mẫu in được chấm chữ đậm 60 điểm. Nếu đầu máy chỉ âm ấm, chưa đủ nóng thì chấm chữ ra sao?', 'Base model prints a 60-point dot. If the printhead is only lukewarm instead of hot, what happens?'),
      why: bi('Giả sử chỉ còn khoảng 28 điểm: sáp chảy rất ít nên chất màu và acid ít gặp nhau.', 'Model drops to about 28 pts: very little wax melts, so dye and acid barely meet.')
    },
    {
      id: 'longer', answer: 0, opts: OPTS_G1,
      title: bi('Nóng lâu gấp đôi', 'Heated twice as long'),
      label: bi('nóng lâu hơn', 'longer heat'),
      badge: bi('~84 điểm', '~84 pts'),
      ask: bi('Vẫn tờ giấy và mức nóng ấy, nhưng mỗi chấm được đầu máy làm nóng lâu gấp đôi. Độ đậm chấm chữ ra sao?', 'Same paper and head temperature, but each dot is heated twice as long. How dark is the dot?'),
      why: bi('Giả sử tăng lên khoảng 84 điểm: có thêm thời gian để sáp chảy nhiều hơn nên phản ứng tạo nhiều màu hơn.', 'Model rises to about 84 pts: more heating time melts more wax so more dye reacts.')
    },
    {
      id: 'thick', answer: 0, opts: OPTS_G1,
      title: bi('Lớp phủ dày hơn', 'Thicker coating'),
      label: bi('lớp phủ dày', 'thick coat'),
      badge: bi('~78 điểm', '~78 pts'),
      ask: bi('Đổi sang loại giấy có lớp phủ dày hơn và chứa nhiều chất màu hơn, máy vẫn chạy như mẫu. Độ đậm ra sao?', 'Switch to paper with a thicker coating holding more dye while the printer runs the same. What happens?'),
      why: bi('Giả sử lên khoảng 78 điểm: nhiều chất màu sẵn trong lớp phủ giúp chấm hiện đậm hơn.', 'Model rises to about 78 pts: more dye available in the thicker coat gives a darker dot.')
    },
    {
      id: 'case', answer: 1, opts: OPTS_G1,
      title: bi('Đổi vỏ máy màu trắng', 'White printer casing'),
      label: bi('đổi vỏ máy', 'white casing'),
      badge: bi('~60 điểm', '~60 pts'),
      ask: bi('Giữ nguyên đầu nóng, tốc độ chạy và cuộn giấy, chỉ thay vỏ nhựa bên ngoài máy sang màu trắng. Độ đậm ra sao?', 'Keep the same printhead, speed and roll, changing only the outer plastic shell to white. What happens?'),
      why: bi('Giả sử vẫn khoảng 60 điểm: vỏ nhựa bên ngoài không đổi nhiệt đầu in hay lớp phủ trên giấy.', 'Model stays near 60 pts: the outer shell changes neither printhead heat nor the coating.')
    },
    {
      id: 'person', answer: 1, opts: OPTS_G1,
      title: bi('Đổi người bấm nút in', 'Different person clicks'),
      label: bi('đổi người bấm', 'new operator'),
      badge: bi('~60 điểm', '~60 pts'),
      ask: bi('Vẫn máy in và cuộn giấy ấy, chỉ đổi từ cô thu ngân sang bác bảo vệ bấm nút in. Độ đậm chấm chữ ra sao?', 'Same printer and roll, only a different person presses the print button. How dark is the dot?'),
      why: bi('Giả sử vẫn khoảng 60 điểm: ai bấm nút cũng kích hoạt cùng một đầu nóng và cùng cuộn giấy.', 'Model stays near 60 pts: whoever presses the button runs the exact same printhead and paper.')
    },
    {
      id: 'fast', answer: 2, opts: OPTS_G1,
      title: bi('Giấy chạy quá nhanh', 'Paper feeds too fast'),
      label: bi('chạy nhanh', 'too fast'),
      badge: bi('~32 điểm', '~32 pts'),
      ask: bi('Giấy chạy qua đầu nóng quá nhanh, mỗi chỗ chỉ chạm nóng trong thoáng chốc. Chấm chữ hiện ra thế nào?', 'The paper speeds past the head so each spot touches heat only briefly. How dark is the dot?'),
      why: bi('Giả sử chỉ còn khoảng 32 điểm: chạm nóng quá ngắn nên sáp chưa kịp chảy hết để chất màu gặp acid.', 'Model drops to about 32 pts: brief heat melts too little wax for full reaction.')
    }
  ];

  /* ---------- Game 2 (mode 1): What does this clue say? [0, 2, 2, 1, 1, 0] ---------- */
  function drawG2(c, revealed) {
    var s = rect(14, 16, 224, 148, BG, SLATE, 1.8, 10) +
      rect(252, 16, 134, 148, revealed ? '#f0fdf4' : BG, revealed ? GREEN : SLATE, 1.8, 10, revealed ? '' : ' stroke-dasharray="6 4"');
    if (c.id === 'warmout') {
      s += printerBox(70, 50, 112, 96, { lines: true, warm: true });
    } else if (c.id === 'nail') {
      s += rect(38, 66, 176, 62, PAPER, SLATE, 2, 4) +
        path('M62,102 L182,88', INK, 4.5, ' stroke-linecap="round"') +
        path('M170,60 L184,86', AMBER, 3.5);
    } else if (c.id === 'sides') {
      s += rect(36, 46, 78, 86, COAT, AMBER, 1.8, 4) +
        rect(138, 46, 78, 86, PAPER, SLATE, 1.8, 4) +
        path('M146,66 L154,60 L162,66 L170,60 L178,66 L186,60 L194,66 L202,60', SLATE, 1.8) +
        path('M146,96 L154,90 L162,96 L170,90 L178,96 L186,90 L194,96 L202,90', SLATE, 1.8);
    } else if (c.id === 'dots') {
      s += dot(114, 86, 42, PAPER, BLUE, 3) +
        path('M144,116 L168,140', BLUE, 5, ' stroke-linecap="round"');
      [96, 110, 124].forEach(function (dx) {
        [68, 82, 96].forEach(function (dy) {
          if (dx === 96 || dy === 68 || dy === 82) s += dot(dx, dy, 4, INK, INK, 1);
        });
      });
    } else if (c.id === 'rededge') {
      s += rect(46, 42, 160, 96, PAPER, SLATE, 2, 4) +
        rect(46, 42, 14, 96, '#fca5a5', RED, 1.4, 2) +
        path('M74,70 H188 M74,92 H176 M74,114 H164', LINE, 2.2);
    } else if (c.id === 'coolbox') {
      s += rect(52, 54, 148, 80, '#e0f2fe', BLUE, 2, 8) +
        path('M126,68 V120 M100,94 H152 M108,76 L144,112 M144,76 L108,112', BLUE, 2.5);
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
      id: 'warmout', answer: 0,
      title: bi('Hoá đơn mới còn ấm', 'Fresh receipt feels warm'),
      label: bi('tờ giấy còn ấm', 'warm fresh receipt'),
      ask: bi('Tờ hoá đơn vừa nhả ra khỏi máy, cầm lên thấy còn âm ấm. Dấu hiệu này nói gì?', 'A receipt just came out of the machine and still feels warm. What does that show?'),
      opts: [
        bi('A. Tờ giấy vừa chạy qua đầu nóng để hiện chữ', 'A. It just passed over the heated printhead'),
        bi('B. Máy vừa phun mực nóng đang sôi lên giấy', 'B. The printer sprayed boiling ink on paper'),
        bi('C. Điện trong siêu thị tự làm mọi giấy ấm lên', 'C. Store power warms every sheet of paper')
      ],
      why: bi('Đáp án A: đầu máy làm nóng từng chấm trên lớp phủ nên tờ giấy mới in xong còn hơi ấm.', 'Answer A: the heated head warmed spots on the coating, leaving the fresh receipt slightly warm.')
    },
    {
      id: 'nail', answer: 2,
      title: bi('Quẹt móng tay hiện vệt', 'Fingernail leaves dark mark'),
      label: bi('vệt sẫm móng tay', 'dark scratch mark'),
      ask: bi('Lấy móng tay quẹt mạnh một đường trên mặt giấy hoá đơn trắng thì hiện ra vệt sẫm. Vì sao?', 'Scratching a blank receipt firmly with a fingernail leaves a dark streak. Why?'),
      opts: [
        bi('A. Móng tay luôn dính sẵn bụi than màu đen', 'A. Fingernails always carry black soot'),
        bi('B. Móng tay rạch thủng giấy lộ lõi đen bên trong', 'B. The nail tore through to a black core'),
        bi('C. Cọ xát mạnh làm nóng chỗ đó khiến sáp chảy', 'C. Fast rubbing heated that line so wax melted')
      ],
      why: bi('Đáp án C: cọ xát mạnh làm nóng cục bộ ngay vệt quẹt, khiến sáp chảy và chất màu gặp acid.', 'Answer C: firm rubbing heats that thin line locally, melting wax so dye meets acid.')
    },
    {
      id: 'sides', answer: 2,
      title: bi('Một mặt láng, một mặt nhám', 'One smooth, one rough side'),
      label: bi('láng trước, nhám sau', 'smooth vs rough'),
      ask: bi('Sờ hai mặt tờ hoá đơn thấy mặt trước láng mịn, mặt sau nhám hơn. Điều đó cho biết gì?', 'Feeling both sides of a receipt shows one side is smooth and the back is rougher. Why?'),
      opts: [
        bi('A. Hai mặt là hai tờ giấy khác dán dính lại', 'A. Two different papers were glued together'),
        bi('B. Mặt nhám chứa nhiều chất màu chưa hiện hơn', 'B. The rough side holds more hidden dye'),
        bi('C. Mặt láng là mặt có lớp phủ hoá chất để in', 'C. The smooth side carries the printing coat')
      ],
      why: bi('Đáp án C: đa số giấy hoá đơn chỉ tráng lớp phủ sáp, acid và chất màu lên một mặt láng.', 'Answer C: most receipt paper has the wax, acid and dye coating on only the smooth side.')
    },
    {
      id: 'dots', answer: 1,
      title: bi('Soi kính thấy chữ có chấm', 'Letters made of tiny dots'),
      label: bi('chữ ghép bằng chấm', 'letters of tiny dots'),
      ask: bi('Dùng kính lúp soi chữ trên tờ hoá đơn thấy nét chữ ghép từ hàng loạt chấm nhỏ. Vì sao?', 'Under a magnifying glass, receipt letters are built from rows of tiny dots. Why?'),
      opts: [
        bi('A. Giấy có nhiều lỗ thủng nhỏ li ti xếp sẵn', 'A. The paper has tiny holes punched in it'),
        bi('B. Mỗi chấm là một chỗ chạm vào điểm nóng đầu in', 'B. Each dot is a spot warmed by one tiny heater'),
        bi('C. Hạt mực khô co lại thành từng cục tròn nhỏ', 'C. Wet ink shrank into tiny dry beads')
      ],
      why: bi('Đáp án B: đầu máy có một hàng chấm nóng li ti, chấm nào bật nóng thì chỗ đó hiện chấm đen.', 'Answer B: the printhead has a row of tiny heaters; each heated spot turns black.')
    },
    {
      id: 'rededge', answer: 1,
      title: bi('Vạch đỏ dọc mép giấy', 'Red stripe along edge'),
      label: bi('vạch đỏ dọc mép', 'red edge stripe'),
      ask: bi('Khi cuộn giấy hoá đơn sắp hết, dọc mép tờ giấy bỗng có vạch đỏ chạy dài. Vạch đó để làm gì?', 'Near the end of a receipt roll, a red stripe appears along the edge. What is it for?'),
      opts: [
        bi('A. Báo hiệu đầu máy in bị quá nóng sắp hỏng', 'A. Warns that the printhead is overheating'),
        bi('B. Báo cho người thu ngân biết sắp hết cuộn giấy', 'B. Signals the cashier that the roll is nearly out'),
        bi('C. Báo hiệu máy vừa hết mực đen chuyển sang đỏ', 'C. Shows black ink ran out and switched to red')
      ],
      why: bi('Đáp án B: nhà sản xuất in sẵn vạch màu gần lõi cuộn để nhắc người thu ngân thay cuộn giấy mới.', 'Answer B: makers print a warning stripe near the core so cashiers know to load a new roll.')
    },
    {
      id: 'coolbox', answer: 0,
      title: bi('Dặn cất cuộn nơi mát, khô', 'Store roll cool and dry'),
      label: bi('cất nơi mát, khô', 'keep cool & dry'),
      ask: bi('Trên giấy bọc cuộn giấy hoá đơn mới có dòng dặn cất nơi mát, khô. Vì sao cần vậy?', 'The wrapper on a fresh receipt roll says to store it cool and dry. Why?'),
      opts: [
        bi('A. Để lớp phủ không tự chảy sáp, hiện màu sớm', 'A. To stop the coat melting and darkening early'),
        bi('B. Vì hộp mực trong cuộn giấy dễ đông cứng', 'B. Because ink inside the roll freezes easily'),
        bi('C. Vì giấy nóng sẽ nở to không nhét vừa máy', 'C. Because warm paper swells too wide to fit')
      ],
      why: bi('Đáp án A: cất nơi mát giúp sáp trong lớp phủ không mềm chảy làm cả cuộn bị sẫm màu trước khi in.', 'Answer A: cool storage prevents the wax from softening and darkening the roll before printing.')
    }
  ];

  var GAMES = [
    { id: 'dark', name: bi('Chấm chữ đậm hơn hay nhạt hơn?', 'Darker or lighter dot?'), task: 'c8ct-t1', cases: CASES_G1, draw: drawG1 },
    { id: 'clue', name: bi('Dấu này nói gì?', 'What does this clue say?'), task: 'c8ct-t2', cases: CASES_G2, draw: drawG2 }
  ];
  var NEED = 4;

  var model = {
    GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot,
      paperLayer: paperLayer, printHead: printHead, printerBox: printerBox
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
  KL.widgets['c8-receipt-paper/lab'] = mount;
})(typeof window !== 'undefined' ? window : globalThis);

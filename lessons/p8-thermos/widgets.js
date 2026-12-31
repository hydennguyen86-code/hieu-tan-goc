/*
 * Interactive exploration for p8-thermos:
 * - Game 1: Nguội mau hơn hay chậm hơn? (Cool faster or slower?)
 * - Game 2: Dấu này nói gì? (What does this clue tell?)
 * Pure SVG drawings + KL.ui.h controls, zero leaked answers before first guess.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', SLATE = '#64748b',
    GLASS = '#38bdf8', SILVER = '#cbd5e1',
    WATER = '#fed7aa', WATER_STROKE = '#fb923c',
    CORK = '#92400e', CORK_FILL = '#b45309',
    SHELL = '#b91c1c', SHELL_BLUE = '#1d4ed8',
    RAY = '#ef4444', BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|kg|kJ|ml|lít|giờ|phút|lần|câu|li|món)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|kg|kJ|ml|L|hours?|min|times?|cases?|cups?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' + (rx ? ' rx="' + rx + '"' : '') +
      ' fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4); }

  /* Thermos cross-section: outer shell, vacuum gap, double glass walls, silver lining, hot water, cork stopper */
  function thermos(cx, cy, s, opts) {
    var k = s || 1, o = opts || {};
    var sh = o.shell || SHELL;
    var fillFrac = o.fill != null ? o.fill : 0.78;
    var out = '';
    if (!o.noShell) {
      out += rect(cx - 28 * k, cy - 30 * k, 56 * k, 74 * k, '#fee2e2', sh, 2.6, 8);
    }
    /* Outer glass wall + white vacuum gap */
    out += rect(cx - 22 * k, cy - 26 * k, 44 * k, 64 * k, '#ffffff', GLASS, 2, 6);
    /* Silvered inner wall */
    if (!o.noSilver) {
      out += rect(cx - 17 * k, cy - 22 * k, 34 * k, 54 * k, '#f8fafc', SILVER, 3.2, 4);
    } else {
      out += rect(cx - 17 * k, cy - 22 * k, 34 * k, 54 * k, '#f8fafc', GLASS, 1.6, 4);
    }
    /* Hot water */
    if (fillFrac > 0) {
      var wh = 48 * k * fillFrac;
      var wy = cy + 30 * k - wh;
      out += rect(cx - 15 * k, wy, 30 * k, wh, o.water || WATER, WATER_STROKE, 1.4, 3);
    }
    /* Narrow neck */
    out += rect(cx - 10 * k, cy - 38 * k, 20 * k, 14 * k, '#ffffff', GLASS, 2, 3);
    /* Cork stopper */
    if (o.cork === 'pop') {
      out += rect(cx - 9 * k, cy - 52 * k, 18 * k, 11 * k, CORK_FILL, CORK, 1.8, 3);
    } else if (o.cork === 'loose') {
      out += path('M' + (cx - 10 * k) + ',' + (cy - 44 * k) + ' L' + (cx + 9 * k) + ',' + (cy - 48 * k) + ' L' + (cx + 11 * k) + ',' + (cy - 37 * k) + ' L' + (cx - 8 * k) + ',' + (cy - 34 * k) + ' Z', CORK, 1.8, CORK_FILL);
    } else if (o.cork !== 'none') {
      out += rect(cx - 9 * k, cy - 43 * k, 18 * k, 11 * k, CORK_FILL, CORK, 1.8, 3);
    }
    /* Bottom glass tip (seal) */
    if (o.tip) {
      out += path('M' + (cx - 4 * k) + ',' + (cy + 38 * k) + ' L' + cx + ',' + (cy + 46 * k) + ' L' + (cx + 4 * k) + ',' + (cy + 38 * k), GLASS, 2, '#e0f2fe');
    }
    /* Bottom rubber pad */
    if (o.pad) {
      out += rect(cx - 18 * k, cy + 39 * k, 36 * k, 6 * k, '#334155', INK, 1.4, 2);
    }
    /* Crack in bottom inner wall */
    if (o.crack) {
      out += path('M' + (cx - 6 * k) + ',' + (cy + 34 * k) + ' L' + (cx - 1 * k) + ',' + (cy + 28 * k) + ' L' + (cx + 5 * k) + ',' + (cy + 35 * k), RED, 2.2);
    }
    return out;
  }

  /* Wavy red thermal ray (for teaching figures only) */
  function ray(x1, y1, x2, y2) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    return path('M' + x1 + ',' + y1 + ' Q' + ((x1 + mx) / 2) + ',' + (y1 - 6) + ' ' + mx + ',' + my +
      ' Q' + ((mx + x2) / 2) + ',' + (y2 + 6) + ' ' + x2 + ',' + y2, RAY, 2.2) +
      dot(x2, y2, 3, RAY);
  }

  function g1Scene(id) {
    var bg = rect(22, 24, 156, 134, '#f8fafc', SLATE, 1.6, 10);
    if (id === 'shell') {
      return bg + thermos(70, 96, 0.85, { shell: SHELL }) +
        go(96, 92, 114, 92, SLATE, 3) +
        thermos(138, 96, 0.85, { shell: SHELL_BLUE });
    }
    if (id === 'early') {
      return bg + thermos(78, 96, 0.9) +
        dot(140, 82, 22, '#ffffff', BLUE) +
        path('M140,82 V68 M140,82 L152,88', BLUE, 2.4);
    }
    if (id === 'warm') {
      return bg + rect(32, 34, 136, 114, '#fef3c7', AMBER, 1.6, 8) +
        thermos(96, 98, 0.9) +
        path('M144,54 V104', RED, 4) + dot(144, 108, 7, RED);
    }
    if (id === 'open') {
      return bg + thermos(84, 100, 0.9, { cork: 'none', fill: 0.65 }) +
        path('M76,56 Q80,44 74,36 M90,56 Q94,44 88,36', SLATE, 2.2) +
        rect(128, 108, 32, 30, '#fed7aa', WATER_STROKE, 1.8, 4);
    }
    if (id === 'yard') {
      return bg + rect(32, 34, 136, 114, '#dbeafe', BLUE, 1.6, 8) +
        thermos(96, 98, 0.9) +
        dot(144, 54, 10, '#fde047', '#ca8a04');
    }
    return bg + thermos(74, 96, 0.85) +
      dot(132, 66, 11, '#cbd5e1', SLATE) +
      path('M118,104 Q132,84 146,104', SLATE, 2.2) +
      path('M152,58 V104', BLUE, 3);
  }

  function g2Scene(id) {
    var bg = rect(22, 24, 156, 134, '#f8fafc', SLATE, 1.6, 10);
    if (id === 'mirror') {
      return bg + dot(100, 92, 42, '#e2e8f0', SILVER) +
        dot(100, 92, 30, '#f8fafc', '#94a3b8') +
        path('M82,76 L104,98 M94,72 L114,92', '#ffffff', 3.5);
    }
    if (id === 'tip') {
      return bg + thermos(100, 86, 1.0, { noShell: true, tip: true });
    }
    if (id === 'neck') {
      return bg + thermos(100, 96, 1.05, { cork: 'none' }) +
        go(64, 56, 86, 56, BLUE, 3) + go(136, 56, 114, 56, BLUE, 3);
    }
    if (id === 'cool') {
      return bg + thermos(86, 96, 0.95) +
        path('M124,96 Q138,84 150,96 Q138,108 124,96', '#fde68a', 2.4, '#fef3c7');
    }
    if (id === 'pad') {
      return bg + thermos(100, 88, 1.0, { pad: true });
    }
    return bg + rect(64, 54, 72, 74, CORK_FILL, CORK, 2.2, 8) +
      dot(82, 74, 3, '#fde68a') + dot(112, 84, 3, '#fde68a') + dot(94, 104, 3, '#fde68a') + dot(118, 108, 3, '#fde68a');
  }

  var G1_OPTS = [
    q('Nguội hơn 75 °C', 'Cooler than 75 °C'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nóng hơn 75 °C', 'Hotter than 75 °C')
  ];

  var GAMES = [
    {
      id: 'cool', task: 'p8pd-t1',
      name: q('Nguội mau hơn hay chậm hơn?', 'Cool faster or slower?'),
      rule: q('Phích mẫu giả sử: 2 lít nước 95 °C, 10 giờ sau còn 75 °C. Đoán đúng ngay lần đầu 4 câu.',
        'Supposed model flask: 2 L water at 95 °C, still 75 °C after 10 hours. Get 4 cases right on the first guess.'),
      cases: [
        {
          id: 'shell', label: q('Đổi màu vỏ', 'Shell colour'),
          ask: q('Giả sử chỉ đổi vỏ ngoài phích từ màu đỏ sang màu xanh, ruột và nút giữ nguyên. Sau 10 giờ, nước trong phích ra sao?',
            'Suppose only the outer shell changes from red to blue while flask and stopper stay the same. After 10 hours, how hot is the water?'),
          opts: G1_OPTS, answer: 1, result: q('Khoảng 75 °C', 'About 75 °C'),
          why: q('Giả sử vẫn khoảng 75 °C: vỏ ngoài không đổi chân không và lớp tráng bạc bên trong ruột phích.',
            'Supposedly still about 75 °C: shell colour does not change the vacuum or silvered lining inside.')
        },
        {
          id: 'early', label: q('Đo lúc 5 giờ', 'Check at 5 h'),
          ask: q('Giả sử giữ nguyên mọi thứ nhưng đo nhiệt độ nước sớm hơn, mới sau 5 giờ thay vì 10 giờ. Nước trong phích ra sao?',
            'Suppose everything stays the same, but you check the water early after 5 hours instead of 10 hours. How hot is it?'),
          opts: G1_OPTS, answer: 2, result: q('Khoảng 85 °C', 'About 85 °C'),
          why: q('Giả sử khoảng 85 °C: thời gian truyền nhiệt ra ngoài mới bằng một nửa nên nước mất ít nhiệt hơn.',
            'Supposedly about 85 °C: half as much time has passed for heat to escape, so less heat is lost.')
        },
        {
          id: 'warm', label: q('Phòng ấm hơn', 'Warmer room'),
          ask: q('Giả sử đặt phích trong một căn phòng ấm hơn hẳn so với phòng mẫu. Sau 10 giờ, nước trong phích ra sao?',
            'Suppose the flask sits in a much warmer room than the model room. After 10 hours, how hot is the water?'),
          opts: G1_OPTS, answer: 2, result: q('Khoảng 80 °C', 'About 80 °C'),
          why: q('Giả sử khoảng 80 °C: chênh lệch nhiệt độ giữa nước và phòng nhỏ hơn nên nhiệt thoát chậm hơn.',
            'Supposedly about 80 °C: a smaller temperature gap with the room slows heat loss.')
        },
        {
          id: 'open', label: q('Mở rót nhiều', 'Opened often'),
          ask: q('Giả sử trong đêm mở nút rót nước ra năm bảy lần rồi đậy lại. Sau 10 giờ, phần nước còn trong phích ra sao?',
            'Suppose during the night you open the stopper five to seven times to pour. After 10 hours, how hot is the water left?'),
          opts: G1_OPTS, answer: 0, result: q('Khoảng 60 °C', 'About 60 °C'),
          why: q('Giả sử khoảng 60 °C: mỗi lần mở nút, hơi nóng bay ra và khí mát tràn vô làm nước nguội mau hơn.',
            'Supposedly about 60 °C: each opening lets hot vapour escape and cool air enter, cooling the water faster.')
        },
        {
          id: 'yard', label: q('Sân đêm lạnh', 'Cold yard'),
          ask: q('Giả sử đem phích đặt ngoài sân đêm gió lạnh thay vì trong nhà. Sau 10 giờ, nước trong phích ra sao?',
            'Suppose you leave the flask outside in a cold night yard instead of indoors. After 10 hours, how hot is the water?'),
          opts: G1_OPTS, answer: 0, result: q('Khoảng 68 °C', 'About 68 °C'),
          why: q('Giả sử khoảng 68 °C: bên ngoài lạnh hơn nhiều nên nhiệt từ phích thoát ra ngoài nhanh hơn.',
            'Supposedly about 68 °C: much colder surroundings make heat leave the flask faster.')
        },
        {
          id: 'reader', label: q('Đổi người đo', 'New reader'),
          ask: q('Giả sử đến giờ thứ 10, người khác tới đọc cùng cây nhiệt kế đó. Nước trong phích ra sao?',
            'Suppose at hour 10, a different person reads the same thermometer. How hot is the water?'),
          opts: G1_OPTS, answer: 1, result: q('Khoảng 75 °C', 'About 75 °C'),
          why: q('Giả sử vẫn khoảng 75 °C: ai đọc nhiệt kế không làm đổi tốc độ truyền nhiệt của phích.',
            'Supposedly still about 75 °C: who reads the thermometer does not change how fast the flask cools.')
        }
      ]
    },
    {
      id: 'clues', task: 'p8pd-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Mỗi câu là một chi tiết có thật trên cái phích. Chọn lời giải thích khớp nhất; đúng ngay lần đầu 4 câu.',
        'Each case shows a real thermos detail. Pick the best match; get 4 cases right on the first guess.'),
      cases: [
        {
          id: 'mirror', label: q('Sáng gương', 'Mirror wall'),
          ask: q('Ngó vô trong ruột phích thấy mặt thuỷ tinh sáng loáng như gương. Chi tiết này nói lên điều gì?',
            'Peeking into the flask shows a mirror-bright glass surface. What does this detail tell?'),
          opts: [
            q('Mặt tráng bạc giúp hắt phần lớn tia nhiệt trở vô trong', 'The silvered surface reflects most thermal rays back inside'),
            q('Lớp sơn bóng giúp nước sôi không bám cặn vôi lên thành', 'The shiny paint stops limescale from sticking to the wall'),
            q('Mặt thuỷ tinh dày gấp đôi để tự giữ nóng như bếp điện', 'Double-thick glass creates its own warmth like an electric heater')
          ],
          answer: 0, badge: q('Hắt tia', 'Reflects'),
          why: q('Mặt sáng bóng tráng bạc phản xạ phần lớn tia nhiệt trở lại, làm giảm mất nhiệt do bức xạ nhiệt.',
            'The bright silvered face reflects most thermal rays back, cutting heat loss by thermal radiation.')
        },
        {
          id: 'tip', label: q('Núm đáy', 'Seal tip'),
          ask: q('Dưới đáy ruột phích thuỷ tinh có một cái núm nhỏ nhọn. Chi tiết này nói lên điều gì?',
            'Under the glass liner sits a small pointed tip. What does this detail tell?'),
          opts: [
            q('Đầu nhọn để cắm chặt ruột phích xuống đáy vỏ cho khỏi xoay', 'A pin that locks the glass liner to the shell so it will not spin'),
            q('Đầu cảm biến đo xem nước trong phích còn đủ nóng hay không', 'A sensor tip that checks whether the water is still hot enough'),
            q('Chỗ thợ hàn kín ống thuỷ tinh sau khi hút không khí ở giữa ra', 'Where the glass tube was sealed after pumping air out of the gap')
          ],
          answer: 2, badge: q('Chỗ hàn kín', 'Vacuum seal'),
          why: q('Sau khi hút gần hết không khí giữa hai lớp thuỷ tinh, lỗ hút được hơ nóng hàn kín thành núm nhọn.',
            'After pumping air out between the glass walls, the exhaust port is melted shut into that pointed tip.')
        },
        {
          id: 'neck', label: q('Miệng nhỏ', 'Narrow neck'),
          ask: q('Miệng phích bao giờ cũng làm nhỏ hơn phần thân bầu ở dưới nhiều. Chi tiết này nói lên điều gì?',
            'A thermos mouth is always much narrower than its wide body. What does this detail tell?'),
          opts: [
            q('Thu nhỏ miệng để phích chứa được nhiều nước hơn cùng chiều cao', 'A narrow mouth lets the flask hold more water for the same height'),
            q('Thu nhỏ miệng để mặt nước sôi lên lại mỗi khi nghiêng bình', 'A narrow mouth makes the water boil again whenever you tilt it'),
            q('Thu nhỏ miệng để giảm chỗ cho hơi nóng và nhiệt thoát ra ngoài', 'A narrow mouth leaves less opening for heat and hot vapour to escape')
          ],
          answer: 2, badge: q('Bớt thoát', 'Less loss'),
          why: q('Miệng nhỏ thu hẹp tiết diện ở chỗ không có chân không, nên hạn chế hơi nóng và nhiệt thoát ra.',
            'A narrow neck shrinks the opening where there is no vacuum, limiting escaping heat and steam.')
        },
        {
          id: 'cool', label: q('Vỏ mát', 'Cool shell'),
          ask: q('Sờ tay vô vỏ ngoài của cái phích đang đầy nước nóng mà vẫn thấy mát. Dấu hiệu này nói lên điều gì?',
            'Touching the outer shell of a flask full of hot water feels cool. What does this sign tell?'),
          opts: [
            q('Nước bên trong đã nguội hẳn bằng nhiệt độ ngoài phòng rồi', 'The water inside has already cooled all the way to room temperature'),
            q('Nhiệt từ nước nóng truyền qua thành phích ra vỏ rất chậm', 'Heat from the hot water travels through the flask wall very slowly'),
            q('Lớp vỏ sơn đỏ có chất làm lạnh kéo nhiệt độ vỏ xuống thấp', 'The red outer paint holds a coolant that chills the shell')
          ],
          answer: 1, badge: q('Truyền chậm', 'Slow loss'),
          why: q('Thành phích ngăn nhiệt rất tốt nên ít nhiệt truyền ra lớp vỏ ngoài, sờ thấy mát dù nước rất nóng.',
            'The flask wall slows heat transfer so little heat reaches the outer shell, keeping it cool to touch.')
        },
        {
          id: 'pad', label: q('Đệm cao su', 'Rubber pad'),
          ask: q('Giữa đáy ruột thuỷ tinh và đáy vỏ ngoài thường có một miếng đệm cao su. Chi tiết này để làm gì?',
            'Between the glass liner base and the outer shell sits a rubber pad. What is it for?'),
          opts: [
            q('Hút hết nước sôi lỡ đổ tràn xuống dưới đáy vỏ ngoài phích', 'To soak up boiling water that spills down into the outer shell'),
            q('Đỡ ruột thuỷ tinh khỏi va mạnh vào vỏ cứng và giảm dẫn nhiệt', 'To cushion the glass liner against bumps and reduce conduction'),
            q('Tạo lực đẩy ngược lên giúp nước trong phích luôn chảy mạnh hơn', 'To push upward so water pours out of the flask faster')
          ],
          answer: 1, badge: q('Đỡ khỏi va', 'Cushions'),
          why: q('Miếng đệm cao su êm giúp ruột thuỷ tinh khó vỡ khi đặt mạnh tay, lại là vật liệu dẫn nhiệt kém.',
            'The soft rubber pad protects the glass liner from knocks and conducts very little heat.')
        },
        {
          id: 'cork', label: q('Nút bấc', 'Cork plug'),
          ask: q('Nhiều phích truyền thống dùng cái nút bằng gỗ bấc nhẹ và xốp thay vì nút sắt. Vì sao lại chọn chất này?',
            'Many classic flasks use a light, spongy cork stopper instead of iron. Why pick this material?'),
          opts: [
            q('Gỗ bấc chứa nhiều lỗ khí nhỏ nên dẫn nhiệt rất kém', 'Cork holds many tiny air pockets so it conducts heat poorly'),
            q('Gỗ bấc hút nhiệt từ phòng truyền ngược vô làm nóng nước', 'Cork pulls heat from the room and passes it back to warm water'),
            q('Gỗ bấc nặng hơn kim loại nên đè chặt miệng phích không bị hở', 'Cork is heavier than metal so it weighs the mouth shut tightly')
          ],
          answer: 0, badge: q('Dẫn kém', 'Insulator'),
          why: q('Gỗ bấc nhẹ, xốp nên dẫn nhiệt kém hơn kim loại rất nhiều, giữ bớt nhiệt ở miệng phích.',
            'Light, spongy cork conducts heat far worse than metal, cutting heat loss at the mouth.')
        }
      ]
    }
  ];

  var NEED = 4;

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

  function drawSceneBody(gi, c, revealed) {
    var left = gi === 0 ? g1Scene(c.id) : g2Scene(c.id);
    var right = '';
    if (!revealed) {
      right = rect(206, 24, 170, 134, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
        same(291, 102, '?', RED, 40) +
        lab(291, 196, 'đoán trước', 'guess first', SLATE);
    } else if (gi === 0) {
      var col = c.answer === 2 ? RED : (c.answer === 1 ? BLUE : GREEN);
      var fill = c.answer === 2 ? '#fee2e2' : (c.answer === 1 ? '#dbeafe' : '#dcfce7');
      var wat = c.answer === 2 ? '#fdba74' : (c.answer === 1 ? '#fed7aa' : '#bae6fd');
      right = rect(206, 24, 170, 134, fill, col, 2.2, 12, ' class="found"') +
        thermos(291, 96, 0.9, { water: wat }) +
        '<g class="badge" data-ans="' + c.answer + '">' +
        lab(291, 196, c.result.vi, c.result.en, col) + '</g>';
    } else {
      right = rect(206, 24, 170, 134, '#dcfce7', GREEN, 2.2, 12, ' class="found"') +
        dot(291, 90, 30, '#ffffff', GREEN) +
        same(291, 98, 'ABC'[c.answer], GREEN, 34) +
        lab(291, 196, c.badge.vi, c.badge.en, GREEN);
    }
    return '<rect width="400" height="230" rx="16" fill="#f1f5f9"/>' +
      left + go(180, 90, 200, 90, SLATE, 4) + right +
      lab(100, 196, c.label.vi, c.label.en, INK);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-thermos-w', '.p8pd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8pd .wk-seg{flex-wrap:wrap}.p8pd .wk-seg button{min-height:46px;min-width:48px}.p8pd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8pd'), redraw = [];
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

    var pic = KL.svg.create(400, 230, {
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
      var c = now();
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = drawSceneBody(st.game, c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot,
      thermos: thermos, ray: ray
    }
  };
  KL.registerWidget('p8-thermos/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

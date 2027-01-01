/* Widget: c8-self-heat-pot/lab — two guess-first games on self-heating hot pot models and clues.
 * Game 1: "Nóng hơn hay kém nóng hơn?" (6 cases x 3 options, answers [0, 2, 2, 1, 1, 0], need 4).
 * Game 2: "Dấu này nói gì?" (6 cases x 3 options, answers [1, 2, 2, 0, 0, 1], need 4).
 * Shared cross-section hot pot helpers exported on model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', LINE = '#334155',
    SURF = '#0284c7', AMBER = '#d97706', ORANGE = '#ea580c', SLATE = '#64748b',
    SKY = '#f1f5f9', TRAY = '#fef08a', WATER = '#38bdf8', STEAM = '#64748b', OUTER = '#e2e8f0';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giây|lần|câu|hộp|g|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (min|s|times|cases?|boxes?|g|°C)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }

  function path(d, stroke, w, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (w || 2) + '"' + (extra || '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') +
      (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') +
      ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') +
      (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw, extra) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || INK) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') +
      (extra || '') + '/>';
  }

  /* Cross-section of a self-heating hot pot box */
  function potBox(cx, topY, w, h, opt) {
    opt = opt || {};
    var hw = w / 2, bw = hw * 0.78;
    var s = '';
    if (opt.wrap) {
      s += poly((cx - hw - 6) + ',' + (topY + 4) + ' ' + (cx + hw + 6) + ',' + (topY + 4) + ' ' +
        (cx + bw + 6) + ',' + (topY + h + 5) + ' ' + (cx - bw - 6) + ',' + (topY + h + 5), '#fed7aa', ORANGE, 2);
    }
    /* Outer box trapezoid */
    s += poly((cx - hw) + ',' + (topY + 6) + ' ' + (cx + hw) + ',' + (topY + 6) + ' ' +
      (cx + bw) + ',' + (topY + h) + ' ' + (cx - bw) + ',' + (topY + h), OUTER, LINE, 2.2);
    /* Water band at bottom */
    var wy = topY + h - Math.round(h * 0.34);
    var wTop = bw + (hw - bw) * 0.34;
    s += poly((cx - wTop + 2) + ',' + wy + ' ' + (cx + wTop - 2) + ',' + wy + ' ' +
      (cx + bw - 2) + ',' + (topY + h - 2) + ' ' + (cx - bw + 2) + ',' + (topY + h - 2), WATER, 'none', 0);
    /* White heater pack with grey dots */
    var pw = opt.packW || Math.round(bw * 1.12);
    var ph = opt.packH || 13;
    s += rect(cx - pw / 2, topY + h - ph - 3, pw, ph, '#ffffff', SLATE, 1.5, 4);
    s += dot(cx - pw * 0.25, topY + h - ph / 2 - 3, 1.8, SLATE) +
      dot(cx, topY + h - ph / 2 - 3, 1.8, SLATE) +
      dot(cx + pw * 0.25, topY + h - ph / 2 - 3, 1.8, SLATE);
    /* Inner food tray (smaller trapezoid on top) */
    var tw = hw * 0.84, tbw = bw * 0.78, th = Math.round(h * 0.44);
    s += poly((cx - tw) + ',' + (topY + 8) + ' ' + (cx + tw) + ',' + (topY + 8) + ' ' +
      (cx + tbw) + ',' + (topY + 8 + th) + ' ' + (cx - tbw) + ',' + (topY + 8 + th), opt.trayFill || TRAY, LINE, 1.8);
    /* Lid with small steam vent slit (unless openLid) */
    if (!opt.openLid) {
      s += path('M' + (cx - hw - 2) + ',' + (topY + 6) + ' H' + (cx - 6) + ' M' + (cx + 6) + ',' + (topY + 6) + ' H' + (cx + hw + 2), LINE, 3, ' stroke-linecap="round"');
      if (opt.lidDot) s += dot(cx - 24, topY + 2, 3.5, RED) + dot(cx + 24, topY + 2, 3.5, BLUE);
    }
    /* Three grey steam curves */
    if (!opt.noSteam) {
      var sy = opt.openLid ? topY + 4 : topY;
      s += path('M' + (cx - 10) + ',' + sy + ' Q' + (cx - 14) + ',' + (sy - 8) + ' ' + (cx - 8) + ',' + (sy - 14) +
        ' M' + cx + ',' + sy + ' Q' + (cx - 4) + ',' + (sy - 9) + ' ' + (cx + 2) + ',' + (sy - 16) +
        ' M' + (cx + 10) + ',' + sy + ' Q' + (cx + 6) + ',' + (sy - 8) + ' ' + (cx + 12) + ',' + (sy - 14), STEAM, 1.7, ' stroke-linecap="round"');
    }
    return s;
  }

  /* ---------- Game 1: Hotter or less hot? ---------- */
  /* Answers: [0, 2, 2, 1, 1, 0] -> 0 = below 80 C, 1 = almost same (~80 C), 2 = above 80 C */
  var G1_OPTS = [
    q('Dưới 80 °C', 'Below 80 °C'),
    q('Gần như vẫn thế', 'Almost the same'),
    q('Trên 80 °C', 'Above 80 °C')
  ];

  function drawG1(c, done) {
    var s = rect(14, 14, 170, 146, SKY, LINE, 2, 10) +
      potBox(99, 92, 106, 58) +
      lab(99, 36, '80 °C', '80 °C', BLUE) +
      path('M200,12 V162', '#cbd5e1', 2) +
      rect(216, 14, 170, 146, SKY, LINE, 2, 10);

    if (c.id === 'half-lime') {
      s += potBox(301, 92, 106, 58, { packW: 24 }) +
        lab(301, 36, '1/2 vôi', '1/2 lime', ORANGE);
    } else if (c.id === 'more-lime') {
      s += potBox(301, 92, 106, 58, { packW: 66, packH: 15 }) +
        lab(301, 36, 'thêm vôi', 'more lime', RED);
    } else if (c.id === 'wrap-box') {
      s += potBox(301, 92, 100, 56, { wrap: true }) +
        lab(301, 36, 'bọc giữ ấm', 'insulated', RED);
    } else if (c.id === 'tray-color') {
      s += potBox(301, 92, 106, 58, { trayFill: '#bfdbfe' }) +
        lab(301, 36, 'màu khay', 'tray tint', BLUE);
    } else if (c.id === 'lid-art') {
      s += potBox(301, 92, 106, 58, { lidDot: true }) +
        lab(301, 36, 'hình nắp', 'lid print', BLUE);
    } else if (c.id === 'lid-open') {
      s += potBox(301, 92, 106, 58, { openLid: true }) +
        lab(301, 36, 'mở nắp', 'lid off', ORANGE);
    }

    if (done) {
      var col = c.answer === 2 ? RED : (c.answer === 1 ? BLUE : ORANGE);
      s += '<g class="found">' +
        rect(218, 172, 166, 62, '#ffffff', col, 2.2, 8, ' class="badge" data-ans="' + c.answer + '"') +
        lab(301, 198, c.resVi, c.resEn, col) +
        '</g>';
    } else {
      s += lab(200, 196, 'nóng hơn hay kém?', 'hotter or less?', SLATE);
    }
    return '<rect width="400" height="246" rx="16" fill="#f1f5f9"/>' + s;
  }

  var G1_CASES = [
    {
      id: 'half-lime', label: q('1. Nửa gói vôi', '1. Half lime'), answer: 0, opts: G1_OPTS,
      ask: q('Giả sử gói nhiệt chỉ có phân nửa lượng vôi sống so với hộp mẫu 80 °C, mọi thứ khác y nguyên. Thức ăn nóng cỡ nào?',
        'Suppose the pack holds only half the quicklime of the 80 °C sample box, everything else equal. How hot does the food get?'),
      resVi: '~58 °C', resEn: '~58 °C',
      why: q('Giả sử còn khoảng 58 °C: ít chất phản ứng hơn nên tổng nhiệt toả ra ít hơn hẳn.',
        'Suppose ~58 °C: less reactant means much less total heat is released.')
    },
    {
      id: 'more-lime', label: q('2. Thêm ít vôi', '2. Extra lime'), answer: 2, opts: G1_OPTS,
      ask: q('Giả sử hãng làm gói nhiệt có nhiều vôi sống hơn một chút so với hộp mẫu 80 °C. Thức ăn nóng cỡ nào?',
        'Suppose the maker puts a bit more quicklime in the pack than in the 80 °C sample box. How hot does the food get?'),
      resVi: '~86 °C', resEn: '~86 °C',
      why: q('Giả sử lên khoảng 86 °C: nhiều chất phản ứng hơn nên tổng nhiệt toả ra lớn hơn.',
        'Suppose ~86 °C: more reactant releases a larger total amount of heat.')
    },
    {
      id: 'wrap-box', label: q('3. Thêm lớp bọc', '3. Outer wrap'), answer: 2, opts: G1_OPTS,
      ask: q('Giả sử hộp mẫu 80 °C có thêm lớp giữ nhiệt bọc quanh thành ngoài, khe hơi trên nắp vẫn hở bình thường. Thức ăn nóng cỡ nào?',
        'Suppose the 80 °C sample box has an extra insulating sleeve outside while the lid vent stays open. How hot does the food get?'),
      resVi: '~89 °C', resEn: '~89 °C',
      why: q('Giả sử lên khoảng 89 °C: lớp bọc giảm nhiệt thoát ra thành ngoài nên khay giữ nóng hơn.',
        'Suppose ~89 °C: insulation cuts heat loss through the walls so the tray gets hotter.')
    },
    {
      id: 'tray-color', label: q('4. Đổi màu khay', '4. Tray colour'), answer: 1, opts: G1_OPTS,
      ask: q('Giả sử đổi màu cái khay thức ăn từ vàng sang xanh nhạt, vật liệu và gói nhiệt y nguyên. Thức ăn nóng cỡ nào?',
        'Suppose the food tray colour changes from yellow to pale blue, with material and heater pack unchanged. How hot does it get?'),
      resVi: '~80 °C', resEn: '~80 °C',
      why: q('Giả sử vẫn khoảng 80 °C: màu nhựa của khay không làm đổi phản ứng toả nhiệt dưới đáy.',
        'Suppose still ~80 °C: tray colour does not change the heat-releasing reaction below.')
    },
    {
      id: 'lid-art', label: q('5. Đổi hình nắp', '5. Lid print'), answer: 1, opts: G1_OPTS,
      ask: q('Giả sử hãng in hình trang trí mới lên nắp hộp mẫu 80 °C, mọi bộ phận bên trong giữ nguyên. Thức ăn nóng cỡ nào?',
        'Suppose the maker prints a new picture on the 80 °C sample lid, keeping everything inside identical. How hot does it get?'),
      resVi: '~80 °C', resEn: '~80 °C',
      why: q('Giả sử vẫn khoảng 80 °C: hình in trên nắp không đổi lượng nhiệt sinh ra trong gói.',
        'Suppose still ~80 °C: lid artwork does not change the heat produced inside the pack.')
    },
    {
      id: 'lid-open', label: q('6. Mở nắp chờ', '6. Lid open'), answer: 0, opts: G1_OPTS,
      ask: q('Giả sử người lớn đổ nước xong nhưng để nắp mở suốt lúc chờ thay vì đậy nắp như hộp mẫu 80 °C. Thức ăn nóng cỡ nào?',
        'Suppose an adult pours water but leaves the lid off while waiting instead of covering the 80 °C sample box. How hot does it get?'),
      resVi: '~52 °C', resEn: '~52 °C',
      why: q('Giả sử còn khoảng 52 °C: mở nắp làm hơi nóng bay thẳng ra ngoài, truyền nhiệt cho khay kém hẳn.',
        'Suppose ~52 °C: leaving the lid off lets hot steam escape quickly instead of heating the tray.')
    }
  ];

  /* ---------- Game 2: What does this clue say? ---------- */
  /* Answers: [1, 2, 2, 0, 0, 1] */
  function drawG2(c, done) {
    var s = rect(16, 14, 224, 146, SKY, LINE, 2, 10);
    if (c.id === 'pack-puff') {
      s += '<ellipse cx="128" cy="68" rx="54" ry="26" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.2"/>' +
        dot(106, 68, 2.5, SLATE) + dot(128, 62, 2.5, SLATE) + dot(150, 70, 2.5, SLATE) +
        lab(128, 128, 'gói phồng to', 'puffed pack', BLUE);
    } else if (c.id === 'lid-vent') {
      s += path('M46,66 H118 M138,66 H210', LINE, 4, ' stroke-linecap="round"') +
        path('M124,62 Q120,48 126,38 M132,62 Q128,48 134,38', STEAM, 2.2, ' stroke-linecap="round"') +
        lab(128, 128, 'khe trên nắp', 'lid slit', BLUE);
    } else if (c.id === 'cloth-bag') {
      s += rect(74, 34, 108, 62, '#ffffff', LINE, 2, 8) +
        path('M92,34 V96 M110,34 V96 M128,34 V96 M146,34 V96 M164,34 V96 M74,54 H182 M74,74 H182', '#cbd5e1', 1.4) +
        lab(128, 128, 'vỏ vải lọc', 'filter pouch', SURF);
    } else if (c.id === 'sizzle') {
      s += rect(62, 58, 132, 36, WATER, LINE, 2, 6) +
        dot(96, 76, 4, '#ffffff', BLUE, 1.4) + dot(124, 68, 5, '#ffffff', BLUE, 1.4) + dot(152, 74, 4, '#ffffff', BLUE, 1.4) +
        path('M112,50 Q108,40 114,32 M138,50 Q134,40 140,32', STEAM, 2, ' stroke-linecap="round"') +
        lab(128, 128, 'tiếng xèo xèo', 'hissing sound', AMBER);
    } else if (c.id === 'white-cake') {
      s += rect(74, 44, 108, 48, '#f8fafc', LINE, 2, 6) +
        path('M92,44 L104,70 L98,92 M140,44 L134,68 L148,92', SLATE, 1.8) +
        lab(128, 128, 'mảng trắng', 'white crust', SLATE);
    } else if (c.id === 'air-gap') {
      s += potBox(128, 36, 114, 68, { noSteam: true }) +
        lab(128, 128, 'khe giữa hộp', 'inner gap', BLUE);
    }

    if (done) {
      var letter = 'ABC'[c.answer];
      s += '<g class="found">' +
        rect(256, 36, 126, 108, '#dcfce7', GREEN, 2.4, 12) +
        same(319, 104, letter, GREEN, 44) +
        '</g>';
    } else {
      s += rect(256, 36, 126, 108, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') +
        same(319, 104, '?', RED, 40);
    }
    s += lab(200, 196, 'dấu này nói gì?', 'what does it show?', SLATE);
    return '<rect width="400" height="246" rx="16" fill="#f1f5f9"/>' + s;
  }

  var G2_CASES = [
    {
      id: 'pack-puff', label: q('1. Gói phồng lên', '1. Puffed pack'), answer: 1,
      ask: q('Khi đổ nước lạnh vào đáy hộp, lát sau thấy gói nhiệt phồng căng lên như cái gối. Dấu này nói gì?',
        'Soon after pouring cold water in, the heater pack puffs up like a pillow. What does this show?'),
      opts: [
        q('A. Gói vải tự co giãn to ra mỗi khi bị thấm nước lạnh', 'A. Filter cloth stretches larger whenever it touches cold water'),
        q('B. Hơi nước và chất khí đang sinh ra bên trong gói nhiệt', 'B. Steam and gas are forming inside the heater pack'),
        q('C. Không khí từ bên ngoài hộp bị hút mạnh vào trong gói', 'C. Outside air is being sucked tightly into the pack')
      ],
      why: q('Phản ứng toả nhiệt làm nước bốc hơi và bột nhôm sinh thêm khí, nên gói phồng căng lên.',
        'The reaction makes steam and gas inside the pouch, puffing it up like a pillow.')
    },
    {
      id: 'lid-vent', label: q('2. Khe trên nắp', '2. Lid vent'), answer: 2,
      ask: q('Trên nắp hộp lẩu tự sôi bao giờ cũng chừa sẵn một khe nhỏ hở ra ngoài. Dấu này nói gì?',
        'The lid of a self-heating box always has a small open slit. What does this show?'),
      opts: [
        q('A. Khe dùng để rót nước lạnh thẳng vào khay thức ăn bên trên', 'A. The slit is for pouring cold water straight onto the food tray'),
        q('B. Khe giúp mùi gia vị thoát hết ra ngoài cho bớt đậm đà', 'B. The slit lets spice flavour escape so the broth tastes milder'),
        q('C. Khe cho hơi nước và khí thoát ra để áp suất không dồn lại', 'C. The slit vents steam and gas so pressure does not build up')
      ],
      why: q('Khe nhỏ giúp hơi nước nóng và khí sinh ra thoát bớt đều đặn, tránh tích áp bên trong hộp.',
        'The small vent lets hot steam and gas escape steadily so pressure cannot build inside.')
    },
    {
      id: 'cloth-bag', label: q('3. Vỏ vải lọc', '3. Filter pouch'), answer: 2,
      ask: q('Vỏ gói nhiệt không làm bằng túi nilon kín mà làm bằng lớp vải lọc mỏng. Dấu này nói gì?',
        'The heater pack uses thin filter cloth instead of sealed plastic. What does this show?'),
      opts: [
        q('A. Vải lọc rẻ hơn và giúp cả bột trong gói tan ra ngoài khay', 'A. Cloth lets the solid powder spill out into the food tray'),
        q('B. Vải lọc ngăn không cho nước lạnh tiếp xúc với chất bên trong', 'B. Filter cloth blocks cold water from reaching inside'),
        q('C. Vải lọc cho nước thấm vào trong mà giữ bột không lọt ra ngoài', 'C. Cloth lets water soak in while keeping powder inside')
      ],
      why: q('Lớp vải lọc cho nước thấm qua để phản ứng xảy ra nhưng giữ bột vôi và nhôm nằm gọn trong túi.',
        'Filter cloth lets water seep in to react while keeping the lime and aluminium powder contained.')
    },
    {
      id: 'sizzle', label: q('4. Tiếng xèo xèo', '4. Hissing sound'), answer: 0,
      ask: q('Sau khi đổ nước lạnh chưa đầy một phút, dưới đáy hộp phát ra tiếng xèo xèo rõ rệt. Dấu này nói gì?',
        'Less than a minute after adding cold water, a clear hiss rises from the bottom. What does this show?'),
      opts: [
        q('A. Nước quanh gói đang nóng lên nhanh, sôi và bốc hơi mạnh', 'A. Water around the pack is heating fast, boiling and steaming'),
        q('B. Có một chiếc loa nhỏ giấu dưới đáy hộp báo hiệu bắt đầu đun', 'B. A tiny hidden speaker at the base signals heating has begun'),
        q('C. Lớp nhựa đáy hộp đang nứt vỡ thành nhiều mảnh vụn nhỏ', 'C. The plastic base is cracking apart into tiny sharp pieces')
      ],
      why: q('Nhiệt từ phản ứng truyền rất nhanh sang lớp nước quanh gói làm nước sôi và bốc hơi xèo xèo.',
        'Heat from the reaction rapidly boils and vaporises the water around the pack with a hiss.')
    },
    {
      id: 'white-cake', label: q('5. Mảng trắng cứng', '5. White crust'), answer: 0,
      ask: q('Khi hộp đã nguội hẳn, chất bột rời bên trong gói trước kia nay đóng thành mảng trắng cứng. Dấu này nói gì?',
        'Once cool, the loose powder inside the pack has turned into a hard white crust. What does this show?'),
      opts: [
        q('A. Vôi sống đã phản ứng với nước tạo thành chất mới là vôi tôi', 'A. Quicklime reacted with water to form a new substance, slaked lime'),
        q('B. Bột cũ chỉ bị ướt tạm thời, chất bên trong vẫn y hệt ban đầu', 'B. The original powder only got damp and stayed unchanged'),
        q('C. Nước lạnh đã đông đặc thành lớp băng trắng cứng dưới đáy', 'C. The cold water froze into a solid block of white ice below')
      ],
      why: q('Vôi sống đã biến đổi hoá học thành chất mới là vôi tôi nên kết cấu đổi hẳn thành mảng trắng.',
        'Quicklime reacted chemically into slaked lime, a new substance that sets as a white crust.')
    },
    {
      id: 'air-gap', label: q('6. Khoảng trống hộp', '6. Inner gap'), answer: 1,
      ask: q('Khay thức ăn nằm lơ lửng phía trên, chừa một khoảng trống giữa khay và hộp ngoài. Dấu này nói gì?',
        'The food tray sits above the base, leaving an open gap between tray and outer box. What does this show?'),
      opts: [
        q('A. Khoảng trống dùng để đổ thêm nước súp tràn từ khay xuống đáy', 'A. The gap catches extra soup meant to spill from the tray'),
        q('B. Khoảng trống cho hơi nóng luồn quanh đáy và thành khay thức ăn', 'B. The gap lets hot steam flow around the tray base and sides'),
        q('C. Khoảng trống giúp thức ăn chạm trực tiếp vô gói hoá chất bên dưới', 'C. The gap lets the food touch the chemical pack directly')
      ],
      why: q('Khoảng trống giữ thức ăn tách biệt với gói nhiệt, đồng thời cho hơi nóng chạy quanh làm nóng khay đều.',
        'The gap keeps food separate from the pack while letting hot steam circulate around the tray.')
    }
  ];

  var GAMES = [
    { id: 'heat-level', task: 'c8tn-t1', name: q('Nóng hơn hay kém nóng hơn?', 'Hotter or less hot?'), cases: G1_CASES, draw: drawG1 },
    { id: 'clues', task: 'c8tn-t2', name: q('Dấu này nói gì?', 'What does this clue say?'), cases: G2_CASES, draw: drawG2 }
  ];
  var NEED = 4;

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 0, idx = 0, done = {}, lock = {}, right = [{}, {}];
    var modeBtns = [], caseBtns = [], pickBtns = [];
    var pic = KL.svg.create(400, 246, {
      alt: q('Hình cắt ngang hộp lẩu tự sôi hoặc dấu hiệu phản ứng cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Cross-section of a self-heating hot pot or reaction clue for the chosen case. Result shows only after guessing.')
    });
    pic.setAttribute('data-role', 'picture');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function key(g, i) { return g + ':' + i; }
    function countRight(g) { return Object.keys(right[g]).length; }

    function paint(note) {
      var G = GAMES[mode], C = G.cases[idx], id = key(mode, idx);
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === mode)); });
      caseBtns.forEach(function (b, i) {
        var cid = key(mode, i);
        b.setAttribute('aria-pressed', String(i === idx));
        b.setAttribute('data-mark', right[mode][i] ? 'ok' : (lock[cid] ? 'lock' : ''));
        clear(b).appendChild(bi(G.cases[i].label));
      });
      pickBtns.forEach(function (b, i) {
        clear(b).appendChild(bi(C.opts[i]));
      });
      pic.innerHTML = G.draw(C, !!done[id]);
      if (note) {
        clear(msg).appendChild(bi(note));
      } else if (done[id]) {
        clear(msg).appendChild(bi(C.why));
      } else {
        clear(msg).appendChild(bi(C.ask));
      }
    }

    function unlockOthers(g, keepIdx) {
      var unlocked = false;
      Object.keys(lock).forEach(function (k) {
        if (k.indexOf(g + ':') === 0 && k !== key(g, keepIdx)) {
          delete lock[k];
          delete done[k];
          unlocked = true;
        }
      });
      return unlocked;
    }

    function onPick(p) {
      var G = GAMES[mode], C = G.cases[idx], id = key(mode, idx);
      if (done[id]) {
        paint(q('Câu này đã hiện kết quả rồi. Con chọn câu khác để đoán nhé.',
          'This case already shows the result. Pick another case to guess.'));
        return;
      }
      done[id] = true;
      if (p === C.answer) {
        right[mode][idx] = true;
        var freed = unlockOthers(mode, idx);
        var got = countRight(mode);
        if (got >= NEED && ctx && ctx.done) ctx.done(G.task);
        if (freed) {
          paint(q(C.why.vi + ' Câu khoá trước đó đã mở lại để con thử lại.',
            C.why.en + ' Your locked case is unlocked so you can retry.'));
        } else {
          paint(C.why);
        }
      } else {
        lock[id] = true;
        var openLeft = G.cases.filter(function (_, i) { return !done[key(mode, i)]; }).length;
        if (openLeft === 0) {
          Object.keys(lock).forEach(function (k) {
            if (k.indexOf(mode + ':') === 0) { delete lock[k]; delete done[k]; }
          });
          paint(q(C.why.vi + ' Các câu sai đã mở lại, con bấm chọn để đoán lại nhé.',
            C.why.en + ' Missed cases are unlocked—click to try again.'));
        } else {
          paint(q(C.why.vi + ' Lần đầu chưa trúng nên câu này tạm khoá; đoán đúng một câu khác sẽ mở lại.',
            C.why.en + ' First guess missed so this case locks; get another right to unlock it.'));
        }
      }
    }

    var modeBar = h('div.wk-seg', { role: 'group', 'data-role': 'mode' }, GAMES.map(function (G, i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { mode = i; idx = 0; paint(); } }, [bi(G.name)]);
      modeBtns.push(b);
      return b;
    }));

    var caseBar = h('div.wk-seg', { role: 'group', 'data-role': 'case' }, GAMES[0].cases.map(function (_, i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { idx = i; paint(); } });
      caseBtns.push(b);
      return b;
    }));

    var pickBar = h('div.wk-seg', { role: 'group', 'data-role': 'pick' }, [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i), onclick: function () { onPick(i); } });
      pickBtns.push(b);
      return b;
    }));

    container.appendChild(modeBar);
    container.appendChild(caseBar);
    container.appendChild(pic);
    container.appendChild(pickBar);
    container.appendChild(msg);
    paint();
  }

  var model = {
    GAMES: GAMES,
    NEED: NEED,
    draw: { path: path, poly: poly, rect: rect, dot: dot, potBox: potBox }
  };

  mount.model = model;
  KL.registerWidget('c8-self-heat-pot/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/*
 * Interactive exploration for c8-silver-tarnish:
 * - Game 1: Đen mau hơn hay lâu hơn? (Tarnish faster or slower?)
 * - Game 2: Dấu này nói gì? (What does this clue tell?)
 * Pure SVG drawings + KL.ui.h controls, zero leaked answers before first guess.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', SLATE = '#64748b', DARK_BOX = '#475569',
    SILVER = '#e2e8f0', TARNISH = '#0f172a',
    SULFUR = '#eab308', WATER = '#7dd3fc',
    COPPER = '#ea580c', GOLD = '#facc15', GOLD_STROKE = '#ca8a04',
    BLUE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (g|mol|nm|%|tháng|ngày|giờ|năm|câu|miếng|món)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (g|mol|nm|%|months?|days?|hours?|years?|cases?|pieces?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' + (rx ? ' rx="' + rx + '"' : '') +
      ' fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.4) + '"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill, anchor) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: 22, weight: 700, fill: fill || INK, anchor: anchor });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function go(x1, y1, x2, y2, c, w) { return S.arrow(x1, y1, x2, y2, c || SLATE, w || 4); }

  /* Hollow silver ring; opts.tarnish: 'none'|'yellow'|'brown'|'black'|'copper'|'gold' */
  function ring(cx, cy, r, opts) {
    var o = opts || {}, t = o.tarnish || 'none';
    var band = t === 'gold' ? GOLD : (t === 'copper' ? '#fed7aa' : SILVER);
    var edge = t === 'gold' ? GOLD_STROKE : SLATE;
    var out = dot(cx, cy, r, band, edge, 2) +
      dot(cx, cy, Math.round(r * 0.56), '#f8fafc', edge, 1.8);
    if (t === 'yellow') {
      out += dot(cx, cy, r, 'none', '#ca8a04', 3.2);
    } else if (t === 'brown') {
      out += dot(cx, cy, r, 'none', '#78350f', 4);
    } else if (t === 'black') {
      out += dot(cx, cy, r, 'none', TARNISH, 4.5);
    } else if (t === 'copper') {
      out += path('M' + (cx - r * 0.85) + ',' + (cy + r * 0.45) + ' Q' + cx + ',' + (cy + r * 1.1) + ' ' + (cx + r * 0.85) + ',' + (cy + r * 0.45), COPPER, 5);
    }
    if (o.coat) {
      out += dot(cx, cy, r + 4, 'none', '#38bdf8', 2.4);
    }
    return out;
  }

  /* Silver spoon: oval bowl + handle */
  function spoon(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, t = o.tarnish || 'none';
    var fill = t === 'yellow' ? '#fef08a' : (t === 'black' ? '#94a3b8' : SILVER);
    var stroke = t === 'black' ? TARNISH : (t === 'yellow' ? '#a16207' : SLATE);
    var out = rect(cx - 4 * k, cy - 2 * k, 8 * k, 46 * k, fill, stroke, 2, 4) +
      '<ellipse cx="' + cx + '" cy="' + (cy - 18 * k) + '" rx="' + (15 * k) + '" ry="' + (21 * k) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.2"/>';
    if (t === 'black') {
      out += '<ellipse cx="' + cx + '" cy="' + (cy - 18 * k) + '" rx="' + (15 * k) + '" ry="' + (21 * k) + '" fill="none" stroke="' + TARNISH + '" stroke-width="3.6"/>';
    }
    return out;
  }

  /* Sulfur gas yellow dots */
  function sulfurDots(pts) {
    return pts.map(function (p) { return dot(p[0], p[1], 4.5, SULFUR, '#a16207', 1); }).join('');
  }

  /* Water vapour light-blue dots */
  function waterDots(pts) {
    return pts.map(function (p) { return dot(p[0], p[1], 4.5, WATER, BLUE, 1); }).join('');
  }

  function g1Scene(id) {
    var bg = rect(22, 24, 156, 134, '#f8fafc', DARK_BOX, 1.8, 10);
    if (id === 'drawer') {
      return bg + rect(36, 46, 54, 78, '#ffffff', SLATE, 1.8, 6) +
        ring(63, 86, 15) +
        go(95, 86, 107, 86, SLATE, 3) +
        rect(112, 46, 54, 78, '#dbeafe', BLUE, 1.8, 6) +
        ring(139, 86, 15);
    }
    if (id === 'coal') {
      return bg + ring(68, 92, 20) +
        rect(114, 86, 44, 46, '#334155', INK, 1.8, 6) +
        path('M124,84 Q130,66 124,52 M142,84 Q148,66 142,52', SLATE, 2.4) +
        sulfurDots([[104, 62], [116, 48], [94, 78], [108, 96]]);
    }
    if (id === 'drain') {
      return bg + ring(68, 92, 20) +
        rect(112, 114, 52, 24, '#64748b', INK, 1.8, 4) +
        path('M124,114 V138 M138,114 V138 M152,114 V138', '#f8fafc', 2.2) +
        sulfurDots([[118, 94], [136, 76], [150, 92], [102, 82], [128, 58]]);
    }
    if (id === 'clean') {
      return bg + rect(34, 36, 132, 110, '#f0fdf4', GREEN, 1.6, 8) +
        ring(84, 96, 20) +
        path('M134,124 V92', '#78350f', 4) +
        dot(134, 78, 18, '#86efac', GREEN, 1.8);
    }
    if (id === 'coat') {
      return bg + ring(82, 96, 22, { coat: true }) +
        rect(128, 72, 26, 42, '#e0f2fe', BLUE, 1.8, 4) +
        path('M141,72 V54', BLUE, 3);
    }
    return bg + ring(70, 94, 20) +
      dot(132, 66, 12, '#cbd5e1', SLATE, 1.6) +
      path('M116,106 Q132,84 148,106', SLATE, 2.2) +
      dot(148, 86, 8, '#ffffff', BLUE, 1.6);
  }

  function g2Scene(id) {
    var bg = rect(22, 24, 156, 134, '#f8fafc', DARK_BOX, 1.8, 10);
    if (id === 'yellow') {
      return bg + spoon(100, 98, 1.15, { tarnish: 'yellow' });
    }
    if (id === 'groove') {
      return bg + rect(44, 56, 112, 68, SILVER, SLATE, 2, 8) +
        path('M66,56 V124 M100,56 V124 M134,56 V124', TARNISH, 5);
    }
    if (id === 'stamp') {
      return bg + ring(68, 92, 24) +
        same(132, 98, '925', INK, 24);
    }
    if (id === 'plated') {
      return bg + ring(100, 92, 34, { tarnish: 'copper' });
    }
    if (id === 'rinse') {
      return bg + ring(84, 102, 26, { tarnish: 'black' }) +
        waterDots([[128, 56], [136, 76], [126, 94], [142, 64]]);
    }
    return bg + ring(68, 92, 24, { tarnish: 'gold' }) +
      ring(132, 92, 24, { tarnish: 'black' });
  }

  var G1_OPTS = [
    q('Mau hơn 6 tháng', 'Faster than 6 months'),
    q('Gần như vẫn thế', 'About the same'),
    q('Lâu hơn 6 tháng', 'Slower than 6 months')
  ];

  var GAMES = [
    {
      id: 'speed', task: 'c8lo-t1',
      name: q('Đen mau hơn hay lâu hơn?', 'Tarnish faster or slower?'),
      rule: q('Nhẫn mẫu giả sử: cất trong tủ, 6 tháng thì sẫm màu. Đoán đúng ngay lần đầu 4 câu.',
        'Supposed model ring: stored in a drawer, darkens in 6 months. Get 4 cases right on the first guess.'),
      cases: [
        {
          id: 'drawer', label: q('Đổi màu tủ', 'Drawer color'),
          ask: q('Giả sử chuyển chiếc nhẫn từ hộc tủ sơn trắng sang hộc tủ sơn xanh đã khô từ lâu, mọi thứ khác như cũ. Nhẫn sẫm màu ra sao?',
            'Suppose the ring moves from a white drawer to a long-dried blue drawer, with all else unchanged. How fast does it darken?'),
          opts: G1_OPTS, answer: 1, result: q('~6 tháng', '~6 months'),
          why: q('Giả sử vẫn khoảng 6 tháng: màu sơn đã khô lâu không làm đổi lượng khí chứa lưu huỳnh quanh nhẫn.',
            'Supposedly still about 6 months: long-dried paint colour does not change sulfur gas around the ring.')
        },
        {
          id: 'coal', label: q('Gần bếp than', 'Near coal'),
          ask: q('Giả sử để chiếc nhẫn ở tủ ngay gần chỗ đốt than mỗi ngày thay vì phòng ngủ. Nhẫn sẫm màu ra sao?',
            'Suppose the ring stays near a coal stove burned every day instead of a bedroom. How fast does it darken?'),
          opts: G1_OPTS, answer: 0, result: q('~2 tháng', '~2 months'),
          why: q('Giả sử khoảng 2 tháng: khói than có thêm khí chứa lưu huỳnh nên nồng độ tăng và phản ứng mau hơn.',
            'Supposedly about 2 months: coal smoke adds sulfur-containing gases, raising concentration and speeding the reaction.')
        },
        {
          id: 'drain', label: q('Gần cống', 'Near drain'),
          ask: q('Giả sử đặt chiếc nhẫn trong tủ ngay gần cống thoát nước hay bốc mùi trứng thối. Nhẫn sẫm màu ra sao?',
            'Suppose the ring sits in a cabinet near a drain that often smells of rotten eggs. How fast does it darken?'),
          opts: G1_OPTS, answer: 0, result: q('~1 tháng', '~1 month'),
          why: q('Giả sử khoảng 1 tháng: mùi trứng thối là dấu hiệu nhiều khí hydrogen sulfide nên bạc xỉn rất mau.',
            'Supposedly about 1 month: a rotten-egg smell signals more hydrogen sulfide gas, so silver tarnishes much faster.')
        },
        {
          id: 'clean', label: q('Khí sạch', 'Clean air'),
          ask: q('Giả sử để chiếc nhẫn ở vùng quê không khí rất sạch, ít xe cộ và khói bụi hơn hẳn. Nhẫn sẫm màu ra sao?',
            'Suppose the ring is kept in very clean countryside air with far less traffic smoke. How fast does it darken?'),
          opts: G1_OPTS, answer: 2, result: q('~18 tháng', '~18 months'),
          why: q('Giả sử khoảng 18 tháng: không khí ít khí chứa lưu huỳnh nên tốc độ phản ứng chậm đi nhiều.',
            'Supposedly about 18 months: cleaner air has less sulfur gas, so the reaction runs much slower.')
        },
        {
          id: 'coat', label: q('Phủ sơn bóng', 'Clear coat'),
          ask: q('Giả sử trước khi cất, thợ phủ lên mặt nhẫn bạc một lớp sơn bóng trong suốt kín mít. Nhẫn sẫm màu ra sao?',
            'Suppose a jeweller coats the silver ring with a sealed clear lacquer before storing it. How fast does it darken?'),
          opts: G1_OPTS, answer: 2, result: q('~24 tháng', '~24 months'),
          why: q('Giả sử khoảng 24 tháng: lớp phủ trong suốt che bề mặt tiếp xúc nên khí khó chạm tới bạc.',
            'Supposedly about 24 months: the clear coating shields the surface so gas barely reaches the silver.')
        },
        {
          id: 'checker', label: q('Đổi người', 'New checker'),
          ask: q('Giả sử mỗi tháng nhờ người khác mở tủ kiểm tra màu nhẫn thay vì con tự mở xem. Nhẫn sẫm màu ra sao?',
            'Suppose a different family member checks the ring colour each month instead of you. How fast does it darken?'),
          opts: G1_OPTS, answer: 1, result: q('~6 tháng', '~6 months'),
          why: q('Giả sử vẫn khoảng 6 tháng: ai là người mở tủ nhìn nhẫn không làm đổi tốc độ phản ứng hoá học.',
            'Supposedly still about 6 months: who looks at the ring does not change the reaction rate.')
        }
      ]
    },
    {
      id: 'clues', task: 'c8lo-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Mỗi câu là một dấu hiệu có thật trên đồ bạc. Chọn ý khớp nhất; đúng ngay lần đầu 4 câu.',
        'Each case shows a real clue on silver items. Pick the best match; get 4 cases right on the first guess.'),
      cases: [
        {
          id: 'yellow', label: q('Muỗng vàng', 'Yellow spoon'),
          ask: q('Cái muỗng bạc để lâu mới chỉ ngả sang ánh vàng nhạt chứ chưa hoá đen. Dấu hiệu này nói lên điều gì?',
            'An old silver spoon has only turned pale yellow, not black yet. What does this clue tell?'),
          opts: [
            q('Cái muỗng này thật ra làm bằng vàng pha thêm chút sắt bên trong', 'The spoon is actually gold mixed with a little iron inside'),
            q('Lớp silver sulfide mới tạo ra trên mặt muỗng còn đang rất mỏng', 'The newly formed silver sulfide layer on the spoon is still very thin'),
            q('Nước rửa chén còn đọng lại trên muỗng nên đổi sang màu vàng nhạt', 'Leftover dish soap dried on the spoon and gave it a pale yellow tint')
          ],
          answer: 1, badge: q('Lớp còn mỏng', 'Very thin'),
          why: q('Khi lớp silver sulfide mới hình thành còn rất mỏng, mắt ta thấy bạc ngả vàng trước khi chuyển nâu rồi đen.',
            'When the silver sulfide film is still very thin, it looks yellow before thickening to brown and then black.')
        },
        {
          id: 'groove', label: q('Khe hoa văn', 'Dark groove'),
          ask: q('Chiếc nhẫn chạm hoa văn có các khe sâu màu đen thui, còn chỗ gờ nhô lên lại sáng bóng. Vì sao có cảnh đó?',
            'A carved ring has black deep grooves while the raised ridges stay bright. What explains this?'),
          opts: [
            q('Trong khe sâu không có oxygen nên bạc ở khe tự đổi thành màu đen', 'Deep grooves lack oxygen so the silver there turns black on its own'),
            q('Thợ làm nhẫn chỉ pha đồng ở trong khe sâu còn chỗ gờ là bạc nguyên', 'The maker put copper only in the grooves and pure silver on the ridges'),
            q('Chỗ gờ nhô lên hay cọ xát với tay và áo nên lớp đen khó dày lên', 'Raised ridges rub against skin and cloth often so tarnish stays worn off')
          ],
          answer: 2, badge: q('Gờ hay cọ', 'Rubbed ridge'),
          why: q('Chỗ gờ nhô lên liên tục cọ xát khi đeo nên lớp xỉn khó tích tụ, còn trong khe ít đụng tới nên đen rõ.',
            'Raised ridges rub against hands and sleeves during wear, while untouched grooves keep their dark tarnish.')
        },
        {
          id: 'stamp', label: q('Khắc số 925', 'Stamp 925'),
          ask: q('Soi kĩ mặt trong lòng chiếc nhẫn bạc thấy khắc ba chữ số 925. Con số này cho biết điều gì?',
            'Looking inside a silver ring band shows the stamp 925. What does this number mean?'),
          opts: [
            q('Chiếc nhẫn đó được đúc và xuất xưởng vào ngày 25 tháng 9', 'The ring was cast and finished on September 25'),
            q('Chiếc nhẫn nặng đúng 925 miligam khi cân trên cân tiệm vàng', 'The ring weighs exactly 925 milligrams on a jeweller scale'),
            q('Hợp kim có 92,5% là bạc, phần còn lại chủ yếu là đồng cho cứng', 'The alloy is 92.5% silver, with the rest mostly copper for strength')
          ],
          answer: 2, badge: q('92,5% bạc', '92.5% silver'),
          why: q('Kí hiệu 925 cho biết tỉ lệ bạc là 92,5%, còn 7,5% chủ yếu là đồng giúp nhẫn cứng hơn bạc nguyên chất.',
            'The 925 mark means 92.5% silver plus 7.5% mostly copper to make the ring harder than pure silver.')
        },
        {
          id: 'plated', label: q('Lộ màu đồng', 'Shows copper'),
          ask: q('Một chiếc nhẫn mạ bạc đeo lâu ngày bỗng lộ ra vệt màu đỏ cam ở mặt dưới. Dấu hiệu này nói gì?',
            'A silver-plated ring worn for years shows a reddish-orange patch underneath. What does this tell?'),
          opts: [
            q('Lớp bạc mạ mỏng bên ngoài đã mòn dần, để lộ lõi đồng bên dưới', 'The thin outer silver coat has worn down, exposing the copper core below'),
            q('Bạc phản ứng lâu ngày tự biến hết thành kim loại đồng màu đỏ cam', 'Silver reacted for years and turned itself into orange-red copper metal'),
            q('Chiếc nhẫn hút màu đỏ cam từ ánh nắng mặt trời rồi giữ lại trên mặt', 'The ring soaked up orange-red colour from sunlight onto its surface')
          ],
          answer: 0, badge: q('Mòn tới đồng', 'Worn to Cu'),
          why: q('Đồ mạ bạc chỉ có một lớp bạc rất mỏng phủ ngoài lõi đồng; mòn hết lớp bạc thì màu đồng hiện ra.',
            'Silver-plated items have a thin silver skin over a copper core; once it wears off, the copper shows.')
        },
        {
          id: 'rinse', label: q('Rửa còn đen', 'Water fails'),
          ask: q('Lấy nước lã rửa kĩ chiếc nhẫn bạc mà vệt đen vẫn bám y nguyên, không trôi đi chút nào. Dấu hiệu này nói gì?',
            'Rinsing a blackened silver ring well in plain water leaves the black patch unchanged. What does this show?'),
          opts: [
            q('Vết đen là chất mới gắn chặt trên mặt bạc chứ không phải bụi bám rời', 'The black layer is a new substance bonded to silver, not loose dust'),
            q('Nước lã quá lạnh nên làm bụi bẩn đông cứng lại trên vòng nhẫn bạc', 'Cold tap water froze ordinary dust solid onto the silver band'),
            q('Vết đen nằm ở tận lõi trong của nhẫn nên nước không chạm tới được', 'The black patch sits deep inside the ring core where water cannot reach')
          ],
          answer: 0, badge: q('Chất mới', 'New layer'),
          why: q('Nếu chỉ là bụi đất bám ngoài thì nước đã rửa trôi; lớp silver sulfide bám chặt mặt bạc nên nước lã không rửa hết.',
            'Plain water rinses away loose dust, whereas silver sulfide bonds tightly to the surface and stays put.')
        },
        {
          id: 'gold', label: q('Nhẫn vàng', 'Gold ring'),
          ask: q('Cất chung một chiếc nhẫn vàng với chiếc nhẫn bạc trong cùng hộc tủ nhiều năm: nhẫn bạc đen còn nhẫn vàng vẫn sáng. Vì sao?',
            'A gold ring and a silver ring share the same drawer for years: silver blackens while gold stays bright. Why?'),
          opts: [
            q('Chiếc nhẫn vàng hút hết ánh sáng trong tủ nên không bao giờ tối màu', 'The gold ring stores light inside the drawer so it never turns dark'),
            q('Vàng rất khó phản ứng với khí chứa lưu huỳnh nên không tạo lớp xỉn', 'Gold hardly reacts with sulfur-containing gas, so no tarnish layer forms'),
            q('Khí trong hộc tủ chỉ bay về phía nhẫn bạc mà tránh hẳn nhẫn vàng', 'Gas in the drawer drifts only toward silver and completely avoids gold')
          ],
          answer: 1, badge: q('Vàng khó đổi', 'Gold resists'),
          why: q('Cùng một bầu không khí nhưng vàng rất trơ, hầu như không phản ứng với khí chứa lưu huỳnh như bạc.',
            'Both rings meet the same air, yet gold is far less reactive and does not form a sulfide tarnish like silver.')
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
      var col = c.answer === 0 ? RED : (c.answer === 1 ? BLUE : GREEN);
      var fill = c.answer === 0 ? '#fee2e2' : (c.answer === 1 ? '#dbeafe' : '#dcfce7');
      var trn = c.answer === 0 ? 'black' : (c.answer === 1 ? 'brown' : 'none');
      right = rect(206, 24, 170, 134, fill, col, 2.2, 12, ' class="found"') +
        ring(291, 90, 30, { tarnish: trn }) +
        '<g class="badge" data-ans="' + c.answer + '">' +
        lab(291, 196, c.result.vi, c.result.en, col) + '</g>';
    } else {
      right = rect(206, 24, 170, 134, '#dcfce7', GREEN, 2.2, 12, ' class="found"') +
        dot(291, 90, 30, '#ffffff', GREEN, 2) +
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
    KL.ui.addStyle('c8-silver-tarnish-w', '.c8lo .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8lo .wk-seg{flex-wrap:wrap}.c8lo .wk-seg button{min-height:46px;min-width:48px}.c8lo .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8lo'), redraw = [];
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
      ring: ring, spoon: spoon,
      sulfurDots: sulfurDots, waterDots: waterDots
    }
  };
  KL.registerWidget('c8-silver-tarnish/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/*
 * Interactive exploration for c8-green-garlic:
 * - Game 1: Xanh sớm hơn hay trễ hơn? (Green sooner or later?)
 * - Game 2: Dấu này nói gì? (What does this clue tell?)
 * Pure SVG drawings + KL.ui.h controls, zero leaked answers before first guess.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', JAR = '#334155', SLATE = '#64748b',
    VINEGAR = '#fef9c3', VINEGAR_LINE = '#ca8a04',
    CLOVE = '#fefce8', CLOVE_STROKE = '#64748b',
    GREEN_CLOVE = '#34d399', GREEN_STROKE = '#047857',
    PURPLE = '#7c3aed', ORANGE = '#ea580c',
    BLUE = '#2563eb', YELLOW = '#ca8a04',
    RED = '#dc2626', GREEN = '#15803d', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (°C|ngày|tép|giờ|hũ|câu|lần|phút|g)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (°C|days?|cloves?|hours?|jars?|cases?|times?|min|g)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Garlic clove teardrop centered at (cx, cy), scale s */
  function clove(cx, cy, s, mode) {
    var k = s || 1;
    var fill = mode === 'green' ? GREEN_CLOVE : (mode === 'blue' ? '#38bdf8' : CLOVE);
    var st = mode === 'green' ? GREEN_STROKE : (mode === 'blue' ? '#0369a1' : CLOVE_STROKE);
    var d = 'M' + cx + ',' + (cy - 18 * k) +
      ' C' + (cx + 14 * k) + ',' + (cy - 4 * k) + ' ' + (cx + 15 * k) + ',' + (cy + 14 * k) + ' ' + cx + ',' + (cy + 16 * k) +
      ' C' + (cx - 15 * k) + ',' + (cy + 14 * k) + ' ' + (cx - 14 * k) + ',' + (cy - 4 * k) + ' ' + cx + ',' + (cy - 18 * k) + ' Z';
    var out = path(d, st, 2, fill);
    if (mode === 'edge') {
      out = path(d, GREEN_STROKE, 2.2, GREEN_CLOVE) +
        path('M' + cx + ',' + (cy - 10 * k) +
          ' C' + (cx + 8 * k) + ',' + (cy - 2 * k) + ' ' + (cx + 8 * k) + ',' + (cy + 8 * k) + ' ' + cx + ',' + (cy + 10 * k) +
          ' C' + (cx - 8 * k) + ',' + (cy + 8 * k) + ' ' + (cx - 8 * k) + ',' + (cy - 2 * k) + ' ' + cx + ',' + (cy - 10 * k) + ' Z', CLOVE_STROKE, 1.2, CLOVE);
    } else if (mode === 'slit') {
      out += path('M' + (cx - 5 * k) + ',' + (cy - 2 * k) + ' L' + (cx + 5 * k) + ',' + (cy - 5 * k) +
        ' M' + (cx - 6 * k) + ',' + (cy + 5 * k) + ' L' + (cx + 6 * k) + ',' + (cy + 2 * k), '#94a3b8', 1.8);
    } else if (mode === 'skin') {
      out += path('M' + cx + ',' + (cy - 22 * k) +
        ' C' + (cx + 18 * k) + ',' + (cy - 5 * k) + ' ' + (cx + 19 * k) + ',' + (cy + 17 * k) + ' ' + cx + ',' + (cy + 20 * k) +
        ' C' + (cx - 19 * k) + ',' + (cy + 17 * k) + ' ' + (cx - 18 * k) + ',' + (cy - 5 * k) + ' ' + cx + ',' + (cy - 22 * k) + ' Z', '#d97706', 2, 'none', ' stroke-dasharray="4 3"');
    } else if (mode === 'sprout') {
      out += path('M' + cx + ',' + (cy + 10 * k) + ' Q' + (cx + 2 * k) + ',' + (cy - 6 * k) + ' ' + cx + ',' + (cy - 24 * k), GREEN_STROKE, 3.4);
    }
    return out;
  }

  /* Pickling jar at (x, y, w, h) */
  function jar(x, y, w, h0, opts) {
    var o = opts || {};
    var liq = o.liquid || VINEGAR;
    var liqH = Math.round(h0 * (o.fillFrac || 0.72));
    var liqY = y + h0 - liqH;
    var rx = o.square ? 4 : 12;
    var out = rect(x + w * 0.16, y - 10, w * 0.68, 10, '#cbd5e1', JAR, 1.8, 3) +
      rect(x, y, w, h0, '#ffffff', JAR, 2.2, rx) +
      rect(x + 2, liqY, w - 4, liqH - 2, liq, 'none', 0, o.square ? 2 : 8) +
      path('M' + (x + 2) + ',' + liqY + ' H' + (x + w - 2), o.liqLine || VINEGAR_LINE, 1.8);
    if (o.cloves) {
      o.cloves.forEach(function (c) {
        out += clove(x + c[0] * w, y + c[1] * h0, c[2] || 0.65, c[3] || 'white');
      });
    }
    return out;
  }

  /* Garlic cell: rounded square with two compartments (purple dots, orange dots) */
  function garlicCell(x, y, w, h0, open) {
    var mid = x + w / 2;
    var out = rect(x, y, w, h0, '#ffffff', JAR, 2.2, 10);
    if (!open) {
      out += path('M' + mid + ',' + (y + 3) + ' V' + (y + h0 - 3), JAR, 2.4) +
        dot(x + w * 0.25, y + h0 * 0.34, 4.5, PURPLE) +
        dot(x + w * 0.25, y + h0 * 0.66, 4.5, PURPLE) +
        dot(x + w * 0.75, y + h0 * 0.34, 4.5, ORANGE) +
        dot(x + w * 0.75, y + h0 * 0.66, 4.5, ORANGE);
    } else {
      out += path('M' + mid + ',' + (y + 3) + ' V' + (y + h0 * 0.32) + ' M' + mid + ',' + (y + h0 * 0.68) + ' V' + (y + h0 - 3), JAR, 2.4, 'none', ' stroke-dasharray="4 3"') +
        dot(x + w * 0.36, y + h0 * 0.36, 4.5, PURPLE) +
        dot(x + w * 0.62, y + h0 * 0.64, 4.5, PURPLE) +
        dot(x + w * 0.64, y + h0 * 0.36, 4.5, ORANGE) +
        dot(x + w * 0.38, y + h0 * 0.64, 4.5, ORANGE);
    }
    return out;
  }

  function g1Scene(id) {
    if (id === 'cool') {
      return rect(24, 24, 152, 134, '#e0f2fe', '#0284c7', 2, 10) +
        path('M24,62 H176', '#0284c7', 1.6) +
        jar(68, 76, 64, 72, { cloves: [[0.35, 0.62, 0.55], [0.66, 0.62, 0.55]] });
    }
    if (id === 'tiny') {
      return rect(24, 24, 152, 134, '#f8fafc', SLATE, 1.6, 10) +
        jar(58, 52, 84, 94, { cloves: [[0.32, 0.54, 0.34], [0.56, 0.58, 0.34], [0.44, 0.78, 0.34], [0.7, 0.76, 0.34]] });
    }
    if (id === 'slit') {
      return rect(24, 24, 152, 134, '#f8fafc', SLATE, 1.6, 10) +
        jar(58, 52, 84, 94, { cloves: [[0.35, 0.62, 0.56, 'slit'], [0.67, 0.62, 0.56, 'slit']] });
    }
    if (id === 'jar') {
      return rect(24, 24, 152, 134, '#f8fafc', SLATE, 1.6, 10) +
        jar(58, 52, 84, 94, { square: true, cloves: [[0.35, 0.62, 0.56], [0.67, 0.62, 0.56]] });
    }
    if (id === 'note') {
      return rect(24, 24, 152, 134, '#f8fafc', SLATE, 1.6, 10) +
        jar(36, 56, 66, 86, { cloves: [[0.36, 0.64, 0.48], [0.68, 0.64, 0.48]] }) +
        rect(116, 54, 48, 66, '#ffffff', SLATE, 1.8, 5) +
        path('M124,72 H156 M124,86 H156 M124,100 H148', '#94a3b8', 2);
    }
    return rect(24, 24, 152, 134, '#f8fafc', SLATE, 1.6, 10) +
      jar(58, 52, 84, 94, { cloves: [[0.35, 0.62, 0.54, 'skin'], [0.67, 0.62, 0.54, 'skin']] });
  }

  function g2Scene(id) {
    if (id === 'edge') {
      return rect(22, 24, 156, 134, '#f8fafc', SLATE, 1.6, 10) +
        clove(100, 92, 2.3, 'edge');
    }
    if (id === 'liquid') {
      return rect(22, 24, 156, 134, '#f8fafc', SLATE, 1.6, 10) +
        jar(58, 50, 84, 96, { liquid: '#bbf7d0', liqLine: GREEN_STROKE, cloves: [[0.36, 0.64, 0.54, 'green'], [0.66, 0.64, 0.54, 'green']] });
    }
    if (id === 'crush') {
      return rect(22, 24, 156, 134, '#f8fafc', SLATE, 1.6, 10) +
        garlicCell(56, 62, 88, 72, true) +
        path('M82,50 Q86,40 82,32 M100,48 Q104,38 100,30 M118,50 Q122,40 118,32', AMBER, 2.4);
    }
    if (id === 'sprout') {
      return rect(22, 24, 156, 134, '#f8fafc', SLATE, 1.6, 10) +
        clove(100, 104, 2.1, 'sprout');
    }
    if (id === 'shade') {
      return rect(22, 24, 156, 134, '#f8fafc', SLATE, 1.6, 10) +
        jar(54, 50, 92, 96, { cloves: [[0.34, 0.62, 0.56, 'blue'], [0.68, 0.62, 0.56, 'green']] });
    }
    return rect(22, 24, 156, 134, '#f8fafc', SLATE, 1.6, 10) +
      path('M64,96 A36,36 0 1,1 136,96 Q136,130 100,136 Q64,130 64,96 Z', '#92400e', 2, '#d6b28c') +
      path('M100,60 Q104,44 112,40', '#78350f', 2.6);
  }

  var G1_OPTS = [
    q('Sớm hơn 4 ngày', 'Sooner than 4 days'),
    q('Gần như vẫn thế', 'About the same'),
    q('Trễ hơn 4 ngày', 'Later than 4 days')
  ];

  var GAMES = [
    {
      id: 'speed', task: 'c8tx-t1',
      name: q('Xanh sớm hơn hay trễ hơn?', 'Green sooner or later?'),
      rule: q('Hũ mẫu giả sử: ngâm trong phòng 25 °C, 4 ngày thì thấy xanh. Đoán đúng ngay lần đầu 4 câu.',
        'Supposed model jar: kept at 25 °C, turns green in 4 days. Get 4 cases right on the first guess.'),
      cases: [
        {
          id: 'cool', label: q('Ngăn mát', 'Fridge'),
          ask: q('Giả sử ngâm xong đem hũ cất vô ngăn mát tủ lạnh. Tỏi sẽ hoá xanh lúc nào?',
            'Suppose after adding vinegar you put the jar in the fridge. When does it turn green?'),
          opts: G1_OPTS, answer: 2, days: q('Khoảng 7 ngày', 'About 7 days'),
          why: q('Giả sử mất khoảng 7 ngày: chỗ lạnh làm phản ứng chạy chậm lại.',
            'Supposedly about 7 days: cooler temperatures slow the reaction down.')
        },
        {
          id: 'tiny', label: q('Tép nhỏ xíu', 'Tiny cloves'),
          ask: q('Giả sử dùng tép tỏi nhỏ xíu thay cho tép to. Tỏi sẽ hoá xanh lúc nào?',
            'Suppose you use tiny cloves instead of large ones. When do they turn green?'),
          opts: G1_OPTS, answer: 0, days: q('Khoảng 2 ngày', 'About 2 days'),
          why: q('Giả sử khoảng 2 ngày: tép nhỏ nên giấm mau thấm tới giữa tép.',
            'Supposedly about 2 days: vinegar reaches the center of tiny cloves faster.')
        },
        {
          id: 'slit', label: q('Khía nhẹ', 'Light slits'),
          ask: q('Giả sử khía vài đường nông lên từng tép tỏi trước khi ngâm. Tỏi hoá xanh lúc nào?',
            'Suppose you score shallow slits on each clove before soaking. When do they turn green?'),
          opts: G1_OPTS, answer: 0, days: q('Khoảng 2 ngày', 'About 2 days'),
          why: q('Giả sử khoảng 2 ngày: vết khía mở đường cho giấm thấm nhanh vô trong.',
            'Supposedly about 2 days: shallow slits let vinegar soak inside faster.')
        },
        {
          id: 'jar', label: q('Hũ vuông', 'Square jar'),
          ask: q('Giả sử đổi từ hũ tròn sang hũ vuông cùng cỡ. Tỏi hoá xanh lúc nào?',
            'Suppose you switch from a round jar to a same-size square jar. When does it turn green?'),
          opts: G1_OPTS, answer: 1, days: q('Khoảng 4 ngày', 'About 4 days'),
          why: q('Giả sử vẫn khoảng 4 ngày: dáng hũ không đổi cách giấm thấm vô tỏi.',
            'Supposedly still about 4 days: jar shape does not change how vinegar enters cloves.')
        },
        {
          id: 'note', label: q('Người ghi', 'New logger'),
          ask: q('Giả sử đổi người ngồi ghi sổ theo dõi hũ tỏi mỗi ngày. Tỏi hoá xanh lúc nào?',
            'Suppose a different person logs the jar each day. When does it turn green?'),
          opts: G1_OPTS, answer: 1, days: q('Khoảng 4 ngày', 'About 4 days'),
          why: q('Giả sử vẫn khoảng 4 ngày: ai ngồi ghi sổ không đụng tới phản ứng trong hũ.',
            'Supposedly still about 4 days: who takes notes does not affect the reaction inside.')
        },
        {
          id: 'skin', label: q('Để vỏ lụa', 'Skins on'),
          ask: q('Giả sử để nguyên lớp vỏ lụa bọc kín từng tép tỏi. Tỏi hoá xanh lúc nào?',
            'Suppose you leave the tight papery skin on every clove. When do they turn green?'),
          opts: G1_OPTS, answer: 2, days: q('Khoảng 7 ngày', 'About 7 days'),
          why: q('Giả sử khoảng 7 ngày: lớp vỏ lụa cản giấm thấm vào thịt tỏi.',
            'Supposedly about 7 days: the papery skin slows vinegar from soaking into the clove.')
        }
      ]
    },
    {
      id: 'clues', task: 'c8tx-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Mỗi câu có một dấu hiệu lạ. Chọn cách giải thích khớp nhất; đúng ngay lần đầu 4 câu.',
        'Each case shows a clue. Pick the best match; get 4 cases right on the first guess.'),
      cases: [
        {
          id: 'edge', label: q('Xanh viền', 'Green rim'),
          ask: q('Cắt đôi tép tỏi thấy xanh từ mặt ngoài trước, giữa tép còn trắng. Dấu này nói gì?',
            'A sliced clove is green on the outside first while the center is still white. What does this show?'),
          opts: [
            q('Giấm chỉ nhuộm mỗi lớp ngoài rồi tự dừng lại', 'Vinegar only dyes the outer skin then stops'),
            q('Giấm thấm dần từ mặt ngoài vào trong tép', 'Vinegar soaks inward from the outside'),
            q('Giữa tép tỏi không có chất chứa lưu huỳnh', 'The clove center has no sulfur compounds')
          ],
          answer: 1, badge: q('Thấm từ ngoài', 'Soaks inward'),
          why: q('Giấm thấm từ mặt ngoài vô dần nên lớp ngoài gặp điều kiện và đổi màu trước.',
            'Vinegar soaks in from the outside, so the outer layer reacts and changes colour first.')
        },
        {
          id: 'liquid', label: q('Nước xanh', 'Green brine'),
          ask: q('Sau nhiều ngày, nước ngâm trong hũ cũng ngả màu xanh nhẹ. Dấu này nói gì?',
            'After many days, the liquid in the jar turns pale green too. What does this show?'),
          opts: [
            q('Một phần chất màu từ tép tỏi tan ra nước', 'Some new colour dissolves out of the cloves'),
            q('Giấm tự sinh ra chất màu mà không cần tỏi', 'Vinegar makes green colour without garlic'),
            q('Phẩm màu từ nắp hũ rỉ xuống hoà vào giấm', 'Dye from the jar lid leaks into the vinegar')
          ],
          answer: 0, badge: q('Màu tan ra', 'Colour leaks out'),
          why: q('Chất màu mới sinh ra trong tép tỏi có thể khuếch tán và tan bớt ra nước ngâm.',
            'Newly formed colour molecules inside the cloves slowly dissolve out into the liquid.')
        },
        {
          id: 'crush', label: q('Giã có mùi', 'Crushed smell'),
          ask: q('Vừa giã tép tỏi tươi thì mùi hăng bốc lên mạnh hẳn. Dấu này nói gì?',
            'Crushing a fresh garlic clove releases a sharp smell at once. What does this show?'),
          opts: [
            q('Ngăn tế bào vỡ ra, chất mới có mùi sinh ra', 'Cell walls break and new smelly compounds form'),
            q('Không khí bên ngoài chui vô làm tỏi nóng lên', 'Outside air enters and heats up the garlic'),
            q('Lớp vỏ lụa rách ra làm bay mùi thơm sẵn có', 'Tearing the papery skin releases stored scent')
          ],
          answer: 0, badge: q('Vỡ ngăn tế bào', 'Cell walls break'),
          why: q('Giã làm vỡ ngăn tế bào nên các chất gặp nhau và tạo chất mới có mùi hăng ngay.',
            'Crushing breaks cell compartments so the compounds meet and make sharp-smelling new ones.')
        },
        {
          id: 'sprout', label: q('Cọng giữa', 'Center shoot'),
          ask: q('Bổ tép tỏi thấy chỉ một cọng xanh mọc ngay giữa, quanh nó vẫn trắng. Dấu này nói gì?',
            'Splitting a clove shows just one green shoot in the middle while the rest is white. What does this show?'),
          opts: [
            q('Giấm chỉ thấm thẳng vô đúng điểm giữa tép', 'Vinegar soaked straight into only the center'),
            q('Tép tỏi đã bị chấm phẩm màu vào chính giữa', 'Someone dotted green dye right in the middle'),
            q('Tỏi đang nảy mầm chứ không phải đổi màu cả tép', 'The garlic is sprouting, not changing throughout')
          ],
          answer: 2, badge: q('Tỏi nảy mầm', 'Garlic sprouting'),
          why: q('Mầm non mọc thành một cọng xanh ngay tâm tép, khác với cả thịt tép ngả màu.',
            'A sprout grows as a distinct green shoot in the core, unlike colour forming through the clove.')
        },
        {
          id: 'shade', label: q('Lam và lá', 'Blue & green'),
          ask: q('Trong cùng một hũ có tép ngả xanh lam, tép lại xanh lá. Dấu này nói gì?',
            'In the same jar, one clove looks blue while another looks green. What does this show?'),
          opts: [
            q('Tép xanh lam đã hỏng còn tép xanh lá còn mới', 'The blue clove spoiled while the green is fresh'),
            q('Đèn phòng chiếu góc khác nên mắt nhìn khác màu', 'Room light hits at different angles to look blue'),
            q('Lượng chất lam và chất vàng mỗi tép khác nhau', 'The mix of blue and yellow varies per clove')
          ],
          answer: 2, badge: q('Tỉ lệ lam-vàng', 'Blue-yellow mix'),
          why: q('Ít chất vàng thì tép thiên về màu lam; nhiều chất vàng hơn thì lam trộn vàng ra xanh lá.',
            'With less yellow, a clove looks blue; with more yellow mixed in, blue plus yellow looks green.')
        },
        {
          id: 'apple', label: q('Táo hoá nâu', 'Brown apple'),
          ask: q('Táo cắt ra để ngoài không khí hoá nâu chứ không hoá xanh. Dấu này nói gì?',
            'A cut apple left in air turns brown instead of green. What does this show?'),
          opts: [
            q('Táo cũng chứa đủ các chất lưu huỳnh hệt như tỏi', 'Apples hold the exact same sulfur mix as garlic'),
            q('Đó là phản ứng khác, với oxygen trong không khí', 'It is a different reaction with oxygen in air'),
            q('Dao cắt táo để lại lớp gỉ nâu trên mặt táo', 'The kitchen knife left brown rust on the apple')
          ],
          answer: 1, badge: q('Phản ứng khác', 'Other reaction'),
          why: q('Mỗi loại cây có bộ chất khác nhau: mặt táo gặp oxygen trong không khí tạo chất màu nâu.',
            'Each plant has different compounds: cut apple reacts with oxygen in air to make brown pigments.')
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
      var col = c.answer === 0 ? GREEN : (c.answer === 1 ? BLUE : AMBER);
      var fill = c.answer === 0 ? '#dcfce7' : (c.answer === 1 ? '#dbeafe' : '#fef3c7');
      right = rect(206, 24, 170, 134, fill, col, 2.2, 12, ' class="found"') +
        jar(262, 46, 58, 76, { cloves: [[0.36, 0.62, 0.44, 'green'], [0.66, 0.62, 0.44, 'green']] }) +
        lab(291, 196, c.days.vi, c.days.en, col);
    } else {
      right = rect(206, 24, 170, 134, '#dcfce7', GREEN, 2.2, 12, ' class="found"') +
        dot(266, 90, 16, BLUE) + dot(302, 90, 16, YELLOW) +
        clove(344, 92, 1.3, 'green') +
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
    KL.ui.addStyle('c8-green-garlic-w', '.c8tx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8tx .wk-seg{flex-wrap:wrap}.c8tx .wk-seg button{min-height:46px;min-width:48px}.c8tx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8tx'), redraw = [];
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
      clove: clove, jar: jar, garlicCell: garlicCell
    }
  };
  KL.registerWidget('c8-green-garlic/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

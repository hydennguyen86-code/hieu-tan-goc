/* Widget: c8-persimmon/lab — Hai trò đoán trước về thời gian hết chát và vai trò từng chất trong trái hồng.
 * Trò 1: Hồng mau hay lâu hết chát? (mẫu giả sử: cột kín ở 20 °C hết chát sau 6 ngày; dãy [1, 0, 0, 2, 2, 1]).
 * Trò 2: Ai làm việc này? (A = tannin, B = chất nối, C = oxygen; dãy [0, 2, 2, 1, 1, 0]).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', BAG = '#38bdf8', ORANGE = '#f97316',
    ORANGEDK = '#c2410c', GREEN = '#15803d', LEAF = '#16a34a', BROWN = '#92400e',
    PURPLE = '#7c3aed', RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (ngày|giờ|trái|lần|câu|°C|L|g|mol)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (days?|hours?|fruits?|times?|cases?|°C|L|g|mol)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    var v = nbVi(s);
    return S.t(x, y, v, v, { size: size || 22, weight: 800, fill: fill || INK });
  }
  function path(d, stroke, w, fill) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + (rx || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, sw, extra) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }

  /* Trái hồng: hình tròn hơi dẹt màu cam có cuống xanh lá bốn cánh */
  function persimmon(cx, cy, sc) {
    var k = sc || 1;
    var s = oval(cx, cy, 24 * k, 19 * k, ORANGE, ORANGEDK, 1.8);
    /* Cuống xanh lá bốn cánh */
    s += path('M' + (cx - 12 * k) + ',' + (cy - 17 * k) + ' Q' + (cx - 4 * k) + ',' + (cy - 22 * k) + ' ' + cx + ',' + (cy - 17 * k) +
      ' Q' + (cx + 4 * k) + ',' + (cy - 22 * k) + ' ' + (cx + 12 * k) + ',' + (cy - 17 * k) +
      ' Q' + (cx + 5 * k) + ',' + (cy - 12 * k) + ' ' + cx + ',' + (cy - 15 * k) +
      ' Q' + (cx - 5 * k) + ',' + (cy - 12 * k) + ' ' + (cx - 12 * k) + ',' + (cy - 17 * k) + ' Z', GREEN, 1.2, LEAF);
    s += path('M' + cx + ',' + (cy - 18 * k) + ' V' + (cy - 24 * k), GREEN, 2.2 * k);
    return s;
  }

  /* Bịch kín: túi viền xanh dương nhạt cột nơ ở miệng */
  function bag(cx, cy, sc, opts) {
    opts = opts || {};
    var k = sc || 1;
    var fill = opts.fill || 'rgba(186,230,253,0.35)';
    var stroke = opts.stroke || BAG;
    var s = path('M' + (cx - 14 * k) + ',' + (cy - 44 * k) + ' L' + (cx - 42 * k) + ',' + (cy - 14 * k) +
      ' Q' + (cx - 44 * k) + ',' + (cy + 36 * k) + ' ' + cx + ',' + (cy + 38 * k) +
      ' Q' + (cx + 44 * k) + ',' + (cy + 36 * k) + ' ' + (cx + 42 * k) + ',' + (cy - 14 * k) +
      ' L' + (cx + 14 * k) + ',' + (cy - 44 * k) + ' Z', stroke, 2.2, fill);
    /* Nơ cột ở miệng bịch */
    s += path('M' + (cx - 16 * k) + ',' + (cy - 44 * k) + ' H' + (cx + 16 * k), BLUE, 2.6);
    s += path('M' + (cx - 10 * k) + ',' + (cy - 54 * k) + ' L' + cx + ',' + (cy - 44 * k) + ' L' + (cx + 10 * k) + ',' + (cy - 54 * k), stroke, 2);
    return s;
  }

  /* Hạt tannin rời (chấm nâu) */
  function tanninDots(cx, cy, sc) {
    var k = sc || 1;
    return dot(cx - 22 * k, cy - 10 * k, 4.5 * k, BROWN) +
      dot(cx + 2 * k, cy - 16 * k, 4.5 * k, BROWN) +
      dot(cx + 22 * k, cy - 6 * k, 4.5 * k, BROWN) +
      dot(cx - 12 * k, cy + 12 * k, 4.5 * k, BROWN) +
      dot(cx + 14 * k, cy + 14 * k, 4.5 * k, BROWN);
  }

  /* Khối tannin dính chùm + que chất nối màu tím */
  function tanninClump(cx, cy, sc) {
    var k = sc || 1;
    return path('M' + (cx - 10 * k) + ',' + (cy - 6 * k) + ' L' + (cx + 10 * k) + ',' + (cy - 6 * k) +
      ' M' + (cx - 10 * k) + ',' + (cy - 6 * k) + ' L' + cx + ',' + (cy + 10 * k) +
      ' M' + (cx + 10 * k) + ',' + (cy - 6 * k) + ' L' + cx + ',' + (cy + 10 * k), PURPLE, 3 * k) +
      dot(cx - 12 * k, cy - 6 * k, 5.5 * k, BROWN, '#451a03', 1) +
      dot(cx + 12 * k, cy - 6 * k, 5.5 * k, BROWN, '#451a03', 1) +
      dot(cx, cy + 10 * k, 5.5 * k, BROWN, '#451a03', 1) +
      dot(cx, cy - 14 * k, 5.5 * k, BROWN, '#451a03', 1);
  }

  /* Que ngắn màu tím: chất nối */
  function linker(cx, cy, sc) {
    var k = sc || 1;
    return path('M' + (cx - 14 * k) + ',' + (cy - 6 * k) + ' L' + (cx + 14 * k) + ',' + (cy + 6 * k), PURPLE, 4.5 * k);
  }

  /* Từng cặp chấm đỏ: oxygen */
  function o2Pair(cx, cy, sc) {
    var k = sc || 1;
    return dot(cx - 4.5 * k, cy, 4.5 * k, RED, '#991b1b', 1) +
      dot(cx + 4.5 * k, cy, 4.5 * k, RED, '#991b1b', 1);
  }

  var NEED = 4;
  var GAMES = [
    {
      name: q('Hồng mau hay lâu hết chát?', 'Faster or slower to lose astringency?'),
      picks: [
        q('Ít hơn 6 ngày', 'Under 6 days'),
        q('Gần như vẫn thế', 'About the same'),
        q('Nhiều hơn 6 ngày', 'Over 6 days')
      ],
      cases: [
        {
          id: 'g1-0',
          btn: q('Bịch màu xanh', 'Blue-tinted bag'),
          prompt: q('Giả sử đổi từ bịch ni lông trong sang bịch cùng loại màu xanh rồi vẫn cột kín ở 20 °C.', 'Suppose you switch from a clear bag to the same type of blue bag, still sealed at 20 °C.'),
          answer: 1,
          why: q('Giả sử ~6 ngày: màu bịch không đổi lượng oxygen bên trong hay tốc độ trái thở.', 'Supposed ~6 days: bag tint does not change oxygen inside or breathing speed.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              persimmon(114, 108, 0.85) + bag(114, 96, 1.05, { fill: 'rgba(56,189,248,0.45)', stroke: BLUE });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 78, '~6', GREEN, 30) + lab(300, 106, 'như cũ', 'same', GREEN);
          }
        },
        {
          id: 'g1-1',
          btn: q('Nạp đầy CO₂', 'Fill with CO₂'),
          prompt: q('Giả sử người lớn nạp đầy khí carbon dioxide vô thùng ủ kín thay cho không khí ngay từ đầu.', 'Suppose an adult fills a sealed bin with carbon dioxide instead of air right at the start.'),
          answer: 0,
          why: q('Giả sử ~1 ngày: gần như không còn oxygen ngay từ đầu nên trái sinh chất nối rất sớm.', 'Supposed ~1 day: almost no oxygen right away means linker forms much sooner.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#eff6ff', BLUE, 2, 10) +
              rect(54, 42, 120, 104, '#e0f2fe', BLUE, 2, 8) + persimmon(114, 106, 0.85) +
              same(114, 66, 'CO₂', BLUE);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 78, '~1', BLUE, 30) + lab(300, 106, 'mau hơn', 'faster', BLUE);
          }
        },
        {
          id: 'g1-2',
          btn: q('Giống ít tannin', 'Low-tannin type'),
          prompt: q('Giả sử chọn giống hồng vốn có ít tannin tan được hơn hẳn mẫu rồi cột kín ở 20 °C.', 'Suppose you pick a variety naturally lower in soluble tannin and seal it at 20 °C.'),
          answer: 0,
          why: q('Giả sử ~3 ngày: lượng tannin cần nối ít hơn nên mau giảm xuống mức hết chát.', 'Supposed ~3 days: less soluble tannin to link means astringency clears sooner.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              persimmon(92, 102, 0.85) + dot(154, 86, 4.5, BROWN) + dot(168, 104, 4.5, BROWN);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 78, '~3', BLUE, 30) + lab(300, 106, 'mau hơn', 'faster', BLUE);
          }
        },
        {
          id: 'g1-3',
          btn: q('Ngăn mát 4 °C', '4 °C fridge'),
          prompt: q('Giả sử đem bịch hồng cột kín cất vào ngăn mát tủ lạnh 4 °C thay vì để 20 °C.', 'Suppose you place the sealed bag in a 4 °C fridge instead of keeping it at 20 °C.'),
          answer: 2,
          why: q('Giả sử ~11 ngày: ở 4 °C trái thở chậm và phản ứng nối diễn ra chậm hơn nhiều.', 'Supposed ~11 days: at 4 °C the fruit breathes and reacts much more slowly.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#e0f2fe', BLUE, 2, 10) +
              persimmon(114, 120, 0.74) + bag(114, 108, 0.86) + same(60, 46, '4 °C', BLUE);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 78, '~11', RED, 30) + lab(300, 106, 'lâu hơn', 'slower', RED);
          }
        },
        {
          id: 'g1-4',
          btn: q('Tannin gấp đôi', 'Double tannin'),
          prompt: q('Giả sử chọn giống hồng có lượng tannin tan được nhiều gấp đôi mẫu rồi cột kín ở 20 °C.', 'Suppose you pick a variety with twice as much soluble tannin and seal it at 20 °C.'),
          answer: 2,
          why: q('Giả sử ~10 ngày: tannin nhiều gấp đôi nên cần thêm thời gian nối thành khối không tan.', 'Supposed ~10 days: twice as much tannin needs more time to link into clumps.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              persimmon(86, 104, 0.82) + tanninDots(156, 96, 0.85) + tanninDots(152, 72, 0.7);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 78, '~10', RED, 30) + lab(300, 106, 'lâu hơn', 'slower', RED);
          }
        },
        {
          id: 'g1-5',
          btn: q('Đổi kệ trong phòng', 'Swap shelf'),
          prompt: q('Giả sử dời bịch hồng cột kín từ kệ trên xuống kệ dưới trong cùng căn phòng 20 °C.', 'Suppose you move the sealed bag from an upper shelf to a lower shelf in the same 20 °C room.'),
          answer: 1,
          why: q('Giả sử ~6 ngày: cùng nhiệt độ 20 °C và vẫn cột kín thì tốc độ phản ứng không đổi.', 'Supposed ~6 days: same 20 °C room and sealed bag keep the rate unchanged.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              path('M44,68 H184 M44,142 H184', BROWN, 3) + persimmon(114, 118, 0.72) + bag(114, 110, 0.82);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 78, '~6', GREEN, 30) + lab(300, 106, 'như cũ', 'same', GREEN);
          }
        }
      ]
    },
    {
      name: q('Ai làm việc này?', 'Who does this job?'),
      picks: [
        q('A: tannin', 'A: tannin'),
        q('B: chất nối', 'B: linker'),
        q('C: oxygen', 'C: oxygen')
      ],
      cases: [
        {
          id: 'g2-0',
          btn: q('Làm miệng khô rít', 'Dries the mouth'),
          prompt: q('Tan vô nước miếng rồi bám chất trơn làm miệng thấy khô rít.', 'Dissolves into saliva and binds slippery molecules, drying the mouth.'),
          answer: 0,
          why: q('Tannin tan được trong trái mới hái chính là chất gây cảm giác chát khô rít.', 'Soluble tannin in freshly picked fruit causes the mouth-drying taste.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + persimmon(86, 102, 0.82) + tanninDots(158, 96, 0.95);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fff7ed', BROWN, 2.4, 12, ' class="found"') + same(300, 78, 'A', BROWN, 32) + lab(300, 106, 'chất chát', 'tannin', BROWN);
          }
        },
        {
          id: 'g2-1',
          btn: q('Trái lấy khi thở', 'Taken to breathe'),
          prompt: q('Khí mà trái hồng sau khi hái vẫn tiếp tục lấy vô để thở.', 'The gas a picked persimmon keeps taking in while breathing.'),
          answer: 2,
          why: q('Trái hồng hái rồi vẫn thở: lấy oxygen và thải carbon dioxide.', 'Picked persimmons still breathe: taking in oxygen and releasing carbon dioxide.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + persimmon(124, 102, 0.85) +
              o2Pair(56, 72, 1) + o2Pair(64, 104, 1) + S.arrow(76, 90, 96, 96, RED, 2.5);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') + same(300, 78, 'C', RED, 32) + lab(300, 106, 'khí O₂', 'oxygen', RED);
          }
        },
        {
          id: 'g2-2',
          btn: q('Vơi dần trong bịch', 'Drops in bag'),
          prompt: q('Khí vơi dần đi trong bịch cột kín suốt mấy ngày ủ hồng.', 'The gas that runs low inside a sealed bag over several days.'),
          answer: 2,
          why: q('Trong bịch cột kín không có khí mới vô nên oxygen vơi dần khi trái thở.', 'With no fresh air entering a sealed bag, oxygen gradually runs low.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              persimmon(114, 112, 0.78) + bag(114, 98, 1) + o2Pair(96, 74, 0.85);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') + same(300, 78, 'C', RED, 32) + lab(300, 106, 'khí O₂', 'oxygen', RED);
          }
        },
        {
          id: 'g2-3',
          btn: q('Sinh khi thiếu khí', 'Made in low O₂'),
          prompt: q('Chất mới mà trái hồng tự sinh ra một ít khi chung quanh gần hết khí để thở.', 'The new substance the fruit makes once oxygen around it nearly runs out.'),
          answer: 1,
          why: q('Khi gần hết oxygen, trái sinh ra một ít chất nối (acetaldehyde).', 'When oxygen nearly runs out, the fruit produces a small amount of linker.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) + persimmon(90, 102, 0.82) +
              linker(154, 78, 1) + linker(160, 106, 1);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f5f3ff', PURPLE, 2.4, 12, ' class="found"') + same(300, 78, 'B', PURPLE, 32) + lab(300, 106, 'chất nối', 'linker', PURPLE);
          }
        },
        {
          id: 'g2-4',
          btn: q('Dính hạt vô nhau', 'Links particles'),
          prompt: q('Làm các hạt nhỏ rời rạc dính chặt vô nhau thành khối lớn.', 'Joins tiny separate particles together into larger clumps.'),
          answer: 1,
          why: q('Chất nối gắn các hạt tannin rời lại với nhau thành khối lớn không tan.', 'The linker joins separate tannin particles into insoluble clumps.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              tanninClump(114, 92, 1.35);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f5f3ff', PURPLE, 2.4, 12, ' class="found"') + same(300, 78, 'B', PURPLE, 32) + lab(300, 106, 'chất nối', 'linker', PURPLE);
          }
        },
        {
          id: 'g2-5',
          btn: q('Thành khối không tan', 'Becomes clump'),
          prompt: q('Vẫn nằm trong thịt trái nhưng đổi từ dạng tan được sang khối không tan.', 'Stays inside the fruit yet changes from soluble into insoluble clumps.'),
          answer: 0,
          why: q('Tannin vẫn ở trong trái hồng, chỉ biến đổi hoá học thành khối không tan.', 'Tannin stays in the fruit, chemically changing into insoluble clumps.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              tanninDots(66, 92, 0.85) + S.arrow(98, 92, 126, 92, BLUE, 3) + tanninClump(156, 92, 1.1);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fff7ed', BROWN, 2.4, 12, ' class="found"') + same(300, 78, 'A', BROWN, 32) + lab(300, 106, 'chất chát', 'tannin', BROWN);
          }
        }
      ]
    }
  ];

  var MODEL = {
    NEED: NEED,
    GAMES: GAMES,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval,
      persimmon: persimmon, bag: bag, tanninDots: tanninDots,
      tanninClump: tanninClump, linker: linker, o2Pair: o2Pair
    }
  };

  function mount(host, ctx) {
    var h = KL.ui.h;
    var mode = 0, cur = [0, 0];
    var done = [{}, {}], lock = [{}, {}], rev = [{}, {}];
    var msg = q('Chọn một câu rồi đoán trước khi xem kết quả.', 'Pick a case, then guess before seeing the result.');
    var taskIds = ['c8hn-t1', 'c8hn-t2'];

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' }, GAMES.map(function (g, i) {
      return h('button.wk-btn', { type: 'button', 'data-value': String(i), onclick: function () { setMode(i); } }, KL.ui.bi(g.name));
    }));
    var caseRow = h('div.wk-seg', { 'data-role': 'case' }, [0, 1, 2, 3, 4, 5].map(function (i) {
      return h('button.wk-btn', { type: 'button', 'data-value': String(i), onclick: function () { openCase(i); } }, KL.ui.bi(GAMES[0].cases[i].btn));
    }));
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' }, [0, 1, 2].map(function (i) {
      return h('button.wk-btn', { type: 'button', 'data-value': String(i), onclick: function () { onPick(i); } }, KL.ui.bi(GAMES[0].picks[i]));
    }));
    var pic = h('div.wk-pic', { 'data-role': 'picture' });
    var msgEl = h('div.wk-msg', { 'data-role': 'msg' });

    host.appendChild(h('div.wk-box', {}, [modeRow, caseRow, pic, pickRow, msgEl]));

    function countDone(gi) {
      return Object.keys(done[gi]).length;
    }

    function unlockOld(gi, exceptId) {
      var any = false;
      GAMES[gi].cases.forEach(function (c) {
        if (c.id !== exceptId && lock[gi][c.id]) {
          delete lock[gi][c.id];
          delete rev[gi][c.id];
          any = true;
        }
      });
      return any;
    }

    function setMode(gi) {
      mode = gi;
      var G = GAMES[gi];
      Array.prototype.forEach.call(caseRow.children, function (b, i) {
        b.innerHTML = '';
        b.appendChild(KL.ui.bi(G.cases[i].btn));
      });
      Array.prototype.forEach.call(pickRow.children, function (b, i) {
        b.innerHTML = '';
        b.appendChild(KL.ui.bi(G.picks[i]));
      });
      msg = G.cases[cur[gi]].prompt;
      render();
    }

    function openCase(ci) {
      cur[mode] = ci;
      var C = GAMES[mode].cases[ci];
      msg = rev[mode][C.id] ? C.why : C.prompt;
      render();
    }

    function onPick(p) {
      var gi = mode, ci = cur[gi], C = GAMES[gi].cases[ci], id = C.id;
      if (rev[gi][id]) {
        msg = q('Câu này đã hiện kết quả rồi. Con chọn câu khác nhé.', 'This case is already revealed. Pick another case.');
        render();
        return;
      }
      rev[gi][id] = true;
      if (p === C.answer) {
        var unlocked = unlockOld(gi, id);
        done[gi][id] = true;
        var n = countDone(gi);
        if (n >= NEED && ctx && ctx.done) ctx.done(taskIds[gi]);
        msg = unlocked
          ? q(C.why.vi + ' Câu nhầm trước đó đã mở lại rồi.', C.why.en + ' Earlier missed cases are open again.')
          : q(C.why.vi + ' (Đúng lần đầu: ' + n + '/' + NEED + '.)', C.why.en + ' (First-try hits: ' + n + '/' + NEED + '.)');
      } else {
        lock[gi][id] = true;
        var allLocked = GAMES[gi].cases.every(function (c) { return done[gi][c.id] || lock[gi][c.id]; });
        if (allLocked) {
          GAMES[gi].cases.forEach(function (c) {
            if (lock[gi][c.id]) {
              delete lock[gi][c.id];
              delete rev[gi][c.id];
            }
          });
          msg = q(C.why.vi + ' Các câu nhầm đã mở lại, con bấm thử lại nhé.', C.why.en + ' Missed cases are open again—try them now.');
        } else {
          msg = q(C.why.vi + ' Con sang câu khác để mở lại câu này nhé.', C.why.en + ' Try another case to unlock this one.');
        }
      }
      render();
    }

    function render() {
      var gi = mode, ci = cur[gi], G = GAMES[gi], C = G.cases[ci];
      Array.prototype.forEach.call(modeRow.children, function (b, i) {
        b.setAttribute('aria-pressed', i === gi ? 'true' : 'false');
      });
      Array.prototype.forEach.call(caseRow.children, function (b, i) {
        var cid = G.cases[i].id;
        b.setAttribute('aria-pressed', i === ci ? 'true' : 'false');
        b.setAttribute('data-mark', done[gi][cid] ? 'ok' : (lock[gi][cid] ? 'lock' : ''));
      });
      Array.prototype.forEach.call(pickRow.children, function (b) {
        b.setAttribute('aria-pressed', 'false');
      });
      var inner = C.draw(!!rev[gi][C.id]) + lab(200, 186, C.btn.vi, C.btn.en, INK);
      pic.innerHTML = S.card(inner, 224);
      msgEl.innerHTML = '';
      msgEl.appendChild(KL.ui.bi(msg));
    }

    setMode(0);
    return { model: MODEL };
  }

  mount.model = MODEL;
  KL.registerWidget('c8-persimmon/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

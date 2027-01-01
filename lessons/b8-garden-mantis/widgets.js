/* Widget: b8-garden-mantis/lab — Hai trò đoán trước về cách rình mồi và bộ phận của bọ ngựa.
 * Trò 1: Bọ ngựa no hay đói? (mẫu giả sử: 5 con mồi/ngày; dãy [1, 0, 0, 2, 2, 1]).
 * Trò 2: Bộ phận nào đang làm việc? (A = hai mắt to, B = chân trước có gai, C = màu và dáng thân; dãy [0, 2, 2, 1, 1, 0]).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', MANTIS = '#16a34a',
    MANTISDK = '#166534', LEAF = '#15803d', LEAFHI = '#22c55e', BROWN = '#92400e',
    EGG = '#d6b38c', FLY = '#64748b', RED = '#dc2626', AMBER = '#d97706',
    SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|ngày|tuần|tháng|giây|lần|câu|m)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (prey|days?|weeks?|months?|s|times?|cases?|m)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Bọ ngựa: thân dài xanh lá (hoặc nâu), đầu tam giác, hai mắt to, hai chân trước gập có gai */
  function mantis(cx, cy, sc, opts) {
    opts = opts || {};
    var k = sc || 1;
    var body = opts.brown ? '#a16207' : MANTIS;
    var dk = opts.brown ? '#713f12' : MANTISDK;
    var s = '';
    /* Thân dài và bụng */
    s += oval(cx - 18 * k, cy + 4 * k, 20 * k, 7 * k, body, dk, 1.6);
    /* Ngực mảnh vươn lên */
    s += path('M' + (cx - 2 * k) + ',' + (cy + 1 * k) + ' L' + (cx + 16 * k) + ',' + (cy - 14 * k), dk, 5 * k);
    s += path('M' + (cx - 2 * k) + ',' + (cy + 1 * k) + ' L' + (cx + 16 * k) + ',' + (cy - 14 * k), body, 3.2 * k);
    /* Đầu tam giác và hai mắt to */
    s += path('M' + (cx + 12 * k) + ',' + (cy - 22 * k) + ' L' + (cx + 25 * k) + ',' + (cy - 18 * k) +
      ' L' + (cx + 17 * k) + ',' + (cy - 9 * k) + ' Z', dk, 1.5, body);
    s += dot(cx + 14 * k, cy - 20 * k, 3.6 * k, opts.hiEye ? '#fde047' : '#f0fdf4', dk, 1.3);
    s += dot(cx + 23 * k, cy - 17 * k, 3.6 * k, opts.hiEye ? '#fde047' : '#f0fdf4', dk, 1.3);
    s += dot(cx + 14 * k, cy - 20 * k, 1.3 * k, INK);
    s += dot(cx + 23 * k, cy - 17 * k, 1.3 * k, INK);
    /* Râu mảnh */
    s += path('M' + (cx + 18 * k) + ',' + (cy - 21 * k) + ' Q' + (cx + 24 * k) + ',' + (cy - 30 * k) + ' ' + (cx + 30 * k) + ',' + (cy - 28 * k), dk, 1.2);
    /* Hai chân trước gập có gai */
    var armCol = opts.hiArm ? RED : dk;
    s += path('M' + (cx + 12 * k) + ',' + (cy - 10 * k) + ' L' + (cx + 26 * k) + ',' + (cy - 4 * k) +
      ' L' + (cx + 18 * k) + ',' + (cy + 6 * k), armCol, 2.4 * k);
    /* Gai nhỏ ở chân trước */
    s += path('M' + (cx + 23 * k) + ',' + (cy - 1 * k) + ' L' + (cx + 20 * k) + ',' + (cy - 2 * k) +
      ' M' + (cx + 21 * k) + ',' + (cy + 2 * k) + ' L' + (cx + 18 * k) + ',' + (cy + 1 * k), armCol, 1.4 * k);
    /* Chân đứng mảnh */
    s += path('M' + (cx - 4 * k) + ',' + (cy + 8 * k) + ' L' + (cx - 10 * k) + ',' + (cy + 22 * k) +
      ' M' + (cx - 16 * k) + ',' + (cy + 9 * k) + ' L' + (cx - 26 * k) + ',' + (cy + 22 * k), dk, 1.6 * k);
    return s;
  }

  function leaf(cx, cy, sc, col) {
    var k = sc || 1;
    var c = col || LEAF;
    return path('M' + (cx - 28 * k) + ',' + cy + ' Q' + cx + ',' + (cy - 16 * k) + ' ' + (cx + 28 * k) + ',' + cy +
      ' Q' + cx + ',' + (cy + 16 * k) + ' ' + (cx - 28 * k) + ',' + cy + ' Z', MANTISDK, 1.5, c) +
      path('M' + (cx - 22 * k) + ',' + cy + ' H' + (cx + 22 * k), '#86efac', 1.2);
  }

  function twig(x1, y1, x2, y2) {
    return path('M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2, BROWN, 4);
  }

  function fly(cx, cy, sc) {
    var k = sc || 1;
    return oval(cx - 3 * k, cy - 4 * k, 4.5 * k, 2.5 * k, '#e2e8f0', SLATE, 1) +
      oval(cx + 3 * k, cy - 4 * k, 4.5 * k, 2.5 * k, '#e2e8f0', SLATE, 1) +
      dot(cx, cy, 3.6 * k, FLY, INK, 1);
  }

  function eggCase(cx, cy, sc) {
    var k = sc || 1;
    return oval(cx, cy, 14 * k, 10 * k, EGG, BROWN, 1.6) +
      path('M' + (cx - 8 * k) + ',' + (cy - 5 * k) + ' V' + (cy + 5 * k) +
        ' M' + cx + ',' + (cy - 7 * k) + ' V' + (cy + 7 * k) +
        ' M' + (cx + 8 * k) + ',' + (cy - 5 * k) + ' V' + (cy + 5 * k), BROWN, 1.1);
  }

  var NEED = 4;
  var GAMES = [
    {
      name: q('Bọ ngựa no hay đói?', 'Well-fed or hungry mantis?'),
      picks: [
        q('Ít hơn 5 con', 'Under 5 prey'),
        q('Gần như vẫn thế', 'About the same'),
        q('Nhiều hơn 5 con', 'Over 5 prey')
      ],
      cases: [
        {
          id: 'g1-0',
          btn: q('Sơn hàng rào xa', 'Paint far fence'),
          prompt: q('Giả sử nhà sơn lại hàng rào ở tít cuối sân, xa bụi ớt nơi bọ ngựa đứng rình.', 'Suppose someone repaints a distant fence far from the chilli bush where the mantis waits.'),
          answer: 1,
          why: q('Giả sử ~5 con: hàng rào ở xa không đổi lá che hay số côn trùng quanh bụi ớt.', 'Supposed ~5 prey: a far fence changes neither leaf cover nor insects near the bush.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f0fdf4', LINE, 2, 10) +
              rect(34, 34, 36, 46, '#bae6fd', BLUE, 1.5, 4) +
              twig(54, 134, 188, 126) + leaf(112, 126, 0.9) + mantis(126, 108, 0.85);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 78, '~5', GREEN, 30) + lab(300, 106, 'như cũ', 'same', GREEN);
          }
        },
        {
          id: 'g1-1',
          btn: q('Mưa gió cả ngày', 'Rainy windy day'),
          prompt: q('Giả sử trời mưa gió lớn cả ngày nên côn trùng trong vườn rất ít bay ra ngoài.', 'Suppose rain and wind blow all day so very few garden insects fly around.'),
          answer: 0,
          why: q('Giả sử ~1 con: côn trùng ít bay ngang chỗ rình nên bọ ngựa bắt được ít mồi.', 'Supposed ~1 prey: fewer insects pass the waiting spot, so the mantis catches less.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#eff6ff', BLUE, 2, 10) +
              path('M50,36 L44,54 M84,34 L78,52 M122,36 L116,54 M160,34 L154,52', BLUE, 2) +
              twig(46, 132, 184, 126) + leaf(108, 126, 0.9) + mantis(120, 108, 0.85);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 78, '~1', RED, 30) + lab(300, 106, 'ít hơn', 'fewer', RED);
          }
        },
        {
          id: 'g1-2',
          btn: q('Cây rụng hết lá', 'Bare leafless bush'),
          prompt: q('Giả sử bụi cây rụng gần hết lá xanh, chỉ còn lại mấy cành khô trơ trọi.', 'Suppose the bush sheds nearly all green leaves, leaving bare brown twigs.'),
          answer: 0,
          why: q('Giả sử ~2 con: mất tán lá xanh nên bọ ngựa xanh dễ bị lộ và khó rình mồi.', 'Supposed ~2 prey: without green leaves, the green mantis stands out and catches less.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#fefce8', AMBER, 2, 10) +
              twig(44, 132, 186, 120) + twig(90, 128, 132, 92) + mantis(116, 108, 0.85);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 78, '~2', RED, 30) + lab(300, 106, 'ít hơn', 'fewer', RED);
          }
        },
        {
          id: 'g1-3',
          btn: q('Bụi cây trổ hoa', 'Bush in bloom'),
          prompt: q('Giả sử bụi cây bắt đầu trổ nhiều hoa nên rất nhiều côn trùng bay tới ghé thăm.', 'Suppose the bush bursts into bloom, drawing many flying insects nearby.'),
          answer: 2,
          why: q('Giả sử ~9 con: nhiều côn trùng bay tới gần hoa hơn nên bọ ngựa có nhiều cơ hội chụp.', 'Supposed ~9 prey: blooms draw more insects within reach, giving more chances to strike.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f0fdf4', GREEN, 2, 10) +
              twig(44, 134, 186, 126) + leaf(96, 126, 0.9) + mantis(108, 108, 0.82) +
              dot(162, 74, 8, '#fde047', AMBER, 1.5) + dot(148, 56, 7, '#fb923c', RED, 1.3) +
              fly(152, 96, 0.9) + fly(176, 54, 0.9);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 78, '~9', BLUE, 30) + lab(300, 106, 'nhiều hơn', 'more', BLUE);
          }
        },
        {
          id: 'g1-4',
          btn: q('Chỗ nhiều ruồi', 'Spot with flies'),
          prompt: q('Giả sử bọ ngựa bò sang một tán lá xanh khác có rất nhiều ruồi bay ngang qua.', 'Suppose the mantis moves to another green leaf cluster where many flies pass by.'),
          answer: 2,
          why: q('Giả sử ~7 con: vừa tiệp màu lá vừa có nhiều ruồi bay ngang tầm chụp của nó.', 'Supposed ~7 prey: green cover stays good while far more flies enter striking range.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f0fdf4', GREEN, 2, 10) +
              twig(44, 134, 186, 126) + leaf(94, 126, 0.95) + mantis(102, 108, 0.82) +
              fly(154, 62, 0.9) + fly(174, 82, 0.9) + fly(144, 92, 0.9);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 78, '~7', BLUE, 30) + lab(300, 106, 'nhiều hơn', 'more', BLUE);
          }
        },
        {
          id: 'g1-5',
          btn: q('Đổi bảng tên vườn', 'Swap garden sign'),
          prompt: q('Giả sử ngoại thay tấm bảng tên vườn ngoài cổng bằng tấm bảng mới cùng kích cỡ.', 'Suppose your grandmother replaces the garden gate sign with a new same-sized sign.'),
          answer: 1,
          why: q('Giả sử ~5 con: đổi bảng tên ngoài cổng không ảnh hưởng chỗ rình hay lượng mồi.', 'Supposed ~5 prey: swapping a gate sign does not affect hiding cover or passing insects.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f0fdf4', LINE, 2, 10) +
              rect(34, 34, 44, 26, '#fef3c7', BROWN, 1.6, 4) + path('M56,60 V86', BROWN, 2.2) +
              twig(64, 134, 188, 126) + leaf(118, 126, 0.9) + mantis(128, 108, 0.85);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 78, '~5', GREEN, 30) + lab(300, 106, 'như cũ', 'same', GREEN);
          }
        }
      ]
    },
    {
      name: q('Bộ phận nào đang làm việc?', 'Which body part is at work?'),
      picks: [
        q('A: hai mắt to', 'A: two big eyes'),
        q('B: chân trước có gai', 'B: spiny forelegs'),
        q('C: màu và dáng thân', 'C: colour & shape')
      ],
      cases: [
        {
          id: 'g2-0',
          btn: q('Đoán khoảng cách', 'Gauge distance'),
          prompt: q('Đoán xem con mồi đang đậu cách mình bao xa để chọn đúng lúc ra đòn.', 'Judges how far away the prey sits before launching a strike.'),
          answer: 0,
          why: q('Hai mắt to giúp bọ ngựa ước lượng khoảng cách tới con mồi trước khi chụp.', 'Two big eyes help the mantis judge prey distance before striking.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mantis(88, 114, 0.88, { hiEye: rev }) + fly(172, 74, 1) +
              path('M118,92 L164,76', SLATE, 1.8);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') + same(300, 78, 'A', BLUE, 32) + lab(300, 106, 'hai mắt', 'big eyes', BLUE);
          }
        },
        {
          id: 'g2-1',
          btn: q('Tưởng là chiếc lá', 'Looks like leaf'),
          prompt: q('Làm con mồi tưởng nhầm đó chỉ là chiếc lá hay cành cây nên bay lại gần.', 'Tricks passing prey into seeing only a leaf or twig so it comes close.'),
          answer: 2,
          why: q('Màu và dáng thân giống lá cành giúp bọ ngựa hoà lẫn vào chỗ đứng.', 'Leaf-like body colour and shape let the mantis blend into its perch.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f0fdf4', GREEN, 2, 10) +
              twig(42, 130, 184, 124) + leaf(84, 124, 0.9) + leaf(146, 120, 0.9) + mantis(114, 106, 0.86);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') + same(300, 78, 'C', GREEN, 32) + lab(300, 106, 'màu, dáng', 'camouflage', GREEN);
          }
        },
        {
          id: 'g2-2',
          btn: q('Chim khó thấy', 'Hidden from birds'),
          prompt: q('Giúp chim bay ngang qua vườn khó nhận ra bọ ngựa đang bám trên tán cây.', 'Helps passing garden birds miss the mantis perched among the foliage.'),
          answer: 2,
          why: q('Màu và dáng thân tiệp với lá cành giúp bọ ngựa tránh mắt chim săn mồi.', 'Body colour and shape matching leaves help hide it from hunting birds.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f0fdf4', GREEN, 2, 10) +
              path('M54,48 Q64,38 74,48 Q84,38 94,48', SLATE, 2.4) +
              twig(42, 132, 184, 126) + leaf(112, 126, 0.95) + mantis(118, 108, 0.84);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') + same(300, 78, 'C', GREEN, 32) + lab(300, 106, 'màu, dáng', 'camouflage', GREEN);
          }
        },
        {
          id: 'g2-3',
          btn: q('Bung kẹp chớp mắt', 'Flash strike'),
          prompt: q('Bung ra phía trước rồi kẹp gọn lại trong tích tắc khi mồi vô tầm.', 'Shoots forward and snaps shut in a flash once prey enters reach.'),
          answer: 1,
          why: q('Hai chân trước gập sẵn có thể bung ra rồi kẹp lại cực nhanh.', 'Folded spiny forelegs shoot out and snap shut in a fraction of a second.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mantis(98, 112, 0.9, { hiArm: rev }) + S.arrow(130, 102, 166, 90, RED, 3);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') + same(300, 78, 'B', RED, 32) + lab(300, 106, 'chân trước', 'forelegs', RED);
          }
        },
        {
          id: 'g2-4',
          btn: q('Giữ mồi khỏi vuột', 'Grip tight'),
          prompt: q('Kẹp chắc con mồi đã chụp được để nó không vùng vẫy tuột ra ngoài.', 'Clamps caught prey firmly so it cannot wriggle free.'),
          answer: 1,
          why: q('Hàng gai sắc dọc hai chân trước kẹp chặt con mồi không cho vuột.', 'Rows of sharp spines on the forelegs lock prey in place.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mantis(108, 114, 0.95, { hiArm: rev });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') + same(300, 78, 'B', RED, 32) + lab(300, 106, 'chân trước', 'forelegs', RED);
          }
        },
        {
          id: 'g2-5',
          btn: q('Thấy vật nhúc nhích', 'Spot motion'),
          prompt: q('Quay đầu nhìn theo ngay khi phát hiện có con vật nhỏ vừa nhúc nhích gần đó.', 'Turns its head at once upon noticing a tiny creature moving nearby.'),
          answer: 0,
          why: q('Hai mắt to trên chiếc đầu xoay linh hoạt giúp bọ ngựa phát hiện chuyển động.', 'Two big eyes on a swivelling head quickly spot nearby movement.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mantis(92, 114, 0.88, { hiEye: rev }) + fly(168, 56, 0.95) +
              path('M152,58 Q160,48 164,56', AMBER, 2);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') + same(300, 78, 'A', BLUE, 32) + lab(300, 106, 'hai mắt', 'big eyes', BLUE);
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
      mantis: mantis, leaf: leaf, twig: twig, fly: fly, eggCase: eggCase
    }
  };

  function mount(host, ctx) {
    var h = KL.ui.h;
    var mode = 0, cur = [0, 0];
    var done = [{}, {}], lock = [{}, {}], rev = [{}, {}];
    var msg = q('Chọn một câu rồi đoán trước khi xem kết quả.', 'Pick a case, then guess before seeing the result.');
    var taskIds = ['b8bu-t1', 'b8bu-t2'];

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
  KL.registerWidget('b8-garden-mantis/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

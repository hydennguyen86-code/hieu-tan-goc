/* Widget: b8-beach-vine/lab — Hai trò đoán trước về tốc độ bò của dây muống biển và vai trò từng bộ phận.
 * Trò 1: Dây bò nhanh hay chậm? (mẫu giả sử: 6 giờ nắng, mỗi tháng dài thêm 100 cm; dãy [1, 0, 0, 2, 2, 1]).
 * Trò 2: Phần nào làm việc này? (A = lá dày, B = thân bò, C = rễ ở mắt; dãy [0, 2, 2, 1, 1, 0]).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', SEA = '#38bdf8', GREEN = '#15803d',
    VINE = '#16a34a', LEAF = '#22c55e', FLOWER = '#d946ef', SAND = '#fde68a',
    SANDDK = '#d97706', BROWN = '#92400e', RED = '#dc2626', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|giờ|ngày|tháng|lần|câu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m|cm|hours?|h|days?|months?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Dải cát vàng nhạt lượn sóng (chỉ dùng M, Q, L, Z) */
  function sandBand(x, y, w, hh) {
    return path('M' + x + ',' + (y + 6) +
      ' Q' + (x + w * 0.25) + ',' + (y - 2) + ' ' + (x + w * 0.5) + ',' + (y + 5) +
      ' Q' + (x + w * 0.75) + ',' + (y + 11) + ' ' + (x + w) + ',' + (y + 4) +
      ' L' + (x + w) + ',' + (y + hh) + ' L' + x + ',' + (y + hh) + ' Z', SANDDK, 1.5, SAND);
  }

  /* Lá hình móng dê hai thuỳ xanh lá */
  function goatLeaf(cx, cy, sc) {
    var k = sc || 1;
    return path('M' + cx + ',' + (cy + 8 * k) +
      ' Q' + (cx - 12 * k) + ',' + (cy + 2 * k) + ' ' + (cx - 9 * k) + ',' + (cy - 7 * k) +
      ' Q' + (cx - 4 * k) + ',' + (cy - 11 * k) + ' ' + cx + ',' + (cy - 4 * k) +
      ' Q' + (cx + 4 * k) + ',' + (cy - 11 * k) + ' ' + (cx + 9 * k) + ',' + (cy - 7 * k) +
      ' Q' + (cx + 12 * k) + ',' + (cy + 2 * k) + ' ' + cx + ',' + (cy + 8 * k) + ' Z', GREEN, 1.3, LEAF);
  }

  /* Hoa phễu tím hồng */
  function flower(cx, cy, sc) {
    var k = sc || 1;
    return path('M' + cx + ',' + (cy + 7 * k) +
      ' L' + (cx - 9 * k) + ',' + (cy - 5 * k) +
      ' Q' + cx + ',' + (cy - 11 * k) + ' ' + (cx + 9 * k) + ',' + (cy - 5 * k) + ' Z', '#a21caf', 1.2, FLOWER) +
      dot(cx, cy - 2 * k, 2.2 * k, '#fef08a');
  }

  /* Rễ nâu mọc xuống từ mắt */
  function roots(x, y, sc) {
    var k = sc || 1;
    return path('M' + x + ',' + y + ' L' + (x - 5 * k) + ',' + (y + 14 * k) +
      ' M' + x + ',' + y + ' L' + x + ',' + (y + 16 * k) +
      ' M' + x + ',' + y + ' L' + (x + 5 * k) + ',' + (y + 13 * k), BROWN, 1.6);
  }

  /* Dây muống biển bò ngang có mắt, lá, rễ và hoa */
  function vine(x1, x2, y, opts) {
    opts = opts || {};
    var s = path('M' + x1 + ',' + y + ' Q' + ((x1 + x2) / 2) + ',' + (y - 3) + ' ' + x2 + ',' + y, VINE, 3.2);
    var count = opts.nodes || 3;
    for (var i = 0; i < count; i++) {
      var nx = x1 + ((x2 - x1) * (i + 1)) / (count + 1);
      s += dot(nx, y, 3.8, GREEN);
      if (!opts.noRoots) s += roots(nx, y + 3, 0.85);
      if (!opts.halfLeaves || i % 2 === 0) s += goatLeaf(nx, y - 12, 0.82);
    }
    if (!opts.noFlower) s += flower(x1 + (x2 - x1) * 0.68, y - 16, 0.82);
    return s;
  }

  /* Nét gió cong xám */
  function wind(x, y, w) {
    return path('M' + x + ',' + y + ' Q' + (x + w * 0.5) + ',' + (y - 6) + ' ' + (x + w) + ',' + y, SLATE, 2.2) +
      path('M' + (x + 6) + ',' + (y + 10) + ' Q' + (x + w * 0.55) + ',' + (y + 4) + ' ' + (x + w - 4) + ',' + (y + 10), SLATE, 2);
  }

  var NEED = 4;
  var GAMES = [
    {
      name: q('Dây bò nhanh hay chậm?', 'Faster or slower vine growth?'),
      picks: [
        q('Ít hơn 100 cm', 'Under 100 cm'),
        q('Gần như vẫn thế', 'About the same'),
        q('Nhiều hơn 100 cm', 'Over 100 cm')
      ],
      cases: [
        {
          id: 'g1-0',
          btn: q('Sơn lại bảng tên', 'Repainted sign'),
          prompt: q('Giả sử sơn lại tấm bảng tên cắm kế bên dây muống biển mẫu từ trắng sang xanh.', 'Suppose you repaint the name sign beside the sample beach vine from white to blue.'),
          answer: 1,
          why: q('Giả sử ~100 cm: màu tấm bảng kế bên không đổi nắng, mưa hay đất cát của dây.', 'Supposed ~100 cm: sign colour does not change sunlight, rain, or sand.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              sandBand(32, 118, 164, 34) + vine(44, 152, 118, { nodes: 3 }) +
              path('M174,122 V82', BROWN, 2.5) + rect(158, 60, 32, 22, '#bfdbfe', BLUE, 1.8, 4);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 78, '~100', GREEN, 28) + lab(300, 106, 'như cũ', 'same', GREEN);
          }
        },
        {
          id: 'g1-1',
          btn: q('Nhà che nắng', 'Building shade'),
          prompt: q('Giả sử một căn nhà mới xây che bóng mát lên dây muống biển mẫu gần hết cả ngày.', 'Suppose a new building shades the sample beach vine for most of the day.'),
          answer: 0,
          why: q('Giả sử ~60 cm: thiếu ánh nắng nên lá làm ra ít thức ăn, dây bò chậm hơn hẳn.', 'Supposed ~60 cm: less sunlight means less food made by leaves, slowing growth.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#e2e8f0', LINE, 2, 10) +
              rect(32, 34, 48, 86, '#94a3b8', LINE, 1.8, 4) +
              sandBand(32, 118, 164, 34) + vine(88, 178, 118, { nodes: 2, noFlower: true });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 78, '~60', RED, 28) + lab(300, 106, 'chậm hơn', 'slower', RED);
          }
        },
        {
          id: 'g1-2',
          btn: q('Sâu ăn nửa lá', 'Half leaves eaten'),
          prompt: q('Giả sử đàn sâu cắn ăn mất một nửa số lá trên dây muống biển mẫu.', 'Suppose caterpillars chew away half the leaves on the sample beach vine.'),
          answer: 0,
          why: q('Giả sử ~65 cm: mất nửa số lá nên cây làm ra ít thức ăn hơn và bò chậm lại.', 'Supposed ~65 cm: losing half its leaves cuts food production, slowing the vine.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              sandBand(32, 118, 164, 34) + vine(44, 180, 118, { nodes: 4, halfLeaves: true, noFlower: true }) +
              oval(118, 96, 9, 4, '#65a30d', GREEN, 1.2);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 78, '~65', RED, 28) + lab(300, 106, 'chậm hơn', 'slower', RED);
          }
        },
        {
          id: 'g1-3',
          btn: q('Tháng mưa đều', 'Steady rain'),
          prompt: q('Giả sử tháng đó có nhiều trận mưa ngọt đều hơn hẳn so với tháng mẫu.', 'Suppose that month brings steadier freshwater rain than the sample month.'),
          answer: 2,
          why: q('Giả sử ~130 cm: cát ẩm có thêm nước ngọt giúp rễ hút tốt hơn nên dây bò nhanh hơn.', 'Supposed ~130 cm: more freshwater moisture in sand helps roots grow the vine faster.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#eff6ff', BLUE, 2, 10) +
              path('M68,42 L64,56 M96,42 L92,56 M124,42 L120,56 M152,42 L148,56', BLUE, 2.2) +
              sandBand(32, 118, 164, 34) + vine(42, 186, 118, { nodes: 4 });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 78, '~130', BLUE, 28) + lab(300, 106, 'nhanh hơn', 'faster', BLUE);
          }
        },
        {
          id: 'g1-4',
          btn: q('Nắng nhiều giờ', 'More sun hours'),
          prompt: q('Giả sử dây mẫu mọc ở chỗ thoáng nhận được nhiều giờ nắng mỗi ngày hơn mẫu.', 'Suppose the sample vine sits in a bright spot receiving more daily sunlight.'),
          answer: 2,
          why: q('Giả sử ~125 cm: muống biển ưa nắng, nhiều nắng hơn giúp dây vươn dài nhanh hơn.', 'Supposed ~125 cm: beach vines thrive in full sun, so extra sunlight speeds growth.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#fefce8', SANDDK, 2, 10) +
              dot(64, 52, 14, '#facc15', SANDDK, 1.8) +
              sandBand(32, 118, 164, 34) + vine(42, 186, 118, { nodes: 4 });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 78, '~125', BLUE, 28) + lab(300, 106, 'nhanh hơn', 'faster', BLUE);
          }
        },
        {
          id: 'g1-5',
          btn: q('Đổi cọc đánh dấu', 'Wood stake swap'),
          prompt: q('Giả sử người theo dõi đổi cọc đánh dấu kế bên dây từ cọc tre sang cọc gỗ.', 'Suppose researchers swap the bamboo marker stake beside the vine for a wooden one.'),
          answer: 1,
          why: q('Giả sử ~100 cm: đổi chất liệu cọc đánh dấu không tác động tới sinh trưởng của cây.', 'Supposed ~100 cm: changing a marker stake does not affect how the vine grows.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              sandBand(32, 118, 164, 34) + vine(42, 154, 118, { nodes: 3 }) +
              rect(168, 72, 10, 54, '#b45309', BROWN, 1.5, 2);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 78, '~100', GREEN, 28) + lab(300, 106, 'như cũ', 'same', GREEN);
          }
        }
      ]
    },
    {
      name: q('Phần nào làm việc này?', 'Which part does this job?'),
      picks: [
        q('A: lá dày', 'A: thick leaf'),
        q('B: thân bò', 'B: creeping stem'),
        q('C: rễ ở mắt', 'C: node roots')
      ],
      cases: [
        {
          id: 'g2-0',
          btn: q('Ít mất nước', 'Limits water loss'),
          prompt: q('Có mặt bóng, giúp cây ít mất nước dưới nắng gắt và chịu bụi muối.', 'Has a glossy surface that slows water loss in fierce sun and salt spray.'),
          answer: 0,
          why: q('Lá dày, mặt bóng giúp muống biển giữ nước tốt và chịu được bụi muối biển.', 'Thick glossy leaves help the beach vine hold water and tolerate salt spray.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              goatLeaf(114, 96, 2.6) + dot(62, 52, 11, '#facc15', SANDDK, 1.6);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') + same(300, 78, 'A', GREEN, 32) + lab(300, 106, 'lá dày', 'leaf', GREEN);
          }
        },
        {
          id: 'g2-1',
          btn: q('Neo dây xuống cát', 'Anchors into sand'),
          prompt: q('Mọc xuống ở nhiều mắt để neo chặt sợi dây dài vào nền cát biển.', 'Grows down from many nodes to anchor the long runner into beach sand.'),
          answer: 2,
          why: q('Rễ mọc ra từ các mắt trên thân neo chặt dây xuống cát ở nhiều điểm.', 'Roots growing from stem nodes anchor the vine into sand at many points.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              sandBand(32, 94, 164, 58) + path('M44,94 H184', VINE, 3.2) +
              dot(76, 94, 4, GREEN) + roots(76, 98, 1.5) +
              dot(114, 94, 4, GREEN) + roots(114, 98, 1.5) +
              dot(152, 94, 4, GREEN) + roots(152, 98, 1.5);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fff7ed', BROWN, 2.4, 12, ' class="found"') + same(300, 78, 'C', BROWN, 32) + lab(300, 106, 'rễ mắt', 'roots', BROWN);
          }
        },
        {
          id: 'g2-2',
          btn: q('Ôm giữ hạt cát', 'Holds sand grains'),
          prompt: q('Đan xen dưới lớp cát để ôm giữ các hạt cát khỏi bị gió sóng cuốn đi.', 'Weaves beneath the surface to bind sand grains against wind and waves.'),
          answer: 2,
          why: q('Chùm rễ ở các mắt đan xen trong cát giúp ôm giữ hạt cát thành gò vững hơn.', 'Clusters of node roots weave through sand, holding grains together.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              sandBand(32, 86, 164, 66) + dot(114, 88, 4.5, GREEN) + roots(114, 92, 2.2) +
              dot(96, 124, 2.5, SANDDK) + dot(114, 132, 2.5, SANDDK) + dot(132, 122, 2.5, SANDDK);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fff7ed', BROWN, 2.4, 12, ' class="found"') + same(300, 78, 'C', BROWN, 32) + lab(300, 106, 'rễ mắt', 'roots', BROWN);
          }
        },
        {
          id: 'g2-3',
          btn: q('Vươn tới cát trống', 'Reaches bare sand'),
          prompt: q('Bò dài ngang mặt bãi để mở rộng sang những khoảng cát trống kế bên.', 'Creeps far across the beach to spread onto open bare sand nearby.'),
          answer: 1,
          why: q('Thân bò dài giúp muống biển vươn rộng ra khắp các khoảng cát trống.', 'The long creeping stem spreads the beach vine onto bare sand.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              sandBand(32, 114, 164, 38) + vine(40, 168, 114, { nodes: 3, noFlower: true }) +
              S.arrow(164, 96, 192, 96, BLUE, 3);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') + same(300, 78, 'B', BLUE, 32) + lab(300, 106, 'thân bò', 'stem', BLUE);
          }
        },
        {
          id: 'g2-4',
          btn: q('Gió khó quật gãy', 'Resists strong wind'),
          prompt: q('Nằm áp sát mặt cát nên gió biển thổi mạnh cũng khó quật gãy được.', 'Hugs the sand surface low so fierce sea wind rarely snaps it.'),
          answer: 1,
          why: q('Thân bò áp sát mặt cát giúp cây tránh bị gió biển mạnh quật gãy.', 'Hugging the sand keeps the creeping stem safe from snapping in sea winds.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              wind(44, 54, 126) + sandBand(32, 118, 164, 34) + vine(42, 184, 118, { nodes: 3, noFlower: true });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') + same(300, 78, 'B', BLUE, 32) + lab(300, 106, 'thân bò', 'stem', BLUE);
          }
        },
        {
          id: 'g2-5',
          btn: q('Tạo thức ăn cho cây', 'Makes plant food'),
          prompt: q('Đón ánh nắng mặt trời trên bãi cát để làm ra thức ăn nuôi cả dây.', 'Catches bright beach sunlight to make food for the whole vine.'),
          answer: 0,
          why: q('Lá xanh đón ánh nắng gắt để quang hợp, tạo thức ăn nuôi thân và rễ.', 'Green leaves capture bright sunlight to make food for stems and roots.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#fefce8', SANDDK, 2, 10) +
              dot(162, 50, 12, '#facc15', SANDDK, 1.6) + goatLeaf(96, 102, 2.4);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') + same(300, 78, 'A', GREEN, 32) + lab(300, 106, 'lá dày', 'leaf', GREEN);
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
      sandBand: sandBand, goatLeaf: goatLeaf, flower: flower,
      roots: roots, vine: vine, wind: wind
    }
  };

  function mount(host, ctx) {
    var h = KL.ui.h;
    var mode = 0, cur = [0, 0];
    var done = [{}, {}], lock = [{}, {}], rev = [{}, {}];
    var msg = q('Chọn một câu rồi đoán trước khi xem kết quả.', 'Pick a case, then guess before seeing the result.');
    var taskIds = ['b8vq-t1', 'b8vq-t2'];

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
  KL.registerWidget('b8-beach-vine/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

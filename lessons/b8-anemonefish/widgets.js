/* Widget: b8-anemonefish/lab — Cá hề ở trong hải quỳ / The anemonefish
 * Hai trò đoán trước: 6 ca mỗi trò, cần đúng ngay lần đầu 4 ca.
 * Đáp án: Trò 1 [1, 0, 0, 2, 2, 1]; Trò 2 [0, 2, 2, 1, 1, 0].
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', WATER = '#e0f2fe', MUCUS = '#38bdf8',
    GREEN = '#15803d', RED = '#dc2626', ORANGE = '#f97316', YELLOW = '#facc15',
    AMBER = '#d97706', PURPLE = '#d8b4fe', PEDGE = '#9333ea', BODY = '#c08484',
    ROCK = '#94a3b8', SLATE = '#64748b', LINE = '#334155';

  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) +
      '" fill="' + (fill || 'none') + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, r, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h +
      '" rx="' + (r || 0) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') +
      '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw, extra) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill +
      '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, sw, extra) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry +
      '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function clownfish(cx, cy, sc, withMucus) {
    var k = sc || 1;
    var s = '';
    if (withMucus) s += oval(cx, cy, 28 * k, 17 * k, 'none', MUCUS, 3.2 * k);
    s += path('M' + (cx - 18 * k) + ',' + cy + ' L' + (cx - 30 * k) + ',' + (cy - 10 * k) + ' L' + (cx - 30 * k) + ',' + (cy + 10 * k) + ' Z', INK, 1.5, ORANGE);
    s += oval(cx, cy, 20 * k, 11 * k, ORANGE, INK, 1.6);
    s += rect(cx - 13 * k, cy - 8 * k, 4.5 * k, 16 * k, '#ffffff', INK, 1, 1);
    s += rect(cx - 2 * k, cy - 10 * k, 5 * k, 20 * k, '#ffffff', INK, 1, 1);
    s += rect(cx + 9 * k, cy - 8 * k, 4.5 * k, 16 * k, '#ffffff', INK, 1, 1);
    s += dot(cx + 15 * k, cy - 2 * k, 2.2 * k, INK);
    return s;
  }
  function butterflyfish(cx, cy, sc) {
    var k = sc || 1;
    var s = path('M' + (cx - 16 * k) + ',' + cy + ' L' + (cx - 26 * k) + ',' + (cy - 9 * k) + ' L' + (cx - 26 * k) + ',' + (cy + 9 * k) + ' Z', INK, 1.4, YELLOW);
    s += oval(cx, cy, 18 * k, 13 * k, YELLOW, INK, 1.6);
    s += path('M' + (cx - 5 * k) + ',' + (cy - 12 * k) + ' V' + (cy + 12 * k), INK, 2.8 * k);
    s += path('M' + (cx + 7 * k) + ',' + (cy - 11 * k) + ' V' + (cy + 11 * k), INK, 2.8 * k);
    s += dot(cx + 12 * k, cy - 2 * k, 2.2 * k, INK);
    return s;
  }
  function anemone(cx, cy, sc) {
    var k = sc || 1;
    var s = rect(cx - 34 * k, cy + 16 * k, 68 * k, 16 * k, ROCK, LINE, 1.5, 6);
    s += rect(cx - 22 * k, cy, 44 * k, 18 * k, BODY, LINE, 1.6, 5);
    var xs = [-20, -12, -4, 4, 12, 20];
    xs.forEach(function (dx, i) {
      var h = (i % 2 ? 26 : 32) * k;
      s += path('M' + (cx + dx * k) + ',' + cy + ' Q' + (cx + (dx + (i % 2 ? 5 : -5)) * k) + ',' + (cy - h * 0.6) + ' ' + (cx + dx * k) + ',' + (cy - h), PEDGE, 5.5 * k);
      s += path('M' + (cx + dx * k) + ',' + cy + ' Q' + (cx + (dx + (i % 2 ? 5 : -5)) * k) + ',' + (cy - h * 0.6) + ' ' + (cx + dx * k) + ',' + (cy - h), PURPLE, 3.2 * k);
    });
    return s;
  }
  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (con|cm²|m²|tháng|năm|phút|ngày|lượt|lần|câu|°C)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (fish|cm²|m²|months?|years?|min|days?|rounds?|times?|cases?|°C)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function bi(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }

  var NEED = 4;
  var GAMES = [
    {
      id: 'g1',
      task: 'b8nk-t1',
      name: bi('Cá hề ở nhiều hay ít?', 'More or fewer anemonefish?'),
      picks: [
        bi('Ít hơn 20 con', 'Fewer than 20'),
        bi('Gần như vẫn thế', 'About the same'),
        bi('Nhiều hơn 20 con', 'More than 20')
      ],
      cases: [
        {
          id: 'g1-0', answer: 1, tag: bi('Sơn lại phao', 'Paint buoy'),
          ask: bi('Giả sử người ta sơn lại cái phao nổi đánh dấu rạn mẫu từ vàng sang đỏ. Số cá hề ra sao?', 'Suppose workers repaint the floating marker buoy over the sample reef from yellow to red. How many anemonefish?'),
          why: bi('Giả sử vẫn khoảng 20 con: màu sơn phao trên mặt nước không đổi hải quỳ hay nơi ở của cá hề.', 'Still near 20: buoy paint on the surface changes neither sea anemones nor fish habitat.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, WATER, LINE, 2, 10) +
              dot(102, 56, 12, RED, LINE, 1.6) + anemone(102, 106, 0.72);
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                clownfish(272, 86, 0.75, false) + clownfish(324, 86, 0.75, false);
            }
            return S.card(s + lab(200, 178, done ? 'vẫn khoảng 20 con' : 'sơn lại phao rạn', done ? 'still ~20 fish' : 'repaint reef buoy', done ? BLUE : INK), 210);
          }
        },
        {
          id: 'g1-1', answer: 0, tag: bi('Mỏ neo cào', 'Anchor drag'),
          ask: bi('Giả sử một nửa số hải quỳ trên rạn mẫu bị mỏ neo tàu cào mất. Số cá hề ở rạn ra sao?', 'Suppose ship anchors scrape away half the sea anemones on the sample reef. How many anemonefish?'),
          why: bi('Giả sử ít hơn 20 con: mất một nửa hải quỳ làm cá hề mất chỗ trốn kẻ thù và đẻ trứng.', 'Fewer than 20: losing half the anemones removes shelter from predators and nesting spots.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, WATER, LINE, 2, 10) +
              anemone(68, 106, 0.72) + path('M138,52 V108 M124,96 Q138,118 152,96', LINE, 3.5);
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#fef2f2', RED, 2, 10, ' class="found"') +
                clownfish(296, 86, 0.75, false);
            }
            return S.card(s + lab(200, 178, done ? 'ít hơn 20 con' : 'mất nửa hải quỳ', done ? 'fewer than 20' : 'half anemones lost', done ? RED : INK), 210);
          }
        },
        {
          id: 'g1-2', answer: 0, tag: bi('Thêm cá dữ', 'More hunters'),
          ask: bi('Giả sử cá dữ săn cá nhỏ kéo tới quanh rạn mẫu đông hơn hẳn. Số cá hề trên rạn ra sao?', 'Suppose predatory fish gather around the sample reef in much greater numbers. How many anemonefish?'),
          why: bi('Giả sử ít hơn 20 con: cá hề con và cá bơi xa tua dễ bị cá dữ ăn thịt hơn.', 'Fewer than 20: young fish and fish venturing beyond tentacles face higher predation.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, WATER, LINE, 2, 10) +
              path('M58,82 Q102,56 146,82 Q102,108 58,82 Z', INK, 1.8, SLATE) +
              path('M58,82 L40,68 L40,96 Z', INK, 1.8, SLATE) + dot(130, 78, 3, '#ffffff');
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#fef2f2', RED, 2, 10, ' class="found"') +
                clownfish(296, 86, 0.75, false);
            }
            return S.card(s + lab(200, 178, done ? 'ít hơn 20 con' : 'cá dữ kéo tới đông', done ? 'fewer than 20' : 'more predators arrive', done ? RED : INK), 210);
          }
        },
        {
          id: 'g1-3', answer: 2, tag: bi('Thêm hải quỳ', 'More anemones'),
          ask: bi('Giả sử trên rạn mẫu có thêm nhiều cụm hải quỳ mới mọc lên khoẻ mạnh. Số cá hề ra sao?', 'Suppose many healthy new sea anemones settle and grow on the sample reef. How many anemonefish?'),
          why: bi('Giả sử nhiều hơn 20 con: có thêm nhiều nhà an toàn nên nhiều cá hề con tìm được chỗ ở.', 'More than 20: extra safe homes allow more young anemonefish to settle and survive.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, WATER, LINE, 2, 10) +
              anemone(68, 106, 0.65) + anemone(134, 106, 0.65);
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#f0fdf4', GREEN, 2, 10, ' class="found"') +
                clownfish(258, 70, 0.65, false) + clownfish(330, 70, 0.65, false) + clownfish(294, 106, 0.65, false);
            }
            return S.card(s + lab(200, 178, done ? 'nhiều hơn 20 con' : 'thêm nhiều hải quỳ', done ? 'more than 20' : 'more sea anemones', done ? GREEN : INK), 210);
          }
        },
        {
          id: 'g1-4', answer: 2, tag: bi('Giữ yên rạn', 'Protected reef'),
          ask: bi('Giả sử rạn mẫu được giữ yên suốt mấy năm không ai quấy phá nên cá con lớn lên đông. Số cá hề ra sao?', 'Suppose the sample reef stays undisturbed for several years so young fish grow up. How many anemonefish?'),
          why: bi('Giả sử nhiều hơn 20 con: rạn yên tĩnh giúp hải quỳ khoẻ mạnh và cá hề sinh sản, lớn lên đông hơn.', 'More than 20: a calm protected reef keeps anemones healthy and lets young fish thrive.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, WATER, LINE, 2, 10) +
              anemone(102, 106, 0.78) + clownfish(70, 62, 0.55, false) + clownfish(134, 62, 0.55, false);
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#f0fdf4', GREEN, 2, 10, ' class="found"') +
                clownfish(258, 70, 0.65, false) + clownfish(330, 70, 0.65, false) + clownfish(294, 106, 0.65, false);
            }
            return S.card(s + lab(200, 178, done ? 'nhiều hơn 20 con' : 'giữ yên rạn mấy năm', done ? 'more than 20' : 'calm protected reef', done ? GREEN : INK), 210);
          }
        },
        {
          id: 'g1-5', answer: 1, tag: bi('Đổi sổ ghi', 'Swap notebook'),
          ask: bi('Giả sử người lặn chỉ đổi cuốn sổ ghi chép dưới nước từ bìa xanh sang bìa trắng. Số cá hề ra sao?', 'Suppose the diver only swaps the underwater notebook from a blue cover to a white cover. How many fish?'),
          why: bi('Giả sử vẫn khoảng 20 con: cuốn sổ ghi chép không ảnh hưởng gì tới đời sống cá hề trên rạn.', 'Still near 20: changing the diver’s notebook has zero effect on anemonefish on the reef.'),
          pic: function (done) {
            var s = rect(24, 34, 156, 102, WATER, LINE, 2, 10) +
              rect(68, 52, 68, 66, '#ffffff', LINE, 2, 5) + path('M80,70 H124 M80,86 H124 M80,102 H112', SLATE, 2);
            if (!done) {
              s += rect(216, 34, 160, 102, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
                S.t(296, 98, '?', '?', { size: 36, weight: 800, fill: RED });
            } else {
              s += rect(216, 34, 160, 102, '#eff6ff', BLUE, 2, 10, ' class="found"') +
                clownfish(272, 86, 0.75, false) + clownfish(324, 86, 0.75, false);
            }
            return S.card(s + lab(200, 178, done ? 'vẫn khoảng 20 con' : 'đổi cuốn sổ ghi', done ? 'still ~20 fish' : 'swap notebook', done ? BLUE : INK), 210);
          }
        }
      ]
    },
    {
      id: 'g2',
      task: 'b8nk-t2',
      name: bi('Ai được lợi từ việc này?', 'Who benefits from this?'),
      picks: [
        bi('A · Cá hề', 'A · Anemonefish'),
        bi('B · Hải quỳ', 'B · Sea anemone'),
        bi('C · Cả hai', 'C · Both')
      ],
      cases: [
        {
          id: 'g2-0', answer: 0, tag: bi('Trốn cá dữ', 'Hide safely'),
          ask: bi('Nhờ chui vào giữa các tua chích để trốn cá dữ săn mồi, bên nào được lợi trực tiếp?', 'Hiding among stinging tentacles to escape predators directly benefits whom?'),
          why: bi('Cá hề: các tua chích ngăn cá dữ tới gần nên cá hề có chỗ trú ẩn an toàn.', 'Anemonefish: stinging tentacles keep predators away, giving the fish safe shelter.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, WATER, LINE, 2, 10) +
              anemone(130, 108, 0.85);
            if (done) s += clownfish(130, 74, 0.75, true) + rect(88, 52, 84, 44, 'none', ORANGE, 2.5, 6, ' class="found"');
            else s += S.t(276, 98, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'A · cá hề được chỗ trốn' : 'trốn cá dữ: ai được lợi?', done ? 'A · fish gets shelter' : 'hiding from hunters: who?', done ? ORANGE : INK), 210);
          }
        },
        {
          id: 'g2-1', answer: 2, tag: bi('Ở cùng lâu', 'Live together'),
          ask: bi('Hai loài sống gắn bó cùng nhau lâu dài trên rạn san hô mang lại lợi ích cho ai?', 'Living closely together long-term on the coral reef benefits whom?'),
          why: bi('Cả hai: cá hề có nơi ở an toàn, còn hải quỳ được bảo vệ, thêm dinh dưỡng và nước lưu thông.', 'Both: the fish gets safe shelter while the anemone gets defence, nutrients, and water flow.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, WATER, LINE, 2, 10) +
              anemone(146, 108, 0.85) + clownfish(240, 82, 0.8, true);
            if (done) s += rect(92, 48, 198, 86, 'none', GREEN, 2.5, 8, ' class="found"');
            else s += S.t(326, 98, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'C · cả hai cùng được lợi' : 'ở cùng lâu dài: ai lợi?', done ? 'C · both benefit' : 'living together: who?', done ? GREEN : INK), 210);
          }
        },
        {
          id: 'g2-2', answer: 2, tag: bi('Cộng sinh', 'Symbiosis'),
          ask: bi('Trong quan hệ cộng sinh giữa cá hề và hải quỳ, bên nào nhận được lợi ích?', 'In the symbiotic relationship between anemonefish and sea anemone, who benefits?'),
          why: bi('Cả hai: cộng sinh là quan hệ hai loài sống gắn bó và cả hai bên cùng có lợi.', 'Both: symbiosis means both partner species gain benefits from living together.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, WATER, LINE, 2, 10) +
              clownfish(114, 86, 0.8, false) + anemone(286, 108, 0.8);
            if (done) s += S.arrow(162, 82, 234, 82, GREEN, 3.5) + S.arrow(234, 96, 162, 96, GREEN, 3.5) + rect(154, 68, 88, 40, 'none', GREEN, 2.5, 6, ' class="found"');
            else s += S.t(200, 98, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'C · cộng sinh lợi cả hai' : 'cộng sinh: bên nào lợi?', done ? 'C · symbiosis helps both' : 'symbiosis: who benefits?', done ? GREEN : INK), 210);
          }
        },
        {
          id: 'g2-3', answer: 1, tag: bi('Đuổi cá bướm', 'Chase away'),
          ask: bi('Cá hề bơi ra đuổi cá bướm tới rỉa tua giúp bên nào được bảo vệ trực tiếp?', 'Anemonefish chasing away tentacle-nipping butterflyfish directly protects whom?'),
          why: bi('Hải quỳ: không bị cá bướm cắn rỉa tua nên hải quỳ khoẻ mạnh và lớn nhanh hơn.', 'Sea anemone: keeping butterflyfish from nipping its tentacles helps it grow faster.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, WATER, LINE, 2, 10) +
              anemone(100, 108, 0.8) + butterflyfish(296, 84, 0.85);
            if (done) s += clownfish(192, 84, 0.75, false) + S.arrow(224, 84, 260, 84, PEDGE, 3.5) + rect(62, 56, 76, 76, 'none', PEDGE, 2.5, 6, ' class="found"');
            else s += S.t(200, 98, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'B · hải quỳ khỏi bị rỉa tua' : 'đuổi cá bướm: ai được lợi?', done ? 'B · anemone stays intact' : 'chasing nippers: who?', done ? PEDGE : INK), 210);
          }
        },
        {
          id: 'g2-4', answer: 1, tag: bi('Chất dinh dưỡng', 'Nutrients'),
          ask: bi('Nhận chất thải của cá làm nguồn chất dinh dưỡng giúp bên nào lớn khoẻ hơn?', 'Receiving fish waste as a source of nutrients directly helps whom grow better?'),
          why: bi('Hải quỳ: chất thải từ cá hề cung cấp thêm chất dinh dưỡng ngay tại chỗ cho hải quỳ.', 'Sea anemone: waste from resident anemonefish supplies nutrients right on the spot.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, WATER, LINE, 2, 10) +
              clownfish(126, 74, 0.75, false) + anemone(276, 108, 0.85);
            if (done) s += S.arrow(168, 84, 224, 84, PEDGE, 3.5) + rect(236, 56, 80, 76, 'none', PEDGE, 2.5, 6, ' class="found"');
            else s += S.t(198, 98, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'B · hải quỳ thêm dinh dưỡng' : 'nhận dinh dưỡng: ai lợi?', done ? 'B · anemone gets food' : 'getting nutrients: who?', done ? PEDGE : INK), 210);
          }
        },
        {
          id: 'g2-5', answer: 0, tag: bi('Chỗ đẻ trứng', 'Nest spot'),
          ask: bi('Có chỗ đẻ trứng kín đáo sát gốc tua chích giúp bên nào bảo vệ ổ trứng?', 'Having a sheltered nesting spot right under stinging tentacles protects whose eggs?'),
          why: bi('Cá hề: cá hề đẻ trứng sát chân hải quỳ, được vòng tua chích che chở khỏi kẻ ăn trứng.', 'Anemonefish: eggs laid beside the anemone base stay guarded by stinging tentacles.'),
          pic: function (done) {
            var s = rect(28, 34, 344, 108, WATER, LINE, 2, 10) +
              anemone(136, 108, 0.82) + dot(188, 122, 4, ORANGE, INK, 1) + dot(198, 122, 4, ORANGE, INK, 1) + dot(193, 114, 4, ORANGE, INK, 1);
            if (done) s += clownfish(278, 84, 0.8, false) + rect(236, 62, 84, 44, 'none', ORANGE, 2.5, 6, ' class="found"');
            else s += S.t(286, 94, '?', '?', { size: 34, weight: 800, fill: RED });
            return S.card(s + lab(200, 178, done ? 'A · cá hề bảo vệ ổ trứng' : 'chỗ đẻ trứng: ai được lợi?', done ? 'A · fish guards its eggs' : 'safe nest spot: who?', done ? ORANGE : INK), 210);
          }
        }
      ]
    }
  ];

  function mount(host, ctx) {
    var h = KL.ui.h, t = KL.ui.bi, clear = KL.ui.clear;
    var gi = 0, ci = 0;
    var right = [{}, {}], lock = [{}, {}], shown = [{}, {}], lastLock = [null, null], doneSent = [false, false];

    var modeRow = h('div', { class: 'wk-seg', 'data-role': 'mode' });
    var caseRow = h('div', { class: 'wk-seg', 'data-role': 'case' });
    var picBox = h('div', { 'data-role': 'picture' });
    var askBox = h('p', { class: 'wk-msg', 'data-role': 'ask' });
    var pickRow = h('div', { class: 'wk-seg', 'data-role': 'pick' });
    var msgBox = h('p', { class: 'wk-msg', 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', { type: 'button', 'data-value': String(i) }, t(g.name));
      b.addEventListener('click', function () { gi = i; ci = 0; render(null); });
      modeRow.appendChild(b);
      return b;
    });
    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { ci = i; render(null); });
      caseRow.appendChild(b);
      return b;
    });
    var pickBtns = [0, 1, 2].map(function (i) {
      var b = h('button', { type: 'button', 'data-value': String(i) });
      b.addEventListener('click', function () { onPick(i); });
      pickRow.appendChild(b);
      return b;
    });

    clear(host);
    host.appendChild(modeRow);
    host.appendChild(caseRow);
    host.appendChild(picBox);
    host.appendChild(askBox);
    host.appendChild(pickRow);
    host.appendChild(msgBox);

    function countRight(g) { return Object.keys(right[g]).length; }

    function unlockOld(g, currentId) {
      var unlocked = false;
      Object.keys(lock[g]).forEach(function (id) {
        if (id !== currentId && lock[g][id]) {
          delete lock[g][id];
          delete shown[g][id];
          unlocked = true;
        }
      });
      return unlocked;
    }

    function onPick(p) {
      var G = GAMES[gi], C = G.cases[ci], id = C.id;
      if (shown[gi][id]) {
        render(bi('Câu này đã hiện kết quả rồi. Con chọn câu khác để đoán nhé.', 'This case already showed its result. Pick another case to guess.'));
        return;
      }
      shown[gi][id] = true;
      if (p === C.answer) {
        var unlocked = unlockOld(gi, id);
        right[gi][id] = true;
        var n = countRight(gi);
        var note = bi('Chuẩn rồi! ' + C.why.vi + ' (' + n + '/' + NEED + ' câu đúng lần đầu).',
          'Spot on! ' + C.why.en + ' (' + n + '/' + NEED + ' right on first guess).');
        if (unlocked) {
          note = bi('Chuẩn rồi! ' + C.why.vi + ' Câu khoá trước đã mở lại rồi (' + n + '/' + NEED + ').',
            'Spot on! ' + C.why.en + ' The earlier locked case is unlocked again (' + n + '/' + NEED + ').');
        }
        if (n >= NEED && !doneSent[gi]) {
          doneSent[gi] = true;
          ctx.done(G.task);
        }
        render(note);
      } else {
        lock[gi][id] = true;
        lastLock[gi] = id;
        var allLocked = G.cases.every(function (x) { return lock[gi][x.id] || right[gi][x.id]; });
        if (allLocked) {
          G.cases.forEach(function (x) {
            if (lock[gi][x.id]) { delete lock[gi][x.id]; delete shown[gi][x.id]; }
          });
          render(bi('Chưa khớp. ' + C.why.vi + ' Các câu sai đã mở lại, con bấm thử lại nhé.',
            'Not quite. ' + C.why.en + ' Missed cases are unlocked again—tap one to retry.'));
        } else {
          render(bi('Chưa khớp. ' + C.why.vi + ' Câu này tạm khoá; đoán một câu khác sẽ mở lại.',
            'Not quite. ' + C.why.en + ' This case is locked for now; guess another case to unlock it.'));
        }
      }
    }

    function render(note) {
      var G = GAMES[gi], C = G.cases[ci], id = C.id;
      modeBtns.forEach(function (b, i) { b.setAttribute('aria-pressed', i === gi ? 'true' : 'false'); });
      caseBtns.forEach(function (b, i) {
        var x = G.cases[i];
        clear(b);
        b.appendChild(t(x.tag));
        b.setAttribute('aria-pressed', i === ci ? 'true' : 'false');
        b.setAttribute('data-mark', right[gi][x.id] ? 'ok' : (lock[gi][x.id] ? 'lock' : ''));
      });
      pickBtns.forEach(function (b, i) {
        clear(b);
        b.appendChild(t(G.picks[i]));
      });
      picBox.innerHTML = C.pic(!!shown[gi][id]);
      clear(askBox);
      askBox.appendChild(t(C.ask));
      clear(msgBox);
      if (note) {
        msgBox.appendChild(t(note));
      } else if (shown[gi][id]) {
        msgBox.appendChild(t(bi('Câu này đã hiện kết quả: ' + C.why.vi, 'Result already shown: ' + C.why.en)));
      } else {
        msgBox.appendChild(t(bi('Con đoán một lựa chọn bên trên rồi mới thấy kết quả.', 'Guess one option above to reveal the result.')));
      }
    }

    render(null);
  }

  mount.model = {
    marks: ['ok', 'lock'],
    GAMES: GAMES,
    NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, oval: oval, clownfish: clownfish, butterflyfish: butterflyfish, anemone: anemone }
  };
  KL.registerWidget('b8-anemonefish/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

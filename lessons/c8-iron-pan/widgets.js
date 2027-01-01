/* Widget: c8-iron-pan/lab
 * Hai trò đoán trước cho bài Chảo gang mới (c8-iron-pan):
 * 0. Màng cứng lại mau hơn hay lâu hơn? (chảo mẫu giả sử cứng sau 60 phút, 6 ca × 3 lựa chọn, dãy [1,0,0,2,2,1])
 * 1. Dấu này nói gì? (6 dấu thật trên chảo gang, 3 lựa chọn, dãy [0,2,2,1,1,0])
 * Mỗi câu chỉ tính lần đoán đầu tiên; sai thì khoá câu và mở lại khi đúng một câu mới (hoặc tất cả đã thử). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BORDER = '#64748b', BG = '#f8fafc', LINE = '#334155',
    PAN = '#475569', PAN_D = '#334155', OIL = '#fde047', OIL_S = '#ca8a04',
    SKIN = '#292524', OXY = '#dc2626', HEAT = '#ea580c', RUST = '#c2410c',
    WATER = '#2563eb', GREEN = '#15803d', BLUE = '#1d4ed8', AMBER = '#d97706';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (phút|giờ|°C|mg|%|lớp|câu|lần)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (min|h|°C|mg|%|layers?|cases?|times?)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2.4) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, ht, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + ht + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') +
      (rx ? ' rx="' + rx + '"' : '') + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (fill || INK) + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + '/>';
  }
  function panSlice(x, y, w, ht) {
    return rect(x, y, w, ht || 28, PAN, PAN_D, 2, 4) +
      path('M' + (x + 12) + ',' + (y + 14) + ' H' + (x + w - 12), '#94a3b8', 1.4, ' stroke-dasharray="6 5"');
  }
  function oilFilm(x, y, w, ht) {
    return rect(x, y, w, ht || 10, OIL, OIL_S, 1.5, 3);
  }
  function skinFilm(x, y, w, ht) {
    return rect(x, y, w, ht || 8, SKIN, '#0f172a', 1.4, 2);
  }
  function oxyPair(cx, cy) {
    return dot(cx - 5, cy, 5, OXY, '#991b1b', 1.2) + dot(cx + 5, cy, 5, OXY, '#991b1b', 1.2);
  }
  function heatWaves(x, y, count) {
    var out = '';
    for (var i = 0; i < (count || 4); i++) {
      var cx = x + i * 26;
      out += path('M' + cx + ',' + (y + 16) + ' Q' + (cx - 6) + ',' + (y + 8) + ' ' + cx + ',' + y, HEAT, 3);
    }
    return out;
  }
  function waterDrop(cx, cy) {
    return path('M' + cx + ',' + (cy - 10) + ' Q' + (cx + 9) + ',' + (cy + 2) + ' ' + cx + ',' + (cy + 10) + ' Q' + (cx - 9) + ',' + (cy + 2) + ' ' + cx + ',' + (cy - 10) + ' Z', WATER, 1.6, ' fill="#60a5fa"');
  }
  function rustSpot(cx, cy, r) {
    return dot(cx, cy, r || 6, RUST, '#7c2d12', 1.2);
  }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function badge(x, y, w, vi, en, fill, stroke, txt) {
    return '<g class="found">' + rect(x, y, w, 46, fill, stroke, 2, 10) +
      S.t(x + w / 2, y + 20, nbVi(vi), nbEn(en), { size: 22, weight: 800, fill: txt }) + '</g>';
  }

  var G0_CHOICES = [
    q('Mau hơn 60 phút', 'Faster than 60 min'),
    q('Gần như vẫn thế', 'About the same'),
    q('Lâu hơn 60 phút', 'Slower than 60 min')
  ];

  var GAMES = [
    {
      id: 'rate',
      task: 'c8cg-t1',
      name: q('Màng cứng lại mau hơn hay lâu hơn?', 'Does the skin harden faster or slower?'),
      choices: G0_CHOICES,
      cases: [
        {
          label: q('Đổi người canh', 'Switch timer'),
          prompt: q('Chảo mẫu giả sử cứng sau 60 phút. Đổi người canh đồng hồ, mọi thứ khác giữ nguyên.', 'Supposed model pan hardens in 60 min. Switch who watches the timer; keep all else fixed.'),
          answer: 1,
          why: q('Giả sử vẫn 60 phút: người canh đồng hồ không làm đổi nhiệt độ hay chất trong chảo.', 'Still 60 min (supposed): who watches the clock does not change heat or oil.'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              panSlice(34, 98, 166, 26) + oilFilm(34, 88, 166, 10) +
              dot(82, 54, 16, '#e2e8f0', LINE, 2) + path('M82,46 V54 L88,58', LINE, 2) +
              dot(152, 54, 14, '#fde68a', AMBER, 1.8) +
              lab(117, 198, 'đổi người canh', 'switch timer', LINE);
            var res = done
              ? badge(234, 62, 152, 'Vẫn 60 ph', 'Still 60 m', '#e0f2fe', BLUE, BLUE)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        },
        {
          label: q('Lò nóng hơn', 'Hotter oven'),
          prompt: q('Chảo mẫu cứng sau 60 phút. Tăng nhiệt độ lò cao hơn hẳn, mọi thứ khác giữ nguyên.', 'Model pan hardens in 60 min. Raise oven heat much higher; keep all else fixed.'),
          answer: 0,
          why: q('Giả sử chỉ mất khoảng 35 phút: nhiệt cao hơn làm phản ứng chạy nhanh hơn.', 'Takes about 35 min (supposed): higher heat speeds up the reaction.'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              panSlice(34, 82, 166, 26) + oilFilm(34, 72, 166, 10) +
              heatWaves(48, 118, 5) +
              lab(117, 198, 'lò nóng hơn', 'hotter oven', HEAT);
            var res = done
              ? badge(234, 62, 152, 'Mau hơn', 'Faster', '#fef3c7', AMBER, AMBER)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        },
        {
          label: q('Dầu dễ phản ứng', 'Reactive oil'),
          prompt: q('Chảo mẫu cứng sau 60 phút. Đổi sang loại dầu có nhiều phần dễ phản ứng với oxygen hơn.', 'Model pan hardens in 60 min. Switch to an oil with more oxygen-reactive parts.'),
          answer: 0,
          why: q('Giả sử chỉ mất khoảng 42 phút: có nhiều phần dễ phản ứng với oxygen nên nối lưới mau hơn.', 'Takes about 42 min (supposed): more reactive oil links with oxygen faster.'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              panSlice(34, 104, 166, 26) + oilFilm(34, 94, 166, 10) +
              oxyPair(66, 54) + oxyPair(116, 46) + oxyPair(166, 54) +
              lab(117, 198, 'dầu dễ phản ứng', 'reactive oil', OXY);
            var res = done
              ? badge(234, 62, 152, 'Mau hơn', 'Faster', '#fef3c7', AMBER, AMBER)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        },
        {
          label: q('Lò nguội hơn', 'Cooler oven'),
          prompt: q('Chảo mẫu cứng sau 60 phút. Hạ nhiệt độ lò thấp hơn hẳn, mọi thứ khác giữ nguyên.', 'Model pan hardens in 60 min. Lower oven heat much further; keep all else fixed.'),
          answer: 2,
          why: q('Giả sử mất tới khoảng 110 phút: nhiệt thấp hơn làm phản ứng xảy ra chậm đi nhiều.', 'Takes about 110 min (supposed): lower heat slows the reaction right down.'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              panSlice(34, 82, 166, 26) + oilFilm(34, 72, 166, 10) +
              heatWaves(104, 122, 1) +
              lab(117, 198, 'lò nguội hơn', 'cooler oven', BLUE);
            var res = done
              ? badge(234, 62, 152, 'Lâu hơn', 'Slower', '#fee2e2', OXY, OXY)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        },
        {
          label: q('Dầu ít phản ứng', 'Less reactive'),
          prompt: q('Chảo mẫu cứng sau 60 phút. Dùng loại dầu có ít phần dễ phản ứng với oxygen hơn.', 'Model pan hardens in 60 min. Use an oil with fewer oxygen-reactive parts.'),
          answer: 2,
          why: q('Giả sử mất khoảng 105 phút: ít phần dễ phản ứng hơn nên lưới rắn hình thành chậm hơn.', 'Takes about 105 min (supposed): fewer reactive parts build the solid web slower.'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              panSlice(34, 104, 166, 26) + oilFilm(34, 94, 166, 10) +
              oxyPair(116, 54) +
              lab(117, 198, 'dầu ít phản ứng', 'less reactive', LINE);
            var res = done
              ? badge(234, 62, 152, 'Lâu hơn', 'Slower', '#fee2e2', OXY, OXY)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        },
        {
          label: q('Đổi màu khăn', 'Cloth colour'),
          prompt: q('Chảo mẫu cứng sau 60 phút. Đổi màu cái khăn lót trên bàn bếp, mọi thứ khác giữ nguyên.', 'Model pan hardens in 60 min. Change the table mat colour; keep all else fixed.'),
          answer: 1,
          why: q('Giả sử vẫn 60 phút: màu khăn lót ngoài lò không tác động gì tới phản ứng trên mặt chảo.', 'Still 60 min (supposed): a mat outside the oven does not affect the reaction.'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              panSlice(34, 82, 166, 26) + oilFilm(34, 72, 166, 10) +
              rect(34, 124, 166, 18, '#bfdbfe', BLUE, 1.6, 4) +
              lab(117, 198, 'đổi màu khăn', 'change mat', BLUE);
            var res = done
              ? badge(234, 62, 152, 'Vẫn 60 ph', 'Still 60 m', '#e0f2fe', BLUE, BLUE)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        }
      ]
    },
    {
      id: 'clues',
      task: 'c8cg-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      choices: null,
      cases: [
        {
          label: q('Đổi màu dần', 'Colour shift'),
          prompt: q('Sau vài lượt nung, mặt chảo đổi từ xám sang nâu rồi đen. Dấu này nói gì?', 'After several bakings, the pan turns from grey to brown to black. What does this show?'),
          options: [
            q('Đang có chất mới tạo thành', 'A new substance is forming'),
            q('Gang bên trong tự đổi màu', 'The iron itself changes colour'),
            q('Nhiệt kế lò đang báo sai', 'The oven thermometer is wrong')
          ],
          answer: 0,
          why: q('Màu xám sang nâu rồi đen là dấu hiệu dầu đang phản ứng tạo thành chất mới trên mặt chảo.', 'Shifting from grey to brown to black signals a new substance forming on the surface.'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              rect(28, 66, 52, 46, '#94a3b8', PAN_D, 1.6, 4) +
              rect(90, 66, 52, 46, '#78350f', PAN_D, 1.6, 4) +
              rect(152, 66, 52, 46, SKIN, '#0f172a', 1.6, 4) +
              lab(117, 198, 'xám → nâu → đen', 'grey → black', SKIN);
            var res = done
              ? badge(228, 62, 160, 'Chất mới', 'New solid', '#dcfce7', GREEN, GREEN)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        },
        {
          label: q('Khăn không dính', 'Clean tissue'),
          prompt: q('Lấy khăn giấy trắng chùi mặt chảo đã nguội mà khăn vẫn sạch, không dính dầu. Dấu này nói gì?', 'Wiping the cool pan with white paper leaves no oily stain. What does this show?'),
          options: [
            q('Chảo chưa hề được bôi dầu', 'No oil was ever rubbed on'),
            q('Khăn giấy này không thấm dầu', 'This paper cannot absorb oil'),
            q('Dầu lỏng đã thành màng rắn', 'Liquid oil became a solid skin')
          ],
          answer: 2,
          why: q('Không còn dính dầu trên khăn vì dầu lỏng đã phản ứng thành lớp màng rắn bám chắc.', 'No grease rubs off because the liquid oil has reacted into a firm solid skin.'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              panSlice(34, 104, 166, 26) + skinFilm(34, 96, 166, 8) +
              rect(82, 42, 70, 44, '#ffffff', BORDER, 1.8, 6) +
              lab(117, 198, 'khăn không dính', 'clean paper', LINE);
            var res = done
              ? badge(234, 62, 152, 'Màng rắn', 'Solid skin', '#dcfce7', GREEN, GREEN)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        },
        {
          label: q('Giọt nước tròn', 'Beading water'),
          prompt: q('Nhỏ vài giọt nước lên mặt chảo đã tôi dầu, giọt nước vo tròn không loang ra. Dấu này nói gì?', 'Water drops on the seasoned pan bead up instead of spreading. What does this show?'),
          options: [
            q('Giọt nước có lẫn dầu ăn', 'The drops have oil in them'),
            q('Mặt chảo đang hút nước mạnh', 'The pan pulls water strongly'),
            q('Lớp màng không ưa nước', 'The solid skin repels water')
          ],
          answer: 2,
          why: q('Giọt nước vo tròn cho thấy lớp màng rắn không ưa nước, giúp che gang khỏi nước.', 'Beading drops show the solid skin repels water, helping shield the iron.'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              panSlice(34, 104, 166, 26) + skinFilm(34, 96, 166, 8) +
              waterDrop(84, 78) + waterDrop(148, 78) +
              lab(117, 198, 'giọt nước tròn', 'beading drops', WATER);
            var res = done
              ? badge(228, 62, 160, 'Kị nước', 'No wet', '#e0f2fe', BLUE, BLUE)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        },
        {
          label: q('Đốm cam vành', 'Orange rim'),
          prompt: q('Thấy vài đốm cam nâu lấm tấm ngay vành chảo bị trầy lớp màng. Dấu này nói gì?', 'Orange-brown spots appear along a scratched rim of the pan. What does this show?'),
          options: [
            q('Dầu ăn đổi màu khi để nguội', 'Cooking oil turned orange cool'),
            q('Sắt đã gỉ vì gặp nước, oxygen', 'Iron rusted with water and air'),
            q('Chảo làm bằng đồng thau đỏ', 'The pan is made of red brass')
          ],
          answer: 1,
          why: q('Chỗ trầy làm lộ sắt gặp nước và oxygen trong không khí nên tạo ra đốm gỉ cam nâu.', 'Where the skin is scratched, exposed iron meets water and oxygen to form orange rust.'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              panSlice(34, 98, 166, 28) + skinFilm(34, 90, 102, 8) +
              rustSpot(154, 94, 7) + rustSpot(174, 92, 6) + rustSpot(188, 96, 5) +
              lab(117, 198, 'đốm cam vành', 'orange spots', RUST);
            var res = done
              ? badge(234, 62, 152, 'Sắt bị gỉ', 'Iron rusted', '#ffedd5', RUST, RUST)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        },
        {
          label: q('Nam châm hút', 'Magnet sticks'),
          prompt: q('Đưa cục nam châm lại gần đáy chảo gang, nam châm hút dính chặt ngay. Dấu này nói gì?', 'A magnet snaps tightly onto the cast-iron pan base. What does this show?'),
          options: [
            q('Lớp màng đen hút nam châm', 'The black skin pulls magnets'),
            q('Gang có phần lớn là sắt', 'Cast iron is mostly iron'),
            q('Đáy chảo đang còn rất nóng', 'The pan base is still very hot')
          ],
          answer: 1,
          why: q('Nam châm hút mạnh vì gang có thành phần chính là sắt (kèm một ít carbon và silicon).', 'The magnet sticks firmly because cast iron is mostly iron (with some carbon and silicon).'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              panSlice(34, 106, 166, 26) +
              rect(86, 50, 26, 46, OXY, '#991b1b', 1.8, 4) +
              rect(112, 50, 26, 46, BLUE, '#1e3a8a', 1.8, 4) +
              lab(117, 198, 'nam châm hút', 'magnet sticks', BLUE);
            var res = done
              ? badge(234, 62, 152, 'Nhiều sắt', 'Mostly iron', '#e0f2fe', BLUE, BLUE)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        },
        {
          label: q('Làn khói mỏng', 'Thin smoke'),
          prompt: q('Trong lúc nung chảo, thấy làn khói mỏng bốc lên trong bếp. Dấu này nói gì?', 'While baking the oiled pan, thin wisps of smoke rise in the kitchen. What does this show?'),
          options: [
            q('Một phần dầu nóng quá, bay đi', 'Some oil overheated and smoked'),
            q('Nước còn sót đang bốc hơi', 'Leftover water is steaming off'),
            q('Gang đang cháy từ bên trong', 'The iron burns from inside')
          ],
          answer: 0,
          why: q('Ở nhiệt cao, một phần nhỏ dầu bị tách ra bay đi thành khói, nên cần mở cửa cho thoáng.', 'At high heat, a small part of the oil breaks down into smoke, so open windows.'),
          draw: function (done) {
            var base = rect(14, 22, 206, 134, BG, BORDER, 1.8, 10) +
              panSlice(34, 104, 166, 26) + oilFilm(34, 94, 166, 10) +
              path('M76,84 Q66,64 78,44', BORDER, 2.4) +
              path('M116,84 Q126,64 114,44', BORDER, 2.4) +
              path('M156,84 Q146,64 158,44', BORDER, 2.4) +
              lab(117, 198, 'làn khói mỏng', 'thin smoke', BORDER);
            var res = done
              ? badge(228, 62, 160, 'Dầu khói', 'Oil smoke', '#fef3c7', AMBER, AMBER)
              : rect(238, 44, 144, 92, BG, BORDER, 2, 12, ' stroke-dasharray="6 4"') + S.t(310, 96, '?', '?', { size: 36, weight: 800, fill: OXY });
            return '<rect width="400" height="250" rx="16" fill="#f1f5f9"/>' + base + res;
          }
        }
      ]
    }
  ];

  var MODEL = {
    NEED: 4,
    GAMES: GAMES,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      panSlice: panSlice, oilFilm: oilFilm, skinFilm: skinFilm,
      oxyPair: oxyPair, heatWaves: heatWaves, waterDrop: waterDrop, rustSpot: rustSpot
    }
  };

  function mount(el, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 0, idx = 0;
    var score = [0, 0], won = [{}, {}], lock = {}, shown = {};

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var pic = KL.svg.create(400, 250, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. Result shows only after guessing.')
    });
    pic.setAttribute('data-role', 'picture');
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var msgBox = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, gi) {
      var b = h('button', { type: 'button', 'data-value': String(gi), onclick: function () { mode = gi; idx = 0; render(); } }, [bi(g.name)]);
      modeRow.appendChild(b);
      return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (ci) {
      var b = h('button', { type: 'button', 'data-value': String(ci), onclick: function () { idx = ci; render(); } });
      caseRow.appendChild(b);
      return b;
    });

    var pickBtns = [0, 1, 2].map(function (pi) {
      var b = h('button', { type: 'button', 'data-value': String(pi), onclick: function () { onPick(pi); } });
      pickRow.appendChild(b);
      return b;
    });

    el.appendChild(modeRow);
    el.appendChild(caseRow);
    el.appendChild(pic);
    el.appendChild(pickRow);
    el.appendChild(msgBox);

    function key(g, c) { return g + '-' + c; }

    function setMsg(vi, en) {
      clear(msgBox).appendChild(bi(q(vi, en)));
    }

    function onPick(pi) {
      var g = GAMES[mode], c = g.cases[idx], id = key(mode, idx);
      if (lock[id]) {
        setMsg('Câu này đã hiện kết quả rồi. Con đoán đúng một câu khác để mở lại câu này nhé.',
          'This case already showed the result. Get another case right to reopen it.');
        return;
      }
      if (won[mode][idx]) {
        setMsg(c.why.vi, c.why.en);
        return;
      }
      shown[id] = true;
      var ok = (pi === c.answer);
      if (ok) {
        won[mode][idx] = true;
        score[mode] += 1;
        var reopened = false;
        Object.keys(lock).forEach(function (k) {
          if (k.indexOf(mode + '-') === 0) {
            delete lock[k];
            delete shown[k];
            reopened = true;
          }
        });
        if (score[mode] >= MODEL.NEED && ctx && ctx.done) ctx.done(g.task);
        var tailVi = reopened ? ' Câu sai trước đã mở lại rồi!' : '';
        var tailEn = reopened ? ' Your earlier missed case is open again!' : '';
        setMsg(c.why.vi + tailVi, c.why.en + tailEn);
      } else {
        lock[id] = true;
        var allDone = g.cases.every(function (_, ci) { return won[mode][ci] || lock[key(mode, ci)]; });
        if (allDone) {
          Object.keys(lock).forEach(function (k) {
            if (k.indexOf(mode + '-') === 0) {
              delete lock[k];
              delete shown[k];
            }
          });
          setMsg(c.why.vi + ' Các câu sai đã mở lại, con bấm thử lại nhé.',
            c.why.en + ' Missed cases are open again—try them once more.');
        } else {
          setMsg(c.why.vi + ' Câu này tạm khoá; đoán đúng một câu mới sẽ mở lại.',
            c.why.en + ' This case is paused; get a new case right to reopen it.');
        }
      }
      render(true);
    }

    function render(keepMsg) {
      var g = GAMES[mode], c = g.cases[idx], id = key(mode, idx);
      modeBtns.forEach(function (b, gi) { b.setAttribute('aria-pressed', gi === mode ? 'true' : 'false'); });
      caseBtns.forEach(function (b, ci) {
        var cs = g.cases[ci], kid = key(mode, ci);
        clear(b).appendChild(bi(cs.label));
        b.setAttribute('aria-pressed', ci === idx ? 'true' : 'false');
        b.setAttribute('data-mark', won[mode][ci] ? 'ok' : (lock[kid] ? 'lock' : ''));
      });
      var ch = g.choices || c.options;
      pickBtns.forEach(function (b, pi) {
        clear(b).appendChild(bi(ch[pi]));
      });
      pic.setAttribute('viewBox', '0 0 400 250');
      pic.innerHTML = c.draw(!!shown[id]);
      if (!keepMsg) {
        if (lock[id]) {
          setMsg('Câu này đã hiện kết quả rồi. Con đoán đúng một câu khác để mở lại câu này nhé.',
            'This case already showed the result. Get another case right to reopen it.');
        } else if (won[mode][idx]) {
          setMsg(c.why.vi, c.why.en);
        } else {
          setMsg(c.prompt.vi, c.prompt.en);
        }
      }
    }

    render();
  }
  mount.model = MODEL;
  KL.registerWidget('c8-iron-pan/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

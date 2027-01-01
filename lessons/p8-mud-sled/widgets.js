/* Widget: p8-mud-sled/lab — Hai trò đoán trước về quãng trượt mỗi cú đạp và vai trò từng phần khi lướt mong.
 * Trò 1: Một cú đạp đi xa hay gần? (mẫu giả sử: đạp một cú lướt được 3 m; dãy [1, 0, 0, 2, 2, 1]).
 * Trò 2: Ai làm việc này? (A = mặt ván rộng, B = chân đạp, C = lớp bùn ướt; dãy [0, 2, 2, 1, 1, 0]).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', BROWN = '#92400e',
    WOOD = '#b45309', MUD = '#57534e', MUDLT = '#a8a29e', HANDLE = '#64748b',
    RED = '#dc2626', ORANGE = '#f97316', SLATE = '#64748b', LINE = '#334155';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|cm|kg|cú|lần|câu|tấc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m|cm|kg|pushes?|times?|cases?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Dải bùn nâu xám đậm */
  function mudBand(x, y, w, hh) {
    return rect(x, y, w, hh, MUD, '#44403c', 1.5, 4) +
      path('M' + (x + 8) + ',' + (y + 6) + ' Q' + (x + w * 0.35) + ',' + (y + 2) + ' ' + (x + w * 0.65) + ',' + (y + 6) +
        ' L' + (x + w - 8) + ',' + (y + 6), MUDLT, 1.8);
  }

  /* Chiếc mong: tấm ván nâu dài, mũi cong lên bên phải, tay cầm đứng màu xám */
  function sled(cx, cy, sc, opts) {
    opts = opts || {};
    var k = sc || 1;
    var hCol = opts.handle || HANDLE;
    var rough = !!opts.rough;
    var s = path('M' + (cx - 46 * k) + ',' + cy +
      ' L' + (cx + 28 * k) + ',' + cy +
      ' Q' + (cx + 46 * k) + ',' + cy + ' ' + (cx + 52 * k) + ',' + (cy - 12 * k) +
      ' L' + (cx + 48 * k) + ',' + (cy - 16 * k) +
      ' Q' + (cx + 40 * k) + ',' + (cy - 6 * k) + ' ' + (cx + 26 * k) + ',' + (cy - 6 * k) +
      ' L' + (cx - 46 * k) + ',' + (cy - 6 * k) + ' Z', BROWN, 1.8, WOOD);
    /* Tay cầm đứng xám */
    s += path('M' + (cx + 12 * k) + ',' + (cy - 6 * k) + ' V' + (cy - 34 * k) +
      ' M' + (cx + 4 * k) + ',' + (cy - 34 * k) + ' H' + (cx + 20 * k), hCol, 3.2 * k);
    if (rough) {
      for (var i = -36; i <= 20; i += 14) {
        s += dot(cx + i * k, cy + 2 * k, 3.2 * k, '#44403c');
      }
    }
    return s;
  }

  /* Người hình que: một gối quỳ trên ván, tay nắm tay cầm, một chân cắm bùn */
  function fisher(cx, cy, sc, opts) {
    opts = opts || {};
    var k = sc || 1;
    var s = dot(cx - 2 * k, cy - 48 * k, 7 * k, INK);
    /* Thân và tay nắm tay cầm */
    s += path('M' + (cx - 2 * k) + ',' + (cy - 41 * k) + ' L' + (cx - 8 * k) + ',' + (cy - 20 * k) +
      ' M' + (cx - 4 * k) + ',' + (cy - 35 * k) + ' L' + (cx + 12 * k) + ',' + (cy - 32 * k), INK, 2.8 * k);
    /* Gối quỳ trên ván */
    s += path('M' + (cx - 8 * k) + ',' + (cy - 20 * k) + ' L' + (cx + 4 * k) + ',' + (cy - 8 * k) +
      ' L' + (cx - 14 * k) + ',' + (cy - 8 * k), INK, 2.8 * k);
    /* Chân đạp cắm xuống bùn phía sau */
    s += path('M' + (cx - 8 * k) + ',' + (cy - 20 * k) + ' L' + (cx - 28 * k) + ',' + (cy + 6 * k), INK, 2.8 * k);
    return s;
  }

  /* Cua bầu cam nhỏ */
  function crab(cx, cy, sc) {
    var k = sc || 1;
    return oval(cx, cy, 8 * k, 5.5 * k, ORANGE, '#c2410c', 1.2) +
      path('M' + (cx - 8 * k) + ',' + cy + ' L' + (cx - 13 * k) + ',' + (cy - 3 * k) +
        ' M' + (cx + 8 * k) + ',' + cy + ' L' + (cx + 13 * k) + ',' + (cy - 3 * k), '#c2410c', 1.4);
  }

  var NEED = 4;
  var GAMES = [
    {
      name: q('Một cú đạp đi xa hay gần?', 'Farther or shorter per push?'),
      picks: [
        q('Ít hơn 3 m', 'Under 3 m'),
        q('Gần như vẫn thế', 'About the same'),
        q('Nhiều hơn 3 m', 'Over 3 m')
      ],
      cases: [
        {
          id: 'g1-0',
          btn: q('Sơn tay cầm', 'Painted handle'),
          prompt: q('Giả sử sơn lại tay cầm chiếc mong mẫu sang màu xanh rồi đạp y như cũ.', 'Suppose you paint the sample sled’s handle blue and push the exact same way.'),
          answer: 1,
          why: q('Giả sử ~3 m: màu sơn tay cầm không đổi diện tích đáy, khối lượng hay lực đạp.', 'Supposed ~3 m: handle paint does not change plank area, load, or push.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 122, 164, 30) + sled(114, 122, 1.15, { handle: BLUE });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 78, '~3', GREEN, 30) + lab(300, 106, 'như cũ', 'same', GREEN);
          }
        },
        {
          id: 'g1-1',
          btn: q('Thêm 20 kg sò', 'Add 20 kg clams'),
          prompt: q('Giả sử đặt thêm bao sò nặng 20 kg lên chiếc mong mẫu rồi đạp cùng lực như cũ.', 'Suppose you load an extra 20 kg sack of clams onto the sled and push the same way.'),
          answer: 0,
          why: q('Giả sử ~2 m: ván nặng hơn làm áp suất tăng, lún sâu hơn và lực cản lớn hơn.', 'Supposed ~2 m: extra weight increases pressure, sink depth, and mud drag.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 122, 164, 30) + sled(114, 126, 1.12) +
              rect(74, 96, 38, 22, '#fed7aa', BROWN, 1.8, 5) + lab(108, 58, 'thêm 20 kg', '+20 kg', RED);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 78, '~2', RED, 30) + lab(300, 106, 'gần hơn', 'shorter', RED);
          }
        },
        {
          id: 'g1-2',
          btn: q('Hàu bám đáy ván', 'Barnacles on bottom'),
          prompt: q('Giả sử mặt dưới chiếc mong mẫu bị vỏ hàu bám lởm chởm rồi đạp y như cũ.', 'Suppose rough barnacles coat the bottom of the sample sled and you push the same way.'),
          answer: 0,
          why: q('Giả sử ~1 m: đáy ván lởm chởm làm lực ma sát với bùn tăng mạnh nên mau dừng.', 'Supposed ~1 m: a rough bottom raises friction with mud, slowing the sled fast.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 124, 164, 28) + sled(114, 118, 1.15, { rough: true });
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') +
              same(300, 78, '~1', RED, 30) + lab(300, 106, 'gần hơn', 'shorter', RED);
          }
        },
        {
          id: 'g1-3',
          btn: q('Bào láng đáy ván', 'Freshly planed base'),
          prompt: q('Giả sử đáy chiếc mong mẫu vừa được thợ bào lại thật láng rồi đạp cùng lực như cũ.', 'Suppose the sample sled’s bottom is freshly planed smooth and you push the same way.'),
          answer: 2,
          why: q('Giả sử ~4 m: mặt đáy láng hơn làm giảm lực ma sát với lớp bùn ướt.', 'Supposed ~4 m: a smoother bottom lowers friction on the wet mud.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 122, 164, 30) + sled(114, 122, 1.15) +
              path('M64,126 H146', '#38bdf8', 3);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 78, '~4', BLUE, 30) + lab(300, 106, 'xa hơn', 'farther', BLUE);
          }
        },
        {
          id: 'g1-4',
          btn: q('Đạp mạnh hơn', 'Stronger push'),
          prompt: q('Giả sử bác ngư dân dùng chân đạp mạnh hơn hẳn vào bùn trên chiếc mong mẫu.', 'Suppose the fisher pushes much harder against the mud on the sample sled.'),
          answer: 2,
          why: q('Giả sử ~4 m: lực đạp lớn hơn thì bùn đẩy lại ván mạnh hơn nên ván lao xa hơn.', 'Supposed ~4 m: a stronger push makes mud push back harder, gliding farther.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 122, 164, 30) + sled(116, 122, 1.05) + fisher(114, 120, 0.92) +
              S.arrow(136, 98, 178, 98, BLUE, 4);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#eff6ff', BLUE, 2.4, 12, ' class="found"') +
              same(300, 78, '~4', BLUE, 30) + lab(300, 106, 'xa hơn', 'farther', BLUE);
          }
        },
        {
          id: 'g1-5',
          btn: q('Đổi màu thùng cá', 'Different bucket tint'),
          prompt: q('Giả sử đổi thùng đựng cá sang thùng màu khác nhưng cùng cỡ và nặng y hệt mẫu.', 'Suppose you swap the fish bucket for another colour of the exact same size and weight.'),
          answer: 1,
          why: q('Giả sử ~3 m: cùng khối lượng, cùng đáy ván và cùng lực đạp thì quãng trượt không đổi.', 'Supposed ~3 m: same weight, same plank, and same push keep the glide unchanged.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 122, 164, 30) + sled(114, 122, 1.15) +
              rect(78, 92, 30, 22, '#fde047', '#a16207', 1.8, 4) + crab(166, 114, 0.85);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f0fdf4', GREEN, 2.4, 12, ' class="found"') +
              same(300, 78, '~3', GREEN, 30) + lab(300, 106, 'như cũ', 'same', GREEN);
          }
        }
      ]
    },
    {
      name: q('Ai làm việc này?', 'Who does this job?'),
      picks: [
        q('A: mặt ván rộng', 'A: wide plank'),
        q('B: chân đạp', 'B: pushing leg'),
        q('C: lớp bùn ướt', 'C: wet mud')
      ],
      cases: [
        {
          id: 'g2-0',
          btn: q('Trải trọng lượng', 'Spreads weight'),
          prompt: q('Trải trọng lượng của cả người lẫn đồ ra một diện tích tiếp xúc lớn hơn nhiều.', 'Spreads the weight of rider and gear over a much wider contact area.'),
          answer: 0,
          why: q('Mặt ván rộng nhận toàn bộ trọng lượng và trải đều lên một diện tích lớn.', 'The wide plank carries the full weight across a much wider area.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 122, 164, 30) + sled(114, 122, 1.15) +
              S.arrow(86, 84, 86, 112, RED, 3) + S.arrow(114, 84, 114, 112, RED, 3) + S.arrow(142, 84, 142, 112, RED, 3);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fff7ed', BROWN, 2.4, 12, ' class="found"') + same(300, 78, 'A', BROWN, 32) + lab(300, 106, 'mặt ván', 'plank', BROWN);
          }
        },
        {
          id: 'g2-1',
          btn: q('Đẩy chân về trước', 'Pushes foot ahead'),
          prompt: q('Đẩy ngược lại bàn chân về phía trước mỗi khi bàn chân tì đạp ra sau.', 'Pushes back forward on the foot whenever the foot presses backward.'),
          answer: 2,
          why: q('Khi chân đạp bùn ra sau, chính lớp bùn đẩy ngược lại bàn chân về phía trước.', 'When the foot pushes mud backward, the mud pushes the foot forward.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 122, 164, 30) + sled(114, 122, 1.02) + fisher(112, 120, 0.9) +
              S.arrow(98, 134, 140, 134, BLUE, 3.5);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f5f5f4', MUD, 2.4, 12, ' class="found"') + same(300, 78, 'C', MUD, 32) + lab(300, 106, 'bùn ướt', 'wet mud', MUD);
          }
        },
        {
          id: 'g2-2',
          btn: q('Làm đáy trượt trơn', 'Keeps base slick'),
          prompt: q('Tạo bề mặt trơn láng giúp lực ma sát dưới đáy ván nhỏ đi nhiều.', 'Provides a slick layer that keeps friction under the plank small.'),
          answer: 2,
          why: q('Lớp bùn ướt trơn giúp đáy ván bào láng trượt êm với lực ma sát nhỏ.', 'The slick wet mud layer lets the smooth plank glide with low friction.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 118, 164, 34) + sled(114, 118, 1.12);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#f5f5f4', MUD, 2.4, 12, ' class="found"') + same(300, 78, 'C', MUD, 32) + lab(300, 106, 'bùn ướt', 'wet mud', MUD);
          }
        },
        {
          id: 'g2-3',
          btn: q('Tạo cú đẩy ra sau', 'Pushes backward'),
          prompt: q('Đạp bùn về phía sau để bắt đầu mỗi nhịp ván lao tới.', 'Pushes mud backward to start each forward glide.'),
          answer: 1,
          why: q('Chân đạp ở bên ngoài ván tạo ra cú đẩy bùn về phía sau.', 'The pushing leg outside the plank creates the backward thrust.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 122, 164, 30) + sled(120, 122, 1.0) + fisher(118, 120, 0.9) +
              S.arrow(84, 112, 46, 112, RED, 3.5);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') + same(300, 78, 'B', RED, 32) + lab(300, 106, 'chân đạp', 'leg', RED);
          }
        },
        {
          id: 'g2-4',
          btn: q('Đổi sức cú lao', 'Sets push strength'),
          prompt: q('Quyết định xem mỗi nhịp ván lao mạnh hay lao nhẹ về phía trước.', 'Decides whether each glide surges hard or gentle forward.'),
          answer: 1,
          why: q('Chân đạp mạnh hay nhẹ quyết định lực đẩy làm ván lao xa hay gần.', 'How hard the pushing leg kicks sets the strength of each forward glide.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 122, 164, 30) + sled(116, 122, 1.0) + fisher(114, 120, 0.9) +
              S.arrow(140, 96, 178, 96, BLUE, 3.5);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fef2f2', RED, 2.4, 12, ' class="found"') + same(300, 78, 'B', RED, 32) + lab(300, 106, 'chân đạp', 'leg', RED);
          }
        },
        {
          id: 'g2-5',
          btn: q('Giữ áp suất nhỏ', 'Keeps pressure low'),
          prompt: q('Giữ cho áp suất lên mặt bùn mềm đủ nhỏ để không bị lún sâu.', 'Keeps pressure on soft mud low enough to avoid deep sinking.'),
          answer: 0,
          why: q('Diện tích bị ép của mặt ván rộng làm áp suất lên mặt bùn giảm xuống rất nhiều.', 'The wide plank’s large contact area keeps pressure on the mud very low.'),
          draw: function (rev) {
            var s = rect(24, 20, 180, 140, '#f8fafc', LINE, 2, 10) +
              mudBand(32, 122, 164, 30) + sled(114, 122, 1.15);
            if (!rev) return s + rect(224, 40, 152, 104, '#f8fafc', SLATE, 2, 12, ' stroke-dasharray="6 4"') + same(300, 102, '?', RED, 36);
            return s + rect(224, 40, 152, 104, '#fff7ed', BROWN, 2.4, 12, ' class="found"') + same(300, 78, 'A', BROWN, 32) + lab(300, 106, 'mặt ván', 'plank', BROWN);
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
      mudBand: mudBand, sled: sled, fisher: fisher, crab: crab
    }
  };

  function mount(host, ctx) {
    var h = KL.ui.h;
    var mode = 0, cur = [0, 0];
    var done = [{}, {}], lock = [{}, {}], rev = [{}, {}];
    var msg = q('Chọn một câu rồi đoán trước khi xem kết quả.', 'Pick a case, then guess before seeing the result.');
    var taskIds = ['p8gd-t1', 'p8gd-t2'];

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
  KL.registerWidget('p8-mud-sled/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

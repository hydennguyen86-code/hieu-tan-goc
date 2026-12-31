/* Grade 8 Natural Science (Physics, extension) — Cane press:
 * pressure (p = F/S) on a narrow contact strip between two grooved counter-rotating rollers,
 * turning effect (moment of a force) of a wide handwheel or gear reduction, and multi-pass pressing.
 *
 * Sources consulted (verified 2026-12-31):
 * - FUT Minna (Gbabo 2002), three-roller grooved cane press extracting 72.53–83.9% juice:
 *   http://irepo.futminna.edu.ng:8080/jspui/bitstream/123456789/13273/1/4%20gbabo2002.pdf [trích]
 * - Journal of Agricultural Technology 2011 (Olaoye), small cane press extracting ~40–61%:
 *   http://ijat-aatsea.com/pdf/July_v7_n4_11/7%20IJAT2011_12_%20Olaoye_R.pdf [trích]
 * - IJEAST 2019, electric motor 1 450 rpm geared down to ~28 rpm at rollers, two passes yield more:
 *   https://www.ijeast.com/papers/306-311,Tesma404,IJEAST.pdf [trích]
 * - JMEST (Adewole), one roller pair cannot extract all juice; mills use multiple pairs:
 *   https://www.jmest.org/wp-content/uploads/JMESTN42350769.pdf [trích]
 * - Video VI (Báo và PTTH Thái Nguyên, verified 2026-12-31):
 *   https://www.youtube.com/watch?v=OZE6fSVSQxk [xem]
 * - Video EN (Green Planet Farm, transcript read 2026-12-31):
 *   https://www.youtube.com/watch?v=vqDfABJQOtc [xem]
 *
 * Note: Practice scenarios and numeric problem figures are clearly marked as supposed ("giả sử")
 * classroom examples; table C in p6 uses 55 N (below 100 N) so p6 numbers stay disjoint from p4 (60 N). */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var D = (function () {
    var LINE = '#334155', METAL = '#cbd5e1', METAL_DK = '#64748b',
      CANE = '#65a30d', CANE_DK = '#3f6212', BAGASSE = '#d6d3d1',
      JUICE = '#bef264', JUICE_DK = '#65a30d', BLUE = '#1d4ed8';
    function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
      return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
        (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
    }
    function path(d, stroke, sw, fill, extra) {
      return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || 'none') +
        '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
    }
    function circle(cx, cy, r, fill, stroke, sw, extra) {
      return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
        (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
    }
    function line(x1, y1, x2, y2, stroke, sw, extra) {
      return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 +
        '" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round"' + (extra || '') + '/>';
    }
    function roller(cx, cy, r, opts) {
      opts = opts || {};
      var out = circle(cx, cy, r, opts.fill || METAL, LINE, 2.2);
      if (!opts.smooth) {
        for (var i = 0; i < 8; i++) {
          var a = i * Math.PI / 4;
          out += line((cx + Math.cos(a) * (r - 5)).toFixed(1), (cy + Math.sin(a) * (r - 5)).toFixed(1),
            (cx + Math.cos(a) * r).toFixed(1), (cy + Math.sin(a) * r).toFixed(1), METAL_DK, 2);
        }
      }
      out += circle(cx, cy, 4.5, '#f8fafc', LINE, 1.8);
      return out;
    }
    function canePress(cx, cy, opts) {
      opts = opts || {};
      var r = opts.r || 20, gap = opts.gap !== undefined ? opts.gap : 6;
      var yTop = cy - r - gap / 2, yBot = cy + r + gap / 2, caneR = opts.caneR || 8, out = '';
      out += rect(cx - r - 8, yTop - 6, r * 2 + 16, yBot - yTop + 26, '#f1f5f9', '#94a3b8', 1.5, 6);
      out += rect(cx - r - 48, cy - caneR, 48, caneR * 2, CANE, CANE_DK, 1.8, 3);
      out += line(cx - r - 30, cy - caneR, cx - r - 30, cy + caneR, CANE_DK, 1.5);
      out += line(cx - r - 14, cy - caneR, cx - r - 14, cy + caneR, CANE_DK, 1.5);
      if (opts.showOut) {
        var outH = opts.wideOut ? Math.max(10, gap) : Math.max(3.5, Math.min(gap, 7));
        out += rect(cx + r, cy - outH / 2, 42, outH, BAGASSE, '#78716c', 1.5, 2);
      }
      out += roller(cx, yTop, r, { smooth: opts.smooth });
      out += roller(cx, yBot, r, { smooth: opts.smooth });
      if (opts.spinArrows) {
        out += path('M' + (cx - 10) + ',' + (yTop - r - 7) + ' A14,14 0 0 1 ' + (cx + 10) + ',' + (yTop - r - 7), BLUE, 2.5);
        out += path('M' + (cx + 6) + ',' + (yTop - r - 11) + ' L' + (cx + 11) + ',' + (yTop - r - 7) + ' L' + (cx + 6) + ',' + (yTop - r - 3), BLUE, 2.5);
        out += path('M' + (cx - 10) + ',' + (yBot + r + 7) + ' A14,14 0 0 0 ' + (cx + 10) + ',' + (yBot + r + 7), BLUE, 2.5);
        out += path('M' + (cx + 6) + ',' + (yBot + r + 3) + ' L' + (cx + 11) + ',' + (yBot + r + 7) + ' L' + (cx + 6) + ',' + (yBot + r + 11), BLUE, 2.5);
      }
      if (!opts.noCrank) {
        var cr = opts.crankR || 26;
        out += circle(cx + r + 20, yTop, cr, 'none', BLUE, 3.2);
        out += line(cx + r + 20, yTop - cr, cx + r + 20, yTop + cr, BLUE, 2);
        out += line(cx + r + 20 - cr, yTop, cx + r + 20 + cr, yTop, BLUE, 2);
        out += circle(cx + r + 20 + cr, yTop, 4, BLUE, LINE, 1.5);
      }
      var ty = yBot + r + 12;
      out += rect(cx - 34, ty, 68, 22, '#e2e8f0', LINE, 2, 4);
      if (opts.juiceLevel) {
        out += rect(cx - 31, ty + 20 - opts.juiceLevel, 62, opts.juiceLevel, JUICE, JUICE_DK, 1.2, 2);
        out += path('M' + cx + ',' + (cy + 4) + ' V' + (ty + 18 - opts.juiceLevel), JUICE_DK, opts.juiceLevel > 9 ? 3.5 : 2);
      }
      return out;
    }
    return { rect: rect, path: path, circle: circle, line: line, roller: roller, canePress: canePress };
  })();

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|N|Pa|vòng|lượt|lần|giọt|cây|tờ|câu|máy|%)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|N|Pa|rpm|passes?|drops?|stalks?|sheets?|cases?|presses?|%)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function opt(vi, en, fvi, fen, right) {
    var o = { text: q(vi, en), feedback: q(fvi, fen) };
    if (right) o.correct = true;
    return o;
  }

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    METAL = '#cbd5e1', CANE = '#65a30d', CANE_DK = '#3f6212',
    JUICE = '#bef264', JUICE_DK = '#65a30d', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706';

  /* ---------- Figures (every SVG verified under Rule 91) ---------- */
  var FIG_HOOK = {
    svg: S.card(
      D.canePress(178, 76, { r: 22, gap: 5, crankR: 32, spinArrows: true, showOut: true, juiceLevel: 14 }) +
      S.t(350, 56, '?', '?', { size: 34, weight: 800, fill: RED }) +
      S.t(200, 198, 'Sao hai trục ép ra nước?', 'How do two rollers squeeze it?', { size: 22, weight: 700, fill: INK }), 246),
    alt: q('Xe ép mía quay tay có hai trục tròn có rãnh quay ngược chiều kéo cây mía tròn vào khe hẹp, bã dẹt ra phải và nước chảy xuống khay kèm dấu hỏi.',
      'A hand-crank cane press with two grooved counter-rotating rollers pulling a round stalk into a narrow gap, flat bagasse exiting right and juice dripping to a tray, with a question mark.')
  };

  var FIG_CELLS = {
    svg: S.card(
      D.rect(34, 24, 146, 118, '#f0fdf4', CANE_DK, 2, 10) +
      [0, 1, 2].map(function (r) {
        return [0, 1, 2, 3].map(function (c) {
          return D.rect(48 + c * 30, 38 + r * 30, 24, 24, JUICE, CANE_DK, 1.5, 4);
        }).join('');
      }).join('') +
      S.arrow(188, 82, 224, 82, RED, 4) +
      D.rect(232, 34, 134, 98, '#fefce8', AMBER, 2, 10) +
      D.path('M250,62 L274,78 L256,94 M298,54 L318,74 L302,102 M334,64 L350,86', CANE_DK, 2.2) +
      D.circle(282, 108, 6, JUICE, JUICE_DK, 1.5) + D.circle(324, 110, 6, JUICE, JUICE_DK, 1.5) +
      S.t(200, 184, 'Phá vỡ ô nhỏ chứa nước', 'Burst tiny juice cells', { size: 22, weight: 700, fill: INK }), 232),
    alt: q('Bên trái là các ô nhỏ chứa nước giữa sợi mía cứng; mũi tên chỉ sang bên phải nơi các ô bị ép vỡ để nước chảy ra.',
      'Left shows tiny juice cells packed between tough cane fibres; an arrow points right to burst cells releasing juice.')
  };

  var FIG_STRIP = {
    svg: S.card(
      D.rect(20, 22, 168, 128, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.rect(212, 22, 168, 128, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.rect(42, 84, 124, 22, CANE, CANE_DK, 2, 5) +
      D.rect(42, 68, 124, 16, '#fed7aa', AMBER, 2, 4) +
      S.arrow(104, 34, 104, 62, BLUE, 4) +
      D.rect(234, 84, 124, 22, CANE, CANE_DK, 2, 5) +
      D.roller(296, 62, 20, {}) +
      D.rect(290, 82, 12, 5, RED, null, 0, 1) +
      S.t(104, 184, 'S rộng → p nhỏ', 'Wide S → low p', { size: 22, weight: 700, fill: INK }) +
      S.t(296, 184, 'S hẹp → p lớn', 'Narrow S → high p', { size: 22, weight: 700, fill: INK }), 232),
    alt: q('So sánh hai cách ép cây mía: bên trái diện tích chạm rộng nên áp suất nhỏ, bên phải trục tròn chạm dải rất hẹp nên áp suất lớn.',
      'Comparison of pressing cane: wide contact gives low pressure on the left, while a round roller touching a narrow strip gives high pressure on the right.')
  };

  var FIG_ROLLERS = {
    svg: S.card(
      D.canePress(195, 78, { r: 22, gap: 5, spinArrows: true, noCrank: true, showOut: true, juiceLevel: 10 }) +
      S.t(200, 194, 'Rãnh bám · Quay ngược chiều', 'Grooves grip · Opposite spin', { size: 22, weight: 700, fill: INK }), 242),
    alt: q('Hai trục có rãnh quay ngược chiều nhau cùng kéo cây mía tròn từ trái sang phải qua khe hẹp.',
      'Two grooved rollers spinning in opposite directions pull a round cane stalk left to right through a narrow gap.')
  };

  var FIG_CRANK = {
    svg: S.card(
      D.circle(130, 86, 52, 'none', BLUE, 3.5) +
      D.roller(130, 86, 14, {}) +
      D.line(130, 86, 182, 86, BLUE, 3) +
      D.circle(182, 86, 5, BLUE, LINE, 1.5) +
      S.arrow(182, 34, 182, 74, GREEN, 3.5) +
      S.arrow(212, 86, 250, 86, LINE, 3) +
      D.rect(260, 44, 118, 84, '#f8fafc', LINE, 2, 8) +
      D.circle(292, 86, 14, '#fef3c7', AMBER, 2) +
      D.circle(340, 86, 26, METAL, LINE, 2) +
      S.t(200, 186, 'Tay quay lớn · Bánh răng', 'Wide crank · Gears', { size: 22, weight: 700, fill: INK }), 234),
    alt: q('Bên trái là tay quay lớn gắn trục nhỏ giúp lực nhẹ ở vành tạo lực lớn ở mép trục; bên phải là cặp bánh răng hạ tốc độ tăng lực.',
      'Left shows a wide handwheel on a small roller boosting rim pull; right shows gears trading speed for stronger roller pull.')
  };

  var FIG_PASSES = {
    svg: S.card(
      D.rect(28, 30, 152, 118, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.rect(220, 30, 152, 118, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.rect(68, 62, 72, 72, '#f1f5f9', LINE, 2, 6) +
      D.rect(71, 78, 66, 54, JUICE, JUICE_DK, 1.5, 3) +
      D.rect(260, 62, 72, 72, '#f1f5f9', LINE, 2, 6) +
      D.rect(263, 112, 66, 20, JUICE, JUICE_DK, 1.5, 3) +
      S.t(104, 184, 'Lượt 1: nhiều', 'Pass 1: most', { size: 22, weight: 700, fill: INK }) +
      S.t(296, 184, 'Lượt 2: ít hơn', 'Pass 2: less', { size: 22, weight: 700, fill: INK }), 232),
    alt: q('Hai cốc hứng nước mía: lượt ép 1 lấy phần lớn nước, gập bã ép lượt 2 chỉ lấy thêm được ít hơn.',
      'Two cups catching juice: pass 1 collects most of the juice, while folding and pressing on pass 2 adds less.')
  };

  var FIG_SUMMARY = {
    svg: S.card(
      D.canePress(178, 76, { r: 21, gap: 5, crankR: 32, spinArrows: true, showOut: true, juiceLevel: 14 }) +
      S.t(200, 194, 'Dải hẹp · Tay quay lớn', 'Narrow strip · Wide crank', { size: 22, weight: 700, fill: INK }), 242),
    alt: q('Tóm tắt máy ép mía: hai trục có rãnh tạo dải chạm hẹp cho áp suất lớn và tay quay lớn tăng lực kéo.',
      'Summary of a cane press: grooved rollers give a narrow high-pressure strip and a wide crank boosts pulling force.')
  };

  /* Question figures */
  var FIG_C1 = {
    svg: S.card(
      D.rect(14, 16, 174, 138, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.rect(212, 16, 174, 138, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.rect(28, 76, 146, 24, CANE, CANE_DK, 2, 4) +
      D.rect(48, 56, 106, 20, '#fed7aa', AMBER, 2, 9) +
      D.rect(48, 100, 106, 20, '#fed7aa', AMBER, 2, 9) +
      D.rect(256, 76, 86, 24, CANE, CANE_DK, 2, 4) +
      D.path('M270,44 H328 V60 L318,76 L308,60 L299,76 L290,60 L280,76 L270,60 Z', LINE, 2, '#ffffff') +
      D.path('M270,132 H328 V116 L318,100 L308,116 L299,100 L290,116 L280,100 L270,116 Z', LINE, 2, '#ffffff') +
      S.t(362, 50, '?', '?', { size: 32, weight: 800, fill: RED }) +
      S.t(101, 188, 'Tay bóp', 'Hand squeeze', { size: 22, weight: 700, fill: INK }) +
      S.t(299, 188, 'Răng nhai', 'Teeth chewing', { size: 22, weight: 700, fill: INK }), 236),
    alt: q('Bên trái bàn tay ôm rộng quanh khúc mía; bên phải răng cắn vào khúc mía ở vài điểm nhỏ, kèm dấu hỏi.',
      'Left: a hand wraps widely around a cane piece; right: teeth bite the cane at a few small points, with a question mark.')
  };

  var FIG_C2 = {
    svg: S.card(
      D.canePress(178, 76, { r: 22, gap: 6, caneR: 13, crankR: 30, showOut: false }) +
      S.t(350, 56, '?', '?', { size: 34, weight: 800, fill: RED }) +
      S.t(200, 194, 'Mía dày kẹt giữa hai trục', 'Thick cane jams rollers', { size: 22, weight: 700, fill: INK }), 242),
    alt: q('Cây mía quá dày bị kẹt giữa hai trục máy ép quay tay đứng yên, không vẽ tay người, kèm dấu hỏi cách xử lí an toàn.',
      'A too-thick cane stalk jammed between stopped hand-crank rollers, no hands drawn, with a question mark on what to do safely.')
  };

  var FIG_P1 = {
    svg: S.card(
      D.rect(16, 22, 174, 134, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.rect(210, 22, 174, 134, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.canePress(98, 78, { r: 16, gap: 5, noCrank: true, showOut: true }) +
      D.rect(240, 48, 114, 82, '#f1f5f9', LINE, 2, 8) +
      S.t(297, 98, '?', '?', { size: 36, weight: 800, fill: RED }) +
      S.t(200, 190, 'Việc nào cũng chạm dải hẹp?', 'Which also uses a narrow edge?', { size: 22, weight: 700, fill: INK }), 238),
    alt: q('Bên trái là hai trục ép mía chạm dải hẹp; bên phải là ô dấu hỏi về đồ vật đời sống dùng cùng cách tăng áp suất.',
      'Left shows cane press rollers meeting on a narrow strip; right is a question box asking which everyday tool works the same way.')
  };

  var FIG_P2 = {
    svg: S.card(
      D.rect(16, 20, 174, 136, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.rect(210, 20, 174, 136, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.circle(103, 88, 22, 'none', BLUE, 3) + D.roller(103, 88, 10, {}) +
      D.circle(297, 88, 46, 'none', BLUE, 3) + D.roller(297, 88, 10, {}) +
      S.t(156, 48, '?', '?', { size: 30, weight: 800, fill: RED }) +
      S.t(103, 190, 'Tay quay ngắn?', 'Short crank?', { size: 22, weight: 700, fill: INK }) +
      S.t(297, 190, 'Tay quay dài?', 'Long crank?', { size: 22, weight: 700, fill: INK }), 238),
    alt: q('So sánh hai tay quay cùng trục ép: bên trái vòng quay ngắn, bên phải vòng quay dài, kèm dấu hỏi về câu nói của bạn Đức.',
      'Comparison of a short crank and a long crank on the same roller axle, with a question mark about Duc’s claim.')
  };

  var FIG_P3 = {
    svg: S.card(
      D.rect(16, 20, 174, 136, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.rect(210, 20, 174, 136, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.circle(103, 88, 54, 'none', BLUE, 3) + D.roller(103, 88, 14, {}) +
      D.circle(297, 88, 54, 'none', BLUE, 3) + D.roller(297, 88, 28, {}) +
      S.t(364, 48, '?', '?', { size: 30, weight: 800, fill: RED }) +
      S.t(103, 190, 'Trục cũ', 'Old roller', { size: 22, weight: 700, fill: INK }) +
      S.t(297, 190, 'To gấp đôi', 'Twice as wide', { size: 22, weight: 700, fill: INK }), 238),
    alt: q('Hai vành tay quay bằng nhau: bên trái gắn trục nhỏ, bên phải gắn trục to gấp đôi, kèm dấu hỏi.',
      'Two equal crank circles: the left has a small roller, the right a roller twice as wide, with a question mark.')
  };

  var FIG_P4 = {
    svg: S.card(
      D.circle(116, 94, 52, 'none', BLUE, 3.5) +
      D.roller(116, 94, 15, {}) +
      D.line(116, 94, 168, 94, BLUE, 3) +
      D.circle(168, 94, 5, BLUE, LINE, 1.5) +
      S.arrow(168, 40, 168, 82, GREEN, 4) +
      S.t(294, 62, '60 N · 40 cm', '60 N · 40 cm', { size: 22, weight: 700, fill: INK }) +
      S.t(294, 120, '5 cm · ? N', '5 cm · ? N', { size: 22, weight: 800, fill: RED }) +
      S.t(200, 196, 'Lực ở mép trục?', 'Force at rim?', { size: 22, weight: 700, fill: INK }), 244),
    alt: q('Sơ đồ tay quay bán kính 40 cm có lực đẩy vuông góc 60 N và trục ép bán kính 5 cm kèm dấu hỏi lực ở mép trục.',
      'Diagram of a 40 cm crank pushed perpendicularly with 60 N turning a 5 cm radius roller, asking the force at the roller rim.')
  };

  var FIG_P5 = {
    svg: S.card(
      [1, 2, 3, 4, 5].map(function (n, i) {
        var x = 16 + i * 76;
        return D.rect(x, 42, 58, 66, '#f8fafc', LINE, 2, 10) +
          S.t(x + 29, 84, String(n), String(n), { size: 26, weight: 800, fill: BLUE }) +
          (i < 4 ? S.arrow(x + 60, 75, x + 74, 75, LINE, 3) : '');
      }).join(''), 146),
    alt: q('Năm ô số trống đánh số từ 1 đến 5 nối nhau bằng mũi tên để xếp thứ tự năm việc ép nước mía.',
      'Five empty boxes numbered 1 to 5 joined by arrows for ordering five cane-pressing steps.')
  };

  var FIG_P6 = {
    svg: S.card(
      D.rect(14, 14, 372, 58, '#e2e8f0', LINE, 1.5, 6) +
      S.t(58, 38, 'Máy', 'Press', { size: 22, weight: 800, fill: INK }) +
      S.t(176, 38, 'Nước (%)', 'Juice (%)', { size: 22, weight: 800, fill: INK }) +
      S.t(314, 38, 'Lực (N)', 'Force (N)', { size: 22, weight: 800, fill: INK }) +
      [['A', '78', '190'], ['B', '72', '70'], ['C', '41', '55'], ['D', '45', '180']].map(function (r, i) {
        var y = 78 + i * 40;
        return '<rect class="trow" data-press="' + r[0] + '" data-pct="' + r[1] + '" data-force="' + r[2] +
          '" x="14" y="' + y + '" width="372" height="36" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>' +
          S.t(58, y + 25, r[0], r[0], { size: 22, weight: 800, fill: INK }) +
          S.t(166, y + 25, r[1], r[1], { size: 22, weight: 700, fill: INK }) +
          S.t(312, y + 25, r[2], r[2], { size: 22, weight: 700, fill: INK });
      }).join('') +
      S.t(200, 266, 'Chọn máy nào?', 'Which press?', { size: 22, weight: 800, fill: RED }), 310),
    alt: q('Bảng bốn máy ép giả sử A, B, C, D gồm phần nước lấy được theo phần trăm và lực đẩy tay cần theo niutơn, hỏi chọn máy nào.',
      'Table of four supposed presses A, B, C, D listing juice percentage extracted and hand force in newtons, asking which press to choose.')
  };

  var FIG_A1 = {
    svg: S.card(
      D.canePress(178, 76, { r: 21, gap: 14, wideOut: true, crankR: 30, showOut: true, juiceLevel: 4 }) +
      S.t(350, 56, '?', '?', { size: 34, weight: 800, fill: RED }) +
      S.t(200, 194, 'Bã dày ướt · Tay quay nhẹ', 'Thick wet bagasse · Light crank', { size: 22, weight: 700, fill: INK }), 242),
    alt: q('Máy ép mía cho bã ra còn dày và ướt, ít nước chảy xuống khay và tay quay nhẹ hẳn, kèm dấu hỏi nguyên nhân.',
      'A cane press outputting thick wet bagasse with little juice while the crank feels unusually light, with a question mark.')
  };

  var FIG_A2 = {
    svg: S.card(
      D.rect(16, 20, 174, 134, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.rect(210, 20, 174, 134, '#f8fafc', '#cbd5e1', 1.5, 10) +
      D.rect(42, 76, 122, 22, CANE, CANE_DK, 2, 4) +
      D.rect(236, 70, 122, 11, CANE, CANE_DK, 1.8, 3) +
      D.rect(236, 87, 122, 11, CANE, CANE_DK, 1.8, 3) +
      S.t(103, 52, '?', '?', { size: 30, weight: 800, fill: RED }) +
      S.t(297, 52, '?', '?', { size: 30, weight: 800, fill: RED }) +
      S.t(103, 188, 'Nguyên cây', 'Whole stalk', { size: 22, weight: 700, fill: INK }) +
      S.t(297, 188, 'Chẻ đôi', 'Split in half', { size: 22, weight: 700, fill: INK }), 236),
    alt: q('Hai khung thử nghiệm đặt cạnh nhau: bên trái mía nguyên cây, bên phải mía chẻ đôi kèm dấu hỏi cách thử công bằng.',
      'Two side-by-side test frames: whole cane on the left, split cane on the right, with question marks on how to run a fair test.')
  };

  var FIG_A3 = {
    svg: S.card(
      D.rect(18, 18, 364, 144, '#f8fafc', LINE, 2, 10) +
      D.rect(42, 44, 130, 88, '#e2e8f0', LINE, 2, 8) +
      D.rect(228, 44, 130, 88, '#e2e8f0', LINE, 2, 8) +
      S.t(107, 98, '?', '?', { size: 34, weight: 800, fill: INK }) +
      S.t(293, 98, '?', '?', { size: 34, weight: 800, fill: INK }) +
      S.t(200, 192, 'Ép trục hay xay sinh tố?', 'Rollers or blender?', { size: 22, weight: 700, fill: INK }), 240),
    alt: q('Hình trung lập hai khung dấu hỏi so sánh việc ép mía bằng trục lăn với việc bỏ mía vào máy xay sinh tố.',
      'Neutral figure with two question boxes comparing pressing cane with rollers against blending it in a blender.')
  };

  /* ---------- Lesson registration ---------- */
  KL.registerLesson({
    id: 'p8-cane-press',
    version: 1,
    subject: 'phys',
    grade: 8,
    minutes: 30,
    title: q('Ép nước mía: tay bóp không ra giọt nào, sao hai trục lăn vắt kiệt được?',
      'Cane press: hands cannot squeeze out a drop, so how do two rollers do it?'),
    summary: q('Mở rộng: Hai trục tròn dồn lực vào dải hẹp, tay quay lớn tăng lực kéo giúp vắt nước mía cứng.',
      'Extension: Two rollers focus force on a narrow strip and a big crank boosts pull to squeeze hard cane.'),
    terms: [
      q('áp lực', 'pressing force'),
      q('áp suất', 'pressure'),
      q('diện tích bị ép', 'area pressed'),
      q('lực', 'force'),
      q('tác dụng làm quay (moment lực)', 'turning effect (moment of a force)'),
      q('trục quay', 'axis of rotation'),
      q('đòn bẩy', 'lever')
    ],
    videos: [
      {
        kind: 'video', lang: 'vi', source: 'Báo và PTTH Thái Nguyên', verified: '2026-12-31',
        title: q('Ép mía nấu mật của người Tày', 'Tay families press cane for molasses (in Vietnamese)'),
        url: 'https://www.youtube.com/watch?v=OZE6fSVSQxk'
      },
      {
        kind: 'video', lang: 'en', source: 'Green Planet Farm', verified: '2026-12-31',
        title: q('Bên trong máy ép mía: trục, lò xo ép, chỗ bánh răng (tiếng Anh)', 'A cane juicer explained: rollers, pressing springs and gears'),
        url: 'https://www.youtube.com/watch?v=vqDfABJQOtc'
      }
    ],
    steps: {
      hook: {
        scenario: q('Trưa nắng, cô bán nước mía đút một cây mía cứng vào giữa hai trục sắt. Bã ra phía bên kia dẹt lép, nước chảy tràn xuống khay. Con thử nắm khúc mía bóp hết sức mà không ra giọt nào.',
          'On a sunny noon, a vendor feeds a hard sugarcane stalk between two steel rollers. Flat dry bagasse comes out the far side while juice pours into a tray. You squeeze a piece of cane as hard as you can, yet not a drop comes out.'),
        prompt: q('Theo con, điều gì giúp hai trục sắt vắt được nước từ cây mía cứng mà tay bóp không nổi?',
          'What do you think lets two steel rollers squeeze juice from hard cane when bare hands cannot?'),
        figure: FIG_HOOK,
        options: [
          opt('Vì trục sắt rất nặng nên chỉ cần đặt lên là tự đè vỡ cả cây mía.',
            'Because steel rollers are so heavy that their weight alone crushes the cane.',
            'Trục nặng không đủ; nhiều máy nhỏ vẫn ép tốt nhờ dồn lực lên dải rất hẹp và có tay quay lớn.',
            'Weight alone is not enough; small presses work by focusing force on a narrow strip with a wide crank.'),
          opt('Vì hai trục dồn lực lên dải chạm rất hẹp và tay quay lớn làm tăng lực ép.',
            'Two rollers focus force onto a tiny strip and a wide crank multiplies the squeeze.',
            'Diện tích bị ép rất nhỏ tạo áp suất lớn, kết hợp tay quay lớn giúp lực kéo ở mép trục mạnh hơn nhiều.',
            'A tiny contact area creates high pressure, and a wide crank multiplies the force at the roller rim.', true),
          opt('Vì trục sắt quay thật nhanh làm nóng chảy phần sợi cứng bên ngoài cây mía.',
            'Because the rollers spin so fast that they melt the hard outer cane fibres.',
            'Trục ép mía quay khá chậm; nước ra nhờ áp suất lớn làm vỡ các ô chứa nước chứ không phải do nóng chảy.',
            'Cane rollers actually turn slowly; juice comes from high pressure bursting cells, not melting.'),
          opt('Vì nước mía tự chảy ra ngay khi cây mía chạm vào mặt sắt mát lạnh.',
            'Because juice flows out on its own the moment cane touches cool steel.',
            'Chạm vào sắt không làm vỡ ô nước trong mía; cần áp suất đủ lớn để nén dẹt thân mía.',
            'Touching steel does not burst cane cells; high pressure is needed to flatten the stalk.')
        ],
        answer: 1,
        reveal: q('Nước mía nằm trong vô số ô rất nhỏ giữa các sợi cứng. Bàn tay ôm cả khúc mía nên lực trải rộng, áp suất quá nhỏ. Hai trục tròn chỉ chạm mía theo một dải hẹp nên áp suất tăng vọt, lại thêm tay quay lớn giúp lực kéo mạnh hơn nhiều.',
          'Sugarcane juice sits inside tiny cells between tough fibres. Your hand wraps the whole stalk, spreading force out so pressure stays low. Two round rollers meet the cane along a narrow strip to raise pressure sharply, and a wide crank boosts pulling force.')
      },
      explore: {
        intro: q('Con thử hai trò chơi bên dưới. Trò thứ nhất là các tình huống giả sử đổi một chi tiết trên xe ép mía mẫu; trò thứ hai đọc dấu hiệu trên máy thật. Con đoán trước rồi xem kết quả.',
          'Try the two games below. The first uses supposed changes on a sample cane press; the second reads clues on a real machine. Guess first, then see the result.'),
        widget: 'p8-cane-press/lab',
        tasks: [
          {
            id: 'p8mi-t1', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Nước ra nhiều hơn hay ít hơn?".',
              'Get 4 cases right on the first try in "Does more or less juice come out?".')
          },
          {
            id: 'p8mi-t2', auto: true,
            text: q('Đoán đúng ngay lần đầu ở 4 câu trong trò "Dấu này nói gì?".',
              'Get 4 cases right on the first try in "What does this clue say?".')
          },
          {
            id: 'p8mi-t3', auto: false,
            text: q('Vẽ vào vở hai trục ép đặt trên dưới, khe hẹp hơn thân mía và mũi tên chỉ hai trục quay ngược chiều nhau.',
              'Sketch in your notebook two stacked rollers with a gap narrower than the cane and opposite spin arrows.')
          }
        ]
      },
      why: {
        blocks: [
          {
            type: 'chain',
            items: [
              {
                svg: FIG_CELLS.svg, alt: FIG_CELLS.alt,
                text: q('Nước mía nằm trong các ô nhỏ giữa sợi cứng; cần áp suất lớn để phá vỡ các ô ấy.',
                  'Juice sits in tiny cells between tough fibres; high pressure bursts those cells.')
              },
              {
                svg: FIG_STRIP.svg, alt: FIG_STRIP.alt,
                text: q('Áp suất p = F : S. Hai trục tròn chạm dải rất hẹp nên áp suất tăng vọt.',
                  'Pressure is p = F / S. Two rollers touch a narrow strip, raising pressure sharply.')
              },
              {
                svg: FIG_ROLLERS.svg, alt: FIG_ROLLERS.alt,
                text: q('Khe hẹp hơn thân mía ép mía dẹt lại; rãnh giúp bám, hai trục quay ngược chiều kéo mía tới.',
                  'A narrow gap flattens cane; grooves grip while opposite spins pull the stalk forward.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            title: q('Hiểu nhầm hay gặp', 'Common myth'),
            text: q('Nhiều bạn tưởng trục ép khoẻ chỉ vì làm bằng sắt nặng. Thực ra mấu chốt là dải chạm rất hẹp tạo áp suất lớn.',
              'Many think rollers crush cane just because steel is heavy. The real key is the narrow strip creating high pressure.')
          },
          {
            type: 'check',
            question: {
              id: 'p8mi-c1', type: 'mcq', kind: 'explain',
              prompt: q('Giả sử con bóp hết sức một khúc mía đã róc vỏ mà không ra nước. Cũng khúc ấy, cắn nhai một miếng thì nước ứa ra ngay. Vì sao?', 'Suppose you squeeze a peeled piece of cane as hard as you can and get no juice. Bite and chew that same piece, and juice flows at once. Why?'),
              figure: FIG_C1,
              options: [
                opt('Vì nước bọt làm mềm các sợi mía nên nước bên trong tự chảy ra', 'Saliva softens the cane fibres, so the juice inside simply runs out',
                  'Ngâm khúc mía vào nước thì nước mía có ứa ra ngay như khi nhai không?', 'Would soaking the cane in water make juice flow at once, as chewing does?'),
                opt('Vì răng ép lên chỗ rất nhỏ nên áp suất đủ lớn để làm vỡ ô nước', 'Teeth press on very small spots, so the pressure is high enough to burst the cells',
                  'Lòng bàn tay trải lực ra rộng, còn mặt răng dồn lực vào vài chỗ nhỏ.', 'A palm spreads the force widely, while teeth focus it on a few small spots.', true),
                opt('Vì trong miệng ấm hơn nên nước mía nở ra rồi trào khỏi khúc mía', 'The mouth is warmer, so the juice expands and spills out of the piece',
                  'Cầm khúc mía ngoài trời nắng nóng thì nước có tự trào ra không?', 'Does juice spill out by itself when you hold cane in hot sunshine?'),
                opt('Vì tay chỉ ép được lớp ngoài, còn nước nằm hết ở chính giữa khúc', 'A hand only presses the outer layer, and all the juice sits in the very middle',
                  'Các ô nước nằm khắp thân mía hay chỉ có ở giữa?', 'Are the juice cells spread through the stalk or only in the middle?')
              ],
              explain: q('Áp suất $p = F : S$. Bàn tay ôm cả khúc nên $S$ lớn, áp suất nhỏ. Mặt răng chạm chỗ rất nhỏ nên áp suất lớn, làm vỡ các ô chứa nước.', 'Pressure is $p = F / S$. A hand wraps the whole piece, so $S$ is large and pressure is low. Teeth touch tiny spots, so pressure is high and bursts the juice cells.')
            }
          },
          {
            type: 'chain',
            items: [
              {
                svg: FIG_CRANK.svg, alt: FIG_CRANK.alt,
                text: q('Tay quay lớn tăng lực kéo nhưng tay đi xa hơn; máy điện hạ 1 450 xuống khoảng 28 vòng/phút.',
                  'A wide crank boosts pull for longer hand travel; electric presses gear 1 450 down to ~28 rpm.')
              },
              {
                svg: FIG_PASSES.svg, alt: FIG_PASSES.alt,
                text: q('Máy nhỏ lấy 40–61 %, máy ba trục 72,5–83,9 %; gập bã ép lại có thêm nước nhưng ít hơn.',
                  'Small presses get 40–61 %, three-roller mills 72.5–83.9 %; refolding adds less than pass one.')
              }
            ]
          },
          {
            type: 'callout', kind: 'myth',
            title: q('Hiểu nhầm hay gặp', 'Common myth'),
            text: q('Có bạn nghĩ quay càng nhanh càng ép kiệt và ép lần hai được nhiều bằng lần đầu. Thực ra trục chậm cho lực kéo lớn, còn lượt sau ít nước hơn.',
              'Some think faster spin squeezes drier and pass two equals pass one. Slower rollers give stronger pull, and pass two yields less.')
          },
          {
            type: 'callout', kind: 'warning',
            title: q('Lưu ý an toàn', 'Safety note'),
            text: q('Không đưa tay, tóc, dây áo lại gần trục ép kể cả khi máy đứng yên; chỉ người lớn vận hành; máy điện phải rút phích trước khi lau.',
              'Keep hands, hair and drawstrings away from rollers even when stopped; only adults operate; unplug electric presses before cleaning.')
          },
          {
            type: 'check',
            question: {
              id: 'p8mi-c2', type: 'mcq', kind: 'real-world',
              prompt: q('Giả sử cô bán hàng đang quay máy ép thì cây mía dày quá làm trục đứng lại. Cô nên làm cách nào vừa an toàn vừa ép tiếp được?',
                'Suppose a juice seller’s hand-crank press stalls because the cane stalk is too thick. What can the seller do that is safe and lets the pressing go on?'),
              figure: FIG_C2,
              options: [
                opt('Quay ngược tay quay cho mía lùi ra, chẻ cây mía nhỏ lại rồi mới ép tiếp.',
                  'Turn the crank backwards to back the cane out, split it thinner, then press again.',
                  'Lùi mía ra khỏi khe mà không đưa tay vào gần trục, rồi chẻ nhỏ để vừa khe ép là vừa an toàn vừa nhẹ tay.',
                  'Backing the stalk out keeps hands away from the rollers, and splitting it thinner lets it pass safely.', true),
                opt('Đưa tay sát khe trục ấn mạnh đầu cây mía cho chui lọt vào giữa hai trục.',
                  'Push the stalk right next to the roller gap with your hand to force it through.',
                  'Đưa tay sát khe trục cực kì nguy hiểm vì trục có thể bất ngờ xoay kẹp dập ngón tay.',
                  'Putting hands near the roller gap is very dangerous because the rollers can suddenly grab fingers.'),
                opt('Gọi thêm người cùng đu lên tay quay giật mạnh để nghiền nát cây mía kẹt.',
                  'Have a second person yank the crank hard together to crush the jammed stalk.',
                  'Giật quá sức dễ làm gãy tay quay, bật ngược gây thương tích hoặc hỏng trục máy.',
                  'Yanking too hard can snap the crank, kick back painfully or damage the press.'),
                opt('Đổ thật nhiều nước lạnh lên mặt hai trục cho trơn rồi quay tiếp thật nhanh.',
                  'Pour plenty of cold water onto the rollers to make them slippery and spin fast.',
                  'Làm trơn mặt trục khiến trục càng không bám được vỏ mía để kéo qua khe.',
                  'Making the rollers slippery only makes them lose grip on the cane rind.')
              ],
              explain: q('Khi mía dày gây kẹt, quay ngược tay quay cho mía lùi ra ngoài, chẻ nhỏ bớt rồi ép lại vừa giữ tay xa trục vừa giảm lực cản.',
                'When thick cane jams, reverse the crank to free the stalk, split it thinner and re-feed to stay safe and lower resistance.')
            }
          }
        ]
      },
      summary: {
        figure: FIG_SUMMARY,
        keyPoints: [
          {
            svg: FIG_STRIP.svg, alt: FIG_STRIP.alt,
            text: q('Hai trục tròn chạm mía theo dải hẹp nên áp suất rất lớn.',
              'Two round rollers touch cane on a narrow strip for high pressure.')
          },
          {
            svg: FIG_ROLLERS.svg, alt: FIG_ROLLERS.alt,
            text: q('Trục có rãnh bám vỏ mía, quay ngược chiều để kéo mía qua khe.',
              'Grooved rollers grip the rind and spin opposite ways to pull cane.')
          },
          {
            svg: FIG_CRANK.svg, alt: FIG_CRANK.alt,
            text: q('Tay quay lớn hoặc bánh răng đổi quãng dài lấy lực kéo mạnh.',
              'A wide crank or gears trade longer travel for stronger pull.')
          },
          {
            svg: FIG_PASSES.svg, alt: FIG_PASSES.alt,
            text: q('Ép lại lấy thêm nước ít hơn lượt đầu, không kiệt hẳn.',
              'A second pass adds less than pass one; never 100 % dry.')
          }
        ],
        links: [
          { lesson: 'p8-pressure', note: q('Xem lại p = F : S và cách giảm diện tích bị ép để tăng áp suất.', 'Review p = F / S and shrinking contact area to raise pressure.') },
          { lesson: 'p8-lever', note: q('Xem lại tác dụng làm quay của lực khi đặt tay xa trục quay.', 'Review turning effect when force acts far from the axle.') }
        ]
      },
      practice: {
        questions: [
          {
            id: 'p8mi-p1', type: 'mcq', kind: 'connect',
            prompt: q('Nối với bài Áp suất: đồ vật nào sau đây cũng dùng cách "cùng một lực, thu hẹp chỗ chạm để tăng áp suất" giống hai trục ép mía?',
              'Link to Pressure: which item below also uses "same force, narrower contact to raise pressure" like cane-press rollers?'),
            figure: FIG_P1,
            options: [
              opt('Tấm nệm dày êm trải trên giường để nằm ngủ đỡ đau lưng.',
                'A thick soft mattress on a bed to cushion your back.',
                'Nệm trải rộng lực ra cả lưng để giảm áp suất, ngược với cách làm tăng áp suất của trục ép.',
                'A mattress spreads force over your whole back to lower pressure—the opposite of cane rollers.'),
              opt('Chiếc bè tre ghép bản rộng giúp người đứng trên bùn lầy không bị lún.',
                'A wide bamboo raft that keeps someone standing on mud from sinking.',
                'Bè bản rộng làm tăng diện tích bị ép S để giảm áp suất, trái ngược với dải chạm hẹp.',
                'A wide raft increases area S to lower pressure, the opposite of a narrow contact strip.'),
              opt('Lưỡi dao phay mài sắc mảnh dùng để băm nhỏ nhân bánh trên thớt.',
                'A thin sharpened cleaver blade used to mince filling on a board.',
                'Lưỡi dao rất mảnh làm diện tích bị ép S cực nhỏ nên cùng lực tay vẫn tạo áp suất lớn để cắt.',
                'A thin sharp edge shrinks area S so the same hand push creates high pressure to cut.', true),
              opt('Đế giày đi tuyết bản to giúp bước đi trên lớp tuyết xốp đỡ thụt chân.',
                'Wide snowshoe soles that keep feet from sinking into soft snow.',
                'Đế bản to tăng diện tích chạm tuyết để giảm áp suất, không phải thu hẹp chỗ chạm.',
                'Wide soles increase contact area to reduce pressure rather than narrowing it.')
            ],
            explain: q('Lưỡi dao phay sắc mảnh thu hẹp diện tích bị ép S để tăng áp suất giống dải chạm hẹp của hai trục ép mía; ba vật kia đều tăng S để giảm áp suất.',
              'A sharp cleaver narrows contact area S to boost pressure just like cane rollers; the other three widen S to lower pressure.')
          },
          {
            id: 'p8mi-p2', type: 'mcq', kind: 'find-error',
            prompt: q('Giả sử bạn Đức nói: "Làm tay quay máy ép mía ngắn thôi cho đỡ tốn sức, vì tay chỉ cần đi vòng tròn nhỏ hơn." Đức nhầm ở chỗ nào?',
              'Suppose Duc says: "Make the cane-press crank short to save effort, because your hand moves in a smaller circle." Where is Duc wrong?'),
            figure: FIG_P2,
            options: [
              opt('Đức nhầm vì tay quay ngắn không thể gắn chặt vào trục sắt tròn.',
                'Duc is wrong because a short crank cannot bolt onto a round steel axle.',
                'Tay quay ngắn vẫn gắn vào trục bình thường; điều thay đổi là lực tay cần đẩy để làm trục quay.',
                'A short crank bolts on fine; what changes is the pushing force needed to turn the roller.'),
              opt('Đức nhầm vì tay quay càng ngắn thì vòng quay của trục càng rộng hơn.',
                'Duc is wrong because a shorter crank makes the roller circle grow wider.',
                'Kích thước trục ép giữ nguyên; tay quay ngắn chỉ làm cánh tay đòn của lực đẩy ngắn lại.',
                'Roller size stays fixed; a short crank simply shortens the lever arm of your push.'),
              opt('Đức nhầm vì tay quay ngắn làm nước mía đổi vị chua hơn khi chảy ra.',
                'Duc is wrong because a short crank makes the squeezed juice taste sour.',
                'Chiều dài tay quay không đổi tính chất nước mía; nó chỉ ảnh hưởng đến lực đẩy và quãng đi của tay.',
                'Crank length never changes juice taste; it only changes hand force and travel distance.'),
              opt('Đức nhầm vì tay quay ngắn đặt lực gần trục nên tay đẩy nặng hơn.',
                'Wrong: a short crank puts force near the axle, making it harder.',
                'Tay đi vòng ngắn hơn thật nhưng cánh tay đòn nhỏ đi nên muốn tạo cùng tác dụng làm quay phải đẩy nặng tay hơn.',
                'The circle is smaller, yet the shorter lever arm forces your hand to push much harder for the same turn.', true)
            ],
            explain: q('Tay quay ngắn giúp tay đi quãng ngắn hơn nhưng cánh tay đòn ngắn đi nên tay phải đẩy mạnh hơn nhiều mới tạo đủ lực ép ở trục.',
              'A short crank gives a shorter hand path, yet its short lever arm forces a much heavier push to turn the rollers.')
          },
          {
            id: 'p8mi-p3', type: 'mcq', kind: 'what-if',
            prompt: q('Giả sử thay hai trục ép bằng hai trục to gấp đôi, tay quay giữ nguyên và tay vẫn đẩy như cũ. Lực kéo mía ở mép trục thay đổi ra sao?', 'Suppose both rollers are swapped for ones twice as wide, with the same crank and the same push. How does the pull on the cane at the roller’s edge change?'),
              figure: FIG_P3,
            options: [
                opt('Mạnh gấp đôi, vì trục to hơn thì lúc nào cũng kéo khoẻ hơn', 'Twice as strong, because a wider roller always pulls harder',
                  'Mép trục giờ xa tâm quay hơn; cùng tác dụng làm quay thì lực ở đó tăng hay giảm?', 'The edge is now further from the axle; with the same turning effect, does the force there rise or fall?'),
                opt('Yếu đi, nhưng mỗi vòng quay kéo được đoạn mía dài hơn trước', 'Weaker, but each full turn pulls a longer length of cane than before',
                  'Được lợi về quãng đường thì thiệt về lực: mép trục đi xa hơn nhưng kéo yếu hơn.', 'A gain in distance costs force: the edge travels further but pulls less strongly.', true),
                opt('Không đổi, vì tay vẫn đẩy như cũ và tay quay vẫn dài như trước', 'Unchanged, because the push and the crank length are the same as before',
                  'Lực ở mép trục còn phụ thuộc vào kích thước nào nữa?', 'Which other size does the force at the roller’s edge depend on?'),
                opt('Bằng không, vì trục to quá thì tay quay không làm nó quay được nữa', 'Zero, because a crank can no longer turn a roller that wide',
                  'Tay quay gắn liền với trục thì trục có quay theo không?', 'If the crank is fixed to the roller, does the roller still turn with it?')
              ],
              explain: q('Lực tay nhân chiều dài tay quay bằng lực ở mép trục nhân bán kính trục. Bán kính lớn hơn thì lực ở mép nhỏ đi, bù lại mỗi vòng mép trục đi quãng dài hơn.', 'Hand force times crank length equals edge force times roller radius. A larger radius means a smaller edge force, but the edge travels further in each turn.')
          },
          {
            id: 'p8mi-p4', type: 'numeric', kind: 'compute',
            prompt: q('Giả sử tay quay dài 40 cm tính từ trục, trục ép có bán kính 5 cm, bỏ qua ma sát. Tay đẩy 60 N vuông góc với tay quay. Lực ở mép trục là bao nhiêu N?',
              'Suppose a crank is 40 cm long from the axle, the roller radius is 5 cm, ignoring friction. A hand pushes 60 N perpendicular to the crank. What is the force at the roller rim in N?'),
            figure: FIG_P4,
            answer: 480, tolerance: 0, unit: q('N', 'N'),
            hint: q('So xem tay quay dài gấp mấy lần bán kính trục ép, rồi nhân tỉ số đó với lực đẩy của tay.',
              'Find how many times longer the crank is than the roller radius, then multiply that ratio by the hand push.'),
            commonErrors: [
              { value: 7.5, feedback: q('Con đang lấy lực tay nhân bán kính trục rồi chia chiều dài tay quay; lực ở mép trục phải lớn hơn lực tay nhé.', 'You multiplied by roller radius and divided by crank length; roller force should be bigger than hand force.') },
              { value: 2400, feedback: q('Con vừa tính 60 × 40 nhưng quên chia cho bán kính trục ép 5 cm rồi.', 'You multiplied 60 × 40 but forgot to divide by the 5 cm roller radius.') },
              { value: 300, feedback: q('Con vừa lấy 60 × 5 mà chưa dùng chiều dài tay quay 40 cm.', 'You multiplied 60 × 5 without using the 40 cm crank length.') }
            ],
            wrongFeedback: q('Áp dụng cân bằng tác dụng làm quay: lực ở tay nhân chiều dài tay quay bằng lực ở mép trục nhân bán kính trục.',
              'Balance turning effects: hand force times crank length equals roller-rim force times roller radius.'),
            explain: q('Tay quay dài gấp 40 : 5 = 8 lần bán kính trục, nên lực ở mép trục gấp 8 lần lực tay: 60 × 40 : 5 = 480 N.',
              'The crank is 40 / 5 = 8 times the roller radius, so rim force is 8 times the hand push: 60 × 40 / 5 = 480 N.')
          },
          {
            id: 'p8mi-p5', type: 'order', kind: 'explain',
            prompt: q('Sắp xếp 5 việc sau theo đúng trình tự từ lúc chuẩn bị cây mía đến khi có ca nước mía sạch.',
              'Put these 5 steps in order from preparing the cane stalk to getting a clean jug of juice.'),
            figure: FIG_P5,
            items: [
              { text: q('Rửa sạch và cạo lớp vỏ cứng bên ngoài cây mía.', 'Wash and scrape the hard outer rind off the cane stalk.') },
              { text: q('Đút đầu cây mía đã cạo sạch vào miệng khe hai trục ép.', 'Feed the cleaned cane tip into the mouth of the rollers.') },
              { text: q('Nước mía lượt đầu chảy xuống khay hứng bên dưới máy.', 'First-pass cane juice pours down into the tray underneath.') },
              { text: q('Gập đôi dải bã rồi cho qua trục ép thêm một lượt nữa.', 'Fold the bagasse strip in half and press it once more.') },
              { text: q('Lọc toàn bộ nước mía vừa ép qua rây vào ca sạch.', 'Strain all the freshly pressed juice through a sieve into a clean jug.') }
            ],
            wrongFeedback: q('Con lần theo việc làm sạch nguyên liệu trước, rồi ép lượt đầu, tận dụng bã ép lại và cuối cùng mới lọc thành phẩm.',
              'Trace cleaning the cane first, pressing pass one, refolding bagasse for pass two, and straining the finished juice last.'),
            explain: q('Trình tự hợp lí là sơ chế cạo vỏ → đút mía vào máy → hứng nước lượt đầu → gập bã ép lượt hai → lọc toàn bộ nước qua rây vào ca.',
              'The logical sequence is scrape rind → feed cane → collect first-pass juice → fold bagasse for a second pass → strain all juice into a jug.')
          },
          {
            id: 'p8mi-p6', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử có 4 máy ép mía ở bảng trên. Quán nhỏ cần máy lấy ít nhất 65 % nước và lực đẩy tay không quá 100 N cả buổi. Chọn máy nào?',
              'Suppose 4 cane presses are listed above. A small stall needs at least 65 % juice extracted and hand push at most 100 N all shift. Which press fits?'),
            figure: FIG_P6,
            options: [
              opt('Máy A, vì lấy được 78 % nước dù cần đẩy tới 190 N.',
                'Press A, since it extracts 78 % juice even though it needs 190 N.',
                'Máy A lấy nhiều nước nhất nhưng lực đẩy 190 N vượt xa mức 100 N mà người bán đẩy nổi.',
                'Press A extracts the most juice, yet 190 N far exceeds the 100 N hand limit.'),
              opt('Máy C, vì chỉ cần đẩy 55 N nhẹ nhất dù chỉ lấy 41 % nước.',
                'Press C, since 55 N is lightest even though it extracts only 41 % juice.',
                'Máy C rất nhẹ tay nhưng chỉ lấy được 41 % nước, thấp hơn nhiều so với mức yêu cầu 65 %.',
                'Press C feels lightest, yet 41 % falls well short of the 65 % juice requirement.'),
              opt('Máy B, vì lấy 72 % nước và chỉ cần lực đẩy tay 70 N.',
                'Press B, since it extracts 72 % juice and needs only 70 N.',
                'Máy B đạt đồng thời cả hai yêu cầu: 72 % lớn hơn 65 % và 70 N nhỏ hơn 100 N.',
                'Press B satisfies both rules at once: 72 % is at least 65 % and 70 N is within 100 N.', true),
              opt('Máy D, vì lấy 45 % nước và cần lực đẩy tay tới 180 N.',
                'Press D, since it extracts 45 % juice and needs 180 N.',
                'Máy D không đạt tiêu chí nào: vừa lấy ít nước hơn 65 % vừa nặng tay hơn 100 N.',
                'Press D misses both rules: below 65 % juice and above the 100 N push limit.')
            ],
            explain: q('Chỉ máy B đạt cả hai điều kiện: lấy 72 % nước (ít nhất 65 %) và lực đẩy 70 N (không quá 100 N).',
              'Only Press B meets both rules: 72 % juice (at least 65 %) and 70 N push (at most 100 N).')
          }
        ]
      },
      apply: {
        intro: q('Hai câu dưới đây là tình huống giả sử tại quán nước mía; câu cuối mời con giải thích cho em nhỏ nghe.',
          'The next two questions are supposed cane-stall scenarios; the last invites you to explain to a younger sibling.'),
        questions: [
          {
            id: 'p8mi-a1', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử hôm nay vẫn ép đúng giống mía hôm qua, nhưng bã ra còn dày và ướt, nước ít hẳn, còn tay quay lại nhẹ bẫng. Nguyên nhân hợp lí nhất là gì?',
              'Suppose today you press the same cane variety as yesterday, yet bagasse exits thick and wet with little juice while the crank feels unusually light. What is the likeliest cause?'),
            figure: FIG_A1,
            options: [
              opt('Khe giữa hai trục đã bị nới rộng hơn hôm qua nên mía ít bị nén.',
                'The gap between the two rollers loosened wider than yesterday, compressing cane less.',
                'Khe rộng làm trục nén yếu lên thân mía nên tay quay nhẹ hẳn, nhưng nhiều ô nước chưa vỡ khiến bã dày và ướt.',
                'A wider gap compresses the cane less so the crank feels light, leaving cells unbroken and bagasse thick and wet.', true),
              opt('Khe giữa hai trục bị siết khít hơn hôm qua làm bã không dẹt nổi.',
                'The roller gap tightened narrower than yesterday so bagasse cannot flatten.',
                'Siết khe khít hơn sẽ làm bã mỏng hơn và tay quay nặng hơn, trái ngược hoàn toàn với hiện tượng trên.',
                'A tighter gap makes bagasse thinner and the crank heavier—the exact opposite of what happened.'),
              opt('Tay quay hôm nay tự ngắn lại một nửa nên lực đẩy trở nên nhẹ hơn.',
                'The crank shrank to half its length today, making pushing feel lighter.',
                'Tay quay không tự ngắn lại, mà nếu ngắn hơn thì tay quay còn phải nặng hơn chứ không nhẹ đi.',
                'A crank cannot shrink, and a shorter crank would feel heavier, not lighter.'),
              opt('Khay hứng bên dưới đặt hơi lệch nên làm tay quay trở nên nhẹ hơn.',
                'The catch tray underneath shifted slightly, making the crank turn more lightly.',
                'Khay hứng nằm rời bên dưới không chạm trục ép nên không ảnh hưởng đến độ dày bã hay lực quay.',
                'The separate tray underneath never touches the rollers, so it cannot change bagasse or crank feel.')
            ],
            explain: q('Khe trục bị nới rộng làm cây mía ít bị nén dẹt, dẫn tới hai dấu hiệu cùng lúc: tay quay nhẹ đi nhưng bã còn dày, ướt và ít nước.',
              'A widened roller gap squeezes the stalk less, explaining both signs at once: a lighter crank and thick, wet bagasse.')
          },
          {
            id: 'p8mi-a2', type: 'mcq', kind: 'real-world',
            prompt: q('Giả sử con muốn biết chẻ đôi cây mía trước khi ép có lấy được nhiều nước hơn không. Nhờ cô bán hàng thử thế nào cho công bằng nhất?',
              'Suppose you want to test whether splitting a cane stalk in half before pressing yields more juice. Which test with the vendor is fairest?'),
            figure: FIG_A2,
            options: [
              opt('Ép 2 cây mía to nguyên cây và 2 cây mía nhỏ chẻ đôi rồi đo nước.',
                'Press 2 thick whole stalks and 2 thin split stalks, then measure juice.',
                'Cây to vốn chứa nhiều nước hơn cây nhỏ nên không biết chênh lệch do chẻ đôi hay do cỡ cây.',
                'Thick stalks hold more juice to begin with, mixing up stalk size with splitting.'),
              opt('Ép cây nguyên cây 1 lượt còn cây chẻ đôi gập bã ép tới 3 lượt.',
                'Press the whole stalk 1 pass while pressing the split stalk 3 passes.',
                'Số lượt ép khác nhau làm kết quả nghiêng hẳn về bên ép nhiều lượt hơn.',
                'Different numbers of passes skew the result toward whichever side gets more passes.'),
              opt('Ép cây nguyên cây bằng máy điện còn cây chẻ đôi bằng máy quay tay.',
                'Press the whole stalk in an electric press and the split one by hand.',
                'Hai máy khác nhau có khe trục và lực ép khác nhau nên không thể so công bằng.',
                'Two different machines have different gaps and forces, making the comparison unfair.'),
              opt('Dùng hai phần cùng khối lượng, cùng máy, khe và số lượt ép.',
                'Use equal-mass stalks, same press, gap and passes to compare.',
                'Giữ giống nhau khối lượng mía, giống mía, khe trục và số lượt giúp tách riêng tác động của việc chẻ đôi.',
                'Matching cane weight, variety, gap and passes isolates the effect of splitting fairly.', true)
            ],
            explain: q('Thử công bằng cần giữ giống nhau giống mía, khối lượng mía, cùng một máy, cùng khe ép và số lượt ép; chỉ khác duy nhất việc chẻ đôi hay để nguyên.',
              'A fair test keeps variety, mass, machine, gap and pass count identical, changing only whole versus split.')
          },
          {
            id: 'p8mi-a3', type: 'open', kind: 'explain',
            prompt: q('Em nhỏ hỏi: "Sao cô không bỏ mía vào máy xay sinh tố cho nhanh mà phải dùng hai trục ép?" Con sẽ giải thích cho em ra sao?',
              'Your younger sibling asks: "Why not toss cane into a blender for speed instead of using two rollers?" How would you explain?'),
            figure: FIG_A3,
            points: [
              q('Ép trục tách riêng nước chảy xuống khay, để lại dải bã gọn bên ngoài.',
                'Rollers separate juice straight into the tray and leave bagasse out.'),
              q('Xay sinh tố nghiền cả sợi mía cứng lẫn vào nước, vẫn phải vắt lọc rất tốn công.',
                'Blending chops tough fibres into the juice, forcing messy straining.'),
              q('Mỗi cách có chỗ được chỗ mất: ép trục hợp tách nước từ thân nhiều xơ cứng.',
                'Each method has trade-offs: rollers suit separating juice from tough stalks.')
            ],
            model: q('Ép bằng hai trục tách riêng nước chảy xuống khay, còn dải bã đi gọn ra ngoài. Xay sinh tố lại nghiền cả sợi mía cứng lẫn vào nước nên phải lọc tốn công và dễ kẹt lưỡi dao. Cách nào cũng có chỗ được chỗ mất, với mía nhiều xơ thì ép trục tiện hơn.',
              'Pressing with rollers sends juice into the tray while bagasse exits separately. A blender chops tough fibres into the juice, needing messy straining and risking jammed blades. Each method has trade-offs, and rollers suit fibrous stalks best.'),
            explain: q('Câu trả lời rõ ràng nêu được sự khác nhau giữa tách nước – bã khi ép và trộn lẫn sợi khi xay, đồng thời thấy mỗi cách có ưu nhược điểm riêng.',
              'A clear answer contrasts separating juice from bagasse in a press with mixing fibres in a blender, noting each method’s trade-offs.')
          }
        ],
        mission: q('Nhiệm vụ ở nhà (không dùng máy ép): Thấm 20 giọt nước màu vào một miếng bông, kẹp giữa hai tờ giấy trắng rồi ấn mạnh bằng cả lòng bàn tay. Sau đó thấm lại 20 giọt lên miếng bông khác, kẹp giữa hai tờ giấy mới rồi lăn mạnh một cây bút tròn lên. So vết nước loang, vẽ lại và viết 2 câu giải thích.',
          'Home mission (no cane press): Soak a cotton pad with 20 drops of coloured water, sandwich it between 2 white sheets and press hard with your flat palm. Repeat with 20 drops on a fresh pad and roll a round pen firmly across it. Compare the wet marks, sketch them and write 2 sentences explaining why.')
      },
      review: {
        cards: [
          {
            id: 'p8mi-r1',
            front: q('Vì sao tay bóp không ra nước mía nhưng hai trục tròn lại ép được?', 'Why can two round rollers squeeze cane when bare hands cannot?'),
            back: q('Áp suất p = F : S. Bàn tay ôm rộng nên áp suất nhỏ; hai trục tròn chạm mía theo dải rất hẹp nên áp suất tăng vọt làm vỡ các ô nước.',
              'Pressure is p = F / S. Hands spread force over a wide area; round rollers meet cane on a narrow strip, raising pressure sharply to burst juice cells.')
          },
          {
            id: 'p8mi-r2',
            front: q('Rãnh trên mặt trục và chiều quay của hai trục có tác dụng gì?', 'What do roller grooves and opposite spin directions do?'),
            back: q('Rãnh giúp bám vỏ mía khỏi trượt; hai trục quay ngược chiều nhau nên cùng kéo thân mía đi tới qua khe hẹp.',
              'Grooves grip the rind so it does not slip; opposite spins pull the stalk forward together through the narrow gap.')
          },
          {
            id: 'p8mi-r3',
            front: q('Tay quay lớn hoặc bộ bánh răng hạ tốc độ giúp ích gì và phải đánh đổi điều gì?', 'What does a wide crank or speed-reducing gear gain and trade?'),
            back: q('Tăng lực kéo ở mép trục để nghiền mía cứng; đổi lại tay quay đi quãng dài hơn hoặc trục quay chậm hơn động cơ.',
              'They multiply pulling force at the roller rim to crush hard cane; in return your hand moves farther or rollers spin slower than the motor.')
          },
          {
            id: 'p8mi-r4',
            front: q('Ép một lượt có lấy hết nước mía không? Ép lại lần hai thì sao?', 'Does one pass get all the juice? What about a second pass?'),
            back: q('Không lấy hết được (máy nhỏ khoảng 40–61 %, máy ba trục 72,5–83,9 %); gập bã ép lại có thêm nước nhưng ít hơn lượt đầu.',
              'Never all of it (small presses ~40–61 %, three-roller mills 72.5–83.9 %); refolding adds juice, yet less than pass one.')
          },
          {
            id: 'p8mi-r5',
            front: q('Cần nhớ quy tắc an toàn nào quanh máy ép nước mía?', 'What safety rules apply around a cane press?'),
            back: q('Không đưa tay, tóc, dây áo lại gần trục ép kể cả khi máy đứng yên; chỉ người lớn vận hành; rút phích máy điện trước khi lau.',
              'Keep hands, hair and drawstrings away from rollers even when stopped; only adults operate; unplug electric presses before cleaning.')
          }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);

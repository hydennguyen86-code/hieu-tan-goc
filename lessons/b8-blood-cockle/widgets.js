/* Widget for b8-blood-cockle — Sò huyết: con sò nhỏ xíu sao máu lại đỏ như máu mình?
 * Hai trò đoán trước:
 *   0) "Một giờ hút được bao nhiêu nước?" — con sò mẫu giả sử hút 600 ml/giờ; [1, 0, 0, 2, 2, 1]
 *   1) "Phần nào đang làm việc?"          — A vỏ, B mang, C máu đỏ; [0, 2, 2, 1, 1, 0]
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    SHELL = '#a8a29e', SHELL_ST = '#57534e', FLESH = '#ea580c',
    MUD = '#78350f', WATER = '#bfdbfe', OXY = '#38bdf8', ALGAE = '#16a34a';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (ml|mg|cm|m|m²|kg|ha|tấn|°C|giờ|phút|ngày|tháng|tuần|lượt|câu|ô|điểm|con|viên)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (ml|mg|cm|m|m²|kg|ha|tonnes?|°C|h|hours?|min|days?|months?|weeks?|runs?|cases?|plots?|points?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.5) + '"' : '') + '/>';
  }
  function lab(x, y, vi, en, fill, size) {
    return S.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function same(x, y, s, fill, size) {
    return S.t(x, y, s, s, { size: size || 22, weight: 800, fill: fill || INK });
  }

  /* Vẽ con sò huyết vỏ tròn bầu xám nâu có gờ dọc nổi rõ; open=true hé thấy thịt đỏ cam */
  function cockle(cx, cy, r, open) {
    var s = '<g transform="translate(' + cx + ',' + cy + ')">';
    if (open) {
      s += '<ellipse cx="0" cy="0" rx="' + (r * 1.1) + '" ry="' + (r * 0.85) + '" fill="' + FLESH + '" stroke="' + RED + '" stroke-width="1.6"/>';
      s += '<path d="M' + (-r) + ',-4 Q0,' + (-r * 1.15) + ' ' + r + ',-4 Q0,' + (-r * 0.35) + ' ' + (-r) + ',-4 Z" fill="' + SHELL + '" stroke="' + SHELL_ST + '" stroke-width="2"/>';
      s += '<path d="M' + (-r) + ',4 Q0,' + (r * 1.15) + ' ' + r + ',4 Q0,' + (r * 0.35) + ' ' + (-r) + ',4 Z" fill="' + SHELL + '" stroke="' + SHELL_ST + '" stroke-width="2"/>';
    } else {
      s += '<ellipse cx="0" cy="0" rx="' + (r * 1.08) + '" ry="' + (r * 0.9) + '" fill="' + SHELL + '" stroke="' + SHELL_ST + '" stroke-width="2.2"/>';
    }
    /* các gờ dọc nổi rõ */
    s += path('M0,' + (-r * 0.78) + ' L0,' + (r * 0.78), SHELL_ST, 1.4) +
      path('M' + (-r * 0.45) + ',' + (-r * 0.65) + ' Q' + (-r * 0.55) + ',0 ' + (-r * 0.35) + ',' + (r * 0.65), SHELL_ST, 1.3) +
      path('M' + (r * 0.45) + ',' + (-r * 0.65) + ' Q' + (r * 0.55) + ',0 ' + (r * 0.35) + ',' + (r * 0.65), SHELL_ST, 1.3) +
      '</g>';
    return s;
  }

  function mudWater(hasWater) {
    var s = rect(16, 114, 368, 44, MUD, 'none', 0);
    if (hasWater !== false) s = rect(16, 48, 368, 66, WATER, 'none', 0) + s;
    return s;
  }

  function dots(pts, fill, r) {
    return pts.map(function (p) { return dot(p[0], p[1], r || 4, fill, '#ffffff', 0.8); }).join('');
  }

  var MODEL = {
    NEED: 4,
    GAMES: [
      {
        name: q('Một giờ hút được bao nhiêu nước?', 'How much water does it filter in an hour?'),
        picks: [
          q('Ít hơn 600 ml', 'Less than 600 ml'),
          q('Gần như vẫn thế', 'About the same'),
          q('Nhiều hơn 600 ml', 'More than 600 ml')
        ],
        cases: [
          {
            label: q('1. Sơn lại cái cọc cắm mốc trên bờ', '1. Repaint the wooden marker post on shore'),
            answer: 1,
            result: q('600 ml/giờ', '600 ml/h'),
            why: q('Màu sơn cây cọc trên bờ không đổi lượng nước sò hút qua mang (~600 ml).', 'Post paint on shore does not change water filtered (~600 ml).'),
            scene: function () {
              return mudWater(true) + cockle(116, 114, 24, true) +
                rect(24, 24, 14, 58, '#16a34a', LINE, 1.6, 2);
            }
          },
          {
            label: q('2. Nước ròng làm bãi cạn mất nửa giờ', '2. Low tide leaves the mudflat dry half an hour'),
            answer: 0,
            result: q('300 ml/giờ', '300 ml/h'),
            why: q('Bãi cạn mất nửa giờ nên sò chỉ hút nước được nửa thời gian (~300 ml).', 'Dry mud for half an hour cuts filtering time in half (~300 ml).'),
            scene: function () {
              return mudWater(false) + cockle(116, 114, 24, false);
            }
          },
          {
            label: q('3. Sò khép chặt vỏ nửa giờ vì có cua đi qua', '3. Shell shuts tight for half an hour as a crab passes'),
            answer: 0,
            result: q('300 ml/giờ', '300 ml/h'),
            why: q('Sò khép vỏ suốt nửa giờ không hút nước nên tổng lượng nước giảm (~300 ml).', 'Shutting its shell for half an hour cuts total water filtered (~300 ml).'),
            scene: function () {
              return mudWater(true) + cockle(96, 114, 24, false) +
                dot(174, 108, 12, '#f97316', '#9a3412', 1.8) +
                path('M162,102 L152,96 M186,102 L196,96', '#9a3412', 2);
            }
          },
          {
            label: q('4. Đo trong hai giờ thay vì một giờ', '4. Measure over two hours instead of one'),
            answer: 2,
            result: q('~1 200 ml', '~1,200 ml'),
            why: q('Thời gian gấp đôi nên tổng lượng nước sò hút qua mang tăng gấp đôi (~1 200 ml).', 'Doubling the time doubles the total water filtered (~1,200 ml).'),
            scene: function () {
              return mudWater(true) + cockle(116, 114, 24, true) +
                dot(54, 72, 16, '#ffffff', BLUE, 2) +
                path('M54,72 V62 M54,72 L62,76', BLUE, 2);
            }
          },
          {
            label: q('5. Đo hai con sò cùng cỡ cùng lúc', '5. Measure two same-sized cockles together'),
            answer: 2,
            result: q('~1 200 ml', '~1,200 ml'),
            why: q('Hai con cùng cỡ hút song song nên tổng lượng nước trong một giờ gấp đôi (~1 200 ml).', 'Two equal cockles filtering together double the hourly water (~1,200 ml).'),
            scene: function () {
              return mudWater(true) + cockle(84, 114, 22, true) + cockle(154, 114, 22, true);
            }
          },
          {
            label: q('6. Đổi bảng tên vuông nuôi', '6. Change the sign board on the pond'),
            answer: 1,
            result: q('600 ml/giờ', '600 ml/h'),
            why: q('Đổi bảng tên trên bờ không ảnh hưởng tới lượng nước sò hút (~600 ml).', 'Changing the shore sign does not alter filtering (~600 ml).'),
            scene: function () {
              return mudWater(true) + cockle(116, 114, 24, true) +
                rect(24, 24, 48, 26, '#fef3c7', AMBER, 1.8, 4) +
                path('M48,50 V80', LINE, 2);
            }
          }
        ]
      },
      {
        name: q('Phần nào đang làm việc?', 'Which part is doing the job?'),
        picks: [
          q('A · Vỏ', 'A · Shell'),
          q('B · Mang', 'B · Gills'),
          q('C · Máu đỏ', 'C · Red blood')
        ],
        cases: [
          {
            label: q('1. Khép chặt lại khi bãi cạn nước', '1. Shuts tightly when the flat drains dry'),
            answer: 0,
            result: q('Vỏ', 'Shell'),
            why: q('Hai mảnh vỏ cứng khép chặt lại giữ ẩm và che thân sò khi bãi cạn.', 'The two hard shells shut tight to hold moisture when the mudflat dries.'),
            scene: function () {
              return mudWater(false) + cockle(116, 110, 28, false);
            }
          },
          {
            label: q('2. Giữ lấy oxygen nhờ hemoglobin', '2. Binds oxygen using hemoglobin'),
            answer: 2,
            result: q('Máu đỏ', 'Red blood'),
            why: q('Hồng cầu trong máu đỏ chứa hemoglobin giúp giữ lấy oxygen rất hiệu quả.', 'Red blood cells carry hemoglobin that binds oxygen tightly.'),
            scene: function () {
              return rect(16, 22, 184, 130, '#fef2f2', RED, 1.6, 8) +
                dots([[64, 72], [116, 94], [148, 66]], RED, 10) +
                dots([[76, 66], [128, 88], [160, 60]], OXY, 4);
            }
          },
          {
            label: q('3. Chở oxygen đi khắp thân', '3. Carries oxygen around the body'),
            answer: 2,
            result: q('Máu đỏ', 'Red blood'),
            why: q('Máu đỏ mang theo các hồng cầu chứa oxygen đi nuôi khắp cơ thể con sò.', 'Red blood carries oxygen-loaded cells throughout the cockle’s body.'),
            scene: function () {
              return rect(16, 22, 184, 130, '#fef2f2', RED, 1.6, 8) +
                S.arrow(42, 86, 174, 86, RED, 4) +
                dots([[76, 86], [114, 86], [148, 86]], OXY, 4.5);
            }
          },
          {
            label: q('4. Lọc lấy tảo li ti trong nước', '4. Filters tiny algae from the water'),
            answer: 1,
            result: q('Mang', 'Gills'),
            why: q('Khi nước chảy qua mang, mang giữ lại tảo li ti và vụn hữu cơ làm thức ăn.', 'As water passes across the gills, they trap tiny algae and organic bits for food.'),
            scene: function () {
              return mudWater(true) + cockle(122, 110, 26, true) +
                S.arrow(36, 86, 90, 96, BLUE, 3) +
                dots([[48, 76], [66, 82], [80, 74]], ALGAE, 4);
            }
          },
          {
            label: q('5. Nơi nước chảy qua để lấy oxygen', '5. Where water flows past to take in oxygen'),
            answer: 1,
            result: q('Mang', 'Gills'),
            why: q('Nước mang oxygen chảy liên tục qua mang để oxygen thấm vào máu.', 'Oxygen-bearing water flows across the gills so oxygen enters the blood.'),
            scene: function () {
              return mudWater(true) + cockle(122, 110, 26, true) +
                S.arrow(36, 86, 90, 96, BLUE, 3) +
                dots([[48, 76], [66, 82], [80, 74]], OXY, 4);
            }
          },
          {
            label: q('6. Che phần thịt mềm bên trong', '6. Protects the soft body inside'),
            answer: 0,
            result: q('Vỏ', 'Shell'),
            why: q('Hai mảnh vỏ dày có gờ cứng bảo vệ phần thịt mềm bên trong khỏi va đập và kẻ săn mồi.', 'Two ribbed hard shells shield the soft body inside from harm.'),
            scene: function () {
              return mudWater(true) + cockle(116, 110, 28, false);
            }
          }
        ]
      }
    ],
    draw: {
      path: path, rect: rect, dot: dot,
      cockle: cockle, mudWater: mudWater, dots: dots
    }
  };

  function renderSvg(mode, ci, shown) {
    var g = MODEL.GAMES[mode], c = g.cases[ci];
    var body = rect(14, 14, 372, 146, '#f8fafc', SLATE, 2, 10) + c.scene();
    if (shown) {
      var resFill = mode === 0 ? (c.answer === 2 ? '#dcfce7' : c.answer === 0 ? '#fee2e2' : '#eff6ff') : '#eff6ff';
      var resSt = mode === 0 ? (c.answer === 2 ? GREEN : c.answer === 0 ? RED : BLUE) : BLUE;
      body += rect(210, 22, 168, 62, resFill, resSt, 2, 10, ' class="found"') +
        lab(294, 44, c.result.vi, c.result.en, resSt);
    } else {
      body += rect(278, 22, 98, 62, '#ffffff', SLATE, 2, 10, ' stroke-dasharray="5 4"') +
        same(327, 65, '?', RED, 34);
    }
    var cap = shown
      ? q('Đã hiện kết quả', 'Result shown')
      : q('Đoán trước rồi coi', 'Guess first to see');
    return card(body + lab(200, 196, cap.vi, cap.en, shown ? GREEN : BLUE), 232);
  }

  var TASK_IDS = ['b8sh-t1', 'b8sh-t2'];

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    var mode = 0, ci = 0;
    var done = [{}, {}], lock = [{}, {}], shown = [{}, {}];
    var note = q('Chọn câu rồi đoán trước khi xem kết quả.', 'Pick a case and guess before seeing the result.');

    var modeBtns = MODEL.GAMES.map(function (g, i) {
      return h('button', { type: 'button', 'data-value': String(i) }, bi(g.name));
    });
    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      return h('button', { type: 'button', 'data-value': String(i) }, bi(MODEL.GAMES[0].cases[i].label));
    });
    var pickBtns = [0, 1, 2].map(function (i) {
      return h('button', { type: 'button', 'data-value': String(i) }, bi(MODEL.GAMES[0].picks[i]));
    });

    var pic = h('div', { 'data-role': 'picture' });
    var msg = h('div', { class: 'wk-msg', 'data-role': 'msg' });

    function update() {
      var g = MODEL.GAMES[mode], k = mode + ':' + ci;
      modeBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', i === mode ? 'true' : 'false');
      });
      caseBtns.forEach(function (b, i) {
        var ck = mode + ':' + i;
        clear(b).appendChild(bi(g.cases[i].label));
        b.setAttribute('aria-pressed', i === ci ? 'true' : 'false');
        b.setAttribute('data-mark', done[mode][ck] ? 'ok' : lock[mode][ck] ? 'lock' : '');
      });
      pickBtns.forEach(function (b, i) {
        clear(b).appendChild(bi(g.picks[i]));
      });
      pic.innerHTML = renderSvg(mode, ci, !!shown[mode][k]);
      clear(msg).appendChild(bi(note));
    }

    modeBtns.forEach(function (b, i) {
      b.addEventListener('click', function () {
        mode = i; ci = 0;
        note = q('Chọn câu rồi đoán trước khi xem kết quả.', 'Pick a case and guess before seeing the result.');
        update();
      });
    });

    caseBtns.forEach(function (b, i) {
      b.addEventListener('click', function () {
        ci = i;
        var k = mode + ':' + ci;
        note = shown[mode][k]
          ? MODEL.GAMES[mode].cases[ci].why
          : q('Đoán trước khi xem kết quả nhé.', 'Guess before seeing the result.');
        update();
      });
    });

    pickBtns.forEach(function (b, p) {
      b.addEventListener('click', function () {
        var g = MODEL.GAMES[mode], c = g.cases[ci], k = mode + ':' + ci;
        if (shown[mode][k]) {
          note = q('Câu này đã hiện kết quả rồi; con sang câu khác nhé. ' + c.why.vi,
            'This case already showed its result; try another case. ' + c.why.en);
          update();
          return;
        }
        shown[mode][k] = true;
        var right = (p === c.answer);
        if (right) {
          done[mode][k] = true;
          var unlocked = false;
          Object.keys(lock[mode]).forEach(function (lk) {
            if (lock[mode][lk] && lk !== k) {
              delete lock[mode][lk];
              delete shown[mode][lk];
              unlocked = true;
            }
          });
          var count = Object.keys(done[mode]).length;
          if (count >= MODEL.NEED && ctx && ctx.done) ctx.done(TASK_IDS[mode]);
          note = unlocked
            ? q(c.why.vi + ' Các câu từng sai đã mở lại để con thử tiếp.',
              c.why.en + ' Earlier missed cases are unlocked to try again.')
            : c.why;
        } else {
          lock[mode][k] = true;
          var openLeft = g.cases.some(function (_, idx) {
            var tk = mode + ':' + idx;
            return !done[mode][tk] && !lock[mode][tk];
          });
          if (!openLeft) {
            Object.keys(lock[mode]).forEach(function (lk) {
              delete lock[mode][lk];
              delete shown[mode][lk];
            });
            note = q('Chưa đúng. ' + c.why.vi + ' Các câu đã mở lại, con bấm thử lại từ đầu nhé.',
              'Not quite. ' + c.why.en + ' Cases are unlocked again—pick one to retry.');
          } else {
            note = q('Chưa đúng. ' + c.why.vi + ' Sang câu khác đoán đúng để mở lại câu này.',
              'Not quite. ' + c.why.en + ' Get another case right to unlock this one.');
          }
        }
        update();
      });
    });

    container.appendChild(h('div', { class: 'wk-seg', 'data-role': 'mode' }, modeBtns));
    container.appendChild(h('div', { class: 'wk-seg', 'data-role': 'case' }, caseBtns));
    container.appendChild(h('div', { class: 'wk-seg', 'data-role': 'pick' }, pickBtns));
    container.appendChild(pic);
    container.appendChild(msg);
    update();
  }

  mount.model = MODEL;
  KL.registerWidget('b8-blood-cockle/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

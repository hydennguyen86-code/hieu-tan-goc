/* Widget for c8-auto-vest — Áo phao tự phồng: rớt xuống nước là căng, ai bơm vậy?
 * Hai trò đoán trước:
 *   0) "Mấy giây thì áo bung?" — áo mẫu giả sử 5 giây thì bung; [1, 0, 0, 2, 2, 1]
 *   1) "Thứ nào đang làm việc?" — A viên muối, B lò xo và kim, C chai khí; [0, 2, 2, 1, 1, 0]
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    VEST = '#f97316', VEST_ST = '#c2410c', GAS = '#16a34a',
    BOTTLE = '#cbd5e1', WATER = '#bfdbfe';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giây|g|L|mol|bar|°C|giờ|năm|tuổi|lần|câu|viên)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (s|seconds?|g|L|mol|bar|°C|h|hours?|years?|runs?|cases?|pills?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Áo phao hình chữ U ngược màu cam (inflated=false: mỏng; true: căng dày) */
  function vest(x, y, inflated, color) {
    var f = color || VEST;
    var st = color ? LINE : VEST_ST;
    if (inflated) {
      return '<g transform="translate(' + x + ',' + y + ')">' +
        path('M6,74 L6,26 Q6,0 38,0 Q70,0 70,26 L70,74 Q70,84 56,84 L50,84 L50,34 Q50,20 38,20 Q26,20 26,34 L26,84 L20,84 Q6,84 6,74 Z', st, 2.2, f) +
        '</g>';
    }
    return '<g transform="translate(' + x + ',' + y + ')">' +
      path('M14,76 L14,24 Q14,4 38,4 Q62,4 62,24 L62,76 L52,76 L52,26 Q52,14 38,14 Q24,14 24,26 L24,76 Z', st, 2, f) +
      '</g>';
  }

  /* Viên muối trắng tròn dẹt viền xanh */
  function saltPill(cx, cy, rx, ry) {
    return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (rx || 14) + '" ry="' + (ry || 8) + '" fill="#ffffff" stroke="' + BLUE + '" stroke-width="2"/>';
  }

  /* Lò xo gấp khúc xám + kim nhọn */
  function springPin(x, y, w) {
    var ww = w || 54;
    return path('M' + x + ',' + y + ' L' + (x + ww * 0.16) + ',' + (y - 9) + ' L' + (x + ww * 0.32) + ',' + (y + 9) +
      ' L' + (x + ww * 0.48) + ',' + (y - 9) + ' L' + (x + ww * 0.64) + ',' + (y + 9) + ' L' + (x + ww * 0.8) + ',' + y +
      ' L' + (x + ww) + ',' + y, LINE, 2.4) +
      path('M' + (x + ww - 8) + ',' + (y - 5) + ' L' + (x + ww + 4) + ',' + y + ' L' + (x + ww - 8) + ',' + (y + 5) + ' Z', LINE, 1.5, SLATE);
  }

  /* Chai khí nhỏ xám bạc có nắp mỏng */
  function bottle(x, y, h) {
    var hh = h || 56;
    return rect(x, y + 10, 26, hh - 10, BOTTLE, '#475569', 2, 8) +
      rect(x + 7, y, 12, 12, '#94a3b8', '#475569', 1.8, 2);
  }

  function co2Dots(pts) {
    return pts.map(function (p) { return dot(p[0], p[1], 4.5, GAS, '#ffffff', 0.8); }).join('');
  }

  var MODEL = {
    NEED: 4,
    GAMES: [
      {
        name: q('Mấy giây thì áo bung?', 'How many seconds until it inflates?'),
        picks: [
          q('Ít hơn 5 giây', 'Under 5 s'),
          q('Gần như vẫn thế', 'About the same'),
          q('Nhiều hơn 5 giây', 'Over 5 s')
        ],
        cases: [
          {
            label: q('1. Đổi màu vải áo', '1. Change the vest fabric colour'),
            answer: 1,
            result: q('~5 giây', '~5 s'),
            why: q('Màu vải ngoài không đổi tốc độ tan của viên muối (~5 giây).', 'Outer fabric colour does not change how fast the salt dissolves (~5 s).'),
            scene: function () {
              return rect(16, 106, 368, 52, WATER, 'none', 0) + vest(68, 34, false, '#2563eb');
            }
          },
          {
            label: q('2. Giật dây tay ngay khi chạm nước', '2. Pull the manual cord on hitting water'),
            answer: 0,
            result: q('~1 giây', '~1 s'),
            why: q('Giật dây tay thả lò xo ngay lập tức mà không cần đợi viên muối tan (~1 giây).', 'Pulling the manual cord fires the pin right away without waiting (~1 s).'),
            scene: function () {
              return rect(16, 106, 368, 52, WATER, 'none', 0) + vest(56, 34, false) +
                path('M116,90 L146,118', RED, 3) + dot(150, 122, 7, RED, '#7f1d1d', 1.6);
            }
          },
          {
            label: q('3. Viên muối mỏng bằng nửa', '3. Salt pill half as thick'),
            answer: 0,
            result: q('~3 giây', '~3 s'),
            why: q('Viên muối mỏng hơn nên gặp nước tan đứt nhanh hơn (~3 giây).', 'A thinner salt pill dissolves through faster in water (~3 s).'),
            scene: function () {
              return rect(16, 106, 368, 52, WATER, 'none', 0) +
                saltPill(84, 88, 16, 5) + springPin(112, 88, 48);
            }
          },
          {
            label: q('4. Viên muối dày gấp đôi', '4. Salt pill twice as thick'),
            answer: 2,
            result: q('~9 giây', '~9 s'),
            why: q('Viên muối dày gấp đôi cần thêm thời gian để nước hoà tan hết (~9 giây).', 'A double-thick salt pill takes longer for water to dissolve (~9 s).'),
            scene: function () {
              return rect(16, 106, 368, 52, WATER, 'none', 0) +
                saltPill(84, 84, 16, 12) + springPin(112, 84, 48);
            }
          },
          {
            label: q('5. Lá cây bít bớt lỗ cho nước vô', '5. Leaves partly block the water inlet'),
            answer: 2,
            result: q('~8 giây', '~8 s'),
            why: q('Nước vô tới viên muối chậm hơn nên viên tan lâu hơn (~8 giây).', 'Water reaches the salt pill slower, delaying release (~8 s).'),
            scene: function () {
              return rect(16, 106, 368, 52, WATER, 'none', 0) + vest(56, 34, false) +
                path('M114,96 Q134,82 146,102 Q126,112 114,96 Z', '#166534', 1.8, '#22c55e');
            }
          },
          {
            label: q('6. Gắn thêm cái còi', '6. Clip on an extra whistle'),
            answer: 1,
            result: q('~5 giây', '~5 s'),
            why: q('Gắn thêm cái còi bên ngoài không ảnh hưởng tới viên muối và lò xo (~5 giây).', 'Clipping a whistle outside does not change how the trigger fires (~5 s).'),
            scene: function () {
              return rect(16, 106, 368, 52, WATER, 'none', 0) + vest(56, 34, false) +
                rect(134, 58, 28, 14, '#facc15', AMBER, 1.8, 4);
            }
          }
        ]
      },
      {
        name: q('Thứ nào đang làm việc?', 'Which part is doing the job?'),
        picks: [
          q('A · Viên muối', 'A · Salt pill'),
          q('B · Lò xo và kim', 'B · Spring & pin'),
          q('C · Chai khí', 'C · Gas bottle')
        ],
        cases: [
          {
            label: q('1. Gặp nước thì thành dung dịch', '1. Dissolves into a solution in water'),
            answer: 0,
            result: q('Viên muối', 'Salt pill'),
            why: q('Viên muối là chất tan, gặp dung môi nước sẽ hoà tan thành dung dịch.', 'The salt pill is a solute that dissolves into a solution in water.'),
            scene: function () {
              return rect(16, 98, 368, 60, WATER, 'none', 0) +
                saltPill(104, 114, 18, 9) + dot(134, 120, 3, '#ffffff', BLUE, 1) + dot(144, 112, 3, '#ffffff', BLUE, 1);
            }
          },
          {
            label: q('2. Chứa carbon dioxide bị nén chặt', '2. Holds compressed carbon dioxide'),
            answer: 2,
            result: q('Chai khí', 'Gas bottle'),
            why: q('Chai nhỏ bằng kim loại chứa sẵn lượng khí carbon dioxide nén chặt bên trong.', 'The small metal cylinder stores compressed carbon dioxide gas.'),
            scene: function () {
              return bottle(96, 56, 68) + co2Dots([[105, 86], [114, 96], [106, 106]]);
            }
          },
          {
            label: q('3. Cho thứ làm túi áo căng lên', '3. Supplies the gas that inflates the vest'),
            answer: 2,
            result: q('Chai khí', 'Gas bottle'),
            why: q('Khi nắp thủng, khí CO₂ từ chai tràn ra chiếm thể tích lớn làm căng túi áo.', 'Once pierced, CO₂ from the bottle expands to fill the jacket.'),
            scene: function () {
              return bottle(48, 62, 62) + S.arrow(82, 86, 118, 86, GAS, 3.5) +
                co2Dots([[96, 74], [108, 96]]) + vest(122, 38, true);
            }
          },
          {
            label: q('4. Bung tới thật mạnh', '4. Springs forward with force'),
            answer: 1,
            result: q('Lò xo, kim', 'Spring/pin'),
            why: q('Khi không còn viên muối chặn, lò xo đang nén bung mạnh đẩy kim lao tới.', 'Once the salt dissolves, the compressed spring snaps forward.'),
            scene: function () {
              return springPin(56, 88, 72) + S.arrow(136, 88, 174, 88, RED, 3.5);
            }
          },
          {
            label: q('5. Chọc thủng cái nắp mỏng', '5. Pierces the thin metal seal'),
            answer: 1,
            result: q('Lò xo, kim', 'Spring/pin'),
            why: q('Đầu kim nhọn gắn với lò xo đâm thủng nắp mỏng trên đầu chai khí.', 'The sharp pin driven by the spring punctures the bottle’s thin cap.'),
            scene: function () {
              return springPin(42, 88, 62) + bottle(122, 58, 64);
            }
          },
          {
            label: q('6. Giữ mọi thứ nằm yên lúc còn khô', '6. Keeps everything locked while dry'),
            answer: 0,
            result: q('Viên muối', 'Salt pill'),
            why: q('Lúc còn khô, viên muối ép cứng chặn chốt giữ cho lò xo chưa bung.', 'While dry, the hard pressed salt pill holds the spring back.'),
            scene: function () {
              return rect(34, 52, 148, 72, '#f8fafc', SLATE, 1.8, 8) +
                saltPill(72, 88, 16, 10) + springPin(96, 88, 56);
            }
          }
        ]
      }
    ],
    draw: {
      path: path, rect: rect, dot: dot,
      vest: vest, saltPill: saltPill, springPin: springPin, bottle: bottle, co2Dots: co2Dots
    }
  };

  function renderSvg(mode, ci, shown) {
    var g = MODEL.GAMES[mode], c = g.cases[ci];
    var body = rect(14, 14, 372, 146, '#f8fafc', SLATE, 2, 10) + c.scene();
    if (shown) {
      var resFill = mode === 0 ? (c.answer === 2 ? '#fee2e2' : c.answer === 0 ? '#dcfce7' : '#eff6ff') : '#eff6ff';
      var resSt = mode === 0 ? (c.answer === 2 ? RED : c.answer === 0 ? GREEN : BLUE) : BLUE;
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

  var TASK_IDS = ['c8ap-t1', 'c8ap-t2'];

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
  KL.registerWidget('c8-auto-vest/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

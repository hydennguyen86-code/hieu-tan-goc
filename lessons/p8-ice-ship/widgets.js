/* Widget for p8-ice-ship — Tàu phá băng: sao không húc mà lại leo lên băng?
 * Hai trò đoán trước:
 *   0) "Phá được băng dày cỡ nào?" — tàu mẫu giả sử chạy đều qua băng dày 1,5 m; [1, 0, 0, 2, 2, 1]
 *   1) "Phần nào làm việc này?"   — A mũi dốc, B trọng lượng, C chân vịt; [0, 2, 2, 1, 1, 0]
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, card = S.card;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    HULL = '#b91c1c', HULL_ST = '#7f1d1d', ICE = '#e0f2fe', ICE_ST = '#0284c7',
    SEA = '#bfdbfe';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m|m²|m³|kPa|Pa|N|cm|tấn|lượt|câu|giờ)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m|m²|m³|kPa|Pa|N|cm|tonnes?|runs?|cases?|h)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* Vẽ tàu phá băng thân đỏ sẫm mũi dốc thoải, cabin trắng, ống khói, chân vịt */
  function ship(x, y, opts) {
    var o = opts || {};
    var sc = o.scale || 1;
    var rot = o.rot || 0;
    var stackFill = o.stackFill || '#334155';
    var flagFill = o.flagFill || '#f59e0b';
    var blunt = !!o.blunt;
    var hullD = blunt
      ? 'M0,26 L94,26 L94,52 L8,52 Z'
      : 'M0,26 L104,26 Q92,48 72,52 L8,52 Z';
    var s = '<g transform="translate(' + x + ',' + y + ') rotate(' + rot + ') scale(' + sc + ')">' +
      /* thân tàu đỏ sẫm */
      path(hullD, HULL_ST, 2.2, HULL) +
      /* cabin trắng */
      rect(18, 6, 44, 20, '#ffffff', LINE, 1.8, 3) +
      rect(24, 11, 10, 7, '#bae6fd', LINE, 1.2, 1) +
      rect(40, 11, 10, 7, '#bae6fd', LINE, 1.2, 1) +
      /* ống khói */
      rect(26, -8, 12, 14, stackFill, LINE, 1.6, 2) +
      /* cột cờ + cờ */
      path('M54,6 V-12', LINE, 1.8) +
      path('M54,-12 L68,-8 L54,-4 Z', LINE, 1.2, flagFill) +
      /* chân vịt ở đuôi */
      dot(-2, 46, 5, '#475569', LINE, 1.4) +
      path('M-7,41 L3,51 M-7,51 L3,41', '#1e293b', 1.8) +
      '</g>';
    return s;
  }

  function seaAndIce(iceX, iceW, iceY, iceH, opts) {
    var o = opts || {};
    var s = rect(14, iceY + 6, 372, 152 - (iceY + 6), SEA, 'none', 0, 0);
    if (o.stacked) {
      s += rect(iceX, iceY - 8, iceW, iceH, ICE, ICE_ST, 2, 3) +
        rect(iceX + 10, iceY + 4, iceW - 10, iceH, '#bae6fd', ICE_ST, 2, 3);
    } else if (o.soft) {
      s += rect(iceX, iceY, iceW, iceH, ICE, ICE_ST, 2, 3, ' stroke-dasharray="6 4"') +
        dot(iceX + 26, iceY + 8, 2.5, '#93c5fd', ICE_ST, 1) +
        dot(iceX + 58, iceY + 12, 2.5, '#93c5fd', ICE_ST, 1) +
        dot(iceX + 94, iceY + 8, 2.5, '#93c5fd', ICE_ST, 1);
    } else {
      s += rect(iceX, iceY, iceW, iceH, ICE, ICE_ST, 2, 3);
    }
    return s;
  }

  function iceChunks(x, y) {
    return path('M' + x + ',' + y + ' L' + (x + 18) + ',' + (y - 6) + ' L' + (x + 26) + ',' + (y + 8) + ' L' + (x + 6) + ',' + (y + 12) + ' Z', ICE_ST, 1.8, '#ffffff') +
      path('M' + (x + 30) + ',' + (y + 2) + ' L' + (x + 48) + ',' + (y - 4) + ' L' + (x + 54) + ',' + (y + 10) + ' L' + (x + 34) + ',' + (y + 14) + ' Z', ICE_ST, 1.8, '#ffffff');
  }

  var MODEL = {
    NEED: 4,
    GAMES: [
      {
        name: q('Phá được băng dày cỡ nào?', 'How thick an ice sheet can it break?'),
        picks: [
          q('Mỏng hơn 1,5 m', 'Thinner than 1.5 m'),
          q('Gần như vẫn thế', 'About the same'),
          q('Dày hơn 1,5 m', 'Thicker than 1.5 m')
        ],
        cases: [
          {
            label: q('1. Sơn ống khói màu khác', '1. Paint the funnel another colour'),
            answer: 1,
            result: q('~1,5 m', '~1.5 m'),
            why: q('Màu sơn ống khói không đổi lực đẩy hay lực đè lên băng (~1,5 m).', 'Funnel paint changes neither push nor downward force (~1.5 m).'),
            scene: function () {
              return seaAndIce(150, 224, 96, 18) + ship(34, 62, { stackFill: '#16a34a' });
            }
          },
          {
            label: q('2. Máy chỉ chạy nửa sức', '2. Run engines at half power'),
            answer: 0,
            result: q('~1,0 m', '~1.0 m'),
            why: q('Chân vịt đẩy yếu nên mũi ít trườn lên băng hơn (~1,0 m).', 'Weaker propeller thrust slides the bow less far onto the ice (~1.0 m).'),
            scene: function () {
              return seaAndIce(150, 224, 96, 18) + ship(34, 62, {}) +
                S.arrow(20, 108, 42, 108, AMBER, 2.5);
            }
          },
          {
            label: q('3. Băng bị gió dồn chồng nhiều lớp', '3. Wind piles ice into stacked layers'),
            answer: 0,
            result: q('~0,9 m', '~0.9 m'),
            why: q('Băng dồn chồng nhiều lớp cứng hơn nên tàu chỉ qua lớp mỏng hơn (~0,9 m).', 'Stacked wind-packed layers resist bending, so it breaks less (~0.9 m).'),
            scene: function () {
              return seaAndIce(150, 224, 96, 18, { stacked: true }) + ship(34, 62, {});
            }
          },
          {
            label: q('4. Cuối mùa, băng mềm và xốp hơn', '4. Late season, softer porous ice'),
            answer: 2,
            result: q('~2,1 m', '~2.1 m'),
            why: q('Băng cuối mùa mềm xốp, dễ bẻ gãy hơn nên tàu qua chỗ dày hơn (~2,1 m).', 'Softer late-season ice bends and snaps easier, letting it break thicker ice (~2.1 m).'),
            scene: function () {
              return seaAndIce(150, 224, 96, 18, { soft: true }) + ship(34, 62, {});
            }
          },
          {
            label: q('5. Thay máy khoẻ gấp đôi, thân giữ nguyên', '5. Double engine power, same hull'),
            answer: 2,
            result: q('~2,2 m', '~2.2 m'),
            why: q('Chân vịt đẩy mạnh hơn, mũi trườn sâu hơn lên băng nên phá dày hơn (~2,2 m).', 'Stronger thrust pushes the bow further up, breaking thicker ice (~2.2 m).'),
            scene: function () {
              return seaAndIce(150, 224, 96, 18) + ship(34, 62, {}) +
                S.arrow(14, 108, 46, 108, BLUE, 4);
            }
          },
          {
            label: q('6. Đổi lá cờ trên nóc tàu', '6. Change the flag on the mast'),
            answer: 1,
            result: q('~1,5 m', '~1.5 m'),
            why: q('Lá cờ trên nóc không đổi lực đẩy hay lực đè lên mặt băng (~1,5 m).', 'A roof flag changes neither thrust nor downward weight (~1.5 m).'),
            scene: function () {
              return seaAndIce(150, 224, 96, 18) + ship(34, 62, { flagFill: '#2563eb' });
            }
          }
        ]
      },
      {
        name: q('Phần nào làm việc này?', 'Which part does this job?'),
        picks: [
          q('A · Mũi dốc', 'A · Sloped bow'),
          q('B · Trọng lượng', 'B · Weight'),
          q('C · Chân vịt', 'C · Propeller')
        ],
        cases: [
          {
            label: q('1. Làm tàu trượt lên mặt băng', '1. Lets the ship slide onto the ice'),
            answer: 0,
            result: q('Mũi dốc', 'Sloped bow'),
            why: q('Mũi dốc thoải giúp thân tàu trườn lên trên mặt băng thay vì khựng lại.', 'The sloped bow guides the hull up onto the ice instead of stopping flat.'),
            scene: function () {
              return seaAndIce(154, 220, 96, 18) + ship(84, 52, { rot: -10 }) +
                S.arrow(176, 86, 208, 72, BLUE, 3.5);
            }
          },
          {
            label: q('2. Đẩy cả con tàu đi tới', '2. Pushes the whole ship forward'),
            answer: 2,
            result: q('Chân vịt', 'Propeller'),
            why: q('Chân vịt quay đẩy nước về sau làm cả con tàu tiến về phía trước.', 'The spinning propeller pushes water back, driving the whole ship forward.'),
            scene: function () {
              return seaAndIce(180, 194, 96, 18) + ship(52, 62, {}) +
                S.arrow(16, 108, 46, 108, BLUE, 4);
            }
          },
          {
            label: q('3. Quay ngược để tàu lùi', '3. Spins in reverse to back up'),
            answer: 2,
            result: q('Chân vịt', 'Propeller'),
            why: q('Chân vịt quay ngược chiều giúp kéo tàu lùi lại khỏi mép băng.', 'Reversing the propeller pulls the ship backward away from the ice edge.'),
            scene: function () {
              return seaAndIce(180, 194, 96, 18) + ship(78, 62, {}) +
                S.arrow(66, 108, 28, 108, AMBER, 4);
            }
          },
          {
            label: q('4. Đè tấm băng cong xuống', '4. Presses the ice sheet down'),
            answer: 1,
            result: q('Trọng lượng', 'Weight'),
            why: q('Trọng lượng rất lớn của tàu dồn xuống làm tấm băng bị bẻ cong rồi gãy.', 'The ship’s huge weight presses down until the ice sheet bends and snaps.'),
            scene: function () {
              return seaAndIce(140, 234, 98, 18) + ship(90, 50, { rot: -8 }) +
                S.arrow(172, 46, 172, 90, RED, 4);
            }
          },
          {
            label: q('5. Kéo tàu rơi xuống lại khi băng gãy', '5. Pulls the ship down when ice snaps'),
            answer: 1,
            result: q('Trọng lượng', 'Weight'),
            why: q('Khi mảng băng sụp, trọng lượng kéo mũi tàu hạ xuống mặt nước.', 'Once the ice gives way, gravity pulls the bow back down into the water.'),
            scene: function () {
              return seaAndIce(210, 164, 96, 18) + iceChunks(136, 102) + ship(76, 56, { rot: 4 }) +
                S.arrow(156, 48, 156, 86, RED, 4);
            }
          },
          {
            label: q('6. Có hình cong như lưng cái muỗng', '6. Curved like the back of a spoon'),
            answer: 0,
            result: q('Mũi dốc', 'Sloped bow'),
            why: q('Phần mũi được đóng cong như lưng cái muỗng để dễ trượt lên mặt băng.', 'The bow is shaped like the back of a spoon so it rides onto the ice.'),
            scene: function () {
              return rect(14, 24, 372, 134, '#f8fafc', SLATE, 1.5, 8) +
                path('M80,76 L264,76 Q230,126 172,134 L80,134 Z', HULL_ST, 3, HULL) +
                dot(246, 106, 18, 'none', BLUE, 2.5);
            }
          }
        ]
      }
    ],
    draw: {
      path: path, rect: rect, dot: dot,
      ship: ship, seaAndIce: seaAndIce, iceChunks: iceChunks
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

  var TASK_IDS = ['p8tb-t1', 'p8tb-t2'];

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
  KL.registerWidget('p8-ice-ship/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* [Gemini] Interactive widget s1-road-safety/crossing (grade 1, Tự nhiên và Xã hội).
 * Pure model: canCross(light, carLeft, carRight, withAdult) is true ONLY when light === 'green',
 * neither side has an approaching car, and an adult is holding the child's hand.
 * Vietnam traffic convention: vehicles drive on the right (top lane moves left, bottom lane moves right).
 * Cars never overlap the zebra crossing. No accident scenes.
 * All code and SVG drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', GREY = '#475569', SKIN = '#fcd9b6', LINE = '#9a3412';

  var model = {
    canCross: function (light, carLeft, carRight, withAdult) {
      return light === 'green' && !carLeft && !carRight && !!withAdult;
    },
    reason: function (light, carLeft, carRight, withAdult) {
      if (light !== 'green') return 'red';
      if (carLeft && carRight) return 'car-both';
      if (carLeft) return 'car-left';
      if (carRight) return 'car-right';
      if (!withAdult) return 'no-adult';
      return 'ok';
    }
  };

  /* ---------- Reusable SVG helpers for road, zebra crossing, pedestrian signal, cars, people ---------- */
  function pedSignal(x, y, light, s) {
    var sc = s || 1;
    var isGreen = light === 'green';
    var redFill = isGreen ? '#334155' : '#ef4444';
    var grnFill = isGreen ? '#22c55e' : '#334155';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      '<rect x="-2" y="26" width="4" height="22" fill="#475569"/>' +
      '<rect x="-15" y="-26" width="30" height="54" rx="7" fill="#1e293b" stroke="#64748b" stroke-width="2"/>' +
      // Top lens: red standing person
      '<circle cx="0" cy="-12" r="10" fill="#0f172a"/>' +
      '<circle cx="0" cy="-17" r="2.6" fill="' + redFill + '"/>' +
      '<rect x="-2.5" y="-14" width="5" height="6.5" rx="2" fill="' + redFill + '"/>' +
      '<line x1="-1.5" y1="-7.5" x2="-1.5" y2="-3.5" stroke="' + redFill + '" stroke-width="2" stroke-linecap="round"/>' +
      '<line x1="1.5" y1="-7.5" x2="1.5" y2="-3.5" stroke="' + redFill + '" stroke-width="2" stroke-linecap="round"/>' +
      // Bottom lens: green walking person
      '<circle cx="0" cy="13" r="10" fill="#0f172a"/>' +
      '<circle cx="0" cy="7.5" r="2.6" fill="' + grnFill + '"/>' +
      '<path d="M0,10.5 L0,15.5 M-4,13 L4,12 M0,15.5 L-3.5,20 M0,15.5 L4,19.5" stroke="' + grnFill + '" stroke-width="2.1" stroke-linecap="round" fill="none"/>' +
      '</g>';
  }

  function carTop(x, y, dir, color) {
    // Top-down car; dir = 1 faces right (bottom lane in Vietnam), dir = -1 faces left (top lane in Vietnam)
    var fill = color || (dir > 0 ? '#2563eb' : '#ea580c');
    var stroke = dir > 0 ? '#1e3a8a' : '#9a3412';
    var windX = dir > 0 ? 8 : -22;
    var lampX = dir > 0 ? 28 : -32;
    return '<g class="obj-car" transform="translate(' + x + ' ' + y + ')">' +
      '<rect x="-32" y="-14" width="64" height="28" rx="9" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>' +
      '<rect x="' + windX + '" y="-10" width="14" height="20" rx="3" fill="#bae6fd"/>' +
      '<rect x="' + lampX + '" y="-10" width="4" height="6" rx="1.5" fill="#fde047"/>' +
      '<rect x="' + lampX + '" y="4" width="4" height="6" rx="1.5" fill="#fde047"/>' +
      '</g>';
  }

  function personStand(x, y, s, shirt) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<circle cx="0" cy="-24" r="7.5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
      '<path d="M-7.5,-26 Q0,-35 7.5,-26 Z" fill="#1e293b"/>' +
      '<rect x="-7" y="-16" width="14" height="15" rx="4" fill="' + (shirt || '#2563eb') + '"/>' +
      '<line x1="-3.5" y1="-1" x2="-3.5" y2="8" stroke="#c2410c" stroke-width="3.5" stroke-linecap="round"/>' +
      '<line x1="3.5" y1="-1" x2="3.5" y2="8" stroke="#c2410c" stroke-width="3.5" stroke-linecap="round"/>' +
      '</g>';
  }

  function pairHoldHands(x, y, s) {
    var sc = s || 1;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ')">' +
      personStand(-12, 0, 1.05, '#1d4ed8') +
      personStand(12, 3, 0.78, '#f59e0b') +
      '<line x1="-5" y1="-10" x2="6" y2="-7" stroke="' + LINE + '" stroke-width="3" stroke-linecap="round"/>' +
      '</g>';
  }

  function roadScene(opts) {
    opts = opts || {};
    var light = opts.light || 'red';
    var carLeft = !!opts.carLeft;
    var carRight = !!opts.carRight;
    var withAdult = opts.withAdult !== false;
    var crossed = !!opts.crossed;
    // Top pavement (0..48), road (48..162), bottom pavement (162..210)
    var s = '<rect width="400" height="48" fill="#cbd5e1"/>' +
      '<rect y="48" width="400" height="114" fill="#334155"/>' +
      '<rect y="162" width="400" height="48" fill="#cbd5e1"/>' +
      '<line x1="0" y1="48" x2="400" y2="48" stroke="#94a3b8" stroke-width="3"/>' +
      '<line x1="0" y1="162" x2="400" y2="162" stroke="#94a3b8" stroke-width="3"/>' +
      // Dashed center line
      '<line x1="12" y1="105" x2="146" y2="105" stroke="#fde047" stroke-width="3" stroke-dasharray="14 10"/>' +
      '<line x1="254" y1="105" x2="388" y2="105" stroke="#fde047" stroke-width="3" stroke-dasharray="14 10"/>';
    // Zebra crossing (parallel white stripes, x = 160..240)
    for (var sy = 56; sy <= 148; sy += 18) {
      s += '<rect x="160" y="' + sy + '" width="80" height="10" rx="2" fill="#f8fafc"/>';
    }
    // Pedestrian signal on top pavement
    s += pedSignal(286, 30, light, 0.78);
    // Cars driving on the right (Vietnam):
    // carLeft approaches from left on bottom lane (y = 134, moving right toward crossing, well clear of x = 160)
    if (carLeft) {
      s += carTop(74, 134, 1, '#2563eb') +
        '<path d="M114,134 L138,134 M130,128 L138,134 L130,140" stroke="#fde047" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    // carRight approaches from right on top lane (y = 76, moving left toward crossing, well clear of x = 240)
    if (carRight) {
      s += carTop(326, 76, -1, '#ea580c') +
        '<path d="M286,76 L262,76 M270,70 L262,76 L270,82" stroke="#fde047" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    // People: on bottom pavement (y = 192) or safely across on top pavement (y = 36)
    var py = crossed ? 36 : 192;
    s += withAdult ? pairHoldHands(200, py, 0.92) : personStand(200, py + 2, 0.78, '#f59e0b');
    return '<svg viewBox="0 0 400 210" xmlns="http://www.w3.org/2000/svg">' + s + '</svg>';
  }

  var art = {
    pedSignal: pedSignal,
    carTop: carTop,
    personStand: personStand,
    pairHoldHands: pairHoldHands,
    roadScene: roadScene
  };

  function ensureStyle(ui) {
    ui.addStyle('s1-road-safety-crossing', [
      '.rs-wrap{display:flex;flex-direction:column;gap:12px}',
      '.rs-tabs{display:flex;gap:8px}',
      '.rs-tab{flex:1;min-height:56px;border:2px solid #cbd5e1;border-radius:14px;background:#fff;font-weight:700;font-size:17px;cursor:pointer;padding:8px}',
      '.rs-tab.on{background:#1d4ed8;color:#fff;border-color:#1e3a8a}',
      '.rs-stage{background:#f8fafc;border:2px solid #cbd5e1;border-radius:16px;padding:8px}',
      '.rs-stage svg{width:100%;height:auto;display:block;border-radius:10px}',
      '.rs-row{display:flex;gap:8px;flex-wrap:wrap}',
      '.rs-btn{flex:1;min-width:110px;min-height:56px;border:2px solid #94a3b8;border-radius:14px;background:#fff;font-weight:700;font-size:16px;cursor:pointer;padding:8px 10px}',
      '.rs-btn.on{background:#dbeafe;border-color:#2563eb;color:#1e3a8a}',
      '.rs-act{flex:1;min-height:60px;border:2px solid #15803d;border-radius:14px;background:#dcfce7;color:#14532d;font-weight:800;font-size:17px;cursor:pointer;padding:8px 12px}',
      '.rs-act.wait{border-color:#b45309;background:#fef3c7;color:#78350f}',
      '.rs-act:disabled{opacity:.45;cursor:not-allowed}',
      '.rs-msg{padding:12px 14px;border-radius:12px;background:#f1f5f9;font-size:17px;font-weight:600;color:#1e293b;min-height:48px}'
    ].join(''));
  }

  function render(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ensureStyle(ui);
    var state = {
      tab: 'cross',
      // Default on open: red light, no cars, with adult
      light: 'red',
      carLeft: false,
      carRight: false,
      withAdult: true,
      crossed: false,
      msg: { vi: 'Con chỉnh đèn, xe và người lớn rồi chọn Đứng chờ hay Cùng người lớn đi.', en: 'Set the light, cars and grown-up, then choose Wait or Cross with adult.' },
      // Tab 2 (predict): green light + car coming from left + with adult
      guess: null,
      checked: false,
      pMsg: { vi: 'Đèn xanh nhưng còn xe đang tới. Con đoán xem: đi hay chờ?', en: 'The light is green, yet a car is coming. Guess: cross or wait?' }
    };

    var said = state.msg;   // lời mở đầu không tự phát: chỉ đọc sau một cú chạm
    function paint() {
      var at = root.document && root.document.activeElement, role = at && host.contains && host.contains(at) ? at.getAttribute('data-role') : null;
      ui.clear(host);
      var wrap = h('div.rs-wrap');

      // Tabs
      var tabs = h('div.rs-tabs', null, [
        h('button.rs-tab' + (state.tab === 'cross' ? '.on' : ''), {
          type: 'button', 'data-role': 'tab-cross',
          onclick: function () { state.tab = 'cross'; paint(); }
        }, [bi({ vi: 'Qua đường', en: 'Cross' })]),
        h('button.rs-tab' + (state.tab === 'predict' ? '.on' : ''), {
          type: 'button', 'data-role': 'tab-predict',
          onclick: function () { state.tab = 'predict'; paint(); }
        }, [bi({ vi: 'Đoán trước', en: 'Guess first' })])
      ]);
      wrap.appendChild(tabs);

      if (state.tab === 'cross') {
        var stage = h('div.rs-stage');
        stage.innerHTML = roadScene({
          light: state.light,
          carLeft: state.carLeft,
          carRight: state.carRight,
          withAdult: state.withAdult,
          crossed: state.crossed
        });
        wrap.appendChild(stage);

        // Controls
        var cRow = h('div.rs-row', null, [
          h('button.rs-btn' + (state.light === 'green' ? '.on' : ''), {
            type: 'button', 'data-role': 'toggle-light',
            onclick: function () {
              state.light = state.light === 'red' ? 'green' : 'red';
              state.crossed = false;
              state.msg = state.light === 'green'
                ? { vi: 'Đèn người đi bộ đang xanh. Con nhìn kĩ hai bên nhé.', en: 'Pedestrian light is green. Look carefully both ways.' }
                : { vi: 'Đèn người đi bộ đang đỏ.', en: 'Pedestrian light is red.' };
              paint();
            }
          }, [bi(state.light === 'green' ? { vi: 'Đèn: Xanh', en: 'Light: Green' } : { vi: 'Đèn: Đỏ', en: 'Light: Red' })]),

          h('button.rs-btn' + (state.carLeft || state.carRight ? '.on' : ''), {
            type: 'button', 'data-role': 'cycle-cars',
            onclick: function () {
              state.crossed = false;
              if (!state.carLeft && !state.carRight) { state.carLeft = true; state.carRight = false; }
              else if (state.carLeft && !state.carRight) { state.carLeft = false; state.carRight = true; }
              else { state.carLeft = false; state.carRight = false; }
              state.msg = (state.carLeft || state.carRight)
                ? { vi: 'Đang có xe chạy tới vạch kẻ.', en: 'A car is coming towards the crossing.' }
                : { vi: 'Hai bên không có xe đang tới.', en: 'No cars are coming from either side.' };
              paint();
            }
          }, [bi(state.carLeft ? { vi: 'Xe bên trái', en: 'Car on left' } : (state.carRight ? { vi: 'Xe bên phải', en: 'Car on right' } : { vi: 'Không có xe', en: 'No cars' }))]),

          h('button.rs-btn' + (state.withAdult ? '.on' : ''), {
            type: 'button', 'data-role': 'toggle-adult',
            onclick: function () {
              state.withAdult = !state.withAdult;
              state.crossed = false;
              state.msg = state.withAdult
                ? { vi: 'Có người lớn nắm tay con.', en: 'A grown-up is holding your hand.' }
                : { vi: 'Con đang đứng một mình.', en: 'You are standing alone.' };
              paint();
            }
          }, [bi(state.withAdult ? { vi: 'Có người lớn', en: 'With grown-up' } : { vi: 'Đi một mình', en: 'Alone' })])
        ]);
        wrap.appendChild(cRow);

        // Decisions
        var dRow = h('div.rs-row', null, [
          h('button.rs-act.wait', {
            type: 'button', 'data-role': 'act-wait',
            onclick: function () {
              state.crossed = false;
              var ok = model.canCross(state.light, state.carLeft, state.carRight, state.withAdult);
              if (ok) {
                state.msg = { vi: 'Đèn xanh, không có xe và có người lớn rồi. Con có thể chọn Cùng người lớn đi.', en: 'Green light, no cars, and a grown-up is here. You can tap Cross with adult.' };
              } else {
                state.msg = { vi: 'Đứng chờ là rất an toàn. Con thử chỉnh lại cho đủ điều kiện an toàn nhé.', en: 'Waiting is very safe. Try setting safe conditions to cross.' };
              }
              paint();
            }
          }, [bi({ vi: 'Đứng chờ', en: 'Wait' })]),
          h('button.rs-act', {
            type: 'button', 'data-role': 'act-cross',
            onclick: function () {
              var r = model.reason(state.light, state.carLeft, state.carRight, state.withAdult);
              if (r === 'ok') {
                state.crossed = true;
                state.msg = { vi: 'Đúng rồi! Đèn xanh, không có xe và nắm tay người lớn nên qua đường an toàn.', en: 'Right! Green light, no cars, holding a grown-up’s hand: safe to cross.' };
                if (ctx && ctx.done) ctx.done('safe-cross');
              } else {
                state.crossed = false;
                if (r === 'red') state.msg = { vi: 'Chưa đi được. Con nhìn lại đèn người đi bộ đang màu đỏ nhé.', en: 'Do not cross yet. Look at the red pedestrian light.' };
                else if (r === 'car-left') state.msg = { vi: 'Chưa đi được. Con nhìn lại bên trái có xe đang tới.', en: 'Do not cross yet. Look left: a car is coming.' };
                else if (r === 'car-right') state.msg = { vi: 'Chưa đi được. Con nhìn lại bên phải có xe đang tới.', en: 'Do not cross yet. Look right: a car is coming.' };
                else if (r === 'car-both') state.msg = { vi: 'Chưa đi được. Hai bên đều có xe đang chạy tới.', en: 'Do not cross yet. Cars are coming from both sides.' };
                else state.msg = { vi: 'Chưa đi được. Con luôn cần có người lớn nắm tay khi qua đường.', en: 'Do not cross yet. Always hold a grown-up’s hand to cross.' };
              }
              paint();
            }
          }, [bi({ vi: 'Cùng người lớn đi', en: 'Cross with adult' })])
        ]);
        wrap.appendChild(dRow);

        wrap.appendChild(h('div.rs-msg', { 'data-role': 'msg-cross', 'aria-live': 'polite' }, [bi(state.msg)]));
      } else {
        // Tab 2: Predict before checking
        var pStage = h('div.rs-stage');
        pStage.innerHTML = roadScene({
          light: 'green',
          carLeft: !state.checked,
          carRight: false,
          withAdult: true,
          crossed: false
        });
        wrap.appendChild(pStage);

        var gRow = h('div.rs-row', null, [
          h('button.rs-btn' + (state.guess === 'wait' ? '.on' : ''), {
            type: 'button', 'data-role': 'guess-wait',
            onclick: function () { state.guess = 'wait'; state.checked = false; state.pMsg = { vi: 'Con đoán đứng chờ. Bấm Xem kết quả nhé.', en: 'You guessed wait. Tap Check.' }; paint(); }
          }, [bi({ vi: 'Đoán: Đứng chờ', en: 'Guess: Wait' })]),
          h('button.rs-btn' + (state.guess === 'cross' ? '.on' : ''), {
            type: 'button', 'data-role': 'guess-cross',
            onclick: function () { state.guess = 'cross'; state.checked = false; state.pMsg = { vi: 'Con đoán đi ngay. Bấm Xem kết quả nhé.', en: 'You guessed cross. Tap Check.' }; paint(); }
          }, [bi({ vi: 'Đoán: Đi ngay', en: 'Guess: Cross now' })])
        ]);
        wrap.appendChild(gRow);

        var checkBtn = h('button.rs-act', {
          type: 'button', 'data-role': 'check-predict',
          disabled: !state.guess,
          onclick: function () {
            state.checked = true;
            if (state.guess === 'wait') {
              state.pMsg = { vi: 'Đúng rồi! Dù đèn xanh, vẫn phải đứng chờ xe chạy qua hoặc dừng hẳn.', en: 'Right! Even on green, wait until the car passes or stops.' };
              if (ctx && ctx.done) ctx.done('predict-car');
            } else {
              state.pMsg = { vi: 'Chưa đúng. Xe đang chạy tới cần đoạn dừng, nên phải đứng chờ trên vỉa hè. Con đoán lại nhé.', en: 'Not quite. A moving car needs space to stop, so wait on the pavement. Try again.' };
            }
            paint();
          }
        }, [bi({ vi: 'Xem kết quả', en: 'Check' })]);
        wrap.appendChild(checkBtn);

        wrap.appendChild(h('div.rs-msg', { 'data-role': 'msg-predict', 'aria-live': 'polite' }, [bi(state.pMsg)]));
      }

      host.appendChild(wrap);
      if (role) { var back = host.querySelector('[data-role="' + role + '"]'); if (back) back.focus(); }
      var now = state.tab === 'cross' ? state.msg : state.pMsg;
      if (now !== said) { said = now; if (KL.speak) KL.speak.say(now); }
    }

    paint();
  }

  render.model = model;
  render.art = art;
  KL.registerWidget('s1-road-safety/crossing', render);
})(typeof window !== 'undefined' ? window : globalThis);

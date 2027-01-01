/* Widget for p8-brake-light: (1) change one thing from an assumed motorbike
 * (key ON, nobody braking, brake light OFF) and predict stays off, lights then turns off,
 * or stays lit nonstop; (2) identify the part as A (battery), B (switch), or C (brake light).
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [1, 0, 0, 2, 2, 1]. Game 2 answer sequence: [0, 2, 2, 1, 1, 0]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|km\/h|m\/s|cd|s|giây|lần|câu|xe|đèn|chặng)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (mm|cm|m|km\/h|m\/s|cd|s|seconds?|times?|cases?|bikes?|lights?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  /* ---------- pure SVG string drawing helpers ---------- */
  var INK = '#0f172a', WIRE = '#1d4ed8', BLUE = '#2563eb', SW = '#ea580c',
    LAMP_ON = '#dc2626', LAMP_OFF = '#cbd5e1', BATT = '#e2e8f0', BIKE = '#bae6fd',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155';

  function path(d, stroke, w, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || LINE) +
      '" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + (fill || 'none') + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function circle(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + '/>';
  }

  /* Bình ắc quy: hộp xám có dấu + và - */
  function battery(x, y, w, h) {
    return rect(x, y, w, h, BATT, '#475569', 2, 5) +
      rect(x + 6, y - 5, 10, 5, '#475569', '#475569', 1, 2) +
      rect(x + w - 16, y - 5, 10, 5, '#475569', '#475569', 1, 2) +
      path('M' + (x + 11) + ',' + (y + 10) + ' V' + (y + 20) + ' M' + (x + 6) + ',' + (y + 15) + ' H' + (x + 16), RED, 2.2) +
      path('M' + (x + w - 16) + ',' + (y + 15) + ' H' + (x + w - 6), INK, 2.2);
  }

  /* Công tắc: hai chấm với thanh ngắn màu cam; closed=true thì nằm ngang nối liền */
  function sw(x, y, len, closed) {
    var x2 = x + len;
    var arm = closed
      ? path('M' + x + ',' + y + ' L' + x2 + ',' + y, SW, 3.5)
      : path('M' + x + ',' + y + ' L' + (x2 - 4) + ',' + (y - 12), SW, 3.5);
    return arm + circle(x, y, 4, SW, INK, 1.2) + circle(x2, y, 4, SW, INK, 1.2);
  }

  /* Đèn thắng: hình tròn đỏ (sáng) hoặc xám nhạt (tắt) */
  function lamp(cx, cy, r, on) {
    var s = circle(cx, cy, r, on ? LAMP_ON : LAMP_OFF, on ? '#991b1b' : '#475569', 2);
    if (on) {
      s += path('M' + (cx - r - 6) + ',' + cy + ' H' + (cx - r - 12) +
        ' M' + (cx + r + 6) + ',' + cy + ' H' + (cx + r + 12) +
        ' M' + cx + ',' + (cy - r - 6) + ' V' + (cy - r - 12) +
        ' M' + cx + ',' + (cy + r + 6) + ' V' + (cy + r + 12), LAMP_ON, 2);
    }
    return s;
  }

  /* Xe máy đơn giản màu xanh nhạt có hai bánh tròn và đèn sau */
  function bike(x, y, lit) {
    return circle(x + 22, y + 54, 16, '#f8fafc', INK, 3) +
      circle(x + 98, y + 54, 16, '#f8fafc', INK, 3) +
      path('M' + (x + 22) + ',' + (y + 54) + ' L' + (x + 42) + ',' + (y + 28) + ' L' + (x + 86) + ',' + (y + 28) + ' L' + (x + 98) + ',' + (y + 54) + ' Z', '#0284c7', 2, BIKE) +
      path('M' + (x + 84) + ',' + (y + 28) + ' L' + (x + 76) + ',' + (y + 10) + ' L' + (x + 90) + ',' + (y + 8), INK, 2.8) +
      rect(x + 34, y + 20, 34, 8, '#334155', INK, 1.4, 3) +
      lamp(x + 18, y + 26, 7, lit);
  }

  /* Sơ đồ 2 công tắc (handClosed, footClosed) dẫn chung tới đèn thắng */
  function circuit(x, y, handClosed, footClosed, lit) {
    return battery(x, y + 28, 42, 34) +
      path('M' + (x + 11) + ',' + (y + 23) + ' V' + y + ' H' + (x + 80), WIRE, 2.4) +
      path('M' + (x + 62) + ',' + y + ' V' + (y + 44) + ' H' + (x + 80), WIRE, 2.4) +
      sw(x + 80, y, 36, handClosed) +
      sw(x + 80, y + 44, 36, footClosed) +
      path('M' + (x + 116) + ',' + y + ' H' + (x + 144) + ' V' + (y + 44) + ' H' + (x + 116), WIRE, 2.4) +
      path('M' + (x + 144) + ',' + (y + 22) + ' H' + (x + 178), WIRE, 2.4) +
      lamp(x + 190, y + 22, 12, lit) +
      path('M' + (x + 190) + ',' + (y + 34) + ' V' + (y + 76) + ' H' + (x + 31) + ' V' + (y + 62), WIRE, 2.4);
  }

  /* ---------- Game 1: Đèn thắng ra sao? [1, 0, 0, 2, 2, 1] ---------- */
  var LAMP_OPTS = [
    q('Vẫn tắt', 'Stays off'),
    q('Sáng, buông ra thì tắt', 'Lights, then turns off'),
    q('Sáng hoài không tắt', 'Stays lit nonstop')
  ];
  var LAMP_RES = [
    q('vẫn tắt', 'stays off'),
    q('sáng, buông thì tắt', 'lights then turns off'),
    q('sáng hoài không tắt', 'stays lit nonstop')
  ];
  var LAMP = [
    {
      id: 's1', game: 'lamp', kind: 'hand', answer: 1, opts: LAMP_OPTS,
      tag: q('bóp thắng tay rồi buông', 'squeeze hand brake, release'),
      ask: q('Xe mẫu giả sử đã mở chìa khoá, chưa ai thắng. Người lái chỉ bóp thắng tay rồi buông ra. Đèn thắng ra sao?',
        'Assumed motorbike has key ON, nobody braking. Rider squeezes only the hand brake then releases it. What does the brake light do?'),
      why: q('Mạch kín lúc bóp nên đèn sáng; buông tay lò xo mở công tắc, mạch hở, đèn tắt.',
        'Closed circuit lights the lamp while squeezed; releasing opens the switch so it turns off.')
    },
    {
      id: 's2', game: 'lamp', kind: 'horn', answer: 0, opts: LAMP_OPTS,
      tag: q('chỉ bấm còi xe', 'press only the horn'),
      ask: q('Xe mẫu giả sử đã mở chìa khoá, chưa ai thắng. Người lái chỉ bấm còi xe. Đèn thắng ra sao?',
        'Assumed motorbike has key ON, nobody braking. Rider only presses the horn button. What does the brake light do?'),
      why: q('Còi nằm đường mạch khác; hai công tắc thắng vẫn mở nên mạch đèn hở, đèn vẫn tắt.',
        'The horn is on another circuit; both brake switches stay open so the brake light stays off.')
    },
    {
      id: 's3', game: 'lamp', kind: 'steer', answer: 0, opts: LAMP_OPTS,
      tag: q('chỉ vặn tay lái qua trái', 'turn handlebar left only'),
      ask: q('Xe mẫu giả sử đã mở chìa khoá, chưa ai thắng. Người lái chỉ vặn tay lái qua trái. Đèn thắng ra sao?',
        'Assumed motorbike has key ON, nobody braking. Rider only turns the handlebar left. What does the brake light do?'),
      why: q('Không có công tắc thắng nào đóng; mạch đèn thắng vẫn hở nên đèn tắt.',
        'Neither brake switch closes; the brake light circuit stays open and the light stays off.')
    },
    {
      id: 's4', game: 'lamp', kind: 'stuck', answer: 2, opts: LAMP_OPTS,
      tag: q('công tắc chân kẹt đóng', 'foot switch stuck closed'),
      ask: q('Xe mẫu giả sử đã mở chìa khoá, chưa ai thắng. Công tắc thắng chân bị kẹt ở chỗ đóng. Đèn thắng ra sao?',
        'Assumed motorbike has key ON, nobody braking. The foot brake switch is stuck closed. What does the brake light do?'),
      why: q('Đường qua công tắc chân khép kín liên tục nên đèn thắng sáng hoài không tắt.',
        'The foot-switch path stays continuously closed, keeping the brake light lit nonstop.')
    },
    {
      id: 's5', game: 'lamp', kind: 'touch', answer: 2, opts: LAMP_OPTS,
      tag: q('hai đầu công tắc chạm nhau', 'switch wire ends touch'),
      ask: q('Xe mẫu giả sử đã mở chìa khoá, chưa ai thắng. Hai đầu dây ở công tắc tay chạm dính vô nhau. Đèn thắng ra sao?',
        'Assumed motorbike has key ON, nobody braking. The two wire ends at the hand switch touch together. What does the brake light do?'),
      why: q('Hai đầu dây chạm nhau làm mạch kín liên tục qua nhánh tay thắng nên đèn sáng hoài.',
        'Touching wire ends keep the hand-brake branch closed nonstop, so the light stays lit.')
    },
    {
      id: 's6', game: 'lamp', kind: 'foot', answer: 1, opts: LAMP_OPTS,
      tag: q('đạp thắng chân rồi buông', 'press foot brake, release'),
      ask: q('Xe mẫu giả sử đã mở chìa khoá, chưa ai thắng. Người lái chỉ đạp thắng chân rồi buông ra. Đèn thắng ra sao?',
        'Assumed motorbike has key ON, nobody braking. Rider presses only the foot brake then releases it. What does the brake light do?'),
      why: q('Công tắc chân đóng làm kín mạch nên đèn sáng; buông chân lò xo mở lại, đèn tắt.',
        'Closing the foot switch completes the loop to light the lamp; releasing opens it again.')
    }
  ];

  /* ---------- Game 2: Bộ phận nào đây? [0, 2, 2, 1, 1, 0] ---------- */
  var PART_OPTS = [
    q('A. Bình ắc quy', 'A. Battery'),
    q('B. Công tắc', 'B. Switch'),
    q('C. Đèn thắng', 'C. Brake light')
  ];
  var PART = [
    {
      id: 'd1', game: 'part', kind: 'power', answer: 0, opts: PART_OPTS,
      tag: q('cấp điện cho cả mạch', 'powers the circuit'),
      resTag: q('A. bình ắc quy', 'A. battery'),
      ask: q('Bộ phận làm nguồn điện, cấp điện cho cả mạch đèn thắng trên xe. Đây là bộ phận nào?',
        'The power source that supplies electricity to the motorbike brake-light circuit. Which part is this?'),
      why: q('Bình ắc quy là nguồn điện cấp điện cho mạch trên xe máy.',
        'The battery is the power source supplying the motorbike circuit.')
    },
    {
      id: 'd2', game: 'part', kind: 'red', answer: 2, opts: PART_OPTS,
      tag: q('phát ánh sáng đỏ sau xe', 'shines red at the rear'),
      resTag: q('C. đèn thắng', 'C. brake light'),
      ask: q('Bộ phận nằm phía sau đuôi xe, phát ánh sáng đỏ báo hiệu khi xe thắng. Đây là bộ phận nào?',
        'The rear part that shines bright red to signal when the bike brakes. Which part is this?'),
      why: q('Đèn thắng nằm sau đuôi xe và phát ánh sáng màu đỏ.',
        'The brake light sits at the rear and emits red light.')
    },
    {
      id: 'd3', game: 'part', kind: 'light', answer: 2, opts: PART_OPTS,
      tag: q('đổi điện năng ra ánh sáng', 'turns electricity to light'),
      resTag: q('C. đèn thắng', 'C. brake light'),
      ask: q('Bộ phận nhờ tác dụng phát sáng của dòng điện mà biến điện năng thành quang năng. Đây là bộ phận nào?',
        'The part that uses the light effect of current to turn electrical energy into light. Which part is this?'),
      why: q('Đèn thắng dùng tác dụng phát sáng để biến điện năng thành quang năng.',
        'The brake light uses the light effect to convert electrical energy into light.')
    },
    {
      id: 'd4', game: 'part', kind: 'toggle', answer: 1, opts: PART_OPTS,
      tag: q('làm mạch kín hoặc hở', 'closes or opens circuit'),
      resTag: q('B. công tắc', 'B. switch'),
      ask: q('Bộ phận đóng lại để mạch điện kín và mở ra để mạch điện hở. Đây là bộ phận nào?',
        'The part that closes to complete the circuit and opens to break it. Which part is this?'),
      why: q('Công tắc có nhiệm vụ đóng cho mạch kín hoặc mở cho mạch hở.',
        'A switch closes to complete the circuit or opens to break it.')
    },
    {
      id: 'd5', game: 'part', kind: 'lever', answer: 1, opts: PART_OPTS,
      tag: q('nhúc nhích theo tay thắng', 'moves with brake lever'),
      resTag: q('B. công tắc', 'B. switch'),
      ask: q('Bộ phận nhỏ gắn sát tay thắng, có lò xo nhúc nhích mỗi khi người lái bóp hay buông. Đây là bộ phận nào?',
        'The small spring-loaded part beside the brake lever that moves whenever the rider squeezes or releases. Which part is this?'),
      why: q('Công tắc thắng tay nhúc nhích theo tay thắng nhờ lò xo.',
        'The hand-brake switch moves with the brake lever using a spring.')
    },
    {
      id: 'd6', game: 'part', kind: 'poles', answer: 0, opts: PART_OPTS,
      tag: q('có cực dương và cực âm', 'has + and − terminals'),
      resTag: q('A. bình ắc quy', 'A. battery'),
      ask: q('Bộ phận có hai cực dương (+) và cực âm (−) để nối dây dẫn trong xe. Đây là bộ phận nào?',
        'The part with positive (+) and negative (−) terminals where circuit wires connect. Which part is this?'),
      why: q('Bình ắc quy có cực dương (+) và cực âm (−) để nối dây dẫn.',
        'The battery has positive (+) and negative (−) terminals for wiring.')
    }
  ];

  var GAMES = [
    {
      id: 'lamp', task: 'p8dv-t1',
      name: q('Đèn thắng ra sao?', 'What does the brake light do?'),
      rule: q('Mỗi ca đổi đúng một thứ so với xe mẫu giả sử: chìa khoá mở, không ai thắng, đèn tắt. Đoán trước rồi mới xem kết quả.',
        'Each case changes one thing from an assumed motorbike: key ON, nobody braking, light OFF. Guess first, then see the result.'),
      cases: LAMP
    },
    {
      id: 'part', task: 'p8dv-t2',
      name: q('Bộ phận nào đây?', 'Which part is this?'),
      rule: q('Đọc từng mô tả về mạch đèn thắng xe máy rồi chọn bộ phận A, B hay C.',
        'Read each clue about the motorbike brake-light circuit and pick A, B, or C.'),
      cases: PART
    }
  ];

  var NEED = 4;

  function lampBadge(ans) {
    var col = ans === 0 ? SLATE : ans === 1 ? GREEN : RED;
    var bg = ans === 0 ? '#e2e8f0' : ans === 1 ? '#dcfce7' : '#fee2e2';
    var s = rect(322, 82, 62, 60, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += lamp(353, 112, 13, false);
    else if (ans === 1) s += lamp(353, 112, 12, true);
    else s += lamp(353, 112, 14, true);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'lamp') {
      var lit = done && c.answer !== 0;
      if (c.kind === 'hand') {
        s += circuit(48, 72, true, false, lit);
      } else if (c.kind === 'horn') {
        s += bike(84, 72, false) + circle(246, 108, 18, '#fef08a', AMBER, 2) +
          path('M268,98 Q278,108 268,118', AMBER, 2.5);
      } else if (c.kind === 'steer') {
        s += bike(84, 72, false) + KL.svg.arrow(226, 94, 198, 94, BLUE, 3);
      } else if (c.kind === 'stuck') {
        s += circuit(48, 72, false, true, lit);
      } else if (c.kind === 'touch') {
        s += circuit(48, 72, true, false, lit) + circle(146, 72, 10, 'none', RED, 2);
      } else {
        s += circuit(48, 72, false, true, lit);
      }

      if (!done) {
        s += KL.svg.t(353, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 224, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? SLATE : c.answer === 1 ? GREEN : RED;
        s += '<g class="found" data-ans="' + c.answer + '">' + lampBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 224, LAMP_RES[c.answer].vi, LAMP_RES[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: part */
    if (c.kind === 'power') {
      s += battery(116, 92, 82, 56);
    } else if (c.kind === 'red') {
      s += bike(86, 74, true);
    } else if (c.kind === 'light') {
      s += lamp(156, 114, 24, true);
    } else if (c.kind === 'toggle') {
      s += path('M88,118 H128 M184,118 H224', WIRE, 3) + sw(128, 118, 56, false);
    } else if (c.kind === 'lever') {
      s += path('M92,102 L196,102 L212,126', INK, 4) + sw(136, 134, 42, true);
    } else {
      s += battery(116, 92, 82, 56) + path('M127,87 V66 M187,87 V66', WIRE, 2.5);
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 224, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 224, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-brake-light-w', '.p8dv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8dv .wk-seg{flex-wrap:wrap}.p8dv .wk-seg button{min-height:46px;min-width:48px}.p8dv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8dv'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      var btnsEl = btns.map(function (b) { return b.el; });
      var segEl = role === 'mode'
        ? h('div.wk-seg', { role: 'group', 'data-role': 'mode' }, btnsEl)
        : role === 'case'
          ? h('div.wk-seg', { role: 'group', 'data-role': 'case' }, btnsEl)
          : h('div.wk-seg', { role: 'group', 'data-role': 'pick' }, btnsEl);
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        segEl
      ]);
    }

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình mạch đèn thắng xe máy cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Motorbike brake-light circuit picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) {
        if (ctx && ctx.done) ctx.done(GAMES[g].task);
        else if (ctx && ctx.completeTask) ctx.completeTask(GAMES[g].task);
      }
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }

    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, LAMP: LAMP, PART: PART, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, circle: circle, battery: battery, sw: sw, lamp: lamp, bike: bike, circuit: circuit }
  };
  KL.registerWidget('p8-brake-light/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

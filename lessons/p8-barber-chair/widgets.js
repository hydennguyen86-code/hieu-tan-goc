/* Widget: p8-barber-chair/lab — Phòng thử ghế hớt tóc / Barber chair lab
 * Hai trò chơi đoán trước:
 * 1. "Ghế lên nhiều hay ít?" (6 ca, 3 chọn: 0 ít hơn 8 cm, 1 gần như vẫn thế, 2 nhiều hơn 8 cm, dãy [1, 0, 0, 2, 2, 1])
 * 2. "Bộ phận nào đang làm?" (6 ca, 3 chọn A = pít-tông nhỏ, B = van một chiều, C = pít-tông lớn, dãy [0, 2, 2, 1, 1, 0])
 * NEED = 4. Helpers exposed on mount.model.draw and reused by lesson.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    AMBER = '#d97706', SLATE = '#64748b', LINE = '#334155',
    CHAIR = '#991b1b', CHAIR_LT = '#b91c1c', POST = '#94a3b8',
    OIL = '#f59e0b', OIL_LT = '#fde68a', OIL_FLOW = '#c2410c',
    VALVE = '#2563eb', PISTON = '#94a3b8';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|cm|cm²|cm³|m|lần|cái|câu|ghế|quyển|lớp|phút|giây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (kg|cm|cm²|cm³|m|times?|pushes?|cases?|chairs?|books?|min|s)(?![a-z²³])/g, '$1\u00a0$2');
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

  function path(d, stroke, sw, fill, extra) {
    return '<path d="' + d + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) +
      '" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>';
  }
  function rect(x, y, w, hh, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="' + (rx || 0) +
      '" fill="' + fill + '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"' + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, sw) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill +
      '" stroke="' + (stroke || 'none') + '" stroke-width="' + (sw || 0) + '"/>';
  }

  function chair(cx, yBase, lift, seatFill) {
    var col = seatFill || CHAIR;
    var ySeat = yBase - 46 - (lift || 0);
    return rect(cx - 28, yBase - 8, 56, 8, POST, LINE, 1.8, 3) +
      rect(cx - 10, ySeat + 10, 20, yBase - ySeat - 18, POST, LINE, 1.8, 3) +
      path('M' + (cx - 10) + ',' + (yBase - 14) + ' H' + (cx - 42), LINE, 4.5) +
      rect(cx - 32, ySeat, 64, 12, col, '#450a0a', 1.8, 4) +
      rect(cx + 18, ySeat - 42, 14, 44, col, '#450a0a', 1.8, 4);
  }

  function hydraulic(x0, y0, wSmall, wBig, valveOpen) {
    var sW = wSmall || 24, bW = wBig || 62;
    var sx = x0, bx = x0 + sW + 52;
    var s = rect(sx, y0 + 26, sW, 74, OIL_LT, LINE, 2, 3, ' data-sw="' + sW + '"') +
      rect(bx, y0 + 18, bW, 82, OIL_LT, LINE, 2, 3, ' data-bw="' + bW + '"') +
      rect(sx + sW - 2, y0 + 76, 56, 20, OIL_LT, LINE, 2, 2) +
      rect(sx + 2, y0 + 54, sW - 4, 44, OIL, 'none', 0, 1) +
      rect(bx + 2, y0 + 48, bW - 4, 50, OIL, 'none', 0, 1) +
      rect(sx + sW - 1, y0 + 78, 54, 16, OIL, 'none', 0, 0) +
      rect(sx + 2, y0 + 38, sW - 4, 16, PISTON, LINE, 1.8, 2) +
      rect(sx + sW / 2 - 4, y0 + 8, 8, 30, POST, LINE, 1.6, 2) +
      rect(bx + 2, y0 + 32, bW - 4, 16, PISTON, LINE, 1.8, 2) +
      rect(bx + bW / 2 - 7, y0 + 2, 14, 30, POST, LINE, 1.6, 2);
    var vx = sx + sW + 26;
    if (valveOpen) {
      s += path('M' + vx + ',' + (y0 + 78) + ' L' + (vx + 10) + ',' + (y0 + 84), VALVE, 4);
    } else {
      s += path('M' + vx + ',' + (y0 + 78) + ' V' + (y0 + 94), VALVE, 4);
    }
    return s;
  }

  var LIFT_OPTS = [
    q('Ít hơn 8 cm', 'Less than 8 cm'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nhiều hơn 8 cm', 'More than 8 cm')
  ];
  var LIFT_RES = [
    q('ít hơn 8 cm', 'less than 8 cm'),
    q('gần như vẫn thế', 'about the same'),
    q('nhiều hơn 8 cm', 'more than 8 cm')
  ];

  var LIFT_CASES = [
    { id: 'leather', game: 'lift', answer: 1, opts: LIFT_OPTS,
      tag: q('bọc da ghế màu khác', 'change chair leather colour'),
      ask: q('Giả sử ghế mẫu đạp 8 cái thì lên 8 cm. Nếu bọc lại da ghế màu khác rồi đạp 8 cái thì sao?',
        'Suppose 8 pushes lift the model chair 8 cm. If the seat leather colour is changed and pushed 8 times, what happens?'),
      why: q('Vẫn khoảng 8 cm: màu bọc da ghế không đổi lượng dầu hay cỡ pít-tông trong trụ.',
        'Still about 8 cm: leather colour does not change the oil volume or piston size inside.') },
    { id: 'halfpush', game: 'lift', answer: 0, opts: LIFT_OPTS,
      tag: q('mỗi cái chỉ đạp nửa chừng', 'push pedal only halfway'),
      ask: q('Giả sử ghế mẫu đạp 8 cái thì lên 8 cm. Nếu mỗi cái chỉ đạp xuống nửa chừng trong 8 cái thì sao?',
        'Suppose 8 full pushes lift the chair 8 cm. If each of the 8 pushes goes only halfway down, what happens?'),
      why: q('Giả sử lên dưới 8 cm: mỗi cái đẩy qua ít dầu hơn nên pít-tông lớn nhích ít hơn.',
        'Suppose under 8 cm: each half push moves less oil so the large piston rises less.') },
    { id: 'widebig', game: 'lift', answer: 0, opts: LIFT_OPTS,
      tag: q('pít-tông lớn rộng gấp đôi', 'double the large piston area'),
      ask: q('Giả sử ghế mẫu đạp 8 cái thì lên 8 cm. Nếu thay pít-tông lớn rộng gấp đôi rồi đạp 8 cái thì sao?',
        'Suppose 8 pushes lift the chair 8 cm. If the large piston area is doubled for 8 pushes, what happens?'),
      why: q('Giả sử lên dưới 8 cm: cùng lượng dầu trải lên diện tích gấp đôi nên chiều cao chỉ còn một nửa.',
        'Suppose under 8 cm: the same oil spreads over twice the area, giving half the lift.') },
    { id: 'sixteen', game: 'lift', answer: 2, opts: LIFT_OPTS,
      tag: q('đạp 16 cái thay vì 8', 'push 16 times instead of 8'),
      ask: q('Giả sử ghế mẫu đạp 8 cái thì lên 8 cm. Nếu thợ đạp đều 16 cái thay vì 8 cái thì sao?',
        'Suppose 8 pushes lift the chair 8 cm. If the barber pushes 16 times instead of 8, what happens?'),
      why: q('Giả sử lên vượt 8 cm: số lần đạp gấp đôi nên lượng dầu đưa qua dưới pít-tông lớn gấp đôi.',
        'Suppose over 8 cm: twice as many pushes move twice as much oil under the large piston.') },
    { id: 'widesmall', game: 'lift', answer: 2, opts: LIFT_OPTS,
      tag: q('pít-tông nhỏ rộng hơn', 'use a wider small piston'),
      ask: q('Giả sử ghế mẫu đạp 8 cái thì lên 8 cm. Nếu thay pít-tông nhỏ rộng hơn nên mỗi cái đẩy nhiều dầu hơn thì sao?',
        'Suppose 8 pushes lift the chair 8 cm. If a wider small piston moves more oil per push, what happens?'),
      why: q('Giả sử lên vượt 8 cm: 8 cái đưa qua nhiều dầu hơn dưới pít-tông lớn nên ghế lên cao hơn.',
        'Suppose over 8 cm: 8 pushes move more oil under the large piston, lifting the seat higher.') },
    { id: 'mirror', game: 'lift', answer: 1, opts: LIFT_OPTS,
      tag: q('đổi tấm gương trước ghế', 'swap the front wall mirror'),
      ask: q('Giả sử ghế mẫu đạp 8 cái thì lên 8 cm. Nếu tiệm đổi tấm gương treo tường trước ghế rồi đạp 8 cái thì sao?',
        'Suppose 8 pushes lift the chair 8 cm. If the salon swaps the wall mirror in front of the chair, what happens?'),
      why: q('Vẫn khoảng 8 cm: tấm gương trên tường không dính dáng tới dầu và hai pít-tông trong trụ ghế.',
        'Still about 8 cm: the wall mirror does not affect the oil or pistons inside the post.') }
  ];

  var PART_OPTS = [
    q('A. Pít-tông nhỏ', 'A. Small piston'),
    q('B. Van một chiều', 'B. One-way valve'),
    q('C. Pít-tông lớn', 'C. Large piston')
  ];

  var PART_CASES = [
    { id: 'pedal', game: 'part', answer: 0, opts: PART_OPTS,
      tag: q('đi xuống cùng bàn đạp', 'moves down with the pedal'),
      resTag: q('A. Pít-tông nhỏ', 'A. Small piston'),
      ask: q('Bộ phận nào nối với bàn đạp và đi xuống ép vô dầu mỗi khi chú thợ đạp chân?',
        'Which part connects to the pedal and moves down into the oil on each push?'),
      why: q('Pít-tông nhỏ gắn với bàn đạp, đi xuống để nén lực trực tiếp vào phần dầu bên dưới.',
        'The small piston links to the pedal and presses straight into the oil below.') },
    { id: 'seat', game: 'part', answer: 2, opts: PART_OPTS,
      tag: q('đỡ cái ghế và người ngồi', 'holds the seat and person'),
      resTag: q('C. Pít-tông lớn', 'C. Large piston'),
      ask: q('Bộ phận nào đỡ thẳng cái ghế và người ngồi, nhích lên từng chút sau mỗi lần đạp?',
        'Which part directly supports the chair and person, rising slightly on each push?'),
      why: q('Pít-tông lớn nằm dưới mặt ghế, nhận lực đẩy từ dầu để nâng cả ghế và người ngồi.',
        'The large piston sits beneath the seat and takes the oil push to lift seat and person.') },
    { id: 'widest', game: 'part', answer: 2, opts: PART_OPTS,
      tag: q('diện tích rộng nhất, lực lớn', 'widest area, largest force'),
      resTag: q('C. Pít-tông lớn', 'C. Large piston'),
      ask: q('Bộ phận nào có diện tích rộng nhất nên nhận lực đẩy lên lớn nhất khi áp suất truyền tới?',
        'Which part has the widest area and receives the biggest upward force from the pressure?'),
      why: q('Cùng một áp suất, pít-tông lớn có diện tích rộng nhất nên nhận lực đẩy F = p × S lớn nhất.',
        'At the same pressure, the widest piston receives the greatest upward force F = p × S.') },
    { id: 'noback', game: 'part', answer: 1, opts: PART_OPTS,
      tag: q('cho dầu qua, chặn chảy ngược', 'lets oil pass, blocks backflow'),
      resTag: q('B. Van một chiều', 'B. One-way valve'),
      ask: q('Bộ phận nào chỉ cho dầu đi qua dưới ghế chứ không cho dầu chảy ngược về khi nhả chân?',
        'Which part lets oil flow under the seat while stopping it from flowing back when released?'),
      why: q('Van một chiều mở khi dầu bị đẩy tới và tự đóng lại để dầu không chảy ngược về.',
        'The one-way valve opens when oil is pushed through and shuts to block backflow.') },
    { id: 'flap', game: 'part', answer: 1, opts: PART_OPTS,
      tag: q('nắp nhỏ nằm trong ống nối', 'small flap inside the pipe'),
      resTag: q('B. Van một chiều', 'B. One-way valve'),
      ask: q('Nắp nhỏ nằm ngay trong ống nối giữa hai xi lanh, mở ra khi dầu bị ép tới là bộ phận nào?',
        'Which small flap sits inside the pipe between both cylinders and opens when oil is pushed?'),
      why: q('Van một chiều đặt ngay trong ống nối để kiểm soát chiều chảy của dầu giữa hai xi lanh.',
        'The one-way valve sits in the connecting pipe to control oil flow direction.') },
    { id: 'narrow', game: 'part', answer: 0, opts: PART_OPTS,
      tag: q('hẹp, mỗi lần đẩy ít dầu', 'narrow, moves little oil'),
      resTag: q('A. Pít-tông nhỏ', 'A. Small piston'),
      ask: q('Bộ phận nào có diện tích hẹp nên mỗi lần đi xuống chỉ đẩy đi một ít dầu?',
        'Which part has a narrow area so each downward stroke pushes only a small volume of oil?'),
      why: q('Pít-tông nhỏ có tiết diện hẹp nên mỗi lần đạp chỉ đưa qua một lượng dầu nhỏ.',
        'The small piston is narrow, so each push sends only a small volume of oil across.') }
  ];

  var GAMES = [
    {
      id: 'lift', task: 'p8gh-t1',
      name: q('Ghế lên nhiều hay ít?', 'Does the chair rise more or less?'),
      rule: q('Mỗi ca đổi đúng một thứ so với ghế mẫu giả sử đạp 8 cái lên 8 cm. Đoán độ cao thay đổi thế nào.',
        'Each case changes one thing from a supposed chair lifted 8 cm in 8 pushes. Predict the height change.'),
      cases: LIFT_CASES
    },
    {
      id: 'part', task: 'p8gh-t2',
      name: q('Bộ phận nào đang làm?', 'Which part is at work?'),
      rule: q('Đọc mô tả việc đang làm trong trụ ghế rồi chọn A = pít-tông nhỏ, B = van một chiều hay C = pít-tông lớn.',
        'Read the job inside the chair post and pick A = small piston, B = one-way valve or C = large piston.'),
      cases: PART_CASES
    }
  ];

  var NEED = 4;

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'lift') {
      if (c.id === 'leather') {
        s += chair(116, 174, 10, '#334155') + chair(236, 174, 10, CHAIR);
      } else if (c.id === 'halfpush') {
        s += hydraulic(42, 62, 24, 62, true) + KL.svg.arrow(54, 48, 54, 64, OIL_FLOW, 3) +
          path('M22,64 H82', SLATE, 1.8, 'none', ' stroke-dasharray="5 4"');
      } else if (c.id === 'widebig') {
        s += hydraulic(28, 62, 22, 118, true);
      } else if (c.id === 'sixteen') {
        s += chair(114, 174, 12, CHAIR) +
          rect(190, 94, 88, 44, '#ffffff', BLUE, 2, 8) +
          KL.svg.t(234, 123, '16×', '16×', { size: 24, weight: 800, fill: BLUE });
      } else if (c.id === 'widesmall') {
        s += hydraulic(40, 62, 46, 62, true);
      } else {
        s += chair(114, 174, 10, CHAIR) +
          rect(206, 56, 70, 96, '#e0f2fe', LINE, 2.5, 6) +
          path('M220,76 L246,96 M232,110 L262,130', '#ffffff', 3);
      }
      if (!done) {
        s += KL.svg.t(352, 122, '?', '?', { size: 36, weight: 800, fill: RED });
        s += KL.svg.t(200, 222, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var col = c.answer === 2 ? GREEN : c.answer === 1 ? BLUE : RED;
        var bg = c.answer === 2 ? '#dcfce7' : c.answer === 1 ? '#dbeafe' : '#fee2e2';
        s += '<g class="found" data-ans="' + c.answer + '">' +
          rect(322, 84, 60, 58, bg, col, 2.5, 10) +
          (c.answer === 2 ? KL.svg.arrow(352, 130, 352, 96, GREEN, 4.5) :
            c.answer === 1 ? path('M337,108 H367 M337,118 H367', BLUE, 4) :
            KL.svg.arrow(352, 96, 352, 130, RED, 4.5)) +
          '</g>';
        s += KL.svg.t(200, 222, LIFT_RES[c.answer].vi, LIFT_RES[c.answer].en, { size: 22, weight: 800, fill: col });
      }
      return s;
    }

    s += hydraulic(52, 62, 26, 72, c.id === 'flap');
    if (c.id === 'pedal' || c.id === 'narrow') {
      s += rect(46, 88, 38, 34, 'none', AMBER, 3, 6);
    } else if (c.id === 'seat' || c.id === 'widest') {
      s += rect(124, 82, 84, 34, 'none', AMBER, 3, 6);
    } else {
      s += rect(86, 130, 36, 34, 'none', AMBER, 3, 6);
    }

    if (!done) {
      s += KL.svg.t(351, 122, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 222, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(316, 80, 70, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(351, 122, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 222, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-barber-chair-w', '.p8gh .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8gh .wk-seg{flex-wrap:wrap}.p8gh .wk-seg button{min-height:46px;min-width:48px}.p8gh .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8gh'), redraw = [];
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
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình ghế hớt tóc hoặc sơ đồ trụ dầu cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Assumed barber chair or hydraulic post picture for the chosen case. Result shows only after the guess.')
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
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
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
    marks: marks, GAMES: GAMES, NEED: NEED,
    draw: { path: path, rect: rect, dot: dot, chair: chair, hydraulic: hydraulic }
  };
  KL.registerWidget('p8-barber-chair/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

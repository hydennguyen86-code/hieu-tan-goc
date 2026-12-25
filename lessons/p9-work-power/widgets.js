/* Widget for p9-work-power: guess the work of a force, then guess which machine has more power.
 * Every guess comes before its result; only the first guess of a case counts. All numbers are made up. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }

  function work(F, s) { return Number(F) * Number(s); }
  function power(A, t) { return Number(t) > 0 ? Number(A) / Number(t) : 0; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. Right ones are kept. */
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

  function group(n, sep) { return String(n).replace(/\B(?=(\d{3})+$)/g, sep); }
  function num(n) { return q(group(n, ' '), group(n, ',')); }
  function unit(n, u) { var v = num(n); return q(v.vi + ' ' + u, v.en + ' ' + u); }

  /* F in N; s = metres gone along the direction of the force; options in J */
  var WORKS = [
    { id: 'w1', scene: 'winch', F: 200, s: 3, options: [600, 3600, 100], answer: 0,
      ask: q('Tời kéo đều thùng gạch lên thẳng 3 m trong 6 giây. Lực kéo 200 N sinh công bao nhiêu?', 'A winch pulls a crate of bricks steadily straight up 3 m in 6 seconds. How much work does the 200 N pull do?'),
      why: q('Lực hướng lên, thùng cũng đi lên 3 m. Thời gian không có mặt trong công thức tính công.', 'The force points up and the crate goes up 3 m. Time plays no part in the work.') },
    { id: 'w2', scene: 'carry', F: 90, s: 0, options: [450, 18, 0], answer: 2,
      ask: q('Người này đội thùng hàng đi ngang 5 m. Lực nâng 90 N sinh công bao nhiêu?', 'This person carries a box 5 m along level ground. How much work does the 90 N upward force do?'),
      why: q('Lực nâng hướng lên, còn thùng chỉ đi ngang. Theo hướng của lực, thùng không đi được chút nào.', 'The force points up, but the box only goes sideways. It moves no distance along the force.') },
    { id: 'w3', scene: 'sled', F: 120, s: 4, options: [124, 30, 480], answer: 2,
      ask: q('Dây kéo xe trượt đi ngang 4 m. Lực kéo 120 N cũng nằm ngang. Lực kéo sinh công bao nhiêu?', 'A rope pulls a sled 4 m along the ground. The 120 N pull is also horizontal. How much work does it do?'),
      why: q('Xe đi đúng hướng của lực, nên tính cả 4 m.', 'The sled goes exactly the way the force points, so all 4 m count.') },
    { id: 'w4', scene: 'stuck', F: 250, s: 0, options: [2000, 0, 250], answer: 1,
      ask: q('Con đẩy tủ bằng lực 250 N suốt 8 giây, tủ không nhúc nhích. Lực đẩy sinh công bao nhiêu?', 'You push a cupboard with 250 N for 8 seconds and it does not move. How much work does the push do?'),
      why: q('Tủ đứng yên nên quãng đường bằng 0, dù con đẩy lâu đến đâu.', 'The cupboard stays put, so the distance is 0 however long you push.') },
    { id: 'w5', scene: 'crane', F: 800, s: 2, options: [4800, 1600, 400], answer: 1,
      ask: q('Cần cẩu nâng đều thùng hàng lên 2 m rồi đưa ngang 4 m. Lực nâng 800 N sinh công bao nhiêu?', 'A crane lifts a crate steadily by 2 m, then moves it 4 m sideways. How much work does the 800 N lifting force do?'),
      why: q('Chỉ đoạn đi lên 2 m là theo hướng của lực nâng. Đoạn đi ngang không tính.', 'Only the 2 m going up is along the lifting force. The sideways part does not count.') },
    { id: 'w6', scene: 'slope', F: 150, s: 3, options: [450, 50, 750], answer: 0,
      ask: q('Người thợ vác bao cát lên con dốc dài 5 m, cao 3 m. Lực nâng thẳng đứng 150 N sinh công bao nhiêu?', 'A worker carries a sandbag up a slope 5 m long and 3 m high. How much work does the 150 N upward force do?'),
      why: q('Bao cát đi 5 m theo dốc, nhưng theo hướng lên của lực thì chỉ được 3 m.', 'The bag goes 5 m along the slope, but only 3 m in the upward direction of the force.') }
  ];
  /* A in J, t in s; options: a = left, b = right, same = equal power */
  var RACES = [
    { id: 'r1', a: { name: q('Cần cẩu', 'Crane'), icon: 'crane', A: 90000, t: 30 }, b: { name: q('Xe nâng', 'Forklift'), icon: 'forklift', A: 24000, t: 6 }, options: ['a', 'b', 'same'], answer: 1 },
    { id: 'r2', a: { name: q('Cần cẩu', 'Crane'), icon: 'crane', A: 100000, t: 20 }, b: { name: q('Thang máy', 'Lift'), icon: 'lift', A: 60000, t: 12 }, options: ['same', 'a', 'b'], answer: 0 },
    { id: 'r3', a: { name: q('Thang máy', 'Lift'), icon: 'lift', A: 72000, t: 12 }, b: { name: q('Xe nâng', 'Forklift'), icon: 'forklift', A: 12000, t: 4 }, options: ['a', 'same', 'b'], answer: 0 },
    { id: 'r4', a: { name: q('Người đạp xe', 'Cyclist'), icon: 'bike', A: 6000, t: 60 }, b: { name: q('Người leo cầu thang', 'Stair climber'), icon: 'stairs', A: 1600, t: 5 }, options: ['same', 'a', 'b'], answer: 2 },
    { id: 'r5', a: { name: q('Máy bơm', 'Pump'), icon: 'pump', A: 14400, t: 60 }, b: { name: q('Tời điện', 'Winch'), icon: 'winch', A: 1440, t: 6 }, options: ['b', 'a', 'same'], answer: 2 },
    { id: 'r6', a: { name: q('Cần cẩu', 'Crane'), icon: 'crane', A: 80000, t: 16 }, b: { name: q('Tời điện', 'Winch'), icon: 'winch', A: 7000, t: 14 }, options: ['b', 'a', 'same'], answer: 1 }
  ];
  var GAMES = [
    { id: 'work', task: 'p9wp-t1', name: q('Công bao nhiêu', 'How much work'), cases: WORKS },
    { id: 'power', task: 'p9wp-t2', name: q('Ai công suất lớn', 'Who has more power'), cases: RACES }
  ];
  var NEED = 4;

  function label(c, i) {
    var o = c.options[i];
    if (c.scene) return unit(o, 'J');
    return o === 'same' ? q('Bằng nhau', 'The same') : c[o].name;
  }
  function ask(c) {
    if (c.scene) return c.ask;
    return q('Bên trái là ' + c.a.name.vi.toLowerCase() + ', bên phải là ' + c.b.name.vi.toLowerCase() + '. Bên nào có công suất lớn hơn?', 'On the left: ' + c.a.name.en.toLowerCase() + '. On the right: ' + c.b.name.en.toLowerCase() + '. Which side has more power?');
  }
  function why(c) {
    if (c.scene) return c.why;
    function side(m) { var A = num(m.A), P = num(power(m.A, m.t)); return q(m.name.vi + ': ' + A.vi + ' : ' + m.t + ' = ' + P.vi + ' W.', m.name.en + ': ' + A.en + ' : ' + m.t + ' = ' + P.en + ' W.'); }
    var x = side(c.a), y = side(c.b);
    return q(x.vi + ' ' + y.vi, x.en + ' ' + y.en);
  }

  /* ---------- pictures ---------- */
  var INK = '#1e293b', LINE = '#334155', BLUE = '#1d4ed8', RED = '#b91c1c', GREEN = '#15803d', G = 186;   // G: ground
  function text(x, y, t, fill, anchor, size) { return KL.svg.t(x, y, t.vi, t.en, { size: size || 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function same(x, y, s, fill, anchor) { return text(x, y, q(s, s), fill, anchor); }
  function crate(x, bottom, ghost, w, h) {
    w = w || 50; h = h || 34;
    return '<rect class="' + (ghost ? 'ghost' : 'load') + '" x="' + (x - w / 2) + '" y="' + (bottom - h) + '" width="' + w + '" height="' + h + '" fill="' + (ghost ? 'none' : '#fbbf24') + '" stroke="' + (ghost ? '#94a3b8' : '#92400e') + '" stroke-width="3"' + (ghost ? ' stroke-dasharray="6 5"' : '') + '/>';
  }
  /** a person k high standing on (x, foot) with the load on the head */
  function person(x, foot, k, ghost) {
    var c = ghost ? '#94a3b8' : LINE, d = ghost ? ' stroke-dasharray="6 5"' : '';
    function p(dx, dy) { return (x + dx * k).toFixed(1) + ',' + (foot - dy * k).toFixed(1); }
    return '<circle cx="' + x + '" cy="' + (foot - 57 * k).toFixed(1) + '" r="' + (9 * k).toFixed(1) + '" fill="' + (ghost ? 'none' : '#fed7aa') + '" stroke="' + c + '" stroke-width="3"/><path d="M' + p(0, 48) + ' L' + p(0, 22) + ' M' + p(-11, 0) + ' L' + p(0, 22) + ' L' + p(11, 0) + ' M' + p(-19, 68) + ' L' + p(-15, 46) + ' L' + p(0, 42) + ' L' + p(15, 46) + ' L' + p(19, 68) + '" fill="none" stroke="' + c + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"' + d + '/>';
  }
  function force(x1, y1, x2, y2) { return KL.svg.arrow(x1, y1, x2, y2, RED, 6).replace('<path', '<path class="force"'); }
  /** the way gone: dashed; the part along the force turns solid green after the guess */
  function way(x1, y1, x2, y2, along, open) {
    var on = along && open;
    return '<line class="' + (on ? 'along' : 'way') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (on ? GREEN : BLUE) + '" stroke-width="' + (on ? 9 : 4) + '"' + (on ? '' : ' stroke-dasharray="8 6"') + '/>';
  }
  var SCENES = {
    winch: function (o) {   // 45 px a metre
      return '<path d="M230,6 V17" stroke="' + LINE + '" stroke-width="4"/>' + crate(230, G, true) + crate(230, G - 135) + force(186, 66, 186, 18) + same(172, 50, '200 N', RED, 'end') + way(276, G, 276, G - 135, true, o) + same(292, 126, '3 m', BLUE, 'start') + same(80, 126, '6 s');
    },
    carry: function () {   // 50 px a metre
      return person(80, G, 1, true) + crate(80, G - 70, true) + person(330, G, 1) + crate(330, G - 70) + force(330, 76, 330, 28) + same(312, 56, '90 N', RED, 'end') + way(80, G + 16, 330, G + 16) + same(205, 172, '5 m', BLUE);
    },
    sled: function (o) {   // 50 px a metre
      return crate(70, G - 8, true) + crate(270, G - 8) + '<path d="M240,' + (G - 4) + ' H302 M250,' + (G - 8) + ' V' + (G - 3) + ' M290,' + (G - 8) + ' V' + (G - 3) + '" fill="none" stroke="' + LINE + '" stroke-width="4"/>' + force(300, 160, 370, 160) + same(330, 134, '120 N', RED) + way(70, G + 16, 270, G + 16, true, o) + same(170, 172, '4 m', BLUE);
    },
    stuck: function () {
      return '<rect class="load" x="210" y="62" width="80" height="' + (G - 62) + '" fill="#fbbf24" stroke="#92400e" stroke-width="3"/><path d="M250,62 V' + G + '" stroke="#92400e" stroke-width="3"/><circle cx="140" cy="106" r="11" fill="#fed7aa" stroke="' + LINE + '" stroke-width="3"/><path d="M137,118 L118,152 L128,' + G + ' M118,152 L92,' + G + ' M134,126 L206,122" fill="none" stroke="' + LINE + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' + force(142, 76, 200, 76) + same(160, 54, '250 N', RED) + same(338, 126, '8 s');
    },
    crane: function (o) {   // 40 px a metre
      return '<path d="M60,8 H390 M260,8 V72" fill="none" stroke="' + LINE + '" stroke-width="4"/>' + crate(100, G, true) + crate(260, G - 80) + force(302, 100, 302, 50) + same(317, 82, '800 N', RED, 'start') + way(62, G, 62, G - 80, true, o) + same(50, 154, '2 m', BLUE, 'end') + way(100, G - 60, 260, G - 60) + same(190, 158, '4 m', BLUE);
    },
    slope: function (o) {   // 32 px a metre: 4 m across, 3 m up, 5 m along
      return '<path class="slope" d="M70,' + G + ' L198,' + (G - 96) + ' H290 V' + G + ' Z" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="3"/>' + person(40, G, 0.7, true) + crate(40, G - 49, true, 36, 24) + person(232, G - 96, 0.7) + crate(232, G - 145, false, 36, 24) + force(274, 72, 274, 24) + same(290, 54, '150 N', RED, 'start') + same(128, 112, '5 m', BLUE, 'end') + way(312, G, 312, G - 96, true, o) + same(328, 146, '3 m', BLUE, 'start');
    }
  };
  function workPicture(c, open) {
    var A = num(work(c.F, c.s)), line = open ? q('A = ' + c.F + ' · ' + c.s + ' = ' + A.vi + ' J', 'A = ' + c.F + ' · ' + c.s + ' = ' + A.en + ' J') : q('A = ?', 'A = ?');
    return '<path class="ground" d="M10,' + G + ' H390" stroke="' + LINE + '" stroke-width="4"/>' + SCENES[c.scene](open) + text(200, 246, line, open ? GREEN : INK, 'middle', 24);
  }
  /* small drawings around (0, 0), inside -34..34 */
  var ICON = {
    crane: '<path d="M-14,32 V-28 M-26,-18 H32 M-14,-28 L22,-18 M24,-18 V2" fill="none" stroke="#334155" stroke-width="4"/><path d="M-26,32 H2" stroke="#334155" stroke-width="5"/><rect x="14" y="2" width="20" height="16" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>',
    forklift: '<path d="M-30,18 V-2 H-14 V-22 H4 V18 Z" fill="#fb923c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/><path d="M10,24 V-28 M10,4 H34" fill="none" stroke="#334155" stroke-width="4"/><rect x="14" y="-16" width="20" height="17" fill="#fbbf24" stroke="#92400e" stroke-width="3"/><circle cx="-20" cy="24" r="7" fill="#334155"/><circle cx="-1" cy="24" r="7" fill="#334155"/>',
    lift: '<rect x="-24" y="-30" width="48" height="62" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="4"/><path d="M0,-28 V32" stroke="#334155" stroke-width="3"/><path d="M-12,8 V-10 M-18,-3 L-12,-11 L-6,-3 M12,8 V-10 M6,-3 L12,-11 L18,-3" fill="none" stroke="#1d4ed8" stroke-width="3"/>',
    bike: '<circle cx="-18" cy="17" r="13" fill="none" stroke="#334155" stroke-width="3"/><circle cx="18" cy="17" r="13" fill="none" stroke="#334155" stroke-width="3"/><path d="M-18,17 L-8,-1 H12 L2,17 H-18 M2,17 L-9,-4 M18,17 L11,-6 H20" fill="none" stroke="#1d4ed8" stroke-width="3"/><circle cx="3" cy="-27" r="6" fill="#fed7aa" stroke="#334155" stroke-width="3"/><path d="M-9,-5 L0,-19 L13,-7 M-9,-5 L5,3 L2,17" fill="none" stroke="#334155" stroke-width="3"/>',
    stairs: '<path d="M-34,30 H-14 V18 H4 V6 H20 V-6 H34 V30 Z" fill="#cbd5e1" stroke="#334155" stroke-width="3"/><circle cx="4" cy="-28" r="6" fill="#fed7aa" stroke="#334155" stroke-width="3"/><path d="M1,-21 L-5,-7 L-3,4 M-5,-7 L9,-5 L10,5 M-1,-16 L11,-12" fill="none" stroke="#334155" stroke-width="3"/>',
    pump: '<rect x="-26" y="-6" width="34" height="28" rx="6" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><circle cx="16" cy="8" r="14" fill="#60a5fa" stroke="#1e3a8a" stroke-width="3"/><path d="M16,-6 V-28 M-28,28 H30" stroke="#1e3a8a" stroke-width="6"/>',
    winch: '<path d="M-28,-26 H28" stroke="#334155" stroke-width="5"/><circle cx="0" cy="-14" r="11" fill="#cbd5e1" stroke="#334155" stroke-width="3"/><path d="M11,-14 V8" stroke="#334155" stroke-width="3"/><path d="M0,8 H22 L19,30 H3 Z" fill="#fbbf24" stroke="#92400e" stroke-width="3"/>'
  };
  function racePicture(c, open) {
    var most = Math.max(power(c.a.A, c.a.t), power(c.b.A, c.b.t)), s = '';
    [c.a, c.b].forEach(function (m, i) {
      var x = i ? 205 : 9, mid = x + 93, P = power(m.A, m.t);
      s += '<rect x="' + x + '" y="8" width="186" height="262" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/><g transform="translate(' + mid + ' 48)">' + ICON[m.icon] + '</g>' + text(mid, 106, unit(m.A, 'J')) + text(mid, 157, q('trong ' + m.t + ' s', 'in ' + m.t + ' s'));
      if (open) s += '<rect class="bar" data-w="' + P + '" x="' + (mid - 75) + '" y="194" width="' + (P / most * 150).toFixed(1) + '" height="18" fill="#22c55e" stroke="#166534" stroke-width="2"/>' + text(mid, 238, unit(P, 'W'), GREEN);
      else s += '<rect class="blank" x="' + (mid - 75) + '" y="194" width="150" height="18" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>';
    });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p9-wp-w', '.p9wp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p9wp .wk-seg{flex-wrap:wrap}.p9wp .wk-seg button{min-height:46px;min-width:48px}.p9wp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p9wp'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, name, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(name)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 278, { alt: q('Lực và đường đi của vật, hoặc công và thời gian của hai bên; đoán xong mới hiện kết quả', 'A force and the way the load goes, or the work and time of two sides; the result shows after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Question'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: label(now(), i) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a question first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now(), left = q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (!s) return join(g ? q('Công và thời gian đều là giả sử. ', 'The work and times are made up. ') : q('Mũi tên đỏ là lực, nét đứt xanh là đường đi. ', 'The red arrow is the force, the blue dashes are the way gone. '), left);
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another question.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), why(c)) : join(why(c), AGAIN);
      if (s.right) return join(join(q('Đúng. ', 'Right. '), why(c)), s.res.freed ? FREED : null);
      return join(join(q('Chưa đúng. ', 'Not yet. '), why(c)), s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      var c = now(), open = !!st.shown[st.game];
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(c)));
      pic.innerHTML = '<rect width="400" height="278" rx="16" fill="#f8fafc"/>' + (c.scene ? workPicture(c, open) : racePicture(c, open));
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { work: work, power: power, marks: marks, WORKS: WORKS, RACES: RACES, GAMES: GAMES, NEED: NEED, why: why, ask: ask, num: num };
  KL.registerWidget('p9-work-power/lift-crate', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Widget for p8-conductors. Game 1: clip a thing into a small battery circuit, does the lamp light, and if not, why? Game 2: which particles can travel in a material?
 * Every guess comes before its result; only the first guess of a case counts. The drawings are shared with lesson.js through .model.draw. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  var S = KL.svg, INK = '#334155', RED = '#b91c1c', BLUE = '#0369a1', GREY = '#64748b', COPPER = '#c2410c';
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- drawing ---------- */
  function line(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"' + (extra || '') + '/>'; }
  function rect(x, y, w, h, fill, stroke, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 6 : r) + '" fill="' + (fill || 'none') + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2.5"/>'; }
  function lab(x, y, vi, en, fill, anchor) { return S.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || '#0f172a', anchor: anchor }); }
  /** A charged particle: a disc with a drawn + or − sign. */
  function sign(x, y, plus, r) {
    r = r || 10; var k = r * 0.55;
    return '<g class="' + (plus ? 'plus' : 'minus') + '">' + dot(x, y, r, plus ? '#fecaca' : '#bae6fd', plus ? RED : BLUE) + line('M' + (x - k) + ',' + y + ' h' + 2 * k + (plus ? ' M' + x + ',' + (y - k) + ' v' + 2 * k : ''), plus ? RED : BLUE, 2.5) + '</g>';
  }
  /** A round cell, 76 wide, centred on (x, y); the button end is the + pole. */
  function cell(x, y, plusLeft) {
    var d = plusLeft ? -1 : 1;
    return '<g class="cell" data-plus="' + (plusLeft ? 'left' : 'right') + '">' + rect(d > 0 ? x + 32 : x - 40, y - 7, 8, 14, '#cbd5e1', INK, 2) + rect(x - 34, y - 18, 68, 36, '#fde68a', INK, 5) +
      line('M' + (x + d * 20 - 7) + ',' + y + ' h14 M' + (x + d * 20) + ',' + (y - 7) + ' v14', RED, 3.5) + line('M' + (x - d * 20 - 7) + ',' + y + ' h14', BLUE, 3.5) + '</g>';
  }
  function lamp(x, y, lit) {
    var rays = lit ? [0, 45, 135, 180, 225, 315].map(function (a) { var c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return a % 180 === 0 ? '' : line('M' + (x + 22 * c).toFixed(1) + ',' + (y + 22 * s).toFixed(1) + ' L' + (x + 31 * c).toFixed(1) + ',' + (y + 31 * s).toFixed(1), '#d97706', 3); }).join('') : '';
    return '<g class="lamp" data-lit="' + (lit ? 1 : 0) + '">' + dot(x, y, 17, lit ? '#fde047' : '#ffffff') + line('M' + (x - 12) + ',' + (y - 12) + ' l24,24 M' + (x + 12) + ',' + (y - 12) + ' l-24,24', INK, 2.5) + rays + '</g>';
  }
  function key(x, y) { return dot(x + 22, y, 22, '#cbd5e1') + dot(x + 14, y, 6, '#f8fafc') + rect(x + 43, y - 7, 150, 14, '#cbd5e1', INK, 3) + rect(x + 150, y + 6, 10, 14, '#cbd5e1', INK, 1) + rect(x + 172, y + 6, 10, 10, '#cbd5e1', INK, 1); }
  /** A cable: copper core showing at both ends, plastic cover between. */
  function cable(x, y, w, bare) { return line('M' + x + ',' + y + ' h' + w, COPPER, 9) + rect(x + bare, y - 14, w - 2 * bare, 28, '#86efac', '#15803d', 7); }
  function paperclip(x, y) { return line('M' + (x + 62) + ',' + (y - 5) + ' H' + (x + 12) + ' q-12,0 -12,9 q0,9 12,9 H' + (x + 68) + ' q12,0 12,-12 q0,-13 -12,-13 H' + (x + 18), GREY, 4.5); }
  var THINGS = {
    key: function () { return key(100, 74); },
    cable: function () { return cable(56, 74, 288, 26); },
    foil: function () { return '<path d="M84,50 L188,46 L176,62 L190,74 L174,88 L186,102 L84,98 Z M316,50 L214,46 L204,62 L218,74 L202,88 L214,102 L316,98 Z" fill="#e2e8f0" stroke="' + GREY + '" stroke-width="2.5"/>'; },
    coins: function () { return dot(126, 74, 36, '#fcd34d') + dot(200, 74, 36, '#fcd34d') + dot(274, 74, 36, '#fcd34d') + dot(126, 74, 25, 'none', '#b45309') + dot(200, 74, 25, 'none', '#b45309') + dot(274, 74, 25, 'none', '#b45309'); },
    scissors: function () { return '<path d="M84,62 L214,68 L214,82 Z M84,86 L214,66 L214,80 Z" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2.5"/>' + line('M212,72 L264,60 M212,76 L264,90', '#ea580c', 11) + '<ellipse cx="292" cy="54" rx="30" ry="15" fill="none" stroke="#ea580c" stroke-width="10"/><ellipse cx="292" cy="98" rx="30" ry="15" fill="none" stroke="#ea580c" stroke-width="10"/>' + dot(206, 74, 5, '#f8fafc'); },
    clips: function () { return paperclip(94, 72) + paperclip(226, 72); }
  };
  function jaw(x, y) { return '<path d="M' + (x - 9) + ',' + (y + 30) + ' L' + (x - 7) + ',' + (y - 4) + ' L' + x + ',' + (y + 4) + ' L' + (x + 7) + ',' + (y - 4) + ' L' + (x + 9) + ',' + (y + 30) + ' Z" fill="#475569" stroke="#0f172a" stroke-width="2"/>'; }
  /** Battery circuit with a gap; the thing lies across the gap at y = 74. */
  function bench(c, lit) {
    var y = c.jawY || 74;
    return THINGS[c.id]() + line('M112,' + (y + 30) + ' V136 H40 V206 H70 M150,206 H273 M307,206 H360 V136 H288 V' + (y + 30), INK, 4) + cell(110, 206) + lamp(290, 206, lit) + jaw(112, y) + jaw(288, y);
  }

  /* ---------- cases ---------- */
  var ENDS = { on: q('Đèn sáng', 'The lamp lights'), ins: q('Tắt, kẹp trúng vật cách điện', 'Off, a clip is on an insulator'), gap: q('Tắt, đường dẫn bị đứt', 'Off, the path is broken') };
  var BENCH = [
    { id: 'key', end: 'on', order: ['on', 'gap', 'ins'], ask: q('Kẹp vào hai đầu chìa khoá thép.', 'Clip the two ends of a steel key.'), why: q('Thép là kim loại, liền một khối từ kẹp này tới kẹp kia.', 'Steel is a metal, in one piece from clip to clip.') },
    { id: 'cable', end: 'ins', order: ['gap', 'on', 'ins'], ask: q('Kẹp vào lớp vỏ xanh của một đoạn dây điện.', 'Clip onto the green cover of a piece of cable.'), why: q('Lõi đồng dẫn điện, nhưng hai kẹp chỉ chạm vỏ nhựa.', 'The copper core conducts, but both clips touch only the plastic.') },
    { id: 'foil', end: 'gap', order: ['on', 'ins', 'gap'], ask: q('Kẹp vào hai mảnh của một lá nhôm đã rách đôi.', 'Clip the two pieces of a torn sheet of aluminium foil.'), why: q('Nhôm dẫn điện, nhưng giữa hai mảnh là không khí.', 'Aluminium conducts, but there is air between the pieces.') },
    { id: 'coins', end: 'on', order: ['ins', 'on', 'gap'], ask: q('Kẹp vào hai đầu một hàng ba đồng xu kim loại chạm nhau.', 'Clip the ends of a row of three metal coins that touch.'), why: q('Ba đồng xu chạm nhau nên thành một đường kim loại liền.', 'The coins touch, so they form one metal path.') },
    { id: 'scissors', end: 'ins', order: ['on', 'ins', 'gap'], jawY: 82, ask: q('Một kẹp ở lưỡi kéo thép, một kẹp ở tay cầm nhựa.', 'One clip on the steel blade of scissors, one on the plastic handle.'), why: q('Lưỡi thép dẫn điện, còn tay cầm nhựa thì không.', 'The steel blade conducts, the plastic handle does not.') },
    { id: 'clips', end: 'gap', order: ['gap', 'on', 'ins'], ask: q('Mỗi kẹp giữ một chiếc ghim giấy bằng thép.', 'Each clip holds one steel paper clip.'), why: q('Hai chiếc ghim đều dẫn điện nhưng chưa chạm nhau.', 'Both paper clips conduct, but they do not touch.') }
  ];
  var WHO = { e: q('Electron tự do', 'Free electrons'), ion: q('Các ion', 'Ions'), none: q('Không hạt nào', 'No particle') };
  var INSIDE = [
    { id: 'al', end: 'e', fill: '#e2e8f0', order: ['ion', 'e', 'none'], name: q('Sợi dây nhôm', 'an aluminium wire'), why: q('Nhôm là kim loại, có sẵn rất nhiều electron tự do.', 'Aluminium is a metal with a great many free electrons.') },
    { id: 'brine', end: 'ion', fill: '#bfdbfe', order: ['ion', 'none', 'e'], name: q('Nước muối', 'salty water'), why: q('Muối tan ra thành ion dương và ion âm. Hai loại đi ngược chiều nhau.', 'Salt dissolves into positive and negative ions. They travel in opposite directions.') },
    { id: 'glass', end: 'none', fill: '#ecfeff', order: ['none', 'e', 'ion'], name: q('Thanh thuỷ tinh', 'a glass rod'), why: q('Trong thuỷ tinh, hạt mang điện gần như bị giữ chặt tại chỗ.', 'In glass, charged particles are held almost fixed in place.') },
    { id: 'steel', end: 'e', fill: '#cbd5e1', order: ['none', 'ion', 'e'], name: q('Đinh thép', 'a steel nail'), why: q('Thép là kim loại nên electron tự do đi được khắp chiếc đinh.', 'Steel is a metal, so free electrons can move all through the nail.') },
    { id: 'salt', end: 'none', fill: '#ffffff', order: ['e', 'ion', 'none'], name: q('Hạt muối ăn khô', 'a dry grain of salt'), why: q('Muối khô có ion, nhưng các ion bị giữ chặt trong tinh thể.', 'Dry salt has ions, but they are locked in the crystal.') },
    { id: 'tap', end: 'ion', fill: '#e0f2fe', order: ['e', 'ion', 'none'], name: q('Nước máy', 'tap water'), why: q('Nước máy có sẵn một ít chất khoáng tan thành ion.', 'Tap water holds a little dissolved mineral, as ions.') }
  ];
  function endOf(c) { return c.end; }
  var NEED = 4;

  function drawBench(c, open) { return '<rect width="400" height="244" rx="16" fill="#f8fafc"/>' + bench(c, open && c.end === 'on'); }
  function inside(c, open) {
    var s = '<rect width="400" height="220" rx="16" fill="#f8fafc"/>' + rect(62, 66, 276, 110, c.fill, GREY, 14) + rect(34, 56, 22, 130, '#bae6fd', BLUE, 3) + rect(344, 56, 22, 130, '#fecaca', RED, 3) +
      lab(50, 24, 'Cực −', '− pole', BLUE) + lab(350, 24, 'Cực +', '+ pole', RED);
    if (!open) return s + S.t(200, 132, '?', '?', { size: 40, weight: 700, fill: INK });
    if (c.end === 'none') {   // particles sit on fixed places, no arrow
      return s + [100, 150, 200, 250, 300].map(function (x, i) { return sign(x, 98, i % 2 === 0) + sign(x, 144, i % 2 === 1); }).join('') + line('M110,98 H140 M160,98 H190 M210,98 H240 M260,98 H290 M110,144 H140 M160,144 H190 M210,144 H240 M260,144 H290', GREY, 3);
    }
    if (c.end === 'e') return s + [90, 160, 230].map(function (x) { return sign(x, 98) + S.arrow(x + 16, 98, x + 46, 98, BLUE, 3) + sign(x + 24, 144) + S.arrow(x + 40, 144, x + 70, 144, BLUE, 3); }).join('');
    return s + [96, 206].map(function (x) { return sign(x, 98) + S.arrow(x + 16, 98, x + 60, 98, BLUE, 3) + sign(x + 92, 144, true) + S.arrow(x + 76, 144, x + 32, 144, RED, 3); }).join('');
  }

  var GAMES = [
    { task: 'p8cd-t1', name: q('Kẹp vào mạch', 'Clip it in'), item: q('Vật', 'Thing'), list: BENCH, labels: ENDS, end: endOf, h: 244, draw: drawBench,
      ask: function (c) { return q(c.ask.vi + ' Đèn thế nào?', c.ask.en + ' What does the lamp do?'); },
      alt: q('Mạch có một viên pin nhỏ, một bóng đèn và hai kẹp giữ vật cần thử; đoán xong mới biết đèn có sáng không', 'A circuit with a small cell, a lamp and two clips holding the thing to test; the lamp shows its state after the guess') },
    { task: 'p8cd-t2', name: q('Hạt nào đi được?', 'Which particles move?'), item: q('Chất', 'Material'), list: INSIDE, labels: WHO, end: endOf, h: 220, draw: inside,
      ask: function (c) { return q(c.name.vi + ' nằm giữa cực − và cực + của bộ pin. Hạt mang điện nào đi thành dòng trong đó?', 'Between the − and + poles of a battery lies ' + c.name.en + '. Which charged particles can flow in it?'); },
      alt: q('Vật cần xét nằm giữa hai cực của bộ pin; đoán xong mới thấy các hạt bên trong', 'The material lies between the two poles of a battery; the particles inside show after the guess') }
  ];

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
  function marks(ids) {
    var ok = {}, lock = {};
    function free() { Object.keys(lock).forEach(function (k) { delete lock[k]; }); }
    return {
      ok: ok, lock: lock, count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) { ok[id] = true; out.freed = Object.keys(lock).length > 0; free(); return out; }
        lock[id] = true;
        if (ids.every(function (k) { return ok[k] || lock[k]; })) { out.reopened = true; free(); }
        return out;
      }
    };
  }

  function mount(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear, mode = 0, redraw = [];
    KL.ui.addStyle('p8-conductors-w', '.p8cd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8cd .wk-seg{flex-wrap:wrap}.p8cd .wk-seg button{min-height:46px;min-width:48px}.p8cd .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8cd');
    host.appendChild(wrap);
    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v);
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== o.label.vi) { clear(b.el).appendChild(bi(o.label)); b.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    wrap.appendChild(seg('mode', q('Con chơi trò nào?', 'Which game?'), [0, 1], function (v) { return { pressed: mode === v, label: GAMES[v].name }; }, function (v) { mode = v; }));
    GAMES.forEach(function (g, gi) {
      var st = { at: 0, pick: null, seen: null, note: null }, b = marks(g.list.map(function (c) { return c.id; })), was = '';
      function now() { return g.list[st.at]; }
      function full(c) { var e = g.labels[g.end(c)]; return q(e.vi + '. ' + c.why.vi, e.en + '. ' + c.why.en); }
      var WAIT = q('Câu này đang để sau. Con đoán đúng một câu mới đã.', 'This one is waiting. Get a new one right first.');
      var pic = S.create(400, g.h, { alt: g.alt });
      pic.setAttribute('data-role', 'picture');
      var ask = h('div.wk-readout', { 'data-role': 'ask' + gi }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' + gi });
      var panel = h('div', { 'data-role': 'panel' + gi }, [
        seg('case' + gi, q('Con chọn câu', 'Pick one'), g.list.map(function (_, i) { return i; }), function (i) {
          var id = g.list[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = ' ' + (i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
          return { pressed: st.at === i, mark: m, label: q(g.item.vi + t, g.item.en + t) };
        }, function (i) {
          st.at = i; st.pick = null; st.note = null; st.seen = null;
          if (b.ok[now().id]) { st.seen = now().id; st.note = full(now()); }
          if (b.lock[now().id]) st.note = WAIT;
        }),
        ask, pic,
        seg('pick' + gi, q('Con đoán', 'Your guess'), [0, 1, 2], function (i) { return { pressed: st.pick === i, label: g.labels[now().order[i]] }; }, function (i) {
          var c = now(), right = c.order[i] === g.end(c), f = full(c), res, tail;
          if (b.lock[c.id]) { st.note = WAIT; return; }
          if (b.ok[c.id]) { st.note = q('Câu này con đã đoán đúng. Con chọn câu khác nhé.', 'You already have this one. Pick another.'); return; }
          res = b.guess(c.id, right); st.pick = i; st.seen = c.id;
          tail = right ? (res.freed ? q(' Câu sai lúc trước đã mở lại.', ' The one you missed is open again.') : q('', ''))
            : res.reopened ? q(' Con được thử lại các câu còn lại.', ' You can try the remaining ones again.') : q(' Con đoán đúng một câu mới rồi quay lại câu này.', ' Get a new one right, then come back to this one.');
          st.note = q((right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en);
          if (b.count() >= NEED) ctx.done(g.task);
        }),
        msg]);
      wrap.appendChild(panel);
      redraw.push(function () {
        var c = now();
        panel.hidden = mode !== gi;
        pic.innerHTML = g.draw(c, st.seen === c.id);
        if (was !== c.id) { clear(ask).appendChild(bi(g.ask(c))); was = c.id; }
        clear(msg).appendChild(bi(st.note || q('Con đoán trước, rồi mới thấy kết quả. Đã đúng ' + b.count() + ' câu.', 'Guess first, then see the result. Right so far: ' + b.count() + '.')));
      });
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  mount.model = { marks: marks, GAMES: GAMES, BENCH: BENCH, INSIDE: INSIDE, NEED: NEED,
    draw: { line: line, rect: rect, dot: dot, lab: lab, sign: sign, cell: cell, lamp: lamp, cable: cable, key: key } };
  KL.registerWidget('p8-conductors/carrier-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

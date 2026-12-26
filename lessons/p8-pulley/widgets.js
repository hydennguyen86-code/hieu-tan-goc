/* Widget for p8-pulley: (1) how hard is the pull: the full weight, about a half or about a third, (2) how far do the hand and the load move.
 * Every guess comes before its result; only the first guess of a case counts. The systems are made up; answers follow from the drawing:
 * count the pieces of rope that hold the moving block (n). The pull is weight : n, the hand moves n times as far as the load.
 * Friction and the weight of the pulleys are ignored. The drawing functions are pure (SVG strings) and are used by lesson.js too. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|m|N)(?![a-zà-ỹ])/g, '$1\u00a0$2'); }
  function q(vi, en) { return { vi: nb(vi), en: nb(en) }; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. */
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

  /* ---------- drawings ---------- */
  var LINE = '#334155', ROPE = '#a16207', MARK = '#dc2626', HAND = '#1d4ed8', TOP = 58, R = 20;
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function box(x, y, w, h, fill, rx, sw) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 2) + '" fill="' + fill + '" stroke="' + LINE + '" stroke-width="' + (sw || 2.5) + '"/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || LINE) + '" stroke-width="2"/>'; }
  function beam(x1, x2) { return box(x1, 12, x2 - x1, 12, '#cbd5e1', 2); }
  function wheel(x, y, moving) { return '<circle class="wheel" data-moving="' + (moving ? 1 : 0) + '" cx="' + x + '" cy="' + y + '" r="17" fill="' + (moving ? '#fde68a' : '#e2e8f0') + '" stroke="' + LINE + '" stroke-width="3"/>' + dot(x, y, 3.5, LINE); }
  function crate(x, y, w, h) { return box(x - w / 2, y, w, h, '#d6a56a', 3) + path('M' + r1(x - w / 2) + ',' + r1(y + h / 2) + ' H' + r1(x + w / 2), '#8a5a22', 2.5); }
  /** A person on the floor: x, y of the feet; hx, hy: where the hands hold the rope */
  function person(x, y, hx, hy, shirt) {
    return path('M' + (x - 9) + ',' + y + ' L' + x + ',' + (y - 28) + ' L' + (x + 9) + ',' + y, '#1e293b', 6, ' stroke-linejoin="round"') + path('M' + x + ',' + (y - 28) + ' V' + (y - 54), shirt || '#0d9488', 13, ' stroke-linecap="round"') +
      path('M' + x + ',' + (y - 52) + ' L' + hx + ',' + hy, shirt || '#0d9488', 6, ' stroke-linecap="round"') + dot(hx, hy, 4.5, '#f2c79b') + dot(x, y - 71, 10, '#f2c79b');
  }
  /* The systems. ropes: x of the pieces that hold the moving block (or the load); top: fixed wheels; mov: the moving wheel;
   * cx: middle of the load; hand: x of the piece in the hand; up: the hand pulls upward. */
  var KIND = {
    fix1: { ropes: [180], top: [200], cx: 180, hand: 220, beam: [150, 250] },
    fix2: { ropes: [130], top: [150, 250], cx: 130, hand: 270, beam: [100, 300] },
    mov1: { ropes: [180, 220], top: [], mov: 200, cx: 200, hand: 220, up: true, beam: [110, 204] },
    mov2: { ropes: [140, 180], top: [200], mov: 160, cx: 160, hand: 220, beam: [110, 250] },
    tri1: { ropes: [140, 180, 220], top: [160], mov: 200, cx: 180, hand: 220, up: true, beam: [110, 204] },
    tri2: { ropes: [140, 180, 220], top: [160, 240], mov: 200, cx: 180, hand: 260, beam: [110, 290] }
  };
  /** The whole rope as one path. my: height of the moving wheel; ly: where the rope is tied to the load; hy: height of the hand. */
  function rope(k, my, ly, hy) {
    var a = ' A20,20 0 0 1 ', b = ' A20,20 0 0 0 ';
    if (k === 'fix1') return 'M180,' + ly + ' V58' + a + '220,58 V' + hy;
    if (k === 'fix2') return 'M130,' + ly + ' V58' + a + '150,38 H250' + a + '270,58 V' + hy;
    if (k === 'mov1') return 'M180,24 V' + my + b + '220,' + my + ' V' + hy;
    if (k === 'mov2') return 'M140,24 V' + my + b + '180,' + my + ' V58' + a + '220,58 V' + hy;
    var d = 'M140,' + ly + ' V58' + a + '180,58 V' + my + b + '220,' + my;
    return k === 'tri1' ? d + ' V' + hy : d + ' V58' + a + '260,58 V' + hy;
  }
  /** o: k (kind), my, hy, w, h (load), ly (top of the load, only without a moving wheel), nohand, noload */
  function sys(o) {
    var K = KIND[o.k], my = o.my || 132, bar = my + 32, ly = K.mov ? bar : o.ly || 158, w = o.w || 60, h = o.h || 40, hy = o.hy || (K.up ? 58 : 128), s = beam(K.beam[0], K.beam[1]);
    K.top.forEach(function (x) { s += path('M' + x + ',24 V' + TOP, LINE, 5); });
    if (K.mov) s += path('M' + K.mov + ',' + my + ' V' + bar, LINE, 5) + (K.ropes.length === 3 ? path('M132,' + bar + ' H228', LINE, 6) : '');
    var ty = K.mov ? bar + 10 : ly;
    if (K.mov) s += path('M' + K.cx + ',' + bar + ' V' + ty, LINE, 4);
    K.top.forEach(function (x) { s += wheel(x, TOP); });
    if (K.mov) s += wheel(K.mov, my, true);
    s += '<path class="rope" data-kind="' + o.k + '" d="' + rope(o.k, my, ly, hy) + '" fill="none" stroke="' + ROPE + '" stroke-width="5"/>';
    if (!o.noload) s += '<g class="load" data-x="' + K.cx + '" data-top="' + ty + '">' + (o.load ? o.load(K.cx, ty) : crate(K.cx, ty, w, h)) + '</g>';
    if (!o.nohand) s += dot(K.hand, hy, 9, '#f2c79b');
    return s;
  }
  /** The pieces that hold the moving block, marked and counted. */
  function counted(k, my, ly, digits) {
    var K = KIND[k], y2 = K.mov ? my : ly;
    return K.ropes.map(function (x, i) {
      var y1 = K.mov === undefined || K.top.length ? TOP : 26, low = K.ropes.length === 3 && i === 0 ? my + 30 : y2;
      if (k === 'mov1' && i === 1) y1 = 72;
      if (k === 'mov2' && i === 0) y1 = 26;
      if (k === 'tri1' && i === 2) y1 = 72;
      return '<path class="hold" d="M' + x + ',' + y1 + ' V' + low + '" fill="none" stroke="' + MARK + '" stroke-width="6"/>' + (digits === false ? '' : KL.svg.t(x + (k === 'fix1' || k === 'fix2' ? -20 : 20), 108, String(i + 1), String(i + 1), { size: 22, weight: 800, fill: MARK }));
    }).join('');
  }

  /* ---------- cases ---------- */
  var PULL = { 1: q('Bằng cả thùng', 'The full weight'), 2: q('Khoảng một nửa', 'About a half'), 3: q('Khoảng một phần ba', 'About a third') };
  function n(c) { return KIND[c.k].ropes.length; }
  function hard(id, k, keys, answer, ask, why, o) { return Object.assign({ id: id, game: 'hard', k: k, keys: keys, opts: keys.map(function (x) { return PULL[x]; }), answer: answer, ask: ask, why: why }, o || {}); }
  var HARD = [
    hard('h1', 'mov1', [2, 1, 3], 0, q('Bánh xe vàng móc vào thùng. Một đầu dây buộc trên xà, đầu kia tay kéo lên.', 'The yellow wheel is hooked to the crate. One end of the rope is tied to the beam, the hand pulls the other end up.'), q('Hai đoạn dây cùng giữ bánh xe vàng. Mỗi đoạn chịu một nửa.', 'Two pieces of rope hold the yellow wheel. Each carries a half.')),
    hard('h2', 'tri1', [1, 2, 3], 2, q('Dây buộc vào khối đi lên, vòng qua bánh trên, vòng xuống bánh vàng rồi lên tay.', 'The rope is tied to the moving block, goes over the top wheel, down round the yellow wheel and up to the hand.'), q('Con đếm được 3 đoạn dây cùng giữ khối đi lên. Mỗi đoạn chịu một phần ba.', 'You can count 3 pieces of rope holding the moving block. Each carries a third.')),
    hard('h3', 'fix2', [3, 2, 1], 2, q('Hai bánh xe đều gắn trên xà. Dây đi từ thùng, qua cả hai bánh rồi xuống tay.', 'Both wheels are fixed to the beam. The rope goes from the crate over both of them and down to the hand.'), q('Hai bánh xe chỉ bẻ hướng dây. Vẫn chỉ có một đoạn dây giữ cái thùng.', 'The two wheels only turn the rope. Still just one piece holds the crate.')),
    hard('h4', 'mov2', [3, 2, 1], 1, q('Có một bánh trên xà và một bánh vàng đi lên cùng thùng. Tay kéo xuống.', 'One wheel is on the beam and a yellow one rises with the crate. The hand pulls down.'), q('Bánh vàng có hai đoạn dây giữ. Đoạn từ bánh trên xuống tay không giữ thùng, chỉ đổi hướng kéo.', 'Two pieces hold the yellow wheel. The piece from the top wheel to the hand does not hold the crate, it only turns the pull.')),
    hard('h5', 'tri2', [2, 3, 1], 1, q('Có hai bánh trên xà và một bánh vàng đi lên cùng thùng. Dây buộc vào khối đi lên.', 'Two wheels are on the beam and a yellow one rises with the crate. The rope is tied to the moving block.'), q('Ba đoạn dây giữ khối đi lên. Đoạn thứ tư ở phía tay chỉ để con kéo xuống.', 'Three pieces hold the moving block. The fourth, on the hand side, only lets you pull down.')),
    hard('h6', 'fix1', [1, 3, 2], 0, q('Một bánh xe gắn trên xà. Cái thùng treo thẳng vào đầu dây.', 'One wheel is fixed to the beam. The crate hangs straight from the end of the rope.'), q('Chỉ một đoạn dây giữ thùng, nên đoạn ấy chịu hết.', 'Only one piece holds the crate, so it carries everything.'), { w: 76, h: 50 })
  ];
  function cm(v) { return q(v + ' cm', v + ' cm'); }
  /** give: 'hand' or 'load' moves by d; the other one is asked. opts in cm. */
  function far(id, k, give, d, opts, answer, ask, why) {
    var c = { id: id, game: 'far', k: k, give: give, d: d, keys: opts, opts: opts.map(cm), answer: answer, ask: ask, why: why }, m = n(c);
    c.pull = give === 'hand' ? d : d * m; c.rise = give === 'hand' ? d / m : d;
    return c;
  }
  var FAR = [
    far('d1', 'mov2', 'hand', 40, [40, 20, 80], 1, q('Tay kéo dây xuống 40 cm. Thùng lên bao nhiêu?', 'The hand pulls the rope down 40 cm. How far does the crate rise?'), q('40 cm dây được chia cho hai đoạn đang giữ thùng. Mỗi đoạn ngắn đi 20 cm.', 'The 40 cm of rope is shared by the two pieces that hold the crate. Each gets 20 cm shorter.')),
    far('d2', 'fix1', 'hand', 45, [45, 90, 15], 0, q('Tay kéo dây xuống 45 cm. Thùng lên bao nhiêu?', 'The hand pulls the rope down 45 cm. How far does the crate rise?'), q('Một đoạn dây giữ thùng. Bên này xuống bao nhiêu thì bên kia lên bấy nhiêu.', 'One piece holds the crate. One side goes down as far as the other goes up.')),
    far('d3', 'tri2', 'hand', 90, [30, 45, 90], 0, q('Tay kéo dây xuống 90 cm. Thùng lên bao nhiêu?', 'The hand pulls the rope down 90 cm. How far does the crate rise?'), q('Ba đoạn dây cùng phải ngắn đi, mỗi đoạn được 30 cm.', 'Three pieces must all get shorter, and each gets 30 cm.')),
    far('d4', 'mov1', 'load', 35, [35, 105, 70], 2, q('Muốn thùng lên 35 cm. Tay phải kéo dây lên bao nhiêu?', 'The crate must rise 35 cm. How far must the hand pull the rope up?'), q('Cả hai đoạn dây đều phải ngắn đi 35 cm, tay thu lấy hết chỗ đó.', 'Both pieces must get 35 cm shorter, and the hand takes in all of it.')),
    far('d5', 'fix2', 'load', 50, [100, 25, 50], 2, q('Muốn thùng lên 50 cm. Tay phải kéo dây xuống bao nhiêu?', 'The crate must rise 50 cm. How far must the hand pull the rope down?'), q('Thêm một bánh xe trên xà không làm dây dài ngắn khác đi. Thùng và tay đi như nhau.', 'One more wheel on the beam changes nothing in length. The crate and the hand move equally far.')),
    far('d6', 'tri1', 'load', 25, [50, 75, 25], 1, q('Muốn thùng lên 25 cm. Tay phải kéo dây lên bao nhiêu?', 'The crate must rise 25 cm. How far must the hand pull the rope up?'), q('Ba đoạn, mỗi đoạn ngắn đi 25 cm. Tay phải thu cả ba phần.', 'Three pieces each get 25 cm shorter. The hand takes in all three parts.'))
  ];
  var GAMES = [
    { id: 'hard', task: 'p8pu-t1', name: q('Tay kéo mạnh cỡ nào?', 'How hard is the pull?'), rule: q('So với trọng lượng của thùng, tay phải kéo bao nhiêu để thùng lên đều?', 'Compared with the weight of the crate, how hard must the hand pull to lift it steadily?'), cases: HARD },
    { id: 'far', task: 'p8pu-t2', name: q('Đi xa bao nhiêu?', 'How far does it go?'), rule: q('Con so quãng đường của tay và của thùng.', 'Compare how far the hand and the crate move.'), cases: FAR }
  ];
  var NEED = 4, SCALE = 0.8;   // px on the picture for 1 cm of movement in the second game

  function draw(c, done) {
    var K = KIND[c.k], s = '<rect width="400" height="236" rx="16" fill="#f1f5f9"/>' + path('M14,226 H386', '#78716c', 4), two = c.game === 'far', hy = two && K.up ? 100 : two ? 104 : undefined;
    s += sys({ k: c.k, w: c.w, h: c.h, hy: hy });
    if (!done) return s + KL.svg.t(350, 60, '?', '?', { size: 44, weight: 800, fill: MARK });
    s += '<g class="found" data-n="' + n(c) + '">';
    if (!two) s += counted(c.k, 132, 158) + (K.up ? KL.svg.arrow(K.hand + 26, 62, K.hand + 26, 26, HAND, 6) : KL.svg.arrow(K.hand + 26, 112, K.hand + 26, 150, HAND, 6));
    else {
      var x = K.hand + 32, p = c.pull * SCALE, r = c.rise * SCALE;
      s += '<g class="pull">' + (K.up ? KL.svg.arrow(x, 102, x, 102 - p, HAND, 6) : KL.svg.arrow(x, 104, x, 104 + p, HAND, 6)) + '</g>';
      s += '<g class="rise">' + KL.svg.arrow(K.cx - 52, 214, K.cx - 52, 214 - r, MARK, 6) + '</g>';
    }
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-pulley-w', '.p8pu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8pu .wk-seg{flex-wrap:wrap}.p8pu .wk-seg button{min-height:46px;min-width:48px}.p8pu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8pu'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 236, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = { marks: marks, PULL: PULL, KIND: KIND, HARD: HARD, FAR: FAR, GAMES: GAMES, NEED: NEED, SCALE: SCALE,
    draw: { path: path, box: box, dot: dot, beam: beam, wheel: wheel, crate: crate, person: person, sys: sys, counted: counted } };
  KL.registerWidget('p8-pulley/rope-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Widget for c12-shrimp: (1) where a colour comes from; (2) what happens to a protein.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var INK = '#0f172a', BLUE = '#1d4ed8', RED = '#dc2626', ORANGE = '#b45309', GREEN = '#15803d';
  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>'; }
  function dot(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '" stroke="' + (stroke || INK) + '" stroke-width="2"/>'; }
  function same(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 21, weight: 700, fill: fill || INK }); }
  function minus(n) { return String(n).replace('-', '−'); }

  /* ---------- cases ---------- */
  function dec(n) { return { vi: String(n).replace('.', ',').replace('-', '−'), en: String(n).replace('-', '−') }; }
  function num(x, y, n, unit, fill, size) { var d = dec(n); return KL.svg.t(x, y, d.vi + '\u00a0' + unit, d.en + '\u00a0' + unit, { size: size || 22, weight: 800, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function opts(keys, unit) { return keys.map(function (n) { if (typeof n !== 'number') return n; var d = dec(n); return q(d.vi + ' ' + unit, d.en + ' ' + unit); }); }
  /** colour game: k = 0 heat frees the pigment, 1 colour comes from food, 2 no such pigment. protein game: w = 0 unfolded, 1 cut into pieces, 2 unchanged. */
  function found(c) { return c.game === 'colour' ? c.k : c.w; }
  var WAYS = [q('Nóng làm hiện màu đỏ', 'Heat brings out red'), q('Hồng sẵn nhờ thức ăn', 'Already pink from food'), q('Không có sắc tố này', 'None of this pigment')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'colour', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var COLOURS = [
    g1('a1', 0, 0, 'Cua biển vỏ xanh đem hấp', 'A green sea crab being steamed', q('Vỏ cua cũng có sắc tố bị giữ chặt.', 'Crab shell holds the same trapped pigment.')),
    g1('a2', 2, 2, 'Mực ống luộc', 'Boiled squid', q('Thịt mực chín trắng đục.', 'Cooked squid goes milky white.')),
    g1('a3', 2, 2, 'Ức gà luộc', 'Boiled chicken breast', q('Thịt gà chín cũng trắng đục.', 'Cooked chicken goes white too.')),
    g1('a4', 1, 1, 'Lông chim hồng hạc', 'Flamingo feathers', q('Chim hồng lên nhờ tảo và tôm nhỏ nó ăn.', 'The bird turns pink from algae and tiny shrimp.')),
    g1('a5', 1, 1, 'Miếng cá hồi chưa nấu', 'An uncooked piece of salmon', q('Sắc tố nằm trong thịt cá, không bị giữ thành màu xanh.', 'The pigment sits in the flesh and is not turned blue.')),
    g1('a6', 0, 0, 'Tôm hùm xanh đen đem nướng', 'A blue-black lobster on the grill', q('Nướng hay luộc thì vỏ cũng nóng lên.', 'Grilled or boiled, the shell gets hot.'))
  ];
  var MEANS = [q('Bung ra, mất hình dạng', 'Unfolds and loses its shape'), q('Bị cắt thành mẩu nhỏ', 'Is cut into small pieces'), q('Vẫn như cũ', 'Stays as it was')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'protein', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var PROTEINS = [
    g2('b1', 2, 2, 'Tôm sống ướp đá ngoài chợ', 'Raw shrimp on ice at the market', q('Lạnh giữ protein gần như nguyên.', 'Cold keeps the protein nearly intact.')),
    g2('b2', 0, 0, 'Lòng trắng trứng trên chảo nóng', 'Egg white in a hot pan', q('Nóng làm nó bung ra rồi dính vào nhau.', 'Heat unfolds it and it sticks together.')),
    g2('b3', 0, 0, 'Miếng thịt bò đang nướng', 'A piece of beef on the grill', q('Thịt săn lại vì protein mất hình dạng.', 'The meat firms up as its protein loses shape.')),
    g2('b4', 1, 1, 'Cá ủ muối lâu ngày thành nước mắm', 'Fish salted for months into fish sauce', q('Enzyme cắt dần protein thành mẩu nhỏ.', 'Enzymes slowly cut the protein up.')),
    g2('b5', 1, 1, 'Miếng đậu hũ trong ruột non', 'Tofu in the small intestine', q('Tiêu hoá là cắt protein cho nhỏ.', 'Digestion cuts protein into small bits.')),
    g2('b6', 2, 2, 'Con cá sống vừa bị cắt khúc', 'A raw fish just sliced', q('Dao to hơn phân tử rất nhiều.', 'A knife is far bigger than a molecule.'))
  ];
  var GAMES = [
    { id: 'colour', task: 'c12xs-t1', name: q('Màu ấy từ đâu', 'Where is the colour from'), rule: q('Chuyện màu sắc ở đây là sao?', 'What is going on with the colour here?'), cases: COLOURS },
    { id: 'protein', task: 'c12xs-t2', name: q('Protein ra sao', 'What happens to protein'), rule: q('Protein trong đó bị gì?', 'What happens to the protein in it?'), cases: PROTEINS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dotAt(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="6"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff7ed"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'colour') {
      if (n === 0) return s + dotAt(110, 120, 44, '#64748b') + path('M176,120 H226 M208,100 L228,120 L208,140', INK, 10) + dotAt(294, 120, 44, '#f97316') + path('M80,224 Q90,206 80,192 M110,224 Q120,206 110,192 M140,224 Q150,206 140,192', RED, 8) + '</g>';
      if (n === 1) return s + dotAt(84, 96, 15, '#f97316') + dotAt(74, 146, 15, '#f97316') + dotAt(118, 182, 15, '#f97316') + path('M146,136 H206 M188,116 L208,136 L188,156', INK, 10) + '<ellipse cx="296" cy="136" rx="68" ry="46" fill="#fda4af" stroke="' + INK + '" stroke-width="7"/></g>';
      return s + dotAt(200, 137, 56, '#ffffff') + path('M132,205 L268,69', RED, 14) + '</g>';
    }
    if (n === 0) return s + path('M62,136 Q92,60 122,136 Q152,212 182,136 Q212,60 242,136 Q272,212 302,136 Q318,96 338,112', ORANGE, 14) + '</g>';
    if (n === 1) return s + path('M70,100 Q90,70 110,100 M160,160 Q180,130 200,160 M250,96 Q270,66 290,96 M90,206 Q110,176 130,206 M270,206 Q290,176 310,206', ORANGE, 14) + '</g>';
    return s + path('M150,96 Q200,54 244,96 Q280,140 236,176 Q190,206 158,168 Q136,130 178,118 Q222,112 214,144 Q202,160 186,150', GREEN, 14) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-shrimp-w', '.c12xs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12xs .wk-seg{flex-wrap:wrap}.c12xs .wk-seg button{min-height:46px;min-width:48px}.c12xs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12xs'), redraw = [];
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
    var pic = KL.svg.create(400, 274, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, COLOURS: COLOURS, PROTEINS: PROTEINS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-shrimp/colour-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

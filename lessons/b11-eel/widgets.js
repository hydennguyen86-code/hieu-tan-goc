/* Widget for b11-eel: (1) how stacking cells changes the shock; (2) what the electricity is for.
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
  /** stack game: k = 0 more voltage, 1 more current, 2 no real shock. use game: w = 0 weak pulses to sense, 1 strong to stun, 2 stays inside the body. */
  function found(c) { return c.game === 'stack' ? c.k : c.w; }
  var GAIN = [q('Điện áp tăng', 'More voltage'), q('Dòng điện tăng', 'More current'), q('Gần như mất cú giật', 'Hardly any shock')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'stack', k: k, opts: GAIN, answer: answer, ask: q(vi, e), why: why }; }
  var STACKS = [
    g1('a1', 0, 0, 'Nối thêm tế bào vào cuối mỗi hàng', 'Add cells to the end of every row', q('Nối tiếp thì điện áp cộng lại.', 'In series, voltages add up.')),
    g1('a2', 2, 2, 'Nửa số tế bào quay ngược mặt', 'Half the cells face the other way', q('Bên này cộng, bên kia trừ.', 'What one half adds, the other takes away.')),
    g1('a3', 2, 2, 'Các tế bào bật rải rác, mỗi con một lúc', 'The cells fire at scattered moments', q('Lúc nào cũng chỉ có vài tế bào góp điện.', 'At any instant just a few cells are helping.')),
    g1('a4', 1, 1, 'Thêm nhiều hàng nằm song song', 'Add many more rows side by side', q('Song song thì dòng cộng lại.', 'In parallel, currents add up.')),
    g1('a5', 1, 1, 'Mỗi tế bào có bề mặt rộng gấp đôi', 'Each cell has twice the surface', q('Nhiều kênh hơn, nhiều ion đi qua hơn.', 'More channels let more ions through.')),
    g1('a6', 0, 0, 'Con lươn lớn dài thêm, hàng tế bào dài ra', 'The eel grows longer and so do its rows', q('Vì vậy con lớn giật mạnh hơn con nhỏ.', 'So big ones shock harder than small ones.'))
  ];
  var USE = [q('Dò đường', 'To sense its way'), q('Làm tê con mồi', 'To stun prey'), q('Chỉ truyền tin trong người', 'Just signals inside the body')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'use', w: w, opts: USE, answer: answer, ask: q(vi, e), why: why }; }
  var USES = [
    g2('b1', 2, 2, 'Tim con đang đập', 'Your heart beating', q('Điện tim đo được trên da, nhưng rất nhỏ.', 'It can be measured on the skin but is tiny.')),
    g2('b2', 0, 0, 'Cá mũi voi bơi đêm, phát xung yếu đều đều', 'An elephantnose fish at night, sending faint steady pulses', q('Đồ vật làm méo điện trường quanh cá.', 'Objects bend the field around the fish.')),
    g2('b3', 0, 0, 'Lươn điện bơi chậm trong nước đục, xung 10 V', 'An electric eel drifting in muddy water, 10 V pulses', q('Mắt nó kém nên phải nhờ điện.', 'Its eyes are poor, so it relies on electricity.')),
    g2('b4', 1, 1, 'Cá đuối điện úp lên con cá nhỏ', 'An electric ray folding over a small fish', q('Con mồi co cứng, không chạy được.', 'The prey stiffens and cannot flee.')),
    g2('b5', 1, 1, 'Lươn điện lao tới đàn cá, phóng dồn dập', 'An electric eel rushing a shoal with rapid pulses', q('Xung dồn dập làm cơ con mồi co liên tục.', 'Rapid pulses keep the prey’s muscles clenched.')),
    g2('b6', 2, 2, 'Ngón tay con bấm nút', 'Your finger pressing a button', q('Xung thần kinh đi tới cơ rồi dừng ở đó.', 'The nerve impulse reaches the muscle and ends there.'))
  ];
  var GAMES = [
    { id: 'stack', task: 'b11lu-t1', name: q('Xếp tế bào', 'Stack the cells'), rule: q('Đổi cách xếp thì cú giật ra sao?', 'What does this change do to the shock?'), cases: STACKS },
    { id: 'use', task: 'b11lu-t2', name: q('Điện để làm gì', 'What it is for'), rule: q('Điện ở đây dùng làm gì?', 'What is electricity for here?'), cases: USES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function cell(x, y, c) { return '<rect x="' + x + '" y="' + y + '" width="34" height="50" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="7"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'stack') {
      if (n === 0) { for (i = 0; i < 6; i += 1) s += cell(56 + i * 50, 104, '#86efac'); return s + path('M80,210 H320 M296,190 L320,210 L296,230', GREEN, 10) + '</g>'; }
      if (n === 1) { for (i = 0; i < 9; i += 1) s += cell(100 + (i % 3) * 50, 30 + Math.floor(i / 3) * 74, '#86efac'); return s + path('M290,55 H340 M290,129 H340 M290,203 H340', GREEN, 10) + '</g>'; }
      for (i = 0; i < 6; i += 1) s += cell(56 + i * 50, 104, i % 2 ? '#cbd5e1' : '#86efac');
      return s + path('M160,186 L240,246 M240,186 L160,246', RED, 11) + '</g>';
    }
    if (n === 2) return s + '<circle cx="200" cy="72" r="38" fill="#fcd9b6" stroke="' + INK + '" stroke-width="9"/>' + '<rect x="146" y="126" width="108" height="122" rx="26" fill="#bfdbfe" stroke="' + INK + '" stroke-width="9"/>' + path('M206,146 L184,188 H214 L194,228', ORANGE, 8) + '</g>';
    s += '<path d="M60,150 Q110,90 170,130 Q230,170 280,120 L330,96 V176 L280,152 Q230,204 170,166 Q110,130 60,170 Z" fill="#a3a380" stroke="' + INK + '" stroke-width="8"/>';
    if (n === 0) return s + path('M90,70 Q120,40 150,70 M180,86 Q210,56 240,86 M90,220 Q120,250 150,220 M180,236 Q210,262 240,236', BLUE, 7) + '</g>';
    return s + path('M130,24 L104,62 H136 L112,100 M236,24 L210,62 H242 L218,100', RED, 11) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-eel-w', '.b11lu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11lu .wk-seg{flex-wrap:wrap}.b11lu .wk-seg button{min-height:46px;min-width:48px}.b11lu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11lu'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STACKS: STACKS, USES: USES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-eel/shock-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

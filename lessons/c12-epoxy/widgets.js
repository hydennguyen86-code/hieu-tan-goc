/* Widget for c12-epoxy: (1) what makes a thing harden; (2) network, loose chains or no polymer.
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
  /** set game: k = 0 hardens by reacting, 1 by cooling, 2 by drying. net game: w = 0 network, 1 loose chains, 2 not a polymer. */
  function found(c) { return c.game === 'set' ? c.k : c.w; }
  var CAUSES = [q('Nhờ phản ứng', 'By reacting'), q('Nhờ nguội đi', 'By cooling'), q('Nhờ nước bay đi', 'By drying')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'set', k: k, opts: CAUSES, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Xi măng trộn nước', 'Cement mixed with water', q('Nước tham gia phản ứng, không phải bay đi.', 'The water takes part; it does not just leave.')),
    g1('a2', 2, 2, 'Hồ dán giấy', 'Paper paste', q('Nước đi rồi thì hồ khô lại. Thấm nước, nó mềm ra.', 'Water leaves and it dries. Wet it and it softens.')),
    g1('a3', 2, 2, 'Màu nước trên giấy', 'Watercolour on paper', q('Quệt cọ ướt lên là màu lại tan.', 'A wet brush makes it run again.')),
    g1('a4', 1, 1, 'Nến sáp chảy rồi đông lại', 'Candle wax that melts and sets', q('Hơ nóng, nó lại chảy.', 'Warm it and it melts again.')),
    g1('a5', 1, 1, 'Keo nến bắn từ súng nhiệt', 'Glue from a hot-melt gun', q('Nó chảy khi nóng, cứng khi nguội.', 'It runs hot and sets cool.')),
    g1('a6', 0, 0, 'Chất trám răng được chiếu đèn xanh', 'A tooth filling cured with blue light', q('Ánh sáng khởi động phản ứng nối mạch.', 'The light starts the linking reaction.'))
  ];
  var KINDS = [q('Mạch lưới, không chảy lại', 'A net: will not melt'), q('Mạch rời, nóng là mềm', 'Loose chains: soften'), q('Không phải polymer', 'Not a polymer')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'net', w: w, opts: KINDS, answer: answer, ask: q(vi, e), why: why }; }
  var GOODS = [
    g2('b1', 2, 2, 'Cái ly thuỷ tinh', 'A drinking glass', q('Thuỷ tinh thường làm từ cát, soda và đá vôi.', 'Common glass is made of sand, soda and limestone.')),
    g2('b2', 0, 0, 'Vỏ ổ cắm điện đời cũ, cứng và giòn', 'An old wall socket, hard and brittle', q('Đó là nhựa phenol–formaldehyde.', 'That is phenol–formaldehyde plastic.')),
    g2('b3', 0, 0, 'Lớp phủ cứng trên bảng mạch xanh', 'The hard board under a green circuit', q('Bảng ấy là sợi thuỷ tinh tẩm nhựa đã đóng rắn.', 'It is glass fibre soaked in a cured resin.')),
    g2('b4', 1, 1, 'Chai nước suối PET', 'A PET water bottle', q('Nấu chảy, kéo sợi hay đúc lại đều được.', 'It can be melted, spun or moulded again.')),
    g2('b5', 1, 1, 'Hộp nhựa PP', 'A PP food box', q('Đun quá nóng, nó mềm và méo.', 'Too much heat makes it sag.')),
    g2('b6', 2, 2, 'Cái muỗng inox', 'A stainless steel spoon', q('Đó là kim loại.', 'That is metal.'))
  ];
  var GAMES = [
    { id: 'set', task: 'c12ep-t1', name: q('Cứng nhờ đâu', 'What makes it set'), rule: q('Thứ này cứng lại nhờ điều gì?', 'What makes this harden?'), cases: THINGS },
    { id: 'net', task: 'c12ep-t2', name: q('Lưới hay mạch rời', 'Net or loose chains'), rule: q('Bên trong vật này là gì?', 'What is this made of inside?'), cases: GOODS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f5f3ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'set') {
      if (n === 0) return s + '<circle cx="110" cy="137" r="46" fill="#93c5fd" stroke="' + INK + '" stroke-width="8"/><circle cx="290" cy="137" r="46" fill="#fca5a5" stroke="' + INK + '" stroke-width="8"/>' + path('M160,137 H240', RED, 16) + '</g>';
      if (n === 1) return s + '<rect x="176" y="36" width="48" height="150" rx="24" fill="#fff" stroke="' + INK + '" stroke-width="8"/><circle cx="200" cy="204" r="36" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="8"/>' + path('M200,190 V150', BLUE, 18) + path('M280,80 V170 M258,148 L280,172 L302,148', BLUE, 10) + '</g>';
      return s + '<path d="M200,110 Q250,174 234,204 Q200,232 166,204 Q150,174 200,110 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="7"/>' + path('M130,96 V30 M112,50 L130,28 L148,50 M200,82 V24 M182,44 L200,22 L218,44 M270,96 V30 M252,50 L270,28 L288,50', ORANGE, 8) + '</g>';
    }
    if (n === 0) return s + path('M70,70 H330 M70,137 H330 M70,204 H330 M110,40 V234 M200,40 V234 M290,40 V234', BLUE, 10) + '</g>';
    if (n === 1) return s + path('M50,80 Q110,30 170,80 Q230,130 290,80 Q320,56 350,80 M50,140 Q110,90 170,140 Q230,190 290,140 Q320,116 350,140 M50,200 Q110,150 170,200 Q230,250 290,200 Q320,176 350,200', ORANGE, 10) + '</g>';
    return s + '<rect x="130" y="67" width="140" height="140" rx="14" fill="#cbd5e1" stroke="' + INK + '" stroke-width="8"/>' + path('M110,47 L290,227', RED, 14) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-epoxy-w', '.c12ep .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12ep .wk-seg{flex-wrap:wrap}.c12ep .wk-seg button{min-height:46px;min-width:48px}.c12ep .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12ep'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, GOODS: GOODS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-epoxy/cure-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

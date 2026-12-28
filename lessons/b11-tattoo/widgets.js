/* Widget for b11-tattoo: (1) where a mark on the skin sits; (2) whether a macrophage can swallow and digest something.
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
  /** where game: w = 0 ink in the dermis, 1 colour on the outer skin, 2 the skin's own pigment. eater game: big = too big to swallow, dig = can be digested. */
  function found(c) { return c.game === 'where' ? c.w : (c.big ? 2 : c.dig ? 0 : 1); }
  var WHERE = [q('Lớp dưới, ở lại nhiều năm', 'Lower layer, stays for years'), q('Lớp ngoài, rồi sẽ trôi', 'Outer layer, will wear off'), q('Không phải mực, da tự có', 'Not ink, the skin’s own')];
  function g1(id, w, answer, vi, e, why) { return { id: id, game: 'where', w: w, opts: WHERE, answer: answer, ask: q(vi, e), why: why }; }
  var MARKS = [
    g1('a1', 0, 0, 'Con rồng trên vai ông, xăm hồi trẻ', 'The dragon on Grandpa’s shoulder, inked when young', q('Kim đã đưa mực xuống dưới lớp da hay thay.', 'The needle put ink beneath the layer that renews.')),
    g1('a2', 2, 2, 'Nốt ruồi trên má', 'A mole on a cheek', q('Đó là một nhóm tế bào làm ra melanin.', 'It is a cluster of cells that make melanin.')),
    g1('a3', 2, 2, 'Tàn nhang đậm lên sau mùa hè', 'Freckles that darken after summer', q('Nắng làm tế bào ở đó tạo thêm melanin.', 'Sun makes cells there produce more melanin.')),
    g1('a4', 1, 1, 'Hình dán nước trong gói kẹo', 'A water transfer from a sweet packet', q('Lớp màng nằm trên cùng, đi theo da chết.', 'The film sits on top and leaves with dead skin.')),
    g1('a5', 1, 1, 'Hình henna nâu ở đám cưới Ấn Độ', 'Brown henna at an Indian wedding', q('Henna nhuộm lớp sừng, một hai tuần thì phai.', 'Henna stains the horny layer and fades in a week or two.')),
    g1('a6', 0, 0, 'Chấm xám do ngòi bút chì đâm vào tay hồi lớp 2', 'A grey dot from a pencil jab back in grade 2', q('Đó là một hình xăm bất đắc dĩ bằng than chì.', 'It is an accidental tattoo made of graphite.'))
  ];
  var EAT = [q('Nuốt và tiêu hết', 'Swallows and digests it'), q('Nuốt mà không tiêu được', 'Swallows but cannot digest'), q('To quá, không nuốt nổi', 'Too big to swallow')];
  function g2(id, big1, dig, answer, vi, e, why) { return { id: id, game: 'eater', big: big1, dig: dig, opts: EAT, answer: answer, ask: q(vi, e), why: why }; }
  var MEALS = [
    g2('b1', 1, 0, 2, 'Cái dằm gỗ dài bằng hạt gạo', 'A splinter as long as a rice grain', q('Tế bào vây quanh, còn mình thì nhờ cây nhíp.', 'Cells surround it; you fetch the tweezers.')),
    g2('b2', 0, 1, 0, 'Vi khuẩn chui qua vết trầy', 'Bacteria slipping in through a graze', q('Đây là món quen thuộc của nó.', 'This is its everyday meal.')),
    g2('b3', 0, 1, 0, 'Hồng cầu đã già', 'A worn-out red blood cell', q('Sắt trong đó còn được dùng lại.', 'Even the iron inside gets reused.')),
    g2('b4', 0, 0, 1, 'Bụi than trong phổi thợ mỏ', 'Coal dust in a miner’s lungs', q('Vì vậy phổi thợ mỏ lâu năm có màu sẫm.', 'That is why long-time miners’ lungs look dark.')),
    g2('b5', 0, 0, 1, 'Bụi đá mịn khi cắt gạch không đeo khẩu trang', 'Fine stone dust from cutting tiles unmasked', q('Bụi này còn giết tế bào và gây xơ phổi.', 'This dust also kills the cells and scars the lungs.')),
    g2('b6', 1, 0, 2, 'Con ốc titan bác sĩ bắt vào xương', 'A titanium screw a surgeon put in a bone', q('Lớn gấp trăm lần tế bào thì chịu.', 'Hundreds of times bigger than the cell: no chance.'))
  ];
  var GAMES = [
    { id: 'where', task: 'b11tt-t1', name: q('Màu nằm ở đâu', 'Where is the colour'), rule: q('Vết màu này nằm ở đâu?', 'Where does this mark sit?'), cases: MARKS },
    { id: 'eater', task: 'b11tt-t2', name: q('Tế bào ăn được không', 'Can the cell eat it'), rule: q('Đại thực bào gặp thứ này thì sao?', 'What does a macrophage do with this?'), cases: MEALS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'where') {
      s += '<rect x="60" y="80" width="280" height="50" fill="#fed7aa" stroke="' + INK + '" stroke-width="8"/><rect x="60" y="130" width="280" height="106" fill="#fecaca" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 0) return s + '<circle cx="150" cy="184" r="17" fill="' + BLUE + '"/><circle cx="200" cy="170" r="17" fill="' + BLUE + '"/><circle cx="250" cy="188" r="17" fill="' + BLUE + '"/></g>';
      if (n === 1) return s + '<rect x="130" y="50" width="140" height="24" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="6"/></g>';
      return s + '<circle cx="164" cy="112" r="11" fill="#78350f"/><circle cx="200" cy="112" r="11" fill="#78350f"/><circle cx="236" cy="112" r="11" fill="#78350f"/></g>';
    }
    if (n === 2) return s + '<circle cx="96" cy="150" r="50" fill="#e9d5ff" stroke="' + INK + '" stroke-width="8"/><rect x="176" y="106" width="190" height="76" rx="10" fill="#d97706" stroke="' + INK + '" stroke-width="8"/></g>';
    s += '<circle cx="200" cy="140" r="98" fill="#e9d5ff" stroke="' + INK + '" stroke-width="9"/>';
    if (n === 0) s += path('M150,140 L188,180 L256,98', GREEN, 20);
    else s += '<circle cx="164" cy="116" r="19" fill="' + INK + '"/><circle cx="226" cy="110" r="19" fill="' + INK + '"/><circle cx="196" cy="174" r="19" fill="' + INK + '"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-tattoo-w', '.b11tt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11tt .wk-seg{flex-wrap:wrap}.b11tt .wk-seg button{min-height:46px;min-width:48px}.b11tt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11tt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, MARKS: MARKS, MEALS: MEALS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-tattoo/ink-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

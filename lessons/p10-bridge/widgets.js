/* Widget for p10-bridge: (1) is a part pulled or squeezed; (2) which kind of bridge.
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
  /** pull game: k = 0 pulled, 1 squeezed, 2 carries nothing of the bridge. kind game: w = 0 cable-stayed, 1 suspension, 2 beam. */
  function found(c) { return c.game === 'pull' ? c.k : c.w; }
  var LOADS = [q('Bị kéo', 'Pulled'), q('Bị nén', 'Squeezed'), q('Không đỡ cầu', 'Holds up nothing')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'pull', k: k, opts: LOADS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Sợi cáp xiên nối tháp với mặt cầu', 'A slanting cable from tower to deck', q('Dây chỉ biết kéo.', 'A cable can do nothing but pull.')),
    g1('a2', 2, 2, 'Cột đèn trên cầu', 'A lamp post on the bridge', q('Nó đứng nhờ trên cầu thôi.', 'It is just a passenger on the bridge.')),
    g1('a3', 2, 2, 'Bảng ghi tốc độ', 'A speed sign', q('Gỡ bảng đi, cầu vẫn vậy.', 'Take it down and the bridge stays the same.')),
    g1('a4', 1, 1, 'Thân tháp cao', 'The tall tower', q('Mọi sợi cáp cùng ghì nó xuống.', 'Every cable presses it down.')),
    g1('a5', 1, 1, 'Cọc móng dưới chân tháp', 'The piles under the tower', q('Chúng chuyển sức nặng vào tầng đất cứng.', 'They pass the weight into firm ground.')),
    g1('a6', 0, 0, 'Dây thẳng đứng của cầu treo', 'An upright hanger on a suspension bridge', q('Nó treo mặt cầu vào cáp lớn.', 'It hangs the deck from the main cable.'))
  ];
  var KINDS = [q('Dây văng', 'Cable-stayed'), q('Cầu treo', 'Suspension'), q('Cầu dầm', 'Beam')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'kind', w: w, opts: KINDS, answer: answer, ask: q(vi, e), why: why }; }
  var BRIDGES = [
    g2('b1', 2, 2, 'Mặt cầu gác trên nhiều trụ đứng gần nhau', 'A deck resting on many piers close together', q('Kiểu này hợp với sông nông, không có tàu lớn.', 'This suits a shallow river with no big ships.')),
    g2('b2', 0, 0, 'Cáp chạy thẳng, xiên từ tháp xuống mặt cầu', 'Cables run straight, slanting from tower to deck', q('Nhìn xa giống cây đàn hạc.', 'From afar it looks like a harp.')),
    g2('b3', 0, 0, 'Cầu Mỹ Thuận bắc qua sông Tiền', 'My Thuan Bridge over the Tien River', q('Đây là cầu dây văng lớn đầu tiên ở Việt Nam.', 'It was the first big one of its kind in Vietnam.')),
    g2('b4', 1, 1, 'Cáp lớn võng xuống như cái võng, có nhiều dây thẳng đứng', 'A big cable sags like a hammock, with many upright hangers', q('Hai đầu cáp lớn phải neo vào bờ.', 'The big cable is anchored at both banks.')),
    g2('b5', 1, 1, 'Cầu Cổng Vàng ở San Francisco', 'The Golden Gate Bridge in San Francisco', q('Cáp chính của nó vắt qua đỉnh hai tháp.', 'Its main cables pass over the tops of two towers.')),
    g2('b6', 2, 2, 'Tấm ván gác qua con mương', 'A plank laid across a ditch', q('Ván tự chịu uốn, hai đầu tựa lên bờ.', 'The plank itself bends, resting on both banks.'))
  ];
  var GAMES = [
    { id: 'pull', task: 'p10cb-t1', name: q('Kéo hay nén', 'Pulled or squeezed'), rule: q('Sức nặng của cầu làm gì bộ phận này?', 'What does the bridge’s weight do to this part?'), cases: THINGS },
    { id: 'kind', task: 'p10cb-t2', name: q('Cầu kiểu gì', 'What kind of bridge'), rule: q('Đây là kiểu cầu nào?', 'Which kind of bridge is this?'), cases: BRIDGES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0f2fe"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'pull') {
      if (n === 0) return s + path('M90,137 H310', INK, 14) + path('M66,137 H24 M40,121 L24,137 L40,153 M334,137 H376 M360,121 L376,137 L360,153', RED, 10) + '</g>';
      if (n === 1) return s + '<rect x="166" y="84" width="68" height="106" rx="6" fill="#cbd5e1" stroke="' + INK + '" stroke-width="8"/>' + path('M200,18 V68 M184,52 L200,68 L216,52 M200,256 V206 M184,222 L200,206 L216,222', RED, 10) + '</g>';
      return s + path('M50,210 H350 M200,206 V80 M200,80 H240', INK, 12) + '<circle cx="256" cy="88" r="12" fill="#fde047" stroke="' + INK + '" stroke-width="5"/></g>';
    }
    if (n === 2) return s + path('M30,120 H370', INK, 18) + path('M80,130 V230 M160,130 V230 M240,130 V230 M320,130 V230', '#94a3b8', 18) + '</g>';
    s += path('M20,200 H380', INK, 14);
    if (n === 0) return s + path('M200,30 L50,194 M200,60 L100,194 M200,90 L150,194 M200,30 L350,194 M200,60 L300,194 M200,90 L250,194', BLUE, 6) + path('M200,20 V250', INK, 18) + '</g>';
    return s + path('M20,150 L100,40 Q200,250 300,40 L380,150', BLUE, 8) + path('M150,121 V194 M200,146 V194 M250,121 V194', BLUE, 5) + path('M100,34 V250 M300,34 V250', INK, 16) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-bridge-w', '.p10cb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10cb .wk-seg{flex-wrap:wrap}.p10cb .wk-seg button{min-height:46px;min-width:48px}.p10cb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10cb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, BRIDGES: BRIDGES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-bridge/load-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

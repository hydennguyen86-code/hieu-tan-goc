/* Widget for b11-camel: (1) does a trait save or lose water; (2) how an animal copes with heat.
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
  /** water game: k = 0 saves water, 1 loses water, 2 not about water. cool game: w = 0 lets the body warm, 1 evaporates water, 2 hides from the heat. */
  function found(c) { return c.game === 'water' ? c.k : c.w; }
  var EFFECTS = [q('Giữ lại nước', 'Saves water'), q('Mất nước', 'Loses water'), q('Việc khác', 'Another job')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'water', k: k, opts: EFFECTS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Nước tiểu rất đặc', 'Very concentrated urine', q('Chất thải ra ngoài mà nước ở lại nhiều.', 'Waste leaves while much of the water stays.')),
    g1('a2', 2, 2, 'Hàng mi dài và rậm', 'Long thick eyelashes', q('Chúng chắn cát bay vào mắt.', 'They keep blowing sand out of the eyes.')),
    g1('a3', 2, 2, 'Bàn chân to bè', 'Broad flat feet', q('Chân bè thì khó lún xuống cát.', 'Broad feet do not sink into sand.')),
    g1('a4', 1, 1, 'Đổ mồ hôi', 'Sweating', q('Mồ hôi bay hơi mang theo nước của thân.', 'Sweat dries off and takes body water with it.')),
    g1('a5', 1, 1, 'Tiết sữa cho con bú', 'Making milk for a calf', q('Sữa phần lớn là nước.', 'Milk is mostly water.')),
    g1('a6', 0, 0, 'Phân khô tới mức đốt được', 'Dung dry enough to burn', q('Ruột đã hút lại gần hết nước.', 'The gut has taken nearly all the water back.'))
  ];
  var TRICKS = [q('Để thân ấm lên', 'Lets its body warm'), q('Cho nước bay hơi', 'Evaporates water'), q('Trốn cái nóng', 'Hides from heat')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'cool', w: w, opts: TRICKS, answer: answer, ask: q(vi, e), why: why }; }
  var ANIMALS = [
    g2('b1', 2, 2, 'Chuột nhảy ngủ ngày trong hang sâu', 'A jerboa asleep by day in a deep burrow', q('Dưới hang mát và ẩm hơn mặt cát.', 'The burrow is cooler and damper than the sand.')),
    g2('b2', 0, 0, 'Lạc đà đã lâu chưa uống', 'A camel that has not drunk for days', q('Nó hoãn việc đổ mồ hôi.', 'It puts off sweating.')),
    g2('b3', 0, 0, 'Linh dương oryx giữa sa mạc không có nước', 'An oryx in a desert with nothing to drink', q('Thân to nên ấm lên chậm.', 'A big body warms slowly.')),
    g2('b4', 1, 1, 'Bạn con đang chạy bộ', 'A friend out running', q('Người đổ mồ hôi giỏi vào hàng nhất.', 'People are among the best sweaters.')),
    g2('b5', 1, 1, 'Con chó thè lưỡi thở gấp', 'A dog panting with its tongue out', q('Nước bay hơi từ lưỡi và đường thở.', 'Water dries off its tongue and airways.')),
    g2('b6', 2, 2, 'Cáo tai to nằm hang tới tối mới ra', 'A fennec fox that stays in its den until dark', q('Đêm mát nó mới đi kiếm ăn.', 'It hunts in the cool of night.'))
  ];
  var GAMES = [
    { id: 'water', task: 'b11cm-t1', name: q('Nước còn hay mất', 'Water kept or lost'), rule: q('Điều này làm gì với nước của lạc đà?', 'What does this do to a camel’s water?'), cases: THINGS },
    { id: 'cool', task: 'b11cm-t2', name: q('Chịu nóng kiểu nào', 'How does it cope'), rule: q('Con này đối phó với cái nóng bằng cách nào?', 'How does this one deal with heat?'), cases: ANIMALS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function drop(x, y, k, c) { return '<path d="M' + x + ',' + (y - 60 * k) + ' Q' + (x + 50 * k) + ',' + (y + 4 * k) + ' ' + (x + 34 * k) + ',' + (y + 34 * k) + ' Q' + x + ',' + (y + 62 * k) + ' ' + (x - 34 * k) + ',' + (y + 34 * k) + ' Q' + (x - 50 * k) + ',' + (y + 4 * k) + ' ' + x + ',' + (y - 60 * k) + ' Z" fill="' + (c || '#60a5fa') + '" stroke="' + INK + '" stroke-width="7"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fef3c7"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'water') {
      if (n === 0) return s + '<rect x="110" y="44" width="180" height="186" rx="26" fill="#fff" stroke="' + INK + '" stroke-width="9"/>' + drop(200, 140, 1) + '</g>';
      if (n === 1) return s + drop(140, 140, 0.9) + path('M220,137 H330 M308,115 L332,137 L308,159', RED, 11) + '</g>';
      return s + drop(200, 140, 1, '#e2e8f0') + path('M110,56 L290,224', '#94a3b8', 14) + '</g>';
    }
    if (n === 0) return s + '<rect x="176" y="36" width="48" height="150" rx="24" fill="#fff" stroke="' + INK + '" stroke-width="8"/><circle cx="200" cy="204" r="36" fill="' + RED + '" stroke="' + INK + '" stroke-width="8"/>' + path('M200,190 V80', RED, 18) + path('M280,170 V80 M258,102 L280,78 L302,102', ORANGE, 10) + '</g>';
    if (n === 1) return s + drop(200, 176, 0.9) + path('M130,96 Q112,72 130,50 Q148,28 130,12 M270,96 Q252,72 270,50 Q288,28 270,12', BLUE, 9) + '</g>';
    return s + path('M20,96 H150 M250,96 H380', '#a16207', 14) + '<path d="M150,96 Q146,226 200,234 Q254,226 250,96 Z" fill="#78350f" stroke="' + INK + '" stroke-width="8"/><circle cx="184" cy="180" r="8" fill="#fde047"/><circle cx="216" cy="180" r="8" fill="#fde047"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-camel-w', '.b11cm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11cm .wk-seg{flex-wrap:wrap}.b11cm .wk-seg button{min-height:46px;min-width:48px}.b11cm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11cm'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, ANIMALS: ANIMALS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-camel/water-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

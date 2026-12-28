/* Widget for b10-tail: (1) how much a lost part returns; (2) which stage of regrowth a scene shows.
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
  /** grow game: k = 0 nearly all, 1 partly or different, 2 a scar. step game: w = 0 escaping, 1 building a bud, 2 becoming tissue. */
  function found(c) { return c.game === 'grow' ? c.k : c.w; }
  var RESULTS = [q('Mọc lại gần đủ', 'Nearly all grows back'), q('Có lại, nhưng khác cũ', 'Back, but not the same'), q('Liền thành sẹo', 'Heals as a scar')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'grow', k: k, opts: RESULTS, answer: answer, ask: q(vi, e), why: why }; }
  var BODIES = [
    g1('a1', 0, 0, 'Kì giông axolotl mất một chân', 'An axolotl that lost a leg', q('Có đủ xương, cơ và ngón.', 'Bones, muscles and toes all return.')),
    g1('a2', 2, 2, 'Người bị đứt sâu ở bắp tay', 'A person with a deep cut in the upper arm', q('Vết thương được vá bằng mô sợi.', 'Fibrous tissue patches the wound.')),
    g1('a3', 2, 2, 'Chuột lớn mất một chân', 'An adult mouse that lost a leg', q('Thú thường vá nhanh chứ không dựng lại.', 'Mammals mostly patch fast; they do not rebuild.')),
    g1('a4', 1, 1, 'Thạch sùng rụng đuôi, vài tháng sau', 'A house gecko some months after dropping its tail', q('Đuôi mới thường ngắn và khác màu.', 'The new tail is often shorter and another colour.')),
    g1('a5', 1, 1, 'Lá gan người bị cắt bớt một phần', 'A human liver with one part removed', q('Phần còn lại lớn ra bù khối lượng, hình dạng không như cũ.', 'The rest grows to make up the mass, but not the old shape.')),
    g1('a6', 0, 0, 'Sao biển mất một cánh', 'A starfish that lost an arm', q('Mất nhiều tháng, nhưng cánh mới đủ bộ phận.', 'It takes many months, but the new arm is complete.'))
  ];
  var STEPS = [q('Thoát thân', 'Getting away'), q('Dựng mầm', 'Building a bud'), q('Thành mô', 'Becoming tissue')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'step', w: w, opts: STEPS, answer: answer, ask: q(vi, e), why: why }; }
  var SCENES = [
    g2('b1', 2, 2, 'Tế bào làm ra chất sụn, xếp thành ống', 'Cells make cartilage and line up as a tube', q('Chúng đã chọn nghề.', 'They have chosen a job.')),
    g2('b2', 0, 0, 'Cơ ở gốc đuôi co mạnh, đuôi rời ra', 'Muscles at the tail base clench and the tail comes off', q('Chính con vật làm đuôi rụng.', 'The animal itself sheds the tail.')),
    g2('b3', 0, 0, 'Khúc đuôi giãy, con mèo vồ nhầm', 'The tail thrashes and the cat pounces on it', q('Thằn lằn có vài giây để trốn.', 'The lizard gains a few seconds.')),
    g2('b4', 1, 1, 'Dưới lớp da mới, tế bào tụ thành cục nhỏ', 'Under new skin, cells gather in a small lump', q('Đó là nơi bắt đầu.', 'That is the starting place.')),
    g2('b5', 1, 1, 'Tế bào trong cục nhân đôi hết lượt này tới lượt khác', 'Cells in the lump double, round after round', q('Cần thật nhiều tế bào trước đã.', 'First it needs plenty of cells.')),
    g2('b6', 2, 2, 'Sợi cơ mới bắt đầu co được', 'New muscle fibres start to contract', q('Tế bào đã có hình dạng và việc riêng.', 'The cells now have their own shape and work.'))
  ];
  var GAMES = [
    { id: 'grow', task: 'b10gk-t1', name: q('Mọc lại tới đâu', 'How much returns'), rule: q('Chỗ bị mất sẽ ra sao?', 'What becomes of the lost part?'), cases: BODIES },
    { id: 'step', task: 'b10gk-t2', name: q('Đang ở chặng nào', 'Which stage is it'), rule: q('Cảnh này thuộc chặng nào?', 'Which stage is this scene from?'), cases: SCENES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#ecfccb"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'grow') {
      s += '<rect x="50" y="104" width="140" height="66" rx="10" fill="#86efac" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 0) return s + '<rect x="190" y="104" width="150" height="66" rx="10" fill="#86efac" stroke="' + INK + '" stroke-width="8"/></g>';
      if (n === 1) return s + '<rect x="190" y="114" width="96" height="46" rx="10" fill="#d6d3d1" stroke="' + INK + '" stroke-width="8"/></g>';
      return s + path('M194,96 V178 M180,112 L208,120 M180,136 L208,144 M180,160 L208,168', RED, 9) + '</g>';
    }
    if (n === 0) return s + '<rect x="40" y="110" width="110" height="54" rx="10" fill="#86efac" stroke="' + INK + '" stroke-width="8"/>' + path('M210,140 Q232,90 254,140 Q276,190 298,140 Q320,90 344,140', GREEN, 18) + '</g>';
    if (n === 1) { for (i = 0; i < 9; i++) s += '<circle cx="' + (156 + (i % 3) * 44) + '" cy="' + (92 + Math.floor(i / 3) * 44) + '" r="20" fill="#fbcfe8" stroke="' + INK + '" stroke-width="5"/>'; return s + '</g>'; }
    return s + '<rect x="70" y="76" width="260" height="30" rx="8" fill="#fca5a5" stroke="' + INK + '" stroke-width="7"/><rect x="70" y="122" width="260" height="30" rx="8" fill="#bae6fd" stroke="' + INK + '" stroke-width="7"/><rect x="70" y="168" width="260" height="30" rx="8" fill="#fca5a5" stroke="' + INK + '" stroke-width="7"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-tail-w', '.b10gk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10gk .wk-seg{flex-wrap:wrap}.b10gk .wk-seg button{min-height:46px;min-width:48px}.b10gk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10gk'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BODIES: BODIES, SCENES: SCENES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-tail/tail-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

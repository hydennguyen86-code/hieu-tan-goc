/* Widget for b10-cancer: (1) how a habit changes the risk of cancer; (2) what a cell does with its accelerator, DNA and brake copies.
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
  /** risk game: d = change in the chance of cancer. cell game: gas = growth gene stuck on, dmg = badly broken DNA, brakes = working copies of the brake gene. */
  function risk(c) { return c.d > 0 ? 0 : c.d < 0 ? 2 : 1; }
  function fate(c) { return !c.gas && !c.dmg ? 0 : c.brakes > 0 ? 1 : 2; }
  function found(c) { return c.game === 'risk' ? risk(c) : fate(c); }
  var RISK = [q('Tăng lên', 'It goes up'), q('Như cũ', 'It stays put'), q('Giảm đi', 'It goes down')];
  function g1(id, d, icon, answer, vi, e, why) { return { id: id, game: 'risk', d: d, icon: icon, opts: RISK, answer: answer, ask: q(vi, e), why: why }; }
  var HABITS = [
    g1('a1', 1, 'smoke', 0, 'Hút một bao thuốc mỗi ngày', 'Smoking a pack every day', q('Khói thuốc làm hỏng DNA mỗi lần hít vào.', 'The smoke harms DNA with every breath in.')),
    g1('a2', -1, 'jab', 2, 'Tiêm đủ mũi vaccine HPV', 'Having the full HPV vaccine', q('Virus không vào được thì không phá được phanh.', 'If the virus stays out, it cannot wreck the brakes.')),
    g1('a3', -1, 'hat', 2, 'Đội nón, mặc áo dài tay lúc trưa nắng', 'Wearing a hat and long sleeves at midday', q('Bớt tia UV thì DNA trong da bớt bị cắt.', 'Less UV means fewer cuts in skin DNA.')),
    g1('a4', 0, 'bowl', 1, 'Ăn cơm chung mâm với người bệnh ung thư', 'Sharing a meal with someone who has cancer', q('Tế bào ấy không lây qua bữa cơm.', 'Those cells do not pass over at a meal.')),
    g1('a5', 0, 'bruise', 1, 'Va vào cạnh bàn, bầm chân một lần', 'Bumping a table and bruising a leg once', q('Vết bầm là máu tụ, vài hôm là tan.', 'A bruise is pooled blood and fades in days.')),
    g1('a6', 1, 'smoke', 0, 'Không hút, nhưng hằng ngày hít khói của người khác', 'Not smoking, but breathing other people’s smoke daily', q('Khói bay sang ai thì hại người ấy.', 'Smoke harms whoever it drifts to.'))
  ];
  var FATE = [q('Làm việc như thường', 'Works as usual'), q('Dừng lại hoặc tự huỷ', 'Stops or destroys itself'), q('Chia mãi không thôi', 'Divides on and on')];
  function g2(id, gas, dmg, brakes, answer, vi, e, why) { return { id: id, game: 'cell', gas: gas, dmg: dmg, brakes: brakes, opts: FATE, answer: answer, ask: q(vi, e), why: why }; }
  var CELLS = [
    g2('b1', true, false, 0, 2, 'Kẹt ga, cả hai bản phanh đều hỏng', 'Stuck accelerator, both brake copies broken', q('Ga cứ đẩy mà không còn gì giữ lại.', 'The push goes on and nothing holds it back.')),
    g2('b2', false, false, 2, 0, 'Không hỏng chỗ nào', 'Nothing is broken', q('Tế bào chỉ chia khi cơ thể cần.', 'The cell divides just when the body needs it.')),
    g2('b3', false, false, 1, 0, 'Hỏng một bản phanh, bản kia còn tốt', 'One brake copy broken, the other fine', q('Bản còn lại vẫn giữ được.', 'The other copy can still hold.')),
    g2('b4', true, false, 2, 1, 'Kẹt ga, phanh còn tốt', 'Stuck accelerator, brakes fine', q('Phanh thấy lạ nên chặn lại.', 'The brakes notice and block it.')),
    g2('b5', false, true, 2, 1, 'DNA đứt nhiều chỗ, phanh còn tốt', 'DNA broken in many places, brakes fine', q('Sửa không nổi thì nó tự phá mình cho an toàn.', 'If it cannot be mended, the cell breaks itself up for safety.')),
    g2('b6', false, true, 0, 2, 'DNA đứt nhiều chỗ, cả hai bản phanh hỏng', 'DNA broken in many places, both brake copies broken', q('Tế bào hỏng vẫn chia, mỗi lần lại sai thêm.', 'The broken cell still divides, with new slips each time.'))
  ];
  var GAMES = [
    { id: 'risk', task: 'b10ca-t1', name: q('Tăng hay giảm', 'Up or down'), rule: q('Làm việc này lâu dài thì nguy cơ ung thư ra sao?', 'If this goes on, what happens to the risk of cancer?'), cases: HABITS },
    { id: 'cell', task: 'b10ca-t2', name: q('Khám một tế bào', 'Check a cell'), rule: q('Tế bào này rồi sẽ thế nào?', 'What will this cell do?'), cases: CELLS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function box(x, y, w, h, c, r) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>'; }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function icon(k) {
    if (k === 'smoke') return box(70, 160, 110, 24, '#fff', 4) + box(180, 160, 34, 24, '#fb923c', 4) + path('M222,144 Q240,126 222,108 Q204,90 222,70', '#94a3b8', 8);
    if (k === 'jab') return box(96, 118, 100, 38, '#bfdbfe', 6) + path('M196,137 H244', INK, 5) + path('M96,137 H66 M66,116 V158', INK, 8);
    if (k === 'hat') return '<path d="M66,172 L150,86 L234,172 Z" fill="#fde68a" stroke="' + INK + '" stroke-width="5"/>' + path('M100,140 H200', '#b45309', 4);
    if (k === 'bowl') return '<path d="M80,130 H220 Q214,196 150,196 Q86,196 80,130 Z" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + path('M196,122 L236,64 M182,122 L216,58', '#b45309', 6);
    return '<path d="M124,60 H172 V166 Q210,170 222,194 H124 Z" fill="#fed7aa" stroke="' + INK + '" stroke-width="5"/>' + '<circle cx="148" cy="116" r="13" fill="#a78bfa"/>';
  }
  function brake(x, ok) { return box(x, 160, 40, 26, ok ? '#4ade80' : '#e2e8f0', 6) + (ok ? '' : path('M' + (x + 8) + ',166 L' + (x + 32) + ',180', RED, 5)); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'risk') {
      s += icon(c.icon);
      if (!done) return s + big(326, 168, '?', RED, 80);
      return s + '<g class="found" data-n="' + n + '">' + (n === 0 ? path('M326,186 V100 M302,126 L326,98 L350,126', RED, 12) : n === 2 ? path('M326,98 V184 M302,158 L326,186 L350,158', GREEN, 12) : path('M300,128 H352 M300,158 H352', INK, 12)) + '</g>';
    }
    s += '<circle cx="140" cy="138" r="98" fill="#fecdd3" stroke="' + INK + '" stroke-width="6"/>';
    s += box(118, 60, 44, 28, c.gas ? '#ef4444' : '#e2e8f0', 6) + (c.gas ? path('M178,88 V58 M168,68 L178,56 L188,68', RED, 6) : '');
    s += c.dmg ? path('M76,124 H106 M122,132 H150 M168,122 H204', BLUE, 8) : path('M76,126 H204', BLUE, 8);
    s += brake(92, c.brakes > 0) + brake(148, c.brakes > 1);
    if (!done) return s + big(326, 168, '?', RED, 80);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) return s + dot(326, 138, 30, '#fecdd3') + path('M312,138 L322,150 L342,126', GREEN, 7) + '</g>';
    if (n === 1) return s + dot(326, 138, 30, '#fecdd3') + path('M300,112 L352,164 M352,112 L300,164', RED, 8) + '</g>';
    return s + dot(298, 104, 22, '#fecdd3') + dot(346, 98, 22, '#fecdd3') + dot(322, 140, 22, '#fecdd3') + dot(290, 176, 22, '#fecdd3') + dot(352, 178, 22, '#fecdd3') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-cancer-w', '.b10ca .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10ca .wk-seg{flex-wrap:wrap}.b10ca .wk-seg button{min-height:46px;min-width:48px}.b10ca .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10ca'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HABITS: HABITS, CELLS: CELLS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-cancer/brake-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

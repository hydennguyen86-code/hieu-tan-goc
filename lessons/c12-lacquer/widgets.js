/* Widget for c12-lacquer: (1) what speeds up or slows down the drying of raw lacquer; (2) working with lacquer safely.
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
  /** k = found result of game one, w = found result of game two */
  function found(c) { return c.game === 'room' ? c.k : c.w; }
  var ENDS = [q('Mau khô hơn', 'Dries faster'), q('Không đổi', 'No change'), q('Lâu khô hơn', 'Dries slower')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'room', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var ROOMS = [
    g1('a1', 0, 0, 'Cất vào buồng kín, vách treo bao ướt', 'Storing it in a closed room hung with wet sacks', q('Hơi ẩm giúp enzyme trong sơn làm việc.', 'Damp helps the enzyme in the lacquer work.')),
    g1('a2', 2, 2, 'Phơi giữa nắng gắt, gió khô', 'Leaving it in fierce sun and dry wind', q('Nước trong sơn bay hết, enzyme đứng hình.', 'Water leaves the lacquer and the enzyme stalls.')),
    g1('a3', 2, 2, 'Để trong phòng máy lạnh, vừa lạnh vừa khô', 'Keeping it in a cold, dry air-conditioned room', q('Lạnh và khô thì phản ứng ì ạch.', 'Cold and dry make the reaction crawl.')),
    g1('a4', 1, 1, 'Vẽ rồng thay cho phượng', 'Painting a dragon instead of a phoenix', q('Rồng hay phượng thì sơn vẫn vậy.', 'Dragon or phoenix, same lacquer.')),
    g1('a5', 1, 1, 'Đặt cho cái hộp một cái tên', 'Giving the box a name', q('Hộp không biết tên mình.', 'The box does not know its name.')),
    g1('a6', 0, 0, 'Làm vào mấy hôm trời nồm, tường rịn nước', 'Working on muggy days when walls sweat', q('Trời làm sẵn buồng ẩm cho thợ.', 'The weather makes a damp room for free.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'craft', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CRAFT = [
    g2('b1', 2, 2, 'Dụi mắt khi tay còn dính nhựa sơn sống', 'Rubbing your eyes with raw sap on your hands', q('Nhựa sống làm da và mắt sưng rất khó chịu.', 'Raw sap makes skin and eyes swell badly.')),
    g2('b2', 0, 0, 'Mang găng, mặc áo dài tay khi vào xưởng sơn', 'Wearing gloves and long sleeves in the workshop', q('Không chạm vào thì khó bị dị ứng.', 'No contact, little chance of a rash.')),
    g2('b3', 0, 0, 'Hỏi thợ trước khi sờ món đồ mới sơn', 'Asking the craftsperson before touching new pieces', q('Món đó có thể chưa khô hẳn bên trong.', 'It may not be dry all the way through.')),
    g2('b4', 1, 1, 'Hát ru cho cái hộp mau khô', 'Singing the box a lullaby to dry it', q('Enzyme không có tai.', 'Enzymes have no ears.')),
    g2('b5', 1, 1, 'Khen cái hộp đẹp ba lần mỗi ngày', 'Praising the box three times a day', q('Người thợ thì vui, sơn thì không hay biết.', 'The maker is pleased, the lacquer unaware.')),
    g2('b6', 2, 2, 'Đốt cành cây sơn khô để nướng khoai', 'Burning lacquer tree twigs to bake potatoes', q('Khói mang theo chất gây dị ứng vào phổi.', 'The smoke carries the irritant into your lungs.'))
  ];
  var GAMES = [
    { id: 'room', task: 'c12la-t1', name: q('Sơn khô nhanh hay chậm', 'Fast or slow drying'), rule: q('Sơn ta sẽ khô ra sao?', 'How will the lacquer dry?'), cases: ROOMS },
    { id: 'craft', task: 'c12la-t2', name: q('Ở xưởng sơn', 'In the workshop'), rule: q('Việc này thì sao?', 'What about this?'), cases: CRAFT }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff7ed"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'room') {
      s += '<rect x="110" y="70" width="180" height="140" rx="12" fill="' + (n === 0 ? '#7f1d1d' : n === 1 ? '#a8a29e' : '#fca5a5') + '" stroke="' + INK + '" stroke-width="7"/>';
      if (n === 0) return s + path('M150,142 L186,176 L252,104', '#fde047', 13) + '</g>';
      if (n === 1) return s + path('M164,140 H236', '#fff', 13) + '</g>';
      return s + path('M150,210 V236 M200,210 V246 M250,210 V230', '#dc2626', 12) + path('M172,108 H228 L200,140 L228,172 H172 L200,140 L172,108', INK, 7) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + path('M138,76 L262,200 M262,76 L138,200', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-lacquer-w', '.c12la .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12la .wk-seg{flex-wrap:wrap}.c12la .wk-seg button{min-height:46px;min-width:48px}.c12la .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12la'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ROOMS: ROOMS, CRAFT: CRAFT, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-lacquer/dry-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

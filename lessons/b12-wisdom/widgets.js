/* Widget for b12-wisdom: (1) whether a body feature is an ancestral trace, still needed, or made by daily life; (2) caring for the back teeth.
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
  function found(c) { return c.game === 'trace' ? c.k : c.w; }
  var ENDS = [q('Dấu vết thời tổ tiên', 'A trace of ancestors'), q('Vẫn đang cần', 'Still needed'), q('Do đời sống tạo ra', 'Made by daily life')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'trace', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var TRACES = [
    g1('a1', 0, 0, 'Mấy sợi cơ quanh tai mà ít ai vểnh nổi', 'Tiny ear muscles that few people can wiggle', q('Con mèo thì vẫn xoay tai ngon lành.', 'Cats still turn their ears with ease.')),
    g1('a2', 2, 2, 'Cục chai ở ngón tay cầm bút', 'The hard lump on your writing finger', q('Do cọ xát, nghỉ viết lâu thì nó mềm lại.', 'Made by rubbing; stop writing and it softens.')),
    g1('a3', 2, 2, 'Làn da sạm đi sau mấy ngày tắm biển', 'Skin that darkens after days at the beach', q('Vài tuần sau da sáng lại dần.', 'It slowly lightens again in a few weeks.')),
    g1('a4', 1, 1, 'Răng cửa cắn miếng ổi', 'Front teeth biting a guava', q('Không có thì ăn khó lắm.', 'Eating is hard without them.')),
    g1('a5', 1, 1, 'Ngón cái cầm đũa', 'The thumb that holds chopsticks', q('Ngày nào con cũng dùng.', 'You use it every day.')),
    g1('a6', 0, 0, 'Nếp thịt hồng tí xíu ở góc trong con mắt', 'The tiny pink fold in the inner corner of the eye', q('Ở chim và ếch, đó là mí mắt thứ ba.', 'In birds and frogs it is a third eyelid.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'teeth', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var TEETH = [
    g2('b1', 2, 2, 'Nhờ bạn lấy kìm nhổ cái răng đang đau', 'Getting a friend to pull a sore tooth with pliers', q('Dễ gãy răng, chảy máu, nhiễm trùng.', 'Broken tooth, bleeding, infection.')),
    g2('b2', 0, 0, 'Chải kĩ tới tận chiếc răng trong cùng', 'Brushing right to the very last tooth', q('Chỗ khó tới nhất là chỗ dễ sâu nhất.', 'The hardest place to reach decays first.')),
    g2('b3', 0, 0, 'Đi khám răng định kì dù không đau', 'Having regular check-ups even without pain', q('Răng sâu lúc đầu thường không đau.', 'Early decay often does not hurt.')),
    g2('b4', 1, 1, 'Để răng dưới gối cho thông minh ra', 'Putting a tooth under the pillow to get smarter', q('Muốn giỏi thì đọc sách nghe.', 'Try a book instead.')),
    g2('b5', 1, 1, 'Cười thật tươi cho răng mọc nhanh', 'Smiling widely so teeth grow faster', q('Đẹp, mà răng vẫn từ từ.', 'Lovely, but teeth take their time.')),
    g2('b6', 2, 2, 'Uống thuốc kháng sinh còn dư của người khác', 'Taking another person’s leftover antibiotics', q('Sai thuốc, sai liều, có khi dị ứng.', 'Wrong drug, wrong dose, maybe an allergy.'))
  ];
  var GAMES = [
    { id: 'trace', task: 'b12wt-t1', name: q('Từ đâu mà có', 'Where it came from'), rule: q('Đặc điểm này là gì?', 'What is this feature?'), cases: TRACES },
    { id: 'teeth', task: 'b12wt-t2', name: q('Giữ mấy cái răng', 'Caring for teeth'), rule: q('Việc này thì sao?', 'What about this?'), cases: TEETH }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fdf4ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'trace') {
      if (n === 0) return s + '<circle cx="200" cy="120" r="52" fill="#fed7aa" stroke="' + INK + '" stroke-width="7"/>' + path('M162,216 Q200,176 238,216', INK, 8) + path('M168,84 Q200,62 232,84', '#92400e', 14) + '</g>';
      if (n === 1) return s + path('M148,146 L188,188 L262,98', '#16a34a', 18) + '</g>';
      return s + '<rect x="120" y="126" width="160" height="34" rx="8" fill="#fde047" stroke="' + INK + '" stroke-width="7"/>' + path('M280,130 L316,143 L280,156', INK, 7) + '</g>';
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
    KL.ui.addStyle('b12-wisdom-w', '.b12wt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12wt .wk-seg{flex-wrap:wrap}.b12wt .wk-seg button{min-height:46px;min-width:48px}.b12wt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12wt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, TRACES: TRACES, TEETH: TEETH, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-wisdom/trace-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

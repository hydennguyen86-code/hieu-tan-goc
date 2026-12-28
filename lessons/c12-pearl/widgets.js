/* Widget for c12-pearl: (1) what happens to a pearl: eaten away, unchanged or scratched; (2) looking after jewellery safely.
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
  function found(c) { return c.game === 'acid' ? c.k : c.w; }
  var ENDS = [q('Bị ăn mòn', 'Eaten away'), q('Không sao', 'No harm'), q('Bị trầy xước', 'Scratched')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'acid', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var ACID = [
    g1('a1', 0, 0, 'Ngâm trong nước cốt chanh', 'Soaked in lemon juice', q('Chanh chua là vì có acid.', 'Lemon is sour because of acid.')),
    g1('a2', 2, 2, 'Bỏ chung hộp với nhẫn kim cương, xóc qua xóc lại', 'Rattled in a box with a diamond ring', q('Kim cương cứng hơn ngọc rất nhiều.', 'Diamond is far harder than pearl.')),
    g1('a3', 2, 2, 'Chà bằng cát mịn cho bóng', 'Polished with fine sand', q('Cát cứng hơn ngọc, chà là xước.', 'Sand is harder than pearl, so it scratches.')),
    g1('a4', 1, 1, 'Lau bằng khăn mềm hơi ẩm', 'Wiped with a soft, slightly damp cloth', q('Nhẹ nhàng là đủ.', 'Gentle is enough.')),
    g1('a5', 1, 1, 'Đặt cho mỗi viên một cái tên', 'Each one given a name', q('Ngọc không biết tên mình.', 'Pearls do not know their names.')),
    g1('a6', 0, 0, 'Rớt vào nước tẩy bồn cầu loại acid', 'Dropped into acid toilet cleaner', q('Loại này chua hơn giấm rất nhiều.', 'It is far more acidic than vinegar.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'care', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CARE = [
    g2('b1', 2, 2, 'Trộn nước tẩy bồn cầu với thuốc tẩy để rửa nữ trang', 'Mixing toilet cleaner with bleach to wash jewellery', q('Sinh ra khí clo rất độc.', 'That makes very poisonous chlorine gas.')),
    g2('b2', 0, 0, 'Tháo nữ trang ra trước khi đi bơi', 'Taking jewellery off before a swim', q('Khỏi rớt mất, khỏi dính hoá chất hồ bơi.', 'No losses, no pool chemicals.')),
    g2('b3', 0, 0, 'Cất mỗi món trong một túi vải riêng', 'Keeping each piece in its own cloth bag', q('Không ai cọ vào ai.', 'Nothing rubs on anything.')),
    g2('b4', 1, 1, 'Phơi ánh trăng cho ngọc sáng thêm', 'Leaving pearls in moonlight to brighten them', q('Thơ mộng, mà ngọc vẫn vậy.', 'Poetic, but the pearls stay the same.')),
    g2('b5', 1, 1, 'Kể chuyện cười cho chuỗi hạt nghe', 'Telling the necklace jokes', q('Không hạt nào cười đâu.', 'Not a single bead will laugh.')),
    g2('b6', 2, 2, 'Cho em bé chơi mấy hạt rời', 'Letting a baby play with loose beads', q('Bé bỏ vào miệng là dễ hóc.', 'In the mouth they can choke a baby.'))
  ];
  var GAMES = [
    { id: 'acid', task: 'c12pe-t1', name: q('Chuyện gì xảy ra với ngọc', 'What happens to the pearl'), rule: q('Viên ngọc sẽ ra sao?', 'What will happen to the pearl?'), cases: ACID },
    { id: 'care', task: 'c12pe-t2', name: q('Giữ nữ trang', 'Looking after jewellery'), rule: q('Việc này thì sao?', 'What about this?'), cases: CARE }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'acid') {
      s += '<circle cx="200" cy="137" r="78" fill="#fdf2f8" stroke="' + INK + '" stroke-width="9"/>';
      if (n === 0) return s + path('M130,104 L160,120 L150,146 L180,160 L168,200', '#dc2626', 11) + '</g>';
      if (n === 1) return s + path('M162,138 L190,168 L242,106', '#16a34a', 15) + '</g>';
      return s + path('M160,176 L206,96 M188,186 L234,106', '#f59e0b', 10) + '</g>';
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
    KL.ui.addStyle('c12-pearl-w', '.c12pe .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12pe .wk-seg{flex-wrap:wrap}.c12pe .wk-seg button{min-height:46px;min-width:48px}.c12pe .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12pe'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ACID: ACID, CARE: CARE, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-pearl/nacre-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Widget for b11-clotting: (1) what makes blood clot more or less easily; (2) what a wound needs.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mL|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** clot game: d = change in how easily blood clots. aid game: level 1 = press and done, 2 = press then clinic, 3 = press hard and call 115. */
  function found(c) { return c.game === 'clot' ? (c.d > 0 ? 0 : c.d < 0 ? 2 : 1) : (c.level === 3 ? 0 : c.level === 1 ? 1 : 2); }
  var CLOT = [q('Dễ đông hơn', 'Clots more easily'), q('Không đổi', 'No change'), q('Khó đông hơn', 'Clots less easily')];
  function g1(id, d, answer, vi, e, why) { return { id: id, game: 'clot', d: d, opts: CLOT, answer: answer, ask: q(vi, e), why: why }; }
  var CLOTS = [
    g1('a1', 1, 0, 'Ngồi im trên xe khách từ tối tới sáng', 'Sitting still on a coach from dusk to dawn', q('Máu ở chân chảy chậm, dễ kết lại.', 'Blood in the legs slows and may clot.')),
    g1('a2', -1, 2, 'Uống một viên aspirin', 'Taking an aspirin', q('Aspirin làm tiểu cầu bớt dính.', 'Aspirin makes platelets less sticky.')),
    g1('a3', -1, 2, 'Thiếu vitamin K', 'Being short of vitamin K', q('Thiếu nó, gan không làm xong vài mắt xích đông máu.', 'Without it the liver cannot finish some links of the chain.')),
    g1('a4', 0, 1, 'Sơn móng tay', 'Painting your nails', q('Không dính gì tới máu.', 'Nothing to do with blood.')),
    g1('a5', 0, 1, 'Ăn một trái chuối', 'Eating a banana', q('Một trái chuối không làm máu đông nhanh hay chậm.', 'A banana does not change clotting.')),
    g1('a6', 1, 0, 'Hút thuốc lá', 'Smoking', q('Khói làm hỏng thành mạch, tiểu cầu dễ bám.', 'Smoke harms vessel walls and platelets stick.'))
  ];
  var AID = [q('Ép chặt, gọi 115', 'Press hard, call 115'), q('Ép vài phút là đủ', 'Press a few minutes, done'), q('Ép, rồi tới trạm y tế', 'Press, then see a clinic')];
  function g2(id, level, answer, vi, e, why) { return { id: id, game: 'aid', level: level, opts: AID, answer: answer, ask: q(vi, e), why: why }; }
  var AIDS = [
    g2('b1', 2, 2, 'Dao cắt sâu, vết thương hở miệng', 'A deep knife cut that gapes open', q('Có thể cần khâu.', 'It may need stitches.')),
    g2('b2', 3, 0, 'Máu phun thành tia', 'Blood spurting out', q('Đó là động mạch. Mỗi phút đều quý.', 'That is an artery. Each minute counts.')),
    g2('b3', 3, 0, 'Máu thấm ướt hết khăn này tới khăn khác', 'Blood soaking one towel after another', q('Mất máu nhanh. Cứ đè thêm khăn lên, đừng gỡ khăn cũ.', 'Blood is being lost fast. Add towels on top; do not peel off the old one.')),
    g2('b4', 1, 1, 'Mép giấy cứa ngón tay', 'A paper cut on a finger', q('Rửa sạch, ép nhẹ, dán lại.', 'Wash it, press lightly, cover it.')),
    g2('b5', 1, 1, 'Trầy đầu gối, rịn máu', 'A grazed knee, oozing', q('Rửa bằng nước sạch rồi băng lại.', 'Rinse with clean water and cover.')),
    g2('b6', 2, 2, 'Đạp trúng cây đinh dơ', 'Stepping on a dirty nail', q('Ít máu nhưng lỗ sâu: hỏi về mũi ngừa uốn ván.', 'Little blood but a deep hole: ask about a tetanus jab.'))
  ];
  var GAMES = [
    { id: 'clot', task: 'b11dm-t1', name: q('Dễ đông hay khó đông', 'More or less clotting'), rule: q('Việc này làm máu dễ đông hay khó đông?', 'Does this make blood clot more or less easily?'), cases: CLOTS },
    { id: 'aid', task: 'b11dm-t2', name: q('Vết thương này thì sao', 'What does this wound need'), rule: q('Nên làm gì?', 'What should you do?'), cases: AIDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'clot') {
      s += '<rect x="30" y="80" width="340" height="114" fill="#fecaca"/>' + path('M30,80 H370 M30,194 H370', INK, 6);
      if (n === 0) return s + '<rect x="130" y="83" width="140" height="108" rx="40" fill="' + RED + '"/></g>';
      for (i = 0; i < 6; i++) s += '<circle cx="' + (70 + i * 52) + '" cy="' + (i % 2 ? 118 : 156) + '" r="' + (n === 1 ? 17 : 11) + '" fill="' + RED + '"/>';
      return s + '</g>';
    }
    for (i = 0; i < 3; i++) s += '<rect x="' + (90 + i * 80) + '" y="' + (170 - i * 44) + '" width="60" height="' + (50 + i * 44) + '" rx="6" fill="' + (i < (n === 0 ? 3 : n === 1 ? 1 : 2) ? (n === 0 ? RED : n === 1 ? GREEN : ORANGE) : '#cbd5e1') + '"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-clotting-w', '.b11dm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11dm .wk-seg{flex-wrap:wrap}.b11dm .wk-seg button{min-height:46px;min-width:48px}.b11dm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11dm'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CLOTS: CLOTS, AIDS: AIDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-clotting/plug', mount);
})(typeof window !== 'undefined' ? window : globalThis);

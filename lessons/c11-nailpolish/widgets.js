/* Widget for c11-nailpolish: (1) what removes a stain; (2) what is safe.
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
  /** clean game: k = 0 water will do, 1 needs an organic solvent, 2 neither removes it. safe game: w = 0 do not, 1 with an adult, 2 fine. */
  function found(c) { return c.game === 'clean' ? c.k : c.w; }
  var WAYS = [q('Nước là đủ', 'Water will do'), q('Cần dung môi hữu cơ', 'It needs an organic solvent'), q('Cả hai đều chịu thua', 'Neither works')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'clean', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var STAINS = [
    g1('a1', 0, 0, 'Màu nước dính trên tay', 'Watercolour paint on your hand', q('Chất gắn màu này tan trong nước.', 'The binder in this paint dissolves in water.')),
    g1('a2', 2, 2, 'Nhựa epoxy đã cứng trên bàn', 'Set epoxy resin on a table', q('Các mạch đã nối nhau thành mạng lưới.', 'Its chains are joined into a network.')),
    g1('a3', 2, 2, 'Vết cháy sém trên gỗ', 'A scorch mark on wood', q('Gỗ đã hoá than, không phải bị dính gì.', 'The wood has turned to carbon; nothing is stuck on it.')),
    g1('a4', 1, 1, 'Sơn móng thường đã khô', 'Ordinary nail polish, dry', q('Màng sơn chỉ là các mạch dài nằm đan nhau.', 'The film is just long chains tangled together.')),
    g1('a5', 1, 1, 'Mực bút lông dầu trên kính', 'Permanent marker on glass', q('Mực này kị nước.', 'This ink avoids water.')),
    g1('a6', 0, 0, 'Nước đường khô trên mặt bàn', 'Dried sugar syrup on a table', q('Đường tan rất tốt trong nước.', 'Sugar dissolves very well in water.'))
  ];
  var MEANS = [q('Nguy hiểm, đừng làm', 'Dangerous, do not'), q('Phải có người lớn', 'With an adult'), q('Nên làm', 'Good idea')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'safe', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var CARES = [
    g2('b1', 2, 2, 'Đậy chặt nắp ngay sau khi dùng', 'Closing the lid tightly straight after use', q('Hơi ít bay ra phòng, lọ cũng lâu hỏng.', 'Less vapour in the room, and the bottle lasts.')),
    g2('b2', 0, 0, 'Ngồi chùi móng cạnh bếp đang nấu', 'Removing polish beside a lit stove', q('Hơi acetone bắt lửa rất nhanh.', 'Acetone vapour catches fire very fast.')),
    g2('b3', 0, 0, 'Đổ nước tẩy sơn dư xuống bồn rửa', 'Pouring leftover remover down the sink', q('Hơi dễ cháy tụ trong ống, nước thải cũng bẩn thêm.', 'Flammable vapour gathers in the pipe and the water is polluted.')),
    g2('b4', 1, 1, 'Dùng nước tẩy sơn có acetone', 'Using an acetone remover', q('Chất này dễ cháy và làm cay mắt.', 'It is flammable and stings the eyes.')),
    g2('b5', 1, 1, 'Chùi vết sơn rơi trên bàn nhựa', 'Cleaning spilt polish off a plastic table', q('Chùi nhầm chất thì mặt nhựa có thể bị chảy.', 'The wrong liquid can melt the plastic.')),
    g2('b6', 2, 2, 'Mở cửa sổ khi sơn móng', 'Opening a window while painting nails', q('Gió đưa hơi dung môi ra ngoài.', 'The breeze carries solvent vapour out.'))
  ];
  var GAMES = [
    { id: 'clean', task: 'c11sm-t1', name: q('Chùi bằng gì', 'What cleans it'), rule: q('Vết này chùi bằng gì thì ra?', 'What takes this off?'), cases: STAINS },
    { id: 'safe', task: 'c11sm-t2', name: q('Có nên không', 'Should you'), rule: q('Việc này thì sao?', 'What about this?'), cases: CARES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fdf2f8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'clean') {
      if (n === 0) return s + '<path d="M200,46 Q276,142 254,184 Q238,220 200,220 Q162,220 146,184 Q124,142 200,46 Z" fill="#60a5fa" stroke="' + INK + '" stroke-width="8"/></g>';
      if (n === 1) return s + '<rect x="140" y="100" width="120" height="120" rx="14" fill="#c4b5fd" stroke="' + INK + '" stroke-width="8"/><rect x="172" y="50" width="56" height="46" rx="6" fill="#334155" stroke="' + INK + '" stroke-width="6"/>' + path('M168,178 Q184,160 200,178 Q216,196 232,178', '#ffffff', 9) + '</g>';
      return s + path('M110,82 H290 M110,137 H290 M110,192 H290 M146,58 V216 M200,58 V216 M254,58 V216', INK, 9) + '</g>';
    }
    if (n === 0) return s + '<path d="M200,54 L306,214 H94 Z" fill="#fde047" stroke="' + INK + '" stroke-width="9"/>' + big(200, 196, '!', INK, 92) + '</g>';
    if (n === 1) return s + '<circle cx="158" cy="98" r="32" fill="#fed7aa" stroke="' + INK + '" stroke-width="7"/>' + path('M106,216 Q108,146 158,146 Q208,146 210,216', INK, 9) + '<circle cx="264" cy="138" r="22" fill="#fed7aa" stroke="' + INK + '" stroke-width="7"/>' + path('M230,216 Q232,172 264,172 Q296,172 298,216', INK, 9) + '</g>';
    return s + path('M110,142 L172,202 L294,80', GREEN, 20) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-nailpolish-w', '.c11sm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11sm .wk-seg{flex-wrap:wrap}.c11sm .wk-seg button{min-height:46px;min-width:48px}.c11sm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11sm'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STAINS: STAINS, CARES: CARES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-nailpolish/film-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

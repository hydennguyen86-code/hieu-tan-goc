/* Widget for b10-lipids: (1) which group of lipids something belongs to; (2) how its energy per gram compares with sugar.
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
  /** kind game: k = fat (store), phos (membrane) or ster (four rings). fuel game: f = share of fat, d = share of dry starch, sugar and protein; the rest is water. */
  function kind(c) { return c.k === 'fat' ? 0 : c.k === 'phos' ? 1 : 2; }
  function kcal(c) { return 9 * c.f + 4 * c.d; }
  function fuel(c) { var e = kcal(c); return e > 6 ? 0 : e < 2 ? 2 : 1; }
  function found(c) { return c.game === 'kind' ? kind(c) : fuel(c); }
  var KIND = [q('Mỡ, dầu dự trữ', 'Stored fat or oil'), q('Phospholipid làm màng', 'Membrane phospholipid'), q('Steroid, bốn vòng', 'Steroid, four rings')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'kind', k: k, opts: KIND, answer: answer, ask: q(vi, e), why: why }; }
  var JOBS = [
    g1('a1', 'fat', 0, 'Lớp dày dưới da con hải cẩu', 'The thick layer under a seal’s skin', q('Vừa giữ ấm vừa là kho ăn dần.', 'It keeps the seal warm and feeds it slowly.')),
    g1('a2', 'ster', 2, 'Hormone testosterone làm con trai vỡ giọng', 'The hormone testosterone that breaks a boy’s voice', q('Nó được làm ra từ cholesterol.', 'It is made from cholesterol.')),
    g1('a3', 'ster', 2, 'Cholesterol, chất gan dùng để làm mật', 'Cholesterol, which the liver uses to make bile', q('Không có đuôi dài, chỉ có mấy vòng dính nhau.', 'It has no long tails, just rings joined together.')),
    g1('a4', 'phos', 1, 'Hai lớp mỏng bọc quanh từng tế bào', 'The thin double layer wrapped round each cell', q('Đầu quay ra nước, đuôi giấu vào trong.', 'Heads face the water, tails hide inside.')),
    g1('a5', 'phos', 1, 'Chất trong lòng đỏ giữ cho sốt trứng khỏi tách lớp', 'What in egg yolk keeps mayonnaise from splitting', q('Một đầu nắm nước, một đầu nắm dầu.', 'One end holds water, the other holds oil.')),
    g1('a6', 'fat', 0, 'Dầu trong hạt đậu phộng', 'The oil in a peanut', q('Để dành cho cây mầm chưa có lá.', 'Saved for a seedling that has no leaves yet.'))
  ];
  var FUEL = [q('Nhiều hơn hẳn', 'Far more'), q('Ngang ngang', 'About equal'), q('Ít hơn hẳn', 'Far less')];
  function g2(id, f, d, answer, vi, e, why) { return { id: id, game: 'fuel', f: f, d: d, opts: FUEL, answer: answer, ask: q(vi, e), why: why }; }
  var FOODS = [
    g2('b1', 0, 0.08, 2, 'Dưa hấu', 'Watermelon', q('Gần hết là nước, mà nước không cho năng lượng.', 'It is nearly all water, and water gives no energy.')),
    g2('b2', 1, 0, 0, 'Dầu ăn', 'Cooking oil', q('Toàn chất béo, không lẫn giọt nước nào.', 'Pure fat, not a drop of water.')),
    g2('b3', 0.82, 0.01, 0, 'Bơ', 'Butter', q('Có chút nước, phần còn lại là chất béo.', 'A little water; the rest is fat.')),
    g2('b4', 0.01, 0.87, 1, 'Bột gạo khô', 'Dry rice flour', q('Tinh bột chỉ là nhiều hạt đường nối lại.', 'Starch is just many sugar units joined up.')),
    g2('b5', 0, 0.9, 1, 'Bột lòng trắng trứng khô', 'Dried egg white powder', q('Đạm cho năng lượng xấp xỉ đường.', 'Protein gives about as much energy as sugar.')),
    g2('b6', 0, 0.06, 2, 'Rau muống luộc', 'Boiled water spinach', q('Nhiều nước và chất xơ.', 'Plenty of water and fibre.'))
  ];
  var GAMES = [
    { id: 'kind', task: 'b10li-t1', name: q('Lipid nào đây', 'Which lipid is it'), rule: q('Chất này thuộc nhóm nào?', 'Which group does this belong to?'), cases: JOBS },
    { id: 'fuel', task: 'b10li-t2', name: q('Kho nào nặng năng lượng', 'Which store packs more'), rule: q('So với đường có cùng số gam, thứ này cho năng lượng ra sao?', 'Gram for gram, how does its energy compare with sugar?'), cases: FOODS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function hex(x, y, k) { var a = Math.round(k * 0.87), b = k / 2; return '<path d="M' + x + ',' + (y - k) + ' L' + (x + a) + ',' + (y - b) + ' V' + (y + b) + ' L' + x + ',' + (y + k) + ' L' + (x - a) + ',' + (y + b) + ' V' + (y - b) + ' Z" fill="#fde68a" stroke="' + INK + '" stroke-width="5"/>'; }
  function bar(x, h, c) { return '<rect x="' + x + '" y="' + (222 - h) + '" width="60" height="' + h + '" rx="5" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'kind') {
      if (!done) return s + big(200, 172, '?', RED, 96);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) return s + '<rect x="96" y="66" width="30" height="142" rx="6" fill="#fb923c" stroke="' + INK + '" stroke-width="5"/>' + path('M130,88 H156 L172,76 L190,100 L208,76 L226,100 L244,76 L262,100 L280,88 M130,137 H156 L172,125 L190,149 L208,125 L226,149 L244,125 L262,149 L280,137 M130,186 H156 L172,174 L190,198 L208,174 L226,198 L244,174 L262,198 L280,186', '#a16207', 6) + '</g>';
      if (n === 1) { for (i = 0; i < 6; i++) s += path('M' + (74 + i * 50) + ',90 V126 M' + (86 + i * 50) + ',90 V126 M' + (74 + i * 50) + ',146 V182 M' + (86 + i * 50) + ',146 V182', '#a16207', 5) + dot(80 + i * 50, 76, 15, '#60a5fa', 4) + dot(80 + i * 50, 196, 15, '#60a5fa', 4); return s + '</g>'; }
      return s + hex(116, 172, 34) + hex(175, 172, 34) + hex(205, 121, 34) + hex(264, 121, 34) + '</g>';
    }
    s += path('M50,224 H350', INK, 6) + bar(90, 70, '#e0f2fe');
    if (!done) return s + big(260, 176, '?', RED, 80);
    return s + '<g class="found" data-n="' + n + '">' + bar(230, Math.max(8, Math.round(kcal(c) * 17.5)), n === 0 ? '#fb923c' : n === 1 ? '#fde68a' : '#86efac') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-lipids-w', '.b10li .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10li .wk-seg{flex-wrap:wrap}.b10li .wk-seg button{min-height:46px;min-width:48px}.b10li .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10li'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, JOBS: JOBS, FOODS: FOODS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-lipids/fat-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

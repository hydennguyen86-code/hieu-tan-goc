/* Widget for c11-essential-oil: (1) how to get the oil out of each plant part; (2) where the oil ends up in water or another liquid.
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
  /** getting game: delicate things need a solvent, big peel sacs are pressed, the rest is steamed. layer game: water makes layers by weight, other liquids dissolve the oil. */
  function getting(c) { return c.delicate ? 2 : c.peel ? 1 : 0; }
  function layer(c) { return !c.water ? 2 : c.heavy ? 1 : 0; }
  function found(c) { return c.game === 'getting' ? getting(c) : layer(c); }
  var GT = [q('Cho hơi nước đi qua', 'Pass steam through'), q('Ép lạnh', 'Cold press'), q('Ngâm dung môi', 'Soak in a solvent')];
  function g1(id, look, f, answer, v, e, why) { return { id: id, game: 'getting', look: look, delicate: f === 'delicate', peel: f === 'peel', opts: GT, answer: answer, ask: q(v, e), why: why }; }
  var GETS = [
    g1('a1', 'leaf', '', 0, 'Lá sả cứng, chịu được nóng.', 'Tough lemongrass leaves that stand heat.', q('Lá dai, đun lâu mùi vẫn giữ được.', 'Tough leaves keep their scent through long heating.')),
    g1('a2', 'flower', 'delicate', 2, 'Hoa nhài mỏng, gặp nóng là đổi mùi.', 'Thin jasmine petals whose scent changes with heat.', q('Dung môi kéo chất thơm ra mà không cần đun nóng.', 'A solvent draws the scent out with no strong heat.')),
    g1('a3', 'flower', 'delicate', 2, 'Hoa huệ trắng, nóng một chút là hỏng mùi.', 'White tuberose, spoiled by slight heat.', q('Hoa mong manh thì tránh hơi nóng.', 'Delicate petals must avoid heat.')),
    g1('a4', 'peel', 'peel', 1, 'Vỏ cam, túi dầu to nằm ngay mặt ngoài.', 'Orange peel, with big oil sacs near the surface.', q('Ép là túi vỡ, dầu chảy ra, mùi còn tươi.', 'Press and the sacs burst, with the smell still fresh.')),
    g1('a5', 'peel', 'peel', 1, 'Vỏ chanh, muốn giữ mùi tươi.', 'Lemon peel, keeping its fresh smell.', q('Cùng họ với cam, túi dầu cũng nằm ở vỏ.', 'A cousin of the orange, with oil sacs in its peel too.')),
    g1('a6', 'bark', '', 0, 'Vỏ cây quế khô, cứng như gỗ.', 'Dry cinnamon bark, hard as wood.', q('Cứng thế thì ép không ra. Hơi nước len vào được.', 'Too hard to press. Steam can creep in.'))
  ];
  var LY = [q('Dầu nổi lên trên', 'Oil floats on top'), q('Dầu chìm xuống đáy', 'Oil sinks to the bottom'), q('Tan vào nhau, một lớp', 'They mix into one layer')];
  function l2(id, water, heavy, answer, v, e, why) { return { id: id, game: 'layer', water: water, heavy: heavy, opts: LY, answer: answer, ask: q(v, e), why: why }; }
  var LAYERS = [
    l2('b1', false, false, 2, 'Nhỏ dầu sả vào cồn.', 'Drop lemongrass oil into alcohol.', q('Cồn hoà tan được tinh dầu. Nước hoa pha như vậy.', 'Alcohol dissolves these oils. Perfume is made that way.')),
    l2('b2', true, false, 0, 'Dầu sả và nước. Dầu sả nhẹ hơn nước.', 'Lemongrass oil and water. The oil is less dense.', q('Không tan và nhẹ hơn thì nằm trên.', 'It will not mix and is less dense, so it lies on top.')),
    l2('b3', true, false, 0, 'Dầu cam và nước. Dầu cam nhẹ hơn nước.', 'Orange oil and water. The oil is less dense.', q('Hớt lớp trên là lấy được dầu.', 'Skim the top layer to collect it.')),
    l2('b4', true, true, 1, 'Dầu quế và nước. Dầu quế nặng hơn nước chút xíu.', 'Cinnamon oil and water. The oil is slightly denser.', q('Không phải dầu nào cũng nổi.', 'Not all oils float.')),
    l2('b5', true, true, 1, 'Dầu đinh hương và nước. Dầu này cũng nặng hơn nước.', 'Clove oil and water. This one is denser too.', q('Mở vòi đáy phễu là dầu chảy ra trước.', 'Open the tap below and the oil runs out first.')),
    l2('b6', false, false, 2, 'Nhỏ dầu cam vào dầu ăn.', 'Drop orange oil into cooking oil.', q('Hai chất đều không ưa nước nên hoà vào nhau.', 'Both shun water, so they mix together.'))
  ];
  var GAMES = [
    { id: 'getting', task: 'c11eo-t1', name: q('Lấy dầu cách nào', 'How to get the oil'), rule: q('Vỏ họ cam thì ép. Hoa mong manh thì ngâm. Còn lại, thứ chịu nóng, thì dùng hơi nước.', 'Press citrus peel. Soak delicate petals. Whatever else stands heat gets steam.'), cases: GETS },
    { id: 'layer', task: 'c11eo-t2', name: q('Dầu nằm đâu', 'Where the oil goes'), rule: q('Hỏi hai câu: dầu có tan trong chất kia không? Nếu không, bên nào nặng hơn?', 'Ask two things: does the oil dissolve in it? If not, which is denser?'), cases: LAYERS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function shape(d, fill, w) { return '<path d="' + d + '" fill="' + fill + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '" stroke-linejoin="round"/>'; }
  function round(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>'; }
  function plant(look) {
    if (look === 'leaf') return shape('M70,214 Q60,110 100,50 Q104,130 92,214 Z', '#86efac') + shape('M104,214 Q112,130 158,86 Q150,160 124,214 Z', '#4ade80');
    if (look === 'flower') return [[112, 84], [152, 114], [138, 162], [86, 162], [72, 114]].map(function (p) { return round(p[0], p[1], 26, '#fff'); }).join('') + round(112, 128, 18, '#fde047');
    if (look === 'peel') return round(112, 136, 66, '#fb923c') + round(112, 136, 46, '#fed7aa') + path('M112,92 V180 M74,114 L150,158 M150,114 L74,158', '#fb923c', 5);
    return shape('M62,60 H98 V214 H62 Z', '#b45309') + shape('M108,60 H146 V214 H108 Z', '#92400e');
  }
  function method(n) {
    if (n === 0) return path('M258,208 Q242,176 258,144 Q274,112 258,80 M300,208 Q284,176 300,144 Q316,112 300,80 M342,208 Q326,176 342,144 Q358,112 342,80', BLUE, 9);
    if (n === 1) return shape('M246,72 H354 V100 H246 Z', '#94a3b8') + path('M300,72 V44', INK, 9) + shape('M246,176 H354 V204 H246 Z', '#94a3b8') + shape('M262,124 H338 V152 H262 Z', '#fb923c');
    return shape('M250,82 H350 V196 Q350,212 334,212 H266 Q250,212 250,196 Z', '#e0f2fe') + shape('M253,120 H347 V194 Q347,209 332,209 H268 Q253,209 253,194 Z', '#fef9c3', 2) + round(284, 170, 13, '#fff') + round(316, 156, 13, '#fff');
  }
  function jar(c, done, n) {
    var other = c.water ? '#bae6fd' : '#fef9c3', s = '';
    if (!done) s = '<rect x="133" y="100" width="134" height="130" fill="' + other + '"/>' + '<path d="M200,22 Q222,52 200,66 Q178,52 200,22 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="4"/>';
    else if (n === 2) s = '<rect x="133" y="92" width="134" height="138" fill="#fcd34d"/>';
    else s = '<rect x="133" y="92" width="134" height="138" fill="' + other + '"/><rect x="133" y="' + (n === 0 ? 92 : 190) + '" width="134" height="40" fill="' + ORANGE + '"/>' + path('M133,' + (n === 0 ? 132 : 190) + ' H267', INK, 3);
    return s + path('M130,80 V232 H270 V80', INK, 7);
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'getting') return s + plant(c.look) + (done ? '<g class="found" data-n="' + n + '">' + method(n) + '</g>' : big(302, 176, '?', RED, 110));
    return s + (done ? '<g class="found" data-n="' + n + '">' + jar(c, true, n) + '</g>' : jar(c, false, n) + big(334, 176, '?', RED, 90));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-essential-oil-w', '.c11eo .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11eo .wk-seg{flex-wrap:wrap}.c11eo .wk-seg button{min-height:46px;min-width:48px}.c11eo .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11eo'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, GETS: GETS, LAYERS: LAYERS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-essential-oil/scent-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

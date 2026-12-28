/* Widget for p10-glass: (1) tempered, laminated or ordinary; (2) whether a scratch opens, closes or stays.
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
  /** glass game: kind 0 tempered, 1 laminated, 2 ordinary. crack game: pull = stress across the crack, + opens it, - squeezes it shut. */
  function found(c) { return c.game === 'glass' ? c.kind : (c.pull > 0 ? 0 : c.pull < 0 ? 1 : 2); }
  var KIND = [q('Kính cường lực', 'Tempered glass'), q('Kính dán hai lớp', 'Laminated glass'), q('Kính thường', 'Ordinary glass')];
  function g1(id, kind, answer, vi, e, why) { return { id: id, game: 'glass', kind: kind, opts: KIND, answer: answer, ask: q(vi, e), why: why }; }
  var PANES = [
    g1('a1', 0, 0, 'Kính hông xe hơi, vỡ ra hàng ngàn hạt', 'A car’s side window, breaks into thousands of bits', q('Vỡ vụn đều là dấu hiệu của kính đã tôi.', 'Even crumbs are the mark of tempered glass.')),
    g1('a2', 2, 2, 'Kính khung hình, vỡ thành mảnh dài nhọn', 'A picture frame, breaks into long points', q('Vài đường nứt chạy dài tạo ra mảnh bén.', 'A few long cracks leave sharp shards.')),
    g1('a3', 2, 2, 'Tấm kính người thợ rạch dao rồi bẻ thẳng tắp', 'A sheet a glazier scores and snaps in a straight line', q('Cắt được bằng dao thì chưa tôi.', 'If a cutter can cut it, it has not been tempered.')),
    g1('a4', 1, 1, 'Kính trước xe hơi, nứt như mạng nhện mà không rơi', 'A windscreen, cracked like a web yet still in place', q('Có màng nhựa ở giữa giữ các mảnh lại.', 'A plastic film in the middle holds the bits.')),
    g1('a5', 1, 1, 'Sàn kính trên đài quan sát, vỡ một lớp vẫn đứng được', 'A lookout’s glass floor, safe even with one layer broken', q('Lớp dưới và màng nhựa vẫn đỡ người.', 'The layer beneath and the film still hold people up.')),
    g1('a6', 0, 0, 'Vách buồng tắm, góc có dấu “tempered”', 'A shower screen with “tempered” marked in a corner', q('Dấu nhỏ ở góc cho biết loại kính.', 'The small corner mark tells the type.'))
  ];
  var CRACK = [q('Nứt rộng thêm', 'The crack opens up'), q('Bị ép khép lại', 'It is squeezed shut'), q('Nằm yên', 'It stays put')];
  function g2(id, pull, answer, vi, e, why) { return { id: id, game: 'crack', pull: pull, opts: CRACK, answer: answer, ask: q(vi, e), why: why }; }
  var CRACKS = [
    g2('b1', 0, 2, 'Tấm kính có vết xước, để yên trên bàn', 'A scratched pane lying on a table', q('Không ai kéo thì vết xước không đi đâu.', 'With no pull, the scratch goes nowhere.')),
    g2('b2', 1, 0, 'Kéo hai bên vết xước ra xa nhau', 'Pull the two sides of the scratch apart', q('Mũi vết nứt chịu lực dồn rất lớn.', 'Force crowds at the tip of the crack.')),
    g2('b3', 1, 0, 'Uốn kính, vết xước ở mặt phồng ra', 'Bend the pane with the scratch on the bulging side', q('Mặt phồng đang bị giãn.', 'The bulging face is being stretched.')),
    g2('b4', -1, 1, 'Uốn kính, vết xước ở mặt lõm vào', 'Bend the pane with the scratch on the hollow side', q('Mặt lõm đang bị ép.', 'The hollow face is being pressed.')),
    g2('b5', -1, 1, 'Ép hai bên vết xước vào nhau', 'Press the two sides of the scratch together', q('Bị ép thì vết nứt không có đường chạy.', 'Under a squeeze the crack has nowhere to run.')),
    g2('b6', 0, 2, 'Lật tấm kính lại rồi đặt xuống nhẹ nhàng', 'Turn the pane over and set it down gently', q('Đổi mặt mà không có lực thì vẫn vậy.', 'A new side up with no force changes nothing.'))
  ];
  var GAMES = [
    { id: 'glass', task: 'p10tg-t1', name: q('Kính loại nào', 'Which glass'), rule: q('Đây là loại kính nào?', 'What kind of glass is this?'), cases: PANES },
    { id: 'crack', task: 'p10tg-t2', name: q('Vết xước đi đâu', 'Where does the scratch go'), rule: q('Vết xước sẽ ra sao?', 'What happens to the scratch?'), cases: CRACKS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '"><rect x="100" y="44" width="200" height="186" rx="8" fill="#bae6fd" stroke="' + INK + '" stroke-width="9"/>';
    if (c.game === 'glass') {
      if (n === 0) s += path('M140,48 V226 M180,48 V226 M220,48 V226 M260,48 V226 M104,82 H296 M104,120 H296 M104,158 H296 M104,196 H296 M104,60 L280,226 M296,60 L120,226', INK, 5);
      if (n === 1) s += path('M200,137 L104,80 M200,137 L150,48 M200,137 L256,48 M200,137 L296,120 M200,137 L280,226 M200,137 L180,226 M200,137 L104,190 M160,113 L180,100 L224,99 L240,129 L230,170 L194,170 L160,159 Z', INK, 5) + path('M88,34 V240 M312,34 V240', ORANGE, 9);
      if (n === 2) s += path('M200,137 L104,60 M200,137 L276,48 M200,137 L230,226', INK, 9);
      return s + '</g>';
    }
    s += n === 0 ? path('M200,48 L170,130 L200,226 L230,130 Z', INK, 7) + path('M90,137 H40 M56,121 L38,137 L56,153 M310,137 H360 M344,121 L362,137 L344,153', RED, 11) : n === 1 ? path('M200,90 V180', INK, 5) + path('M30,137 H80 M64,121 L82,137 L64,153 M370,137 H320 M336,121 L318,137 L336,153', BLUE, 11) : path('M200,90 L190,130 L206,180', INK, 7);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-glass-w', '.p10tg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10tg .wk-seg{flex-wrap:wrap}.p10tg .wk-seg button{min-height:46px;min-width:48px}.p10tg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10tg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PANES: PANES, CRACKS: CRACKS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-glass/pane-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

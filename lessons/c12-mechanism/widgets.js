/* Widget for c12-mechanism: (1) how a bond splits; (2) which charge a particle seeks.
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
  /** split game: 0 even split into radicals (weak bond plus light), 1 uneven split into ions (polar bond in water), 2 no split. seek game: electron-rich goes to plus, electron-poor goes to minus, neither goes nowhere. */
  function split(c) { return c.polar && c.water ? 1 : c.weak && c.light ? 0 : 2; }
  function seek(c) { return c.rich ? 0 : c.poor ? 1 : 2; }
  function found(c) { return c.game === 'split' ? split(c) : seek(c); }
  var SP = [q('Chia đều, ra gốc tự do', 'Even: radicals'), q('Chia lệch, ra ion', 'Uneven: ions'), q('Không đứt', 'No split')];
  function s1(id, l, r, f, answer, v, e, why) { return { id: id, game: 'split', l: l, r: r, weak: f[0], light: f[1], polar: f[2], water: f[3], opts: SP, answer: answer, ask: q(v, e), why: why }; }
  var SPLITS = [
    s1('a1', 'Cl', 'Cl', [1, 1, 0, 0], 0, 'Khí Cl₂ dưới nắng gắt.', 'Cl₂ gas in strong sunlight.', q('Hai bên giống hệt nhau nên chia đều.', 'Both sides are the same, so they share evenly.')),
    s1('a2', 'H', 'C', [0, 0, 0, 0], 2, 'Khí methane để trong bình tối, nguội.', 'Methane in a cool dark jar.', q('Liên kết C–H bền, chẳng có gì bẻ nó.', 'C–H is strong and nothing is breaking it.')),
    s1('a3', 'C', 'C', [0, 1, 0, 0], 2, 'Sáp nến để trên bàn, có ánh đèn.', 'Candle wax on a table under a lamp.', q('Ánh đèn không đủ sức bẻ C–C.', 'Lamp light is too weak to break C–C.')),
    s1('a4', 'H', 'Cl', [0, 0, 1, 1], 1, 'Khí HCl hoà vào nước.', 'HCl gas dissolving in water.', q('Cl kéo mạnh hơn, giữ luôn đôi electron.', 'Cl pulls harder and keeps the pair.')),
    s1('a5', 'C', 'Br', [0, 0, 1, 1], 1, 'C–Br trong dung dịch NaOH loãng, đun nóng.', 'C–Br in warm dilute NaOH.', q('Br ôm đôi electron đi thành Br⁻.', 'Br leaves with the pair as Br⁻.')),
    s1('a6', 'Br', 'Br', [1, 1, 0, 0], 0, 'Hơi Br₂ dưới đèn tử ngoại.', 'Br₂ vapour under an ultraviolet lamp.', q('Mỗi bên giữ một electron.', 'Each side keeps one electron.'))
  ];
  var SK = [q('Tìm chỗ dương', 'Seeks plus'), q('Tìm chỗ âm', 'Seeks minus'), q('Không tìm ai', 'Seeks nobody')];
  function k2(id, name, rich, poor, answer, v, e, why) { return { id: id, game: 'seek', name: name, rich: rich, poor: poor, opts: SK, answer: answer, ask: q(v, e), why: why }; }
  var SEEKS = [
    k2('b1', 'He', 0, 0, 2, 'Nguyên tử helium, vỏ đã đủ electron.', 'A helium atom, its shell already full.', q('Không thiếu, không muốn cho.', 'Nothing missing, nothing to give.')),
    k2('b2', 'OH⁻', 1, 0, 0, 'Ion hydroxide, thừa một electron.', 'A hydroxide ion with one electron to spare.', q('Âm thì tìm dương.', 'Minus looks for plus.')),
    k2('b3', 'NH₃', 1, 0, 0, 'Ammonia: không tích điện, nhưng N còn một đôi electron rảnh.', 'Ammonia: no charge, but N has a free electron pair.', q('Có đôi electron rảnh là đủ để đi tìm.', 'A free pair is reason enough to seek.')),
    k2('b4', 'H⁺', 0, 1, 1, 'Ion hydrogen, không còn electron nào.', 'A hydrogen ion with no electrons at all.', q('Thiếu electron thì tìm chỗ giàu electron.', 'Short of electrons, it goes where they are rich.')),
    k2('b5', 'NO₂⁺', 0, 1, 1, 'Ion dùng để gắn nhóm nitro vào benzene.', 'The ion that puts a nitro group on benzene.', q('Vòng benzene giàu electron, nó nhào tới.', 'Benzene is rich in electrons, so in it goes.')),
    k2('b6', 'CH₄', 0, 0, 2, 'Methane: điện chia đều, không có đôi nào rảnh.', 'Methane: charge evenly spread, no free pair.', q('Vì vậy alkane rất trơ với ion.', 'That is why alkanes ignore ions.'))
  ];
  var GAMES = [
    { id: 'split', task: 'c12me-t1', name: q('Đứt kiểu nào', 'How it splits'), rule: q('Liên kết yếu gặp ánh sáng thì chia đều. Liên kết lệch điện, ở trong nước, thì chia lệch.', 'A weak bond in light splits evenly. A lopsided bond in water splits unevenly.'), cases: SPLITS },
    { id: 'seek', task: 'c12me-t2', name: q('Nó đi tìm ai', 'Whom it seeks'), rule: q('Dư electron hay có đôi rảnh thì tìm chỗ dương. Thiếu electron thì tìm chỗ âm.', 'With spare electrons it seeks plus. Short of electrons it seeks minus.'), cases: SEEKS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function atom(x, y, s, c) { return '<circle cx="' + x + '" cy="' + y + '" r="38" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>' + big(x, y + 11, s, INK, 32); }
  function el(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="2"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'split') {
      s += path('M138,72 H262', INK, 7) + atom(106, 72, c.l, '#e2e8f0') + atom(294, 72, c.r, '#fde68a') + el(188, 56) + el(212, 56);
      if (!done) return s + big(200, 232, '?', RED, 90);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += atom(90, 200, c.l, '#e2e8f0') + el(144, 200) + atom(310, 200, c.r, '#fde68a') + el(256, 200) + path('M200,164 V236', RED, 6);
      else if (n === 1) s += atom(90, 200, c.l, '#e2e8f0') + big(150, 192, '+', RED, 44) + path('M200,164 V236', RED, 6) + el(248, 190) + el(248, 212) + atom(306, 200, c.r, '#fde68a') + path('M356,180 H380', BLUE, 7);
      else s += path('M138,200 H262', GREEN, 9) + atom(106, 200, c.l, '#e2e8f0') + atom(294, 200, c.r, '#fde68a');
      return s + '</g>';
    }
    s += '<rect x="130" y="36" width="140" height="64" rx="14" fill="#fff" stroke="' + INK + '" stroke-width="4"/>' + big(200, 82, c.name, INK, 40);
    s += '<circle cx="80" cy="204" r="42" fill="#fecaca" stroke="' + INK + '" stroke-width="4"/>' + path('M58,204 H102 M80,182 V226', RED, 8) + '<circle cx="320" cy="204" r="42" fill="#bfdbfe" stroke="' + INK + '" stroke-width="4"/>' + path('M298,204 H342', BLUE, 8);
    if (!done) return s + big(200, 226, '?', RED, 80);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path('M168,108 L116,164 M118,142 L116,164 L138,162', INK, 7);
    else if (n === 1) s += path('M232,108 L284,164 M282,142 L284,164 L262,162', INK, 7);
    else s += path('M176,176 L224,224 M224,176 L176,224', '#64748b', 8);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-mechanism-w', '.c12me .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12me .wk-seg{flex-wrap:wrap}.c12me .wk-seg button{min-height:46px;min-width:48px}.c12me .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12me'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SPLITS: SPLITS, SEEKS: SEEKS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-mechanism/bond-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

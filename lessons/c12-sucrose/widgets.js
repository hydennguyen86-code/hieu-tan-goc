/* Widget for c12-sucrose: (1) products of hydrolysis of sucrose and maltose; (2) silver mirror now, after hydrolysis, or never.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** cut game: products of heating a sugar with or without a cutter (acid or enzyme). mirror game: silver now, after hydrolysis, or never. */
  function pieces(c) { return !c.cutter || c.sugar === 'glucose' ? 2 : c.sugar === 'maltose' ? 0 : 1; }
  function mirror(c) { return c.free ? 0 : c.hidden ? 1 : 2; }
  function found(c) { return c.game === 'cut' ? pieces(c) : mirror(c); }
  var CUT = [q('Hai glucose', 'Two glucose'), q('Glucose và fructose', 'Glucose and fructose'), q('Vẫn như cũ', 'Same as before')];
  function cut(id, sugar, cutter, v, e, answer, why) { return { id: id, game: 'cut', sugar: sugar, cutter: cutter, opts: CUT, answer: answer, ask: q(v + ' Được gì?', e + ' What do you get?'), why: why }; }
  var CUTS = [
    cut('a1', 'maltose', true, 'Đun maltose với acid loãng.', 'Heat maltose with dilute acid.', 0, q('Maltose vốn là hai glucose nối nhau.', 'Maltose is two glucose units joined.')),
    cut('a2', 'glucose', true, 'Đun glucose với acid loãng.', 'Heat glucose with dilute acid.', 2, q('Glucose là đường đơn, không cắt nhỏ hơn được.', 'Glucose is a single sugar, so it cannot be cut further.')),
    cut('a3', 'sucrose', false, 'Để saccharose trong nước cất, một buổi sáng.', 'Leave sucrose in distilled water for a morning.', 2, q('Không có acid hay enzyme thì phản ứng cực chậm.', 'Without acid or enzyme it is extremely slow.')),
    cut('a4', 'sucrose', true, 'Đun saccharose với acid loãng.', 'Heat sucrose with dilute acid.', 1, q('Mỗi phân tử tách thành hai đường khác nhau.', 'Each molecule splits into two different sugars.')),
    cut('a5', 'sucrose', true, 'Trộn saccharose với enzyme của men bánh mì.', 'Mix sucrose with the enzyme from baker’s yeast.', 1, q('Enzyme làm việc này ngay ở nhiệt độ phòng.', 'The enzyme does this even at room temperature.')),
    cut('a6', 'maltose', true, 'Maltose gặp enzyme trong ruột non.', 'Maltose meets an enzyme in the small intestine.', 0, q('Cắt xong thì thấm được vào máu.', 'Once cut, it can pass into the blood.'))
  ];
  var MIRROR = [q('Có, ngay lập tức', 'Yes, straight away'), q('Có, sau khi thuỷ phân', 'Yes, after hydrolysis'), q('Không, cách nào cũng vậy', 'No, in no way')];
  function shine(id, free, hidden, v, e, answer, why) { return { id: id, game: 'mirror', free: free, hidden: hidden, opts: MIRROR, answer: answer, ask: q(v + ': có tráng bạc được không?', e + ': can it make a silver mirror?'), why: why }; }
  var SHINES = [
    shine('b1', false, false, 'Glycerol', 'Glycerol', 2, q('Không có CHO, thuỷ phân cũng không ra.', 'It has no CHO, and hydrolysis gives none.')),
    shine('b2', true, true, 'Maltose', 'Maltose', 0, q('Một vòng của nó vẫn mở ra được CHO.', 'One of its rings can still open to CHO.')),
    shine('b3', true, false, 'Glucose', 'Glucose', 0, q('Vòng của nó mở ra được CHO.', 'Its ring can open to CHO.')),
    shine('b4', false, true, 'Saccharose', 'Sucrose', 1, q('Cắt ra thì mới có glucose và fructose tự do.', 'Just after cutting are glucose and fructose set free.')),
    shine('b5', false, true, 'Đường phèn', 'Rock sugar', 1, q('Đường phèn chính là saccharose, hạt to.', 'Rock sugar is sucrose in large crystals.')),
    shine('b6', false, false, 'Ethanol', 'Ethanol', 2, q('Chỉ có một nhóm OH, không có CHO.', 'It has one OH group and no CHO.'))
  ];
  var GAMES = [
    { id: 'cut', task: 'c12su-t1', name: q('Cắt ra được gì', 'What pieces'), rule: q('Cần acid hoặc enzyme mới cắt được cầu O nối hai vòng.', 'It takes an acid or an enzyme to cut the O bridge between two rings.'), cases: CUTS },
    { id: 'mirror', task: 'c12su-t2', name: q('Tráng bạc không', 'Mirror or not'), rule: q('Muốn tráng bạc thì phải có một vòng mở ra được nhóm CHO.', 'A silver mirror needs a ring that can open to a CHO group.'), cases: SHINES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ring(x, y, r, n, fill) { var p = []; for (var i = 0; i < n; i += 1) { var a = (n === 5 ? -90 : 0) + i * 360 / n; p.push(Math.round(x + r * Math.cos(a * Math.PI / 180)) + ',' + Math.round(y + r * Math.sin(a * Math.PI / 180))); } return '<path d="M' + p.join(' L') + ' Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), two;
    if (c.game === 'cut') {
      two = c.sugar !== 'glucose';
      s += ring(two ? 130 : 200, 76, 42, 6, '#fde68a') + (two ? path('M172,76 H230', INK, 5) + '<circle cx="201" cy="76" r="13" fill="#dc2626" stroke="' + INK + '" stroke-width="3"/>' + ring(272, 76, 42, c.sugar === 'maltose' ? 6 : 5, c.sugar === 'maltose' ? '#fde68a' : '#fed7aa') : '');
      if (!done) return s + big(200, 216, '?', RED, 54);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 2) return s + path('M170,186 H230 M170,212 H230', INK, 8) + '</g>';
      return s + ring(110, 202, 42, 6, '#86efac') + ring(292, 202, 42, n ? 5 : 6, '#86efac') + '</g>';
    }
    s += '<path d="M160,36 V196 Q200,250 240,196 V36" fill="#f8fafc" stroke="' + INK + '" stroke-width="4"/>';
    if (!done) return s + big(200, 146, '?', RED, 54);
    return s + '<g class="found" data-n="' + n + '">' + (n < 2 ? path('M168,90 V192 Q200,234 232,192 V90', '#94a3b8', 12) : path('M182,110 L218,146 M218,110 L182,146', RED, 8)) + (n === 1 ? path('M60,150 H130 M118,138 L130,150 L118,162', '#ea580c', 7) : '') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-sucrose-w', '.c12su .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12su .wk-seg{flex-wrap:wrap}.c12su .wk-seg button{min-height:46px;min-width:48px}.c12su .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12su'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CUTS: CUTS, SHINES: SHINES, pieces: pieces, mirror: mirror, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-sucrose/pair-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Widget for b11-allergy: (1) whether a story is an allergy; (2) whether a meeting brings a reaction.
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
  /** kind game: ige = the immune system has made antibodies against it, germ = a microbe or a poison is to blame. meet game: ige = already primed, meet = the substance really reaches the body. */
  function kind(c) { return c.ige ? 0 : c.germ ? 2 : 1; }
  function meets(c) { return !c.meet ? 2 : c.ige ? 0 : 1; }
  function found(c) { return c.game === 'kind' ? kind(c) : meets(c); }
  var KIND = [q('Dị ứng', 'An allergy'), q('Không tiêu hoá nổi', 'Trouble digesting it'), q('Do vi sinh vật hoặc chất độc', 'A microbe or a poison')];
  function g1(id, ige, germ, answer, vi, e, why) { return { id: id, game: 'kind', ige: ige, germ: germ, opts: KIND, answer: answer, ask: q(vi, e), why: why }; }
  var STORIES = [
    g1('a1', true, false, 0, 'Ăn tôm mười phút thì nổi mề đay khắp người. Người ăn cùng không sao', 'Hives all over, ten minutes after shrimp. Others who ate it are fine', q('Nhanh, nổi mẩn, chỉ một người bị.', 'Fast, with a rash, and just a single person has it.')),
    g1('a2', false, true, 2, 'Cả nhà ăn chung nồi, tối về ai cũng nôn', 'The family shared a pot, and by night all were vomiting', q('Ai cũng bị thì nghi nồi ăn trước.', 'When all are ill, suspect the pot first.')),
    g1('a3', false, true, 2, 'Sốt, đau họng, vài hôm sau lây sang em', 'Fever and sore throat, then a sibling caught it days later', q('Dị ứng thì không lây.', 'Allergies do not spread to others.')),
    g1('a4', false, false, 1, 'Uống ly sữa to thì sôi bụng, uống vài ngụm thì không sao', 'A big glass of milk makes the belly rumble, a few sips do not', q('Thiếu enzyme cắt đường sữa. Ít thì chịu được.', 'Too little of the enzyme that cuts milk sugar. A little is fine.')),
    g1('a5', false, false, 1, 'Ăn nhiều đậu thì đầy hơi, da không nổi gì', 'Lots of beans bring wind, with nothing on the skin', q('Vi khuẩn ruột ăn phần đường mình không tiêu được.', 'Gut bacteria eat the sugars we cannot digest.')),
    g1('a6', true, false, 0, 'Ong đốt ở tay mà môi sưng, cả người ngứa', 'Stung on the hand, yet the lips swell and the whole body itches', q('Chỗ đốt một nơi mà phản ứng khắp nơi: phải đi cấp cứu.', 'Stung in a single place but reacting all over: an emergency.'))
  ];
  var MEET = [q('Có phản ứng', 'There is a reaction'), q('Không, vì cơ thể chưa có kháng thể ấy', 'No, the body lacks that antibody so far'), q('Không, vì chất ấy không vào người', 'No, the substance never gets in')];
  function g2(id, ige, meet, answer, vi, e, why) { return { id: id, game: 'meet', ige: ige, meet: meet, opts: MEET, answer: answer, ask: q(vi, e), why: why }; }
  var TIMES = [
    g2('b1', true, false, 2, 'Người dị ứng mèo xem ảnh mèo trên điện thoại', 'Someone allergic to cats looks at cat photos on a phone', q('Ảnh không mang theo protein nào.', 'A photo carries no protein.')),
    g2('b2', true, true, 0, 'Người dị ứng đậu phộng ăn bánh có vài mẩu vụn đậu', 'Someone allergic to peanuts eats a cake with a few crumbs of nut', q('Có người chỉ cần chút xíu là đủ.', 'For some people a trace is enough.')),
    g2('b3', true, true, 0, 'Người dị ứng phấn hoa ra vườn lúc cỏ đang trổ bông', 'Someone allergic to pollen walks out while the grass is in flower', q('Phấn bay vào mũi và mắt.', 'Pollen drifts into nose and eyes.')),
    g2('b4', false, true, 1, 'Em bé lần đầu trong đời ở gần một con mèo', 'A baby near a cat for the very first time', q('Nếu sau này có bị thì cũng phải qua lần đầu đã.', 'Even if it comes later, there has to be a first time.')),
    g2('b5', false, true, 1, 'Lần đầu bị ong đốt, chỗ đốt sưng đỏ, đau rồi thôi', 'Stung for the first time: a sore red bump and no more', q('Sưng ngay chỗ đốt là do nọc, chưa phải dị ứng.', 'A bump where you were stung is the venom, not an allergy.')),
    g2('b6', true, false, 2, 'Người dị ứng tôm ăn cơm gà nấu nồi riêng, dao thớt riêng', 'Someone allergic to shrimp eats chicken from its own pot, knife and board', q('Riêng cả dao thớt thì mới yên tâm.', 'It is the separate knife and board that make it safe.'))
  ];
  var GAMES = [
    { id: 'kind', task: 'b11al-t1', name: q('Có phải dị ứng không', 'Is it an allergy'), rule: q('Chuyện này do đâu mà ra?', 'What lies behind this?'), cases: STORIES },
    { id: 'meet', task: 'b11al-t2', name: q('Lần này có sao không', 'What about this time'), rule: q('Cơ thể có phản ứng dị ứng không?', 'Will the body have an allergic reaction?'), cases: TIMES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function wye(x, y) { return path('M' + x + ',' + (y + 22) + ' V' + y + ' L' + (x - 14) + ',' + (y - 18) + ' M' + x + ',' + y + ' L' + (x + 14) + ',' + (y - 18), '#7c3aed', 7); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'kind') {
      if (n === 0) return s + wye(130, 140) + wye(200, 140) + wye(270, 140) + '</g>';
      if (n === 1) return s + '<path d="M150,60 V110 Q100,130 120,190 Q160,236 240,204 Q290,170 250,120 Q230,100 190,112 V60 Z" fill="#fbcfe8" stroke="' + INK + '" stroke-width="6"/>' + dot(168, 170, 10, '#fff', 4) + dot(204, 164, 13, '#fff', 4) + dot(238, 160, 8, '#fff', 4) + '</g>';
      return s + '<rect x="120" y="112" width="160" height="60" rx="30" fill="#a3e635" stroke="' + INK + '" stroke-width="6"/>' + path('M280,142 Q310,120 330,142 M150,112 V92 M200,112 V92 M250,112 V92 M150,172 V192 M200,172 V192 M250,172 V192', INK, 5) + '</g>';
    }
    if (n === 0) return s + dot(200, 146, 52, '#fda4af') + dot(116, 90, 9, '#fb923c', 4) + dot(284, 90, 9, '#fb923c', 4) + dot(104, 160, 9, '#fb923c', 4) + dot(296, 160, 9, '#fb923c', 4) + dot(150, 226, 9, '#fb923c', 4) + dot(250, 226, 9, '#fb923c', 4) + '</g>';
    if (n === 1) return s + dot(200, 146, 52, '#bbf7d0') + dot(104, 100, 14, '#facc15', 4) + '</g>';
    return s + dot(250, 146, 52, '#bbf7d0') + dot(90, 146, 14, '#facc15', 4) + path('M148,64 V228', INK, 10) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-allergy-w', '.b11al .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11al .wk-seg{flex-wrap:wrap}.b11al .wk-seg button{min-height:46px;min-width:48px}.b11al .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11al'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STORIES: STORIES, TIMES: TIMES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-allergy/first-time', mount);
})(typeof window !== 'undefined' ? window : globalThis);

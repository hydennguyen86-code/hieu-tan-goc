/* Widget for c11-onion: (1) whether a cut stings the eyes; (2) when a smell is made.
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
  /** tears game: k = 0 stings, 1 no sting, 2 mild. smell game: w = 0 made when cells break, 1 stored ready-made, 2 made by heat. */
  function found(c) { return c.game === 'tears' ? c.k : c.w; }
  var STING = [q('Cay xè', 'Stings badly'), q('Không cay mắt', 'No sting'), q('Cay chút ít', 'Stings a little')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'tears', k: k, opts: STING, answer: answer, ask: q(vi, e), why: why }; }
  var CUTS = [
    g1('a1', 0, 0, 'Băm nhỏ ba củ hành sống', 'Chop three raw onions finely', q('Càng nhiều tế bào vỡ, khí càng nhiều.', 'The more cells break, the more gas.')),
    g1('a2', 2, 2, 'Hành ướp lạnh vài giờ rồi cắt', 'An onion chilled for hours, then cut', q('Lạnh thì khí sinh ra và bay lên chậm hơn.', 'In the cold the gas forms and rises more slowly.')),
    g1('a3', 2, 2, 'Thái vài cọng hành lá', 'Slice a few spring onions', q('Cùng họ, nhưng ít chất hơn.', 'Same family, less of the stuff.')),
    g1('a4', 1, 1, 'Ngửi củ hành còn nguyên vỏ', 'Sniff a whole, unpeeled onion', q('Chưa có tế bào nào vỡ.', 'No cells are broken yet.')),
    g1('a5', 1, 1, 'Đập dập mấy tép tỏi', 'Crush some garlic', q('Hăng mũi thì có, mà mắt vẫn khô.', 'It is pungent, yet your eyes stay dry.')),
    g1('a6', 0, 0, 'Xay hành sống rồi mở nắp ghé mặt vào', 'Blend raw onion, open the lid and lean in', q('Khí dồn trong cối, mở ra là phả thẳng lên.', 'Gas builds up in the jar and puffs straight out.'))
  ];
  var ORIGIN = [q('Sinh ra khi tế bào vỡ', 'Made when cells break'), q('Có sẵn trong túi nhỏ', 'Stored ready-made'), q('Do nóng mà có', 'Made by heat')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'smell', w: w, opts: ORIGIN, answer: answer, ask: q(vi, e), why: why }; }
  var SMELLS = [
    g2('b1', 2, 2, 'Mùi bánh mì mới nướng', 'Freshly baked bread', q('Bột sống đâu có mùi này.', 'Raw dough does not smell like this.')),
    g2('b2', 0, 0, 'Mùi tỏi vừa đập', 'Freshly crushed garlic', q('Tép tỏi nguyên gần như không mùi.', 'A whole clove has hardly any smell.')),
    g2('b3', 0, 0, 'Mùi hăng của mù tạt xanh vừa mài', 'The bite of freshly grated wasabi', q('Mài xong để lâu là nhạt dần.', 'It fades soon after grating.')),
    g2('b4', 1, 1, 'Tia nước thơm từ vỏ cam bị bóp', 'The scented spray from squeezed orange peel', q('Vỏ cam có vô số túi tinh dầu.', 'Orange peel is full of tiny oil sacs.')),
    g2('b5', 1, 1, 'Mùi lá bạc hà', 'The smell of mint leaves', q('Tinh dầu nằm sẵn trong lông tuyến trên lá.', 'The oil waits in tiny glands on the leaf.')),
    g2('b6', 2, 2, 'Mùi đường thắng nước màu', 'Sugar turning to caramel', q('Đường nguội không có mùi gì.', 'Cold sugar has no smell.'))
  ];
  var GAMES = [
    { id: 'tears', task: 'c11on-t1', name: q('Có cay không', 'Will it sting'), rule: q('Mắt con sẽ thế nào?', 'What will your eyes feel?'), cases: CUTS },
    { id: 'smell', task: 'c11on-t2', name: q('Mùi từ đâu ra', 'Where the smell starts'), rule: q('Mùi này có từ lúc nào?', 'When does this smell come about?'), cases: SMELLS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'tears') {
      s += '<path d="M70,120 Q200,20 330,120 Q200,220 70,120 Z" fill="#fff" stroke="' + INK + '" stroke-width="9"/>' + '<circle cx="200" cy="120" r="36" fill="' + (n === 0 ? '#fca5a5' : '#a16207') + '" stroke="' + INK + '" stroke-width="8"/>';
      if (n === 0) return s + path('M120,190 V252 M160,206 V262 M240,206 V262 M280,190 V252', BLUE, 13) + '</g>';
      if (n === 2) return s + path('M200,208 V250', BLUE, 13) + '</g>';
      return s + path('M164,238 L190,260 L240,214', GREEN, 13) + '</g>';
    }
    if (n === 0) return s + '<rect x="80" y="70" width="240" height="134" rx="24" fill="#dcfce7" stroke="' + INK + '" stroke-width="9"/>' + path('M200,40 L182,96 L216,134 L184,176 L200,234', RED, 11) + '</g>';
    if (n === 1) return s + '<rect x="80" y="70" width="240" height="134" rx="24" fill="#dcfce7" stroke="' + INK + '" stroke-width="9"/>' + '<circle cx="140" cy="137" r="24" fill="#fde047" stroke="' + INK + '" stroke-width="7"/>' + '<circle cx="200" cy="137" r="24" fill="#fde047" stroke="' + INK + '" stroke-width="7"/>' + '<circle cx="260" cy="137" r="24" fill="#fde047" stroke="' + INK + '" stroke-width="7"/>' + '</g>';
    return s + '<path d="M200,30 Q270,110 262,170 Q256,240 200,242 Q144,240 138,170 Q134,130 168,96 Q176,130 190,126 Q206,90 200,30 Z" fill="#fdba74" stroke="' + INK + '" stroke-width="9"/>' + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-onion-w', '.c11on .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11on .wk-seg{flex-wrap:wrap}.c11on .wk-seg button{min-height:46px;min-width:48px}.c11on .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11on'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CUTS: CUTS, SMELLS: SMELLS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-onion/kitchen-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

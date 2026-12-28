/* Widget for b11-goosebumps: (1) when hairs rise; (2) what raised hair is good for.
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
  /** bump game: k = 0 goosebumps, 1 none, 2 fur or quills rise. why game: w = 0 warmth, 1 looks bigger, 2 little use. */
  function found(c) { return c.game === 'bump' ? c.k : c.w; }
  var BUMPS = [q('Da nổi sần', 'Skin goes bumpy'), q('Chẳng có gì', 'Nothing happens'), q('Lông hoặc gai dựng đứng', 'Fur or quills stand up')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'bump', k: k, opts: BUMPS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Con vừa lên khỏi hồ bơi thì gặp gió', 'You climb out of the pool into the wind', q('Nước bay hơi làm da lạnh rất nhanh.', 'Evaporating water chills skin fast.')),
    g1('a2', 2, 2, 'Con mèo gặp chó lạ', 'A cat meets a strange dog', q('Lông nó dày nên mình thấy lông, không thấy da.', 'Its coat is thick, so we see fur and not skin.')),
    g1('a3', 2, 2, 'Con nhím lớn bị doạ', 'A porcupine is threatened', q('Gai nhím là lông biến đổi, cũng có cơ kéo.', 'Quills are changed hairs, with muscles too.')),
    g1('a4', 1, 1, 'Nằm võng, trời ấm, đang thư giãn', 'Lying in a hammock on a warm, lazy day', q('Không có lệnh nào được gửi đi.', 'No order is sent.')),
    g1('a5', 1, 1, 'Con rắn bị lạnh', 'A snake gets cold', q('Rắn có vảy, không có lông.', 'A snake has scales and no hairs.')),
    g1('a6', 0, 0, 'Người bắt đầu lên cơn sốt, thấy ớn lạnh', 'A person starting a fever feels a chill', q('Não đang đòi thân nhiệt cao hơn.', 'The brain is asking for a higher temperature.'))
  ];
  var USES = [q('Giữ ấm', 'Keeps warm'), q('Trông to hơn', 'Looks bigger'), q('Chẳng giúp bao nhiêu', 'Of little help')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'why', w: w, opts: USES, answer: answer, ask: q(vi, e), why: why }; }
  var CASES = [
    g2('b1', 2, 2, 'Người mặc áo thun đứng trước quạt', 'A person in a T-shirt before a fan', q('Lông mình ngắn và thưa quá.', 'Our hairs are too short and thin.')),
    g2('b2', 0, 0, 'Con sẻ xù tròn trong buổi sáng rét', 'A sparrow puffed up on a freezing morning', q('Bộ lông vũ dày thêm nhờ nhốt không khí.', 'Its feathers trap a thicker layer of air.')),
    g2('b3', 0, 0, 'Cáo tuyết cuộn mình, lông xù lên', 'An Arctic fox curled up, fur on end', q('Không khí đứng yên dẫn nhiệt rất kém.', 'Still air carries heat very badly.')),
    g2('b4', 1, 1, 'Mèo cong lưng, đuôi phồng, trước mặt con chó', 'A cat arching its back, tail puffed, before a dog', q('Đối thủ thấy nó bỗng to lên.', 'Its rival sees it suddenly grow.')),
    g2('b5', 1, 1, 'Tinh tinh đực đi qua trước mặt đối thủ', 'A male chimpanzee parades before a rival', q('Lông dựng làm nó trông rất bệ vệ.', 'Raised hair makes it look mighty.')),
    g2('b6', 2, 2, 'Người xem phim ma rợn cả tay', 'A person at a ghost film with bumpy arms', q('Con ma trên màn hình có sợ đâu.', 'The ghost on the screen is not impressed.'))
  ];
  var GAMES = [
    { id: 'bump', task: 'b11gb-t1', name: q('Có sần lên không', 'Bumps or not'), rule: q('Điều gì sẽ xảy ra?', 'What will happen?'), cases: THINGS },
    { id: 'why', task: 'b11gb-t2', name: q('Để làm gì', 'What is it for'), rule: q('Việc ấy giúp gì lúc này?', 'What does it do here?'), cases: CASES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff7ed"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'bump') {
      if (n === 0) return s + '<path d="M30,190 H70 Q90,146 110,190 H150 Q170,146 190,190 H230 Q250,146 270,190 H370 V254 H30 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="7"/>' + path('M90,166 V70 M170,166 V70 M250,166 V70', INK, 8) + '</g>';
      if (n === 1) return s + '<path d="M30,190 H370 V254 H30 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="7"/>' + path('M90,188 Q110,150 160,146 M170,188 Q190,150 240,146 M250,188 Q270,150 320,146', INK, 8) + '</g>';
      s += '<path d="M30,200 H370 V254 H30 Z" fill="#d6a55c" stroke="' + INK + '" stroke-width="7"/>';
      for (i = 0; i < 13; i++) s += path('M' + (52 + i * 25) + ',198 V' + (i % 2 ? 74 : 92), INK, 8);
      return s + '</g>';
    }
    if (n === 0) return s + '<circle cx="200" cy="140" r="58" fill="#fdba74" stroke="' + INK + '" stroke-width="8"/><circle cx="200" cy="140" r="100" fill="none" stroke="' + ORANGE + '" stroke-width="10"/></g>';
    if (n === 1) return s + '<circle cx="104" cy="170" r="36" fill="#fdba74" stroke="' + INK + '" stroke-width="7"/>' + path('M156,150 H200 M184,132 L202,150 L184,168', INK, 10) + '<circle cx="288" cy="140" r="76" fill="#fdba74" stroke="' + INK + '" stroke-width="8"/></g>';
    return s + path('M130,118 H270 M130,162 H270', '#94a3b8', 18) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-goosebumps-w', '.b11gb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11gb .wk-seg{flex-wrap:wrap}.b11gb .wk-seg button{min-height:46px;min-width:48px}.b11gb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11gb'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, CASES: CASES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-goosebumps/hair-muscle-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Widget for b11-sleep: (1) what makes you sleepy; (2) which stage of the night.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** pull game: p = what explains it: 1 how much adenosine has piled up, 2 the body clock, 3 something barging in. night game: s = 1 deep sleep, 2 dreaming sleep, 3 still awake. */
  function found(c) { return c.game === 'pull' ? [0, 0, 1, 2][c.p] : [0, 0, 1, 2][c.s]; }
  var PULL = [q('Thức nhiều hay thức ít', 'How long you were awake'), q('Đồng hồ trong người', 'The clock in your body'), q('Có thứ chen ngang', 'Something barged in')];
  function g1(id, p, answer, vi, e, why) { return { id: id, game: 'pull', p: p, opts: PULL, answer: answer, ask: q(vi, e), why: why }; }
  var PULLS = [
    g1('a1', 1, 0, 'Ngủ trưa tận ba tiếng, tối nằm trằn trọc', 'After a three-hour nap, you toss and turn at night', q('Ngủ trưa dài đã xả hết cơn buồn ngủ để dành.', 'The long nap used up the sleepiness you had saved.')),
    g1('a2', 3, 2, 'Uống trà sữa đậm lúc tám giờ tối, mắt mở thao láo', 'Strong milk tea at eight in the evening, eyes wide open', q('Trà có caffeine.', 'Tea contains caffeine.')),
    g1('a3', 3, 2, 'Cầm điện thoại sáng trưng trên giường, hết buồn ngủ', 'A bright phone in bed, and sleepiness is gone', q('Ánh sáng và tin nhắn đều kéo não tỉnh lại.', 'Light and messages both pull the brain awake.')),
    g1('a4', 2, 1, 'Vừa bay từ Việt Nam sang Mỹ, giữa trưa mà díp mắt', 'Just flown from Vietnam to America, eyes closing at midday', q('Người vẫn chạy theo giờ Việt Nam.', 'The body still runs on Vietnam time.')),
    g1('a5', 2, 1, 'Chủ nhật tắt báo thức mà sáu giờ vẫn tự mở mắt', 'No alarm on Sunday, yet you wake at six by yourself', q('Cả tuần dậy giờ ấy nên não quen.', 'You woke then all week, so the brain is used to it.')),
    g1('a6', 1, 0, 'Dậy từ ba giờ sáng đi xe, mới chập tối đã gục', 'Up at three for a trip, and asleep by dusk', q('Thức đã hơn mười lăm tiếng.', 'You had been awake over fifteen hours.'))
  ];
  var NIGHT = [q('Ngủ sâu', 'Deep sleep'), q('Ngủ mơ', 'Dreaming sleep'), q('Chưa ngủ', 'Not asleep yet')];
  function g2(id, s, answer, vi, e, why) { return { id: id, game: 'night', s: s, opts: NIGHT, answer: answer, ask: q(vi, e), why: why }; }
  var NIGHTS = [
    g2('b1', 3, 2, 'Mắt nhắm mà vẫn trả lời được mẹ', 'Eyes shut, yet able to answer Mum', q('Còn trả lời đúng câu hỏi là còn thức.', 'If the answers make sense, you are awake.')),
    g2('b2', 1, 0, 'Lay mãi mới dậy, ngồi ngơ ngác không biết đang ở đâu', 'Hard to rouse, then sitting up with no idea where you are', q('Bị gọi dậy giữa lúc này rất khó chịu.', 'Being woken from this stage feels awful.')),
    g2('b3', 1, 0, 'Sóng não chậm và cao, thở đều, tim đập chậm', 'Slow, tall brain waves, steady breath, slow heart', q('Phần này có nhiều vào đầu đêm.', 'There is most of this early in the night.')),
    g2('b4', 2, 1, 'Hai mắt đảo qua đảo lại dưới mí', 'Both eyes darting about beneath the lids', q('Vì vậy tên tiếng Anh của nó là REM: mắt đảo nhanh.', 'Hence its name, REM: rapid eye movement.')),
    g2('b5', 2, 1, 'Chuông reo gần sáng, con nhớ rõ mình vừa bay', 'The alarm rings near dawn and you clearly recall flying', q('Gần sáng, phần này kéo dài hơn.', 'Towards dawn this stage grows longer.')),
    g2('b6', 3, 2, 'Nằm đếm cừu tới con thứ một trăm', 'Lying there counting the hundredth sheep', q('Còn đếm được là còn thức.', 'If you can still count, you are awake.'))
  ];
  var GAMES = [
    { id: 'pull', task: 'b11sl-t1', name: q('Vì đâu buồn ngủ', 'What makes you sleepy'), rule: q('Điều gì giải thích chuyện này?', 'What explains this?'), cases: PULLS },
    { id: 'night', task: 'b11sl-t2', name: q('Đang ở đâu trong đêm', 'Where in the night'), rule: q('Người này đang ở giai đoạn nào?', 'Which stage is this person in?'), cases: NIGHTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eef2ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'pull') {
      if (n === 0) return s + '<rect x="140" y="50" width="120" height="180" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="7"/><rect x="148" y="120" width="104" height="102" rx="6" fill="' + ORANGE + '"/></g>';
      if (n === 1) return s + '<circle cx="200" cy="137" r="82" fill="#fff" stroke="' + INK + '" stroke-width="8"/>' + path('M200,137 V82 M200,137 L238,158', BLUE, 9) + '</g>';
      return s + '<rect x="98" y="66" width="76" height="142" rx="12" fill="#1e293b"/><rect x="108" y="82" width="56" height="104" fill="#e0f2fe"/>' + path('M228,110 H300 L290,206 H238 Z', '#b45309', 8) + path('M252,92 V70 M276,92 V70', '#94a3b8', 7) + '</g>';
    }
    if (n === 0) return s + path('M50,137 Q80,40 110,137 Q140,234 170,137 Q200,40 230,137 Q260,234 290,137 Q320,40 350,137', BLUE, 9) + '</g>';
    if (n === 1) return s + path('M90,150 Q200,236 310,150 M130,176 L118,200 M200,192 V218 M270,176 L282,200', INK, 8) + path('M150,92 H250 M168,76 L150,92 L168,108 M232,76 L250,92 L232,108', ORANGE, 7) + '</g>';
    return s + path('M80,137 Q200,50 320,137 Q200,224 80,137', INK, 8) + '<circle cx="200" cy="137" r="32" fill="' + BLUE + '"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-sleep-w', '.b11sl .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11sl .wk-seg{flex-wrap:wrap}.b11sl .wk-seg button{min-height:46px;min-width:48px}.b11sl .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11sl'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PULLS: PULLS, NIGHTS: NIGHTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-sleep/night-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

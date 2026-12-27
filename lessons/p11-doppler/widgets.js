/* Widget for p11-doppler: (1) is the pitch heard higher, the same or lower; (2) is the source slower than, equal to or faster than sound.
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
  /** pitch game: f heard / f sent = (v + listener speed toward source) / (v - source speed toward listener). mach game: source speed compared with sound. */
  var V = 340;
  function ratio(c) { return (V + (c.me || 0)) / (V - (c.src || 0)); }
  function pitch(c) { var r = ratio(c); return Math.abs(r - 1) < 0.001 ? 1 : r > 1 ? 0 : 2; }
  function mach(c) { return Math.abs(c.m - 1) < 0.01 ? 1 : c.m < 1 ? 0 : 2; }
  function found(c) { return c.game === 'pitch' ? pitch(c) : mach(c); }
  var PT = [q('Cao hơn', 'Higher'), q('Y như cũ', 'Just the same'), q('Trầm hơn', 'Lower')];
  function p1(id, src, me, answer, v, e, why) { return { id: id, game: 'pitch', src: src, me: me, opts: PT, answer: answer, ask: q(v, e), why: why }; }
  var PITCHES = [
    p1('a1', 15, 0, 0, 'Xe cứu hoả đang chạy thẳng về phía con.', 'A fire engine is driving straight at you.', q('Các vòng sóng dồn sát nhau về phía con.', 'The rings bunch up on your side.')),
    p1('a2', -15, 0, 2, 'Xe cứu hoả đã qua và đang chạy xa dần.', 'The fire engine has passed and is driving off.', q('Phía sau xe, các vòng sóng bị kéo thưa.', 'Behind it the rings are stretched apart.')),
    p1('a3', 0, -12, 2, 'Con ngồi trên tàu, rời xa cái chuông đang reo ở sân ga.', 'On a train, you leave behind a bell ringing on the platform.', q('Con chạy trốn sóng nên mỗi giây gặp ít đỉnh hơn.', 'You run from the waves, so you meet fewer each second.')),
    p1('a4', 14, -14, 1, 'Hai xe chạy nối đuôi, nhanh bằng nhau. Xe sau bấm còi.', 'Two cars in line at equal speed. The one behind honks.', q('Khoảng cách không đổi, sóng tới đều như lúc phát.', 'The gap never changes, so waves arrive as they are sent.')),
    p1('a5', 0, 0, 1, 'Xe đang đậu, gió yên, con đứng yên. Còi hú.', 'The car is parked, the air is still, you stand still. The horn sounds.', q('Không ai lại gần ai thì không đổi giọng.', 'Nobody is closing in, so nothing changes.')),
    p1('a6', 0, 8, 0, 'Con đạp xe về phía cái loa đứng yên.', 'You cycle toward a loudspeaker that stays put.', q('Con đi đón sóng nên mỗi giây gặp nhiều đỉnh hơn.', 'You ride to meet the waves, so you meet more each second.'))
  ];
  var MC = [q('Chậm hơn âm', 'Slower than sound'), q('Bằng âm', 'As fast as sound'), q('Nhanh hơn âm', 'Faster than sound')];
  function m2(id, m, answer, v, e, why) { return { id: id, game: 'mach', m: m, opts: MC, answer: answer, ask: q(v, e), why: why }; }
  var MACHS = [
    m2('b1', 2.4, 2, 'Viên đạn súng trường vừa ra khỏi nòng.', 'A rifle bullet just out of the barrel.', q('Nó bỏ xa các vòng sóng của chính nó.', 'It leaves its own rings behind.')),
    m2('b2', 0.05, 0, 'Xe máy chạy trên đường làng.', 'A motorbike on a village road.', q('Sóng chạy trước xe rất xa.', 'The waves are far ahead of it.')),
    m2('b3', 0.8, 0, 'Máy bay chở khách trên trời.', 'A passenger jet up in the sky.', q('Vòng sóng dồn sát mũi, nhưng vẫn chạy trước.', 'Rings crowd its nose but still run ahead.')),
    m2('b4', 1, 1, 'Mũi máy bay chạm đúng vào vòng sóng nó vừa phát.', 'The nose just touches each ring it sends out.', q('Mọi vòng sóng dồn vào một chỗ ngay trước mũi.', 'All the rings pile up right at the nose.')),
    m2('b5', 1, 1, 'Đồng hồ trên máy bay chiến đấu chỉ đúng Mach 1.', 'A fighter jet’s dial reads exactly Mach 1.', q('Số Mach cho biết tốc độ gấp mấy lần tốc độ âm.', 'The Mach number says how many times the speed of sound.')),
    m2('b6', 1.4, 2, 'Đầu sợi roi da quất nghe “chát”.', 'The tip of a whip goes “crack”.', q('Tiếng “chát” là một tiếng nổ siêu âm nhỏ.', 'That crack is a tiny sonic boom.'))
  ];
  var GAMES = [
    { id: 'pitch', task: 'p11dp-t1', name: q('Nghe cao hay trầm', 'Higher or lower'), rule: q('Lại gần nhau thì nghe cao hơn. Xa nhau thì trầm hơn. Khoảng cách không đổi thì y như cũ.', 'Closing in: higher. Moving apart: lower. Gap unchanged: just the same.'), cases: PITCHES },
    { id: 'mach', task: 'p11dp-t2', name: q('Ai chạy nhanh hơn', 'Who wins the race'), rule: q('Hỏi: vòng sóng chạy trước mũi, dính ngay mũi, hay bị bỏ lại phía sau?', 'Ask: do the rings run ahead, stick to the nose, or fall behind?'), cases: MACHS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ring(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="none" stroke="' + c + '" stroke-width="4"/>'; }
  function go(x, y, dir, c) { return dir ? path('M' + (x - 22 * dir) + ',' + y + ' H' + (x + 20 * dir) + ' M' + (x + 6 * dir) + ',' + (y - 13) + ' L' + (x + 22 * dir) + ',' + y + ' L' + (x + 6 * dir) + ',' + (y + 13), c, 7) : ''; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'pitch') {
      if (done) for (i = 1; i < 4; i += 1) s += ring(110 - Math.sign(c.src) * 9 * i, 128, 24 * i, '#93c5fd');
      s += '<rect x="86" y="110" width="48" height="36" rx="8" fill="' + RED + '" stroke="' + INK + '" stroke-width="5"/>' + go(110, 232, Math.sign(c.src), RED);
      s += '<circle cx="232" cy="104" r="17" fill="#fcd9b6" stroke="' + INK + '" stroke-width="5"/>' + path('M232,124 V166 M232,166 L218,196 M232,166 L246,196', INK, 7) + go(232, 232, -Math.sign(c.me), BLUE);
      if (!done) return s + big(334, 170, '?', RED, 90);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += path('M334,190 V90 M306,118 L334,88 L362,118', GREEN, 13);
      else if (n === 1) s += path('M302,122 H366 M302,154 H366', INK, 13);
      else s += path('M334,88 V188 M306,160 L334,190 L362,160', ORANGE, 13);
      return s + '</g>';
    }
    var x0 = 316, body = '<path d="M' + (x0 + 18) + ',137 L' + (x0 - 12) + ',124 V150 Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
    if (!done) return s + path('M120,137 H284', '#94a3b8', 6) + body + big(200, 96, '?', RED, 76);
    s += '<g class="found" data-n="' + n + '">';
    for (i = 1; i < 5; i += 1) s += ring(Math.round(x0 + 18 - c.m * 19 * i), 137, 19 * i, '#60a5fa');
    if (n === 2) { var a = Math.asin(1 / c.m), dx = Math.min(210, 106 / Math.tan(a)), dy = dx * Math.tan(a); s += path('M' + Math.round(x0 + 18 - dx) + ',' + Math.round(137 - dy) + ' L' + (x0 + 18) + ',137 L' + Math.round(x0 + 18 - dx) + ',' + Math.round(137 + dy), RED, 7); }
    return s + body + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-doppler-w', '.p11dp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11dp .wk-seg{flex-wrap:wrap}.p11dp .wk-seg button{min-height:46px;min-width:48px}.p11dp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11dp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PITCHES: PITCHES, MACHS: MACHS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-doppler/siren-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

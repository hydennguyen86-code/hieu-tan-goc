/* Widget for c12-water: (1) which treatment removes which kind of dirt; (2) how much chlorine is left after dirt uses some.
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
  /** step game: 0 mud (alum, settle, filter), 1 germs (boil or chlorine), 2 dissolved matter (membrane or adsorbent). dose game: what is left after dirt has used some chlorine; 0.2 to 1 mg per litre is right. */
  var STEP = { mud: 0, germ: 1, dissolved: 2 };
  function left(c) { return Math.round((c.put - c.eaten) * 10) / 10; }
  function dose(c) { var r = left(c); return r < 0.2 ? 0 : r <= 1 ? 1 : 2; }
  function found(c) { return c.game === 'step' ? STEP[c.kind] : dose(c); }
  var ST = [q('Phèn, để lắng, lọc cát', 'Alum, settling, sand'), q('Đun sôi hoặc chlorine', 'Boiling or chlorine'), q('Màng lọc hay chất hấp phụ', 'A membrane or adsorbent')];
  function s1(id, kind, answer, v, e, why) { return { id: id, game: 'step', kind: kind, opts: ST, answer: answer, ask: q(v, e), why: why }; }
  var STEPS = [
    s1('a1', 'mud', 0, 'Nước sông mùa lũ đỏ ngầu phù sa.', 'River water in flood, red with silt.', q('Hạt đất gom lại thì chìm.', 'Soil grains gather and sink.')),
    s1('a2', 'dissolved', 2, 'Nước giếng khoan trong vắt nhưng có arsenic.', 'Borehole water, perfectly clear but with arsenic.', q('Arsenic đã tan thành ion, cát thường không giữ hết.', 'Arsenic is dissolved as ions; plain sand cannot hold it all.')),
    s1('a3', 'dissolved', 2, 'Nước sông miền Tây bị mặn vào mùa khô.', 'Mekong Delta river water turned salty in the dry season.', q('Muối tan chỉ chịu dừng ở màng lọc rất mịn.', 'Dissolved salt is stopped just by a very fine membrane.')),
    s1('a4', 'germ', 1, 'Nước mưa trong lu, có vi khuẩn E. coli từ phân chim.', 'Rainwater in a jar with E. coli from bird droppings.', q('Nóng sôi là vi khuẩn chết.', 'Boiling heat kills the bacteria.')),
    s1('a5', 'germ', 1, 'Nước đã trong nhưng còn virus viêm gan A.', 'Clear water that still holds hepatitis A virus.', q('Virus nhỏ hơn khe cát rất nhiều, phải diệt chứ không lọc cát được.', 'A virus is far smaller than the gaps in sand; it must be destroyed.')),
    s1('a6', 'mud', 0, 'Nước ao lẫn đất sét mịn, để cả ngày vẫn đục.', 'Pond water with fine clay, still cloudy after a whole day.', q('Hạt mịn đẩy nhau nên cần phèn kéo lại.', 'Fine grains repel each other, so alum must draw them in.'))
  ];
  var DT = [q('Còn thiếu', 'Too little'), q('Vừa', 'Just right'), q('Quá nhiều', 'Too much')];
  function dec(n) { return String(n).replace('.', ','); }
  function d1(id, put, eaten, answer, why) { return { id: id, game: 'dose', put: put, eaten: eaten, opts: DT, answer: answer, ask: q('Mỗi lít thêm ' + dec(put) + ' mg chlorine, chất bẩn dùng mất ' + dec(eaten) + ' mg. Phần còn lại thế nào?', 'Each litre gets ' + put + ' mg of chlorine; dirt uses up ' + eaten + ' mg. How is what remains?'), why: why }; }
  var DOSES = [
    d1('b1', 3, 1.5, 2, q('Dư 1,5 mg: mùi hắc, khó uống.', '1.5 mg over: a sharp smell, unpleasant to drink.')),
    d1('b2', 1.2, 1.2, 0, q('Chất bẩn ăn sạch, chẳng còn gì canh giữ.', 'The dirt ate it all; nothing is left on guard.')),
    d1('b3', 1.5, 1.4, 0, q('Còn 0,1 mg thì chưa đủ.', 'With 0.1 mg left it is not enough.')),
    d1('b4', 2, 1.5, 1, q('Còn 0,5 mg, đủ giữ nước sạch trong ống.', '0.5 mg left keeps the water safe in the pipes.')),
    d1('b5', 0.8, 0.4, 1, q('Nước sạch sẵn nên cho ít cũng đủ.', 'The water was clean already, so little is enough.')),
    d1('b6', 2.6, 0.5, 2, q('Nước ít bẩn mà cho như nước rất bẩn.', 'Fairly clean water was dosed like filthy water.'))
  ];
  var GAMES = [
    { id: 'step', task: 'c12wt-t1', name: q('Dùng cách nào', 'Which method'), rule: q('Thứ cần bỏ là hạt lơ lửng, vi sinh vật, hay chất đã tan?', 'Is it floating grains, germs, or something dissolved?'), cases: STEPS },
    { id: 'dose', task: 'c12wt-t2', name: q('Đủ chlorine chưa', 'Enough chlorine?'), rule: q('Lấy phần thêm trừ phần bị dùng mất. Còn 0,2 đến 1 mg mỗi lít là vừa.', 'Take away what is used up. From 0.2 to 1 mg left per litre is right.'), cases: DOSES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i;
    if (c.game === 'step') {
      s += '<path d="M44,60 H176 L164,232 H56 Z" fill="' + (c.kind === 'mud' ? '#d6b98c' : '#bae6fd') + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
      if (!done) return s + big(292, 180, '?', RED, 100);
      s += path('M192,146 H224 M212,134 L224,146 L212,158', INK, 6) + '<g class="found" data-n="' + n + '">';
      if (n === 0) { s += '<path d="M242,60 H374 L362,232 H254 Z" fill="#bae6fd" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>'; for (i = 0; i < 6; i++) s += dot(268 + i * 16, 218 - (i % 2) * 14, 8, '#a16207'); }
      else if (n === 1) s += '<path d="M250,120 H366 V206 Q366,220 352,220 H264 Q250,220 250,206 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="5"/>' + path('M242,118 H374', INK, 7) + path('M280,96 Q268,78 280,60 M308,96 Q296,78 308,60 M336,96 Q324,78 336,60', RED, 6);
      else { s += '<rect x="288" y="52" width="34" height="184" rx="6" fill="#cbd5e1" stroke="' + INK + '" stroke-width="4"/>' + path('M305,60 V228', '#fff', 4); for (i = 0; i < 5; i++) s += dot(262, 76 + i * 34, 8, '#a855f7'); s += path('M334,146 H374 M362,134 L374,146 L362,158', BLUE, 7); }
      return s + '</g>';
    }
    s += '<rect x="60" y="40" width="70" height="196" rx="8" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="62" y="' + Math.round(234 - c.put * 60) + '" width="66" height="' + Math.round(c.put * 60) + '" fill="#fde047"/><rect x="62" y="' + Math.round(234 - c.eaten * 60) + '" width="66" height="' + Math.round(c.eaten * 60) + '" fill="#a16207"/>';
    if (!done) return s + big(270, 176, '?', RED, 100);
    s += '<g class="found" data-n="' + n + '">' + path('M200,220 H350', INK, 5);
    s += '<rect x="250" y="' + Math.round(218 - Math.max(left(c), 0.03) * 80) + '" width="50" height="' + Math.round(Math.max(left(c), 0.03) * 80) + '" fill="' + [RED, GREEN, ORANGE][n] + '" stroke="' + INK + '" stroke-width="3"/>' + path('M210,202 H340 M210,138 H340', GREEN, 4);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-water-w', '.c12wt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12wt .wk-seg{flex-wrap:wrap}.c12wt .wk-seg button{min-height:46px;min-width:48px}.c12wt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12wt'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, STEPS: STEPS, DOSES: DOSES, left: left, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-water/water-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

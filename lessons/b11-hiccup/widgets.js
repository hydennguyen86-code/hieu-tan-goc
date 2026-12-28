/* Widget for b11-hiccup: (1) reflex, order, or both; (2) wait, see a doctor, or call for help.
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
  /** who game: auto = runs by reflex, will = can be done on purpose. care game: danger = warning signs, days = how long it has lasted. */
  function found(c) { return c.game === 'who' ? (c.auto && c.will ? 2 : c.auto ? 0 : 1) : (c.danger ? 2 : c.days > 2 ? 1 : 0); }
  var WHO = [q('Phản xạ', 'A reflex'), q('Con tự ra lệnh', 'You order it'), q('Tự chạy, mà con chen vào được', 'Runs itself, but you can step in')];
  function g1(id, auto, will, answer, vi, e, why) { return { id: id, game: 'who', auto: auto, will: will, opts: WHO, answer: answer, ask: q(vi, e), why: why }; }
  var ACTS = [
    g1('a1', 1, 0, 0, 'Hắt hơi khi bụi bay vào mũi', 'Sneezing when dust gets in your nose', q('Bụi chạm vào là luồng hơi bật ra.', 'The dust touches, and out bursts the air.')),
    g1('a2', 1, 1, 2, 'Hít thở', 'Breathing', q('Ngủ vẫn thở, mà thức thì nín được một lúc.', 'It goes on in sleep, yet awake you can hold it a while.')),
    g1('a3', 1, 1, 2, 'Chớp mắt', 'Blinking', q('Mắt tự chớp, và con cũng nháy mắt trêu bạn được.', 'Eyes blink by themselves, and you can wink at a friend too.')),
    g1('a4', 0, 1, 1, 'Thổi bong bóng xà phòng', 'Blowing soap bubbles', q('Con quyết định lúc nào thổi, mạnh hay nhẹ.', 'You choose when to blow and how hard.')),
    g1('a5', 0, 1, 1, 'Giơ tay phát biểu', 'Raising your hand in class', q('Nghĩ xong mới giơ.', 'You think first, then raise it.')),
    g1('a6', 1, 0, 0, 'Rụt tay khỏi nồi nóng', 'Jerking your hand off a hot pot', q('Tay rụt rồi mới thấy đau.', 'The hand is back before the pain is felt.'))
  ];
  var CARE = [q('Chờ, thường tự hết', 'Wait, it usually passes'), q('Hẹn bác sĩ khám', 'Book a doctor'), q('Gọi 115 ngay', 'Call 115 at once')];
  function g2(id, days, danger, answer, vi, e, why) { return { id: id, game: 'care', days: days, danger: danger, opts: CARE, answer: answer, ask: q(vi, e), why: why }; }
  var CASES = [
    g2('b1', 0, 1, 2, 'Bà nấc, bỗng méo miệng và yếu một tay', 'Grandma has hiccups, then her mouth droops and one arm goes weak', q('Méo miệng, yếu tay là dấu hiệu đột quỵ.', 'A drooping mouth and weak arm are stroke signs.')),
    g2('b2', 0, 0, 0, 'Nấc mười phút sau khi ăn vội', 'Ten minutes of hiccups after bolting lunch', q('Cơn ngắn vậy rất thường gặp.', 'Short spells like this are very common.')),
    g2('b3', 0, 0, 0, 'Em bé bú xong thì nấc, vẫn cười', 'A baby hiccups after milk, still smiling', q('Bế thẳng em một lúc cho dễ chịu.', 'Hold the baby upright for a while.')),
    g2('b4', 3, 0, 1, 'Nấc ba ngày chưa dứt', 'Three days of hiccups with no end', q('Kéo dài như vậy cần tìm nguyên nhân.', 'Lasting that long, it needs a cause found.')),
    g2('b5', 7, 0, 1, 'Nấc cả tuần, mất ngủ, ăn ít', 'A week of hiccups, poor sleep, little eating', q('Cơ thể đã mệt. Có thuốc giúp được.', 'The body is worn out. Medicine can help.')),
    g2('b6', 0, 1, 2, 'Ông nấc, kèm đau thắt ngực và vã mồ hôi', 'Grandpa hiccups with a crushing chest pain and cold sweat', q('Đau thắt ngực là chuyện của tim, đừng chờ.', 'Crushing chest pain is about the heart; do not wait.'))
  ];
  var GAMES = [
    { id: 'who', task: 'b11hc-t1', name: q('Ai ra lệnh', 'Who gives the order'), rule: q('Việc này do đâu mà có?', 'What sets this going?'), cases: ACTS },
    { id: 'care', task: 'b11hc-t2', name: q('Nấc này tính sao', 'What to do about it'), rule: q('Gặp cảnh này thì làm gì?', 'What should be done here?'), cases: CASES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fefce8"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'who') {
      s += '<path d="M130,120 Q120,48 200,46 Q280,48 270,120 Q262,152 216,152 V214 H184 V152 Q138,152 130,120 Z" fill="' + (n === 0 ? '#e2e8f0' : '#fecdd3') + '" stroke="' + INK + '" stroke-width="8"/>';
      if (n !== 1) s += '<rect x="180" y="150" width="40" height="66" rx="8" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="7"/>' + path('M60,190 H166 M234,190 H340 M322,172 L342,190 L322,208', ORANGE, 9);
      if (n !== 0) s += path('M200,24 V6 M150,34 L140,18 M250,34 L260,18', BLUE, 8);
      return s + '</g>';
    }
    if (n === 0) s += '<circle cx="200" cy="138" r="78" fill="#fff" stroke="' + GREEN + '" stroke-width="12"/>' + path('M200,86 V138 L236,162', INK, 10);
    if (n === 1) s += path('M130,50 V110 Q130,160 180,160 Q230,160 230,110 V50 M180,160 V190 Q180,232 224,232 Q268,232 268,190 V176', INK, 12) + '<circle cx="268" cy="156" r="20" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="7"/>';
    if (n === 2) s += '<rect x="70" y="86" width="250" height="110" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="8"/><rect x="170" y="54" width="50" height="28" rx="6" fill="' + RED + '" stroke="' + INK + '" stroke-width="6"/><circle cx="130" cy="206" r="25" fill="#475569" stroke="' + INK + '" stroke-width="7"/><circle cx="264" cy="206" r="25" fill="#475569" stroke="' + INK + '" stroke-width="7"/>' + path('M195,106 V162 M167,134 H223', RED, 14);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-hiccup-w', '.b11hc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11hc .wk-seg{flex-wrap:wrap}.b11hc .wk-seg button{min-height:46px;min-width:48px}.b11hc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11hc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ACTS: ACTS, CASES: CASES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-hiccup/reflex-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

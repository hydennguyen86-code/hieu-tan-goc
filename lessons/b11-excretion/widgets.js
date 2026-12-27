/* Widget for b11-excretion: (1) kidney, lung or skin as the way out; (2) push a level back to its set point.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|ATP|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** organ: 0 kidney, 1 lung, 2 skin. now, goal: a level and its set point; the body pushes back towards goal. */
  function found(c) {
    if (c.game === 'exit') return c.organ;
    return c.now > c.goal ? 0 : c.now < c.goal ? 2 : 1;
  }
  var EXIT = [q('Thận', 'Kidneys'), q('Phổi', 'Lungs'), q('Da', 'Skin')];
  function exit(id, organ, answer, ask, why) { return { id: id, game: 'exit', organ: organ, opts: EXIT, answer: answer, ask: ask, why: why }; }
  var EXITS = [
    exit('a1', 0, 0, q('Gan biến đạm thừa thành urea. Phần lớn urea ra ngoài qua đâu?', 'The liver makes urea from spare protein. Where does most of it leave?'), q('Urea tan trong nước nên đi theo nước tiểu.', 'Urea dissolves in water, so it leaves in urine.')),
    exit('a2', 2, 2, q('Chạy giữa trưa, nước mang theo nhiệt bay khỏi người. Cơ quan nào lo?', 'Running at noon, water carries heat off your body. Which organ does this?'), q('Mồ hôi bay hơi thì lấy nhiệt đi.', 'Sweat takes heat away as it evaporates.')),
    exit('a3', 2, 2, q('Áo khô để lại vệt trắng của muối. Muối ấy ra từ đâu?', 'A dried shirt shows white salt marks. Where did the salt come out?'), q('Vì thế ra mồ hôi nhiều phải bù cả nước lẫn muối.', 'So heavy sweating calls for both water and salt.')),
    exit('a4', 1, 1, q('CO₂ từ hô hấp tế bào. Cơ quan nào thải ra?', 'CO₂ comes from cell respiration. Which organ removes it?'), q('Mỗi ngày gần một kilôgam CO₂ ra theo hơi thở.', 'Nearly a kilogram of CO₂ leaves in your breath each day.')),
    exit('a5', 1, 1, q('Mùi cồn sau khi uống rượu, máy của cảnh sát đo được. Cồn đang ra từ đâu?', 'After drinking, a police meter detects alcohol. Where is it leaving?'), q('Phần lớn cồn do gan xử lí, chỉ một ít bay ra ở đây.', 'The liver handles most alcohol; just a little escapes here.')),
    exit('a6', 0, 0, q('Uống thuốc vitamin B, ít giờ sau nước tiểu vàng tươi. Ai lọc phần thừa?', 'Hours after a vitamin B pill, urine turns bright yellow. Who filtered the surplus?'), q('Vitamin tan trong nước, thừa thì bị thải.', 'It dissolves in water, so the surplus is flushed.'))
  ];
  var PUSH = [q('Kéo xuống', 'Bring it down'), q('Giữ nguyên', 'Leave it'), q('Đẩy lên', 'Bring it up')];
  function push(id, now, goal, answer, ask, why) { return { id: id, game: 'push', now: now, goal: goal, opts: PUSH, answer: answer, ask: ask, why: why }; }
  var PUSHES = [
    push('b1', 3, 5, 2, q('Bỏ bữa sáng, đường máu tụt. Cơ thể làm gì với đường máu?', 'You skip breakfast and blood sugar drops. What does the body do to it?'), q('Glucagon báo gan mở kho glycogen.', 'Glucagon tells the liver to open its glycogen store.')),
    push('b2', 8, 5, 0, q('Vừa uống trà sữa, đường máu vọt cao. Cơ thể làm gì với đường máu?', 'After bubble tea, blood sugar shoots up. What does the body do to it?'), q('Insulin giúp tế bào lấy đường vào, gan cất phần dư.', 'Insulin lets cells take sugar in and the liver store the rest.')),
    push('b3', 7, 5, 0, q('Ăn mì gói mặn, máu đậm muối hơn mức chuẩn. Cơ thể làm gì với độ mặn?', 'Salty instant noodles make blood saltier than its set point. What does the body do?'), q('Con khát nước, thận thải bớt muối.', 'You feel thirsty and the kidneys pass out salt.')),
    push('b4', 5, 5, 1, q('Đường máu đúng mức chuẩn. Cơ thể làm gì với đường máu?', 'Blood sugar sits right at its set point. What does the body do to it?'), q('Vẫn có lên xuống nhỏ, nhưng hai bên cân nhau.', 'There are small ups and downs, but they balance.')),
    push('b5', 6, 6, 1, q('Trong phòng mát, thân nhiệt 37 °C như thường. Cơ thể làm gì với thân nhiệt?', 'In a cool room your heat is the usual 37 °C. What does the body do to it?'), q('Nhiệt làm ra vừa bằng nhiệt mất đi.', 'Heat made equals heat lost.')),
    push('b6', 4, 6, 2, q('Dầm mưa lạnh, thân nhiệt tụt dưới mức chuẩn. Cơ thể làm gì với thân nhiệt?', 'Soaked in cold rain, your heat falls below its set point. What does the body do?'), q('Run là cơ co liên tục để sinh nhiệt.', 'Shivering is muscle working nonstop to make heat.'))
  ];
  var GAMES = [
    { id: 'exit', task: 'b11xc-t1', name: q('Ra lối nào', 'Which way out'), rule: q('Hỏi: chất ấy ra theo nước tiểu, hơi thở hay mồ hôi?', 'Ask: does it leave in urine, breath or sweat?'), cases: EXITS },
    { id: 'push', task: 'b11xc-t2', name: q('Kéo về chuẩn', 'Back to the set point'), rule: q('So số đang có với mức chuẩn. Cơ thể luôn đẩy ngược lại chỗ lệch.', 'Compare the level with its set point. The body always pushes against the drift.'), cases: PUSHES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function kidney(x, y, k) { return '<path d="M' + (x - 14 * k) + ',' + (y - 60) + ' C' + (x + 44 * k) + ',' + (y - 74) + ' ' + (x + 44 * k) + ',' + (y + 74) + ' ' + (x - 14 * k) + ',' + (y + 60) + ' C' + (x - 34 * k) + ',' + (y + 40) + ' ' + x + ',' + (y + 24) + ' ' + x + ',' + y + ' C' + x + ',' + (y - 24) + ' ' + (x - 34 * k) + ',' + (y - 40) + ' ' + (x - 14 * k) + ',' + (y - 60) + ' Z" fill="#b45309" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), y = 240 - 24 * c.now, g = 240 - 24 * c.goal;
    if (c.game === 'exit') {
      if (!done) return s + big(200, 158, '?', RED, 72);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) return s + kidney(260, 110, 1) + kidney(140, 110, -1) + path('M256,120 Q222,150 214,210 M144,120 Q178,150 186,210', '#f59e0b', 9) + dot(200, 232, 24, '#fde047') + '</g>';
      if (n === 1) return s + '<ellipse cx="154" cy="150" rx="38" ry="70" fill="#fda4af" stroke="' + INK + '" stroke-width="4"/><ellipse cx="246" cy="150" rx="38" ry="70" fill="#fda4af" stroke="' + INK + '" stroke-width="4"/>' + path('M200,40 V96 M200,96 L168,128 M200,96 L232,128', INK, 8) + '</g>';
      return s + path('M40,150 H360', '#fcd9b6', 60) + [90, 170, 250, 330].map(function (x) { return path('M' + x + ',96 Q' + (x - 14) + ',82 ' + x + ',68 Q' + (x + 14) + ',54 ' + x + ',40', '#38bdf8', 6); }).join('') + '</g>';
    }
    s += path('M40,' + g + ' H360', '#16a34a', 5) + dot(140, y, 18, RED);
    if (!done) return s + big(280, g > 140 ? 90 : 220, '?', RED, 64);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 1) return s + path('M176,' + y + ' H300', INK, 9) + '</g>';
    return s + path('M200,' + y + ' V' + g + ' M186,' + (n === 0 ? g - 16 : g + 16) + ' L200,' + g + ' L214,' + (n === 0 ? g - 16 : g + 16), INK, 9) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-excretion-w', '.b11xc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11xc .wk-seg{flex-wrap:wrap}.b11xc .wk-seg button{min-height:46px;min-width:48px}.b11xc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11xc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, EXITS: EXITS, PUSHES: PUSHES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-excretion/balance-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

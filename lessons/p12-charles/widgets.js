/* Widget for p12-charles: (1) volume when temperature changes at fixed pressure; (2) new volume from V/T.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (°C|K|L|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** warm game: free piston, volume follows absolute temperature. room game: new volume = V1 x T2 / T1. */
  var ROOMS = [3, 6, 9];
  function kelvin(m) { return m.u === 'C' ? m.v + 273 : m.v; }
  function found(c) {
    if (c.game === 'warm') { var d = kelvin(c.to) - kelvin(c.from); return d > 0 ? 0 : d === 0 ? 1 : 2; }
    return ROOMS.indexOf(c.v1 * c.t2 / c.t1);
  }
  var WARM = [q('Tăng lên', 'Grows'), q('Không đổi', 'Stays the same'), q('Giảm xuống', 'Shrinks')];
  function warm(id, a, ua, b, ub, answer, ask, why) { return { id: id, game: 'warm', from: { v: a, u: ua }, to: { v: b, u: ub }, opts: WARM, answer: answer, ask: ask, why: why }; }
  var WARMS = [
    warm('a1', 27, 'C', 127, 'C', 0, q('Khí dưới pít-tông trượt tự do được nung từ 27 °C tới 127 °C. Thể tích khí thế nào?', 'Gas under a free-sliding piston is heated from 27 °C to 127 °C. What does its volume do?'), q('Phân tử đập mạnh hơn, nâng pít-tông lên.', 'Molecules hit harder and lift the piston.')),
    warm('a2', 27, 'C', -73, 'C', 2, q('Vẫn pít-tông đó, làm lạnh khí từ 27 °C xuống −73 °C. Thể tích khí thế nào?', 'With the same piston, the gas is cooled from 27 °C to −73 °C. What does its volume do?'), q('Phân tử đập yếu đi, pít-tông tụt xuống.', 'Molecules hit more weakly and the piston sinks.')),
    warm('a3', 127, 'C', 27, 'C', 2, q('Khí nóng 127 °C trong túi mềm nguội về 27 °C. Thể tích khí thế nào?', 'Hot gas at 127 °C in a soft bag cools to 27 °C. What does its volume do?'), q('Túi mềm bị không khí ngoài ép nhỏ lại.', 'The outside air presses the soft bag smaller.')),
    warm('a4', 27, 'C', 300, 'K', 1, q('Sáng nay khí ở 27 °C. Chiều đo lại được 300 K, áp suất như cũ. Thể tích khí thế nào?', 'This morning the gas was at 27 °C. Later it reads 300 K at the same pressure. What did its volume do?'), q('Hai số khác nhau nhưng là cùng một độ nóng.', 'Two different numbers, one and the same hotness.')),
    warm('a5', 0, 'C', 273, 'K', 1, q('Khí chuyển từ thùng đá 0 °C sang tủ lạnh ghi 273 K, áp suất như cũ. Thể tích khí thế nào?', 'Gas moves from an ice box at 0 °C to a fridge marked 273 K at the same pressure. What does its volume do?'), q('Cộng 273 vào 0 là thấy ngay.', 'Add 273 to 0 and you see it.')),
    warm('a6', 200, 'K', 27, 'C', 0, q('Khí ở 200 K được để ấm lên tới 27 °C, áp suất như cũ. Thể tích khí thế nào?', 'Gas at 200 K warms up to 27 °C at the same pressure. What does its volume do?'), q('27 °C là 300 K, cao hơn 200 K nhiều.', '27 °C is 300 K, well above 200 K.'))
  ];
  var ROOM = [q('3 L', '3 L'), q('6 L', '6 L'), q('9 L', '9 L')];
  function room(id, v1, t1, t2, answer, why) { return { id: id, game: 'room', v1: v1, t1: t1, t2: t2, opts: ROOM, answer: answer, ask: q('Khí đang ' + v1 + ' L ở ' + t1 + ' K. Đổi nhiệt độ thành ' + t2 + ' K, giữ nguyên áp suất. Thể tích mới?', 'A gas fills ' + v1 + ' L at ' + t1 + ' K. Its temperature becomes ' + t2 + ' K at the same pressure. New volume?'), why: why }; }
  var ROOMCASES = [
    room('b1', 6, 200, 300, 2, q('Nhiệt độ gấp rưỡi nên thể tích gấp rưỡi.', 'Half as hot again, so half as big again.')),
    room('b2', 6, 600, 300, 0, q('Nhiệt độ còn một nửa, thể tích cũng vậy.', 'Temperature halves, and so does volume.')),
    room('b3', 9, 900, 300, 0, q('Cả hai cùng còn một phần ba.', 'Both drop to a third.')),
    room('b4', 4, 200, 300, 1, q('4 nhân 300 rồi chia 200.', '4 times 300, divided by 200.')),
    room('b5', 8, 400, 300, 1, q('8 nhân 300 rồi chia 400.', '8 times 300, divided by 400.')),
    room('b6', 6, 400, 600, 2, q('Nhiệt độ gấp rưỡi, chỗ chứa cũng gấp rưỡi.', 'Temperature up by half, room up by half.'))
  ];
  var GAMES = [
    { id: 'warm', task: 'p12ch-t1', name: q('Nở hay co', 'Grow or shrink'), rule: q('Áp suất giữ nguyên. Đổi về kelvin rồi so: nóng hơn thì nở, lạnh hơn thì co.', 'Pressure is fixed. Change to kelvin, then compare: hotter grows, colder shrinks.'), cases: WARMS },
    { id: 'room', task: 'p12ch-t2', name: q('Chỗ chứa mới', 'The new room'), rule: q('Lấy thể tích đầu nhân nhiệt độ mới, rồi chia cho nhiệt độ cũ (kelvin).', 'Multiply the first volume by the new temperature, then divide by the old one (kelvin).'), cases: ROOMCASES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function rect(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  var SPOTS = [[0.15, 0.2], [0.5, 0.12], [0.84, 0.25], [0.3, 0.52], [0.68, 0.5], [0.16, 0.82], [0.52, 0.86], [0.85, 0.78]];
  function tank(x, h, hot) { return rect(x - 60, 230 - h, 120, h, hot ? '#fee2e2' : '#e0f2fe') + rect(x - 60, 216 - h, 120, 14, '#475569') + SPOTS.map(function (p) { return '<circle cx="' + (x - 46 + 92 * p[0]) + '" cy="' + (230 - h + 9 + (h - 18) * p[1]) + '" r="7" fill="' + (hot ? '#ef4444' : '#38bdf8') + '" stroke="' + INK + '" stroke-width="2"/>'; }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (!done) return s + big(200, 158, '?', RED, 72);
    var a = c.game === 'warm' ? kelvin(c.from) : c.t1, b = c.game === 'warm' ? kelvin(c.to) : c.t2, top = Math.max(a, b);
    return s + '<g class="found" data-n="' + n + '">' + tank(104, 170 * a / top, a > b) + path('M182,150 H216 M202,134 L218,150 L202,166', INK, 7) + tank(296, 170 * b / top, b > a) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-charles-w', '.p12ch .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12ch .wk-seg{flex-wrap:wrap}.p12ch .wk-seg button{min-height:46px;min-width:48px}.p12ch .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12ch'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WARMS: WARMS, ROOMCASES: ROOMCASES, ROOMS: ROOMS, kelvin: kelvin, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-charles/warm-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

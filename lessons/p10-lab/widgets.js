/* Widget for p10-lab: (1) how to connect a meter, or not at all; (2) which range fits a voltage.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (V|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** how game: q = I (current) or U (voltage), v = volts of the source; mains is never measured. range game: x = volts to read, smallest of 2, 20, 200 that still holds it. */
  function how(c) { return c.v > 50 ? 2 : c.q === 'I' ? 0 : 1; }
  function range(c) { return c.x <= 2 ? 0 : c.x <= 20 ? 1 : 2; }
  function found(c) { return c.game === 'how' ? how(c) : range(c); }
  var HOW = [q('Ampe kế, chen vào mạch', 'Ammeter, inside the loop'), q('Vôn kế, kẹp hai bên', 'Voltmeter, across both ends'), q('Không tự đo, nguy hiểm', 'Do not measure, dangerous')];
  function g1(id, k, v, answer, vi, e, why) { return { id: id, game: 'how', q: k, v: v, opts: HOW, answer: answer, ask: q(vi, e), why: why }; }
  var JOBS = [
    g1('a1', 'I', 3, 0, 'Dòng điện chạy qua bóng đèn pin', 'The current through a torch bulb', q('Muốn đếm dòng thì dòng phải chạy xuyên qua máy.', 'To count the flow, the flow must pass through the meter.')),
    g1('a2', 'U', 220, 2, 'Điện ở ổ cắm trên tường', 'The electricity in a wall socket', q('Điện nhà đủ sức làm ngừng tim.', 'Mains power can stop a heart.')),
    g1('a3', 'I', 22000, 2, 'Dòng điện trong dây trên cột trước nhà', 'The current in the pole wires outside', q('Dây cao thế phóng điện được cả khi chưa chạm.', 'High-voltage lines can spark across before you touch.')),
    g1('a4', 'U', 1.5, 1, 'Pin đồng hồ còn bao nhiêu vôn', 'How many volts a clock battery still has', q('Hai que đo chạm hai đầu pin.', 'The two probes touch the two ends.')),
    g1('a5', 'U', 6, 1, 'Số vôn giữa hai chân bóng đèn đang sáng', 'The volts between the legs of a lit bulb', q('So hai điểm với nhau thì không cần cắt mạch.', 'Comparing two points needs no cut in the circuit.')),
    g1('a6', 'I', 3, 0, 'Dòng điện nuôi chiếc quạt nhỏ chạy pin', 'The current feeding a small battery fan', q('Tháo một đầu dây ra, chen máy vào đó.', 'Undo one wire and put the meter in the gap.'))
  ];
  var RANGE = [q('Thang tới 2 V', 'Range up to 2 V'), q('Thang tới 20 V', 'Range up to 20 V'), q('Thang tới 200 V', 'Range up to 200 V')];
  function g2(id, x, answer, vi, e, why) { return { id: id, game: 'range', x: x, opts: RANGE, answer: answer, ask: q(vi, e), why: why }; }
  var DIALS = [
    g2('b1', 48, 2, 'Thầy đo bộ pin xe đạp điện, chừng 48 V', 'A teacher tests an e-bike pack, about 48 V', q('Hai thang kia đều bị tràn.', 'Both of the other ranges overflow.')),
    g2('b2', 1.5, 0, 'Pin điều khiển còn mới, chừng 1,5 V', 'A fresh remote battery, about 1.5 V', q('Thang sát nhất cho số đọc rõ nhất.', 'The closest range gives the sharpest reading.')),
    g2('b3', 1.2, 0, 'Viên pin sạc, chừng 1,2 V', 'A rechargeable cell, about 1.2 V', q('Vẫn nằm gọn trong thang nhỏ nhất.', 'It still fits the smallest range.')),
    g2('b4', 9, 1, 'Cục pin vuông, chừng 9 V', 'A square battery, about 9 V', q('Thang nhỏ thì tràn, thang lớn thì đọc thô.', 'The small range overflows, the large reads coarsely.')),
    g2('b5', 12, 1, 'Bình ắc quy xe máy, chừng 12 V', 'A motorbike battery, about 12 V', q('Vừa đủ chỗ mà vẫn đọc kĩ.', 'It fits and still reads finely.')),
    g2('b6', 36, 2, 'Tấm pin mặt trời, chừng 36 V', 'A solar panel, about 36 V', q('Quá sức thang giữa rồi.', 'It is too much for the middle range.'))
  ];
  var GAMES = [
    { id: 'how', task: 'p10la-t1', name: q('Nối cách nào', 'How to connect'), rule: q('Muốn biết điều này thì con làm sao?', 'What do you do to find this out?'), cases: JOBS },
    { id: 'range', task: 'p10la-t2', name: q('Vặn thang nào', 'Which range'), rule: q('Thang nào vừa khít nhất mà không bị tràn?', 'Which range fits best without overflowing?'), cases: DIALS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, k, c, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + k + '" fill="' + c + '" stroke="' + INK + '" stroke-width="' + (w || 5) + '"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), m;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'range') {
      m = Math.round(280 * c.x / [2, 20, 200][n]);
      return s + '<rect x="60" y="150" width="280" height="44" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="5"/><rect x="63" y="153" width="' + (m - 6) + '" height="38" rx="4" fill="#4ade80"/>' + path('M' + (60 + m) + ',140 V204', RED, 6) + '</g>';
    }
    if (n === 2) return s + '<path d="M200,54 L300,220 H100 Z" fill="#fde047" stroke="' + INK + '" stroke-width="7"/><path d="M212,100 L176,156 H200 L188,200 L226,142 H202 Z" fill="' + INK + '"/></g>';
    s += path('M100,88 H300 V210 H100 Z', INK, 5) + dot(200, 88, 24, '#fef08a');
    return s + (n === 0 ? dot(300, 150, 26, '#93c5fd') : path('M150,88 V36 H250 V88', BLUE, 5) + dot(200, 36, 22, '#93c5fd')) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p10-lab-w', '.p10la .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p10la .wk-seg{flex-wrap:wrap}.p10la .wk-seg button{min-height:46px;min-width:48px}.p10la .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p10la'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, JOBS: JOBS, DIALS: DIALS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p10-lab/safe-meter', mount);
})(typeof window !== 'undefined' ? window : globalThis);

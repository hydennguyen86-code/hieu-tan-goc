/* Widget for b10-signals: (1) which cells have the matching receptor; (2) which stage of the message fails.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cell|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var STAGE = { bind: 0, relay: 1, act: 2 };
  /** cells: one letter per cell for the shape of its receptor; a lower-case letter = that receptor is covered by a drug. */
  function found(c) { return c.game === 'hear' ? c.cells.split('').filter(function (k) { return k === c.sig; }).length : STAGE[c.part]; }
  function hear(id, sig, cells, keys, answer, ask, why) { return { id: id, game: 'hear', sig: sig, cells: cells, keys: keys, opts: keys.map(function (k) { return q(k + ' tế bào', k === 1 ? '1 cell' : k + ' cells'); }), answer: answer, ask: ask, why: why }; }
  var HEAR = [
    hear('h1', 'T', 'TSTRTS', [3, 6, 2], 0, q('Tín hiệu tam giác theo máu đi qua cả sáu tế bào. Mấy tế bào nhận được tin?', 'A triangle signal in the blood passes all six cells. How many get the message?'), q('Tế bào khác vẫn gặp tín hiệu, nhưng không khớp.', 'The other cells meet it too, but nothing fits.')),
    hear('h2', 'S', 'SSTRSS', [6, 2, 4], 2, q('Đổi sang tín hiệu vuông. Mấy tế bào nhận được tin?', 'Now the signal is a square. How many get the message?'), q('Chỉ tính chỗ lõm hình vuông.', 'Count just the square notches.')),
    hear('h3', 'R', 'RTTSRS', [4, 6, 2], 2, q('Tín hiệu tròn. Mấy tế bào nhận được tin?', 'A round signal. How many get the message?'), q('Hình tròn lọt vào chỗ lõm tròn.', 'A round shape fits a round notch.')),
    hear('h4', 'T', 'tTTtST', [5, 3, 2], 1, q('Tín hiệu tam giác, nhưng một loại thuốc đã bịt vài thụ thể (nắp xám). Mấy tế bào nhận được tin?', 'A triangle signal, but a drug has capped some receptors (grey lids). How many get the message?'), q('Bị bịt thì khớp cũng như không.', 'Capped, even a good fit is useless.')),
    hear('h5', 'S', 'TRTTRR', [6, 0, 3], 1, q('Tín hiệu vuông rất nhiều. Mấy tế bào nhận được tin?', 'There is plenty of square signal. How many cells get the message?'), q('Hét to mấy mà không ai có tai thì cũng vậy.', 'Shout all you like: nobody here has ears for it.')),
    hear('h6', 'R', 'RRrRRR', [5, 1, 6], 0, q('Tín hiệu tròn, thuốc bịt một thụ thể. Mấy tế bào nhận được tin?', 'A round signal, with one receptor capped. How many get the message?'), q('Chỉ tế bào bị bịt là không hay biết.', 'Just the capped cell knows nothing.'))
  ];
  var PARTS = [q('Khâu nhận tin', 'Getting the message'), q('Khâu chuyển tin', 'Passing it on'), q('Khâu làm việc', 'Doing the job')];
  function fault(id, part, answer, ask, why) { return { id: id, game: 'fault', part: part, opts: PARTS, answer: answer, ask: ask, why: why }; }
  var FAULTS = [
    fault('f1', 'act', 2, q('Lệnh đã vào tới nhân, nhưng gene cần bật lại bị hỏng. Trục trặc ở khâu nào?', 'The order has reached the nucleus, but the gene to switch on is broken. Which stage fails?'), q('Tin tới nơi rồi mà không ai làm được việc.', 'The message arrives, but the work cannot be done.')),
    fault('f2', 'bind', 0, q('Thuốc dị ứng ngồi lì trong thụ thể của histamine. Khâu nào bị chặn?', 'An allergy pill sits in the histamine receptor. Which stage is blocked?'), q('Histamine tới mà không còn chỗ.', 'Histamine comes but finds no room.')),
    fault('f3', 'bind', 0, q('Có người sinh ra thiếu thụ thể của hormone tăng trưởng nên rất thấp. Trục trặc ở khâu nào?', 'Some people are born without the growth hormone receptor and stay very short. Which stage fails?'), q('Hormone vẫn đủ, nhưng tế bào không nghe được.', 'There is enough hormone, but the cells are deaf to it.')),
    fault('f4', 'relay', 1, q('Thụ thể đã đổi dáng, nhưng protein kế tiếp bên trong bị khoá. Trục trặc ở khâu nào?', 'The receptor has changed shape, but the next protein inside is locked. Which stage fails?'), q('Quân domino thứ hai không đổ.', 'The second domino does not fall.')),
    fault('f5', 'relay', 1, q('Độc tố dịch tả làm một protein trung gian kẹt ở nấc bật. Trục trặc ở khâu nào?', 'Cholera toxin jams a go-between protein in the on position. Which stage fails?'), q('Không ai gửi tin mà tin vẫn chạy, ruột cứ xả nước.', 'Nobody sent a message, yet it keeps running and the gut pours out water.')),
    fault('f6', 'act', 2, q('Tin của insulin đã chạy hết chuỗi, nhưng cửa glucose không chịu ra màng. Trục trặc ở khâu nào?', 'Insulin’s message has run down the line, but the glucose gates will not move to the membrane. Which stage fails?'), q('Mở cửa chính là việc cần làm.', 'Opening the gates was the job.'))
  ];
  var GAMES = [
    { id: 'hear', task: 'b10sg-t1', name: q('Ai nghe được tin?', 'Who gets the message?'), rule: q('Nhìn chỗ lõm trên đầu mỗi tế bào. Đó là thụ thể.', 'Look at the notch on top of each cell. That is its receptor.'), cases: HEAR },
    { id: 'fault', task: 'b10sg-t2', name: q('Tin kẹt ở đâu?', 'Where is it stuck?'), rule: q('Tin đi ba chặng: nhận, chuyển, rồi làm việc.', 'A message has three stages: get it, pass it on, do the job.'), cases: FAULTS }
  ];
  var NEED = 4;

  function shape(k, x, y, r, c, e) {
    var a = ' fill="' + c + '" stroke="' + e + '" stroke-width="2.5"/>';
    return k === 'T' ? '<polygon points="' + (x - r) + ',' + (y - r) + ' ' + (x + r) + ',' + (y - r) + ' ' + x + ',' + (y + r) + '"' + a : k === 'S' ? '<rect x="' + r1(x - r * 0.85) + '" y="' + r1(y - r * 0.85) + '" width="' + r1(r * 1.7) + '" height="' + r1(r * 1.7) + '"' + a : '<circle cx="' + x + '" cy="' + y + '" r="' + r + '"' + a;
  }
  /** Cell with a receptor notch of the given shape on top; a lower-case letter = capped; on = it answers. */
  function cell(k, x, y, r, on) {
    var u = k.toUpperCase(), top = y - r;
    return '<g class="cell">' + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (on ? '#fde047' : '#e0f2fe') + '" stroke="#0e7490" stroke-width="3.5"/>' + shape(u, x, r1(top + r * 0.22), r1(r * 0.34), '#fff', '#0e7490') + dot(x, r1(y + r * 0.36), r1(r * 0.24), on ? '#f97316' : '#7dd3fc') + (k !== u ? '<rect x="' + r1(x - r * 0.5) + '" y="' + r1(top - r * 0.26) + '" width="' + r + '" height="' + r1(r * 0.26) + '" rx="3" fill="#64748b"/>' : '') + '</g>';
  }
  /** Three stages in a row inside one cell. */
  function line(x, y, k) { return shape('T', x, y, 15 * k, '#f97316', '#9a3412') + dot(x + 82 * k, y, 14 * k, '#c4b5fd') + dot(x + 122 * k, y, 14 * k, '#a78bfa') + dot(x + 162 * k, y, 14 * k, '#7c3aed'); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), p;
    if (c.game === 'hear') {
      s += '<rect x="20" y="14" width="360" height="38" rx="10" fill="#fecaca"/>' + [60, 116, 172, 228, 284, 340].map(function (x) { return shape(c.sig, x, 33, 11, '#f97316', '#9a3412'); }).join('');
      c.cells.split('').forEach(function (k, i) { s += cell(k, 74 + (i % 3) * 126, 112 + (i / 3 | 0) * 96, 38, done && k === c.sig); });
      return s + (done ? '<g class="found" data-n="' + n + '"></g>' : '');
    }
    s += path('M84,20 V254', '#0e7490', 9) + '<rect x="89" y="20" width="295" height="234" fill="#ecfeff"/>' + shape('T', 44, 137, 17, '#f97316', '#9a3412') + '<rect x="66" y="112" width="36" height="50" rx="8" fill="#fff" stroke="#0e7490" stroke-width="4"/>';
    s += [146, 188, 230].map(function (x, i) { return dot(x, 137, 16, ['#ddd6fe', '#a78bfa', '#7c3aed'][i]); }).join('') + KL.svg.arrow(252, 137, 284, 137, INK, 5) + '<circle cx="330" cy="137" r="36" fill="#fef9c3" stroke="#a16207" stroke-width="4"/>' + path('M312,137 l12,14 l24,-28', '#15803d', 7);
    p = [84, 188, 330][n];
    return s + (done ? '<g class="found" data-n="' + n + '">' + path('M' + (p - 30) + ',107 l60,60 M' + (p + 30) + ',107 l-60,60', RED, 11) + '</g>' : '');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-signals-w', '.b10sg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10sg .wk-seg{flex-wrap:wrap}.b10sg .wk-seg button{min-height:46px;min-width:48px}.b10sg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10sg'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, HEAR: HEAR, FAULTS: FAULTS, shape: shape, cell: cell, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-signals/message-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

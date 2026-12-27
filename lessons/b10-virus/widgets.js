/* Widget for b10-virus: (1) how many viruses after some rounds; (2) which step a drug blocks.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (virus|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var ORDER = ['stick', 'enter', 'copy', 'build', 'leave'];
  /** What a cell gives after some rounds: every infected cell frees b viruses, each finding a new cell. */
  function burst(n0, b, rounds) { var n = n0, i; for (i = 0; i < rounds; i++) n *= b; return n; }
  var TARGET = { stick: 0, enter: 0, copy: 1, build: 1, leave: 2 };
  function found(c) { return c.game === 'burst' ? burst(c.n0, c.b, c.rounds) : TARGET[c.step]; }
  function count(id, n0, b, rounds, keys, answer, ask, why) { return { id: id, game: 'burst', n0: n0, b: b, rounds: rounds, keys: keys, opts: keys.map(function (k) { return q(k + ' virus', k + ' viruses'); }), answer: answer, ask: ask, why: why }; }
  var BURSTS = [
    count('v1', 1, 5, 1, [5, 6, 10], 0, q('1 virus vào một tế bào. Tế bào vỡ, thả ra 5 virus. Có bao nhiêu virus mới?', '1 virus enters a cell. The cell bursts and frees 5. How many new viruses?'), q('Một vòng, một tế bào, 5 virus.', 'One round, one cell, 5 viruses.')),
    count('v2', 2, 4, 1, [6, 4, 8], 2, q('2 virus vào hai tế bào. Mỗi tế bào thả ra 4. Có bao nhiêu virus mới?', '2 viruses enter two cells. Each cell frees 4. How many new viruses?'), q('Mỗi tế bào là một xưởng riêng.', 'Each cell is a workshop of its own.')),
    count('v3', 1, 3, 2, [6, 5, 9], 2, q('1 virus, mỗi tế bào thả ra 3. Sau hai vòng có bao nhiêu virus?', '1 virus; each cell frees 3. How many viruses after two rounds?'), q('Vòng đầu 3, vòng sau mỗi con lại thành 3.', '3 in round one, then each makes 3 more.')),
    count('v4', 3, 6, 1, [9, 18, 36], 1, q('3 virus vào ba tế bào, mỗi tế bào thả ra 6. Có bao nhiêu virus mới?', '3 viruses enter three cells, each freeing 6. How many new viruses?'), q('Ba xưởng, mỗi xưởng 6.', 'Three workshops with 6 each.')),
    count('v5', 1, 4, 2, [8, 16, 12], 1, q('1 virus, mỗi tế bào thả ra 4. Sau hai vòng có bao nhiêu virus?', '1 virus; each cell frees 4. How many viruses after two rounds?'), q('4 nhân 4.', '4 times 4.')),
    count('v6', 1, 2, 4, [16, 8, 6], 0, q('1 virus, mỗi tế bào chỉ thả ra 2. Sau bốn vòng có bao nhiêu virus?', '1 virus; each cell frees just 2. How many viruses after four rounds?'), q('2, 4, 8, rồi 16.', '2, 4, 8, then 16.'))
  ];
  var STOP = [q('Không cho vào tế bào', 'Keep it out of the cell'), q('Không cho làm phụ tùng', 'Stop it making parts'), q('Không cho thoát ra', 'Stop it getting out')];
  function drug(id, step, answer, ask, why) { return { id: id, game: 'stop', step: step, opts: STOP, answer: answer, ask: ask, why: why }; }
  var DRUGS = [
    drug('t1', 'leave', 2, q('Thuốc cúm giữ virus mới dính chặt vào mặt tế bào. Nó chặn ở đâu?', 'A flu medicine keeps new viruses glued to the cell. Where does it block?'), q('Virus đã làm xong mà không đi được.', 'The viruses are made but cannot leave.')),
    drug('t2', 'stick', 0, q('Kháng thể bọc kín các gai trên mặt virus. Nó chặn ở đâu?', 'Antibodies cover the spikes of a virus. Where do they block?'), q('Gai bị bọc thì không bám được vào thụ thể.', 'Covered spikes cannot hold a receptor.')),
    drug('t3', 'enter', 0, q('Thuốc làm vỏ ngoài của virus không hoà vào màng tế bào. Nó chặn ở đâu?', 'A drug stops the virus envelope merging with the membrane. Where does it block?'), q('Bám được rồi mà không chui vào được.', 'It holds on but cannot slip in.')),
    drug('t4', 'copy', 1, q('Thuốc giả làm nucleotide, chen vào làm hỏng RNA virus. Nó chặn ở đâu?', 'A drug poses as a nucleotide and spoils the virus’s RNA. Where does it block?'), q('Bản sao hỏng thì không dùng được.', 'Spoiled copies are useless.')),
    drug('t5', 'build', 1, q('Thuốc khoá enzyme cắt protein vỏ của HIV. Nó chặn ở đâu?', 'A drug locks the enzyme that cuts HIV’s coat protein. Where does it block?'), q('Phụ tùng chưa cắt thì không ráp được.', 'Uncut parts cannot be put together.')),
    drug('t6', 'leave', 2, q('Chất chặn việc nảy chồi: virus đã ráp xong nằm lại dưới màng. Nó chặn ở đâu?', 'A substance blocks budding: finished viruses stay under the membrane. Where does it block?'), q('Hàng xong mà cửa ra bị khoá.', 'The goods are ready but the exit is locked.'))
  ];
  var GAMES = [
    { id: 'burst', task: 'b10vi-t1', name: q('Một thành mấy?', 'One becomes how many?'), rule: q('Mỗi virus chiếm một tế bào. Mỗi vòng, mỗi tế bào thả ra một số virus như nhau.', 'Each virus takes over one cell. In each round every cell frees the same number.'), cases: BURSTS },
    { id: 'stop', task: 'b10vi-t2', name: q('Thuốc chặn ở đâu?', 'Where does the drug block?'), rule: q('Virus phải vào, làm phụ tùng, ráp lại rồi thoát ra. Chặn một chỗ là đủ.', 'A virus must get in, make parts, put them together and leave. One block is enough.'), cases: DRUGS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** Virus with spikes, a coat and a thread of nucleic acid; r = radius of the coat. */
  function virus(x, y, r, c) {
    var s = '', i, a; for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += path('M' + r1(x + r * Math.cos(a)) + ',' + r1(y + r * Math.sin(a)) + ' L' + r1(x + r * 1.45 * Math.cos(a)) + ',' + r1(y + r * 1.45 * Math.sin(a)), '#b91c1c', Math.max(2, r / 5)); }
    return '<g class="virus">' + s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (c || '#fca5a5') + '" stroke="#b91c1c" stroke-width="2.5"/>' + path('M' + r1(x - r * 0.5) + ',' + y + ' q' + r1(r * 0.25) + ',' + r1(-r * 0.6) + ' ' + r1(r * 0.5) + ',0 q' + r1(r * 0.25) + ',' + r1(r * 0.6) + ' ' + r1(r * 0.5) + ',0', '#1d4ed8', Math.max(2, r / 6)) + '</g>';
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, m, cols;
    if (c.game === 'burst') {
      m = done ? n : c.n0; cols = m > 9 ? 6 : m > 4 ? 5 : m;
      s += '<ellipse cx="200" cy="112" rx="184" ry="98" fill="#ecfeff" stroke="#0e7490" stroke-width="4"' + (done ? ' stroke-dasharray="26 14"' : '') + '/>';
      for (i = 0; i < m; i++) s += virus(200 + ((i % cols) - (Math.min(cols, m) - 1) / 2) * 46, 112 + ((i / cols | 0) - (Math.ceil(m / cols) - 1) / 2) * 46, 13);
      return s + (done ? '<g class="found" data-n="' + n + '">' + big(200, 250, String(n), RED, 30) + '</g>' : '');
    }
    s += path('M20,96 H380', '#0e7490', 8) + path('M20,250 H380', '#0e7490', 8) + '<rect x="20" y="100" width="360" height="146" fill="#ecfeff"/>';
    s += virus(76, 48, 17) + KL.svg.arrow(76, 80, 76, 134, INK, 5) + path('M56,170 q10,-22 20,0 q10,22 20,0', '#1d4ed8', 6) + KL.svg.arrow(110, 170, 150, 170, INK, 5);
    s += dot(176, 150, 8, '#fca5a5') + dot(200, 164, 8, '#fca5a5') + dot(176, 184, 8, '#fca5a5') + path('M194,196 q6,-14 12,0 q6,14 12,0', '#1d4ed8', 5) + KL.svg.arrow(230, 170, 268, 170, INK, 5) + virus(306, 170, 17) + KL.svg.arrow(306, 132, 306, 74, INK, 5) + virus(306, 44, 17);
    return s + (done ? '<g class="found" data-n="' + n + '">' + [[76, 104], [190, 170], [306, 100]].map(function (p, k) { return k === n ? path('M' + (p[0] - 28) + ',' + (p[1] - 28) + ' l56,56 M' + (p[0] + 28) + ',' + (p[1] - 28) + ' l-56,56', RED, 11) : ''; }).join('') + '</g>' : '');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-virus-w', '.b10vi .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10vi .wk-seg{flex-wrap:wrap}.b10vi .wk-seg button{min-height:46px;min-width:48px}.b10vi .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10vi'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, BURSTS: BURSTS, DRUGS: DRUGS, burst: burst, virus: virus, ORDER: ORDER, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-virus/cycle-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

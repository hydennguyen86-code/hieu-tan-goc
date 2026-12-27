/* Widget for b10-cell-cycle: (1) DNA molecules through the cycle; (2) what a checkpoint decides.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (pg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** DNA molecules in a body cell: copied chromosomes hold two each. */
  function molecules(n, copied) { return copied ? 2 * n : n; }
  function verdict(breaks, loose) { return breaks > 5 ? 2 : breaks + loose > 0 ? 1 : 0; }
  function found(c) { return c.game === 'dna' ? molecules(c.n, c.copied) : verdict(c.breaks, c.loose); }
  function count(id, n, copied, keys, answer, ask, why) { return { id: id, game: 'dna', n: n, copied: copied, keys: keys, opts: keys.map(function (k) { return q(k + ' phân tử DNA', k + ' DNA molecules'); }), answer: answer, ask: ask, why: why }; }
  var CELLS = [
    count('d1', 4, false, [4, 8, 2], 0, q('Loài có 2n = 4. Tế bào đang ở pha G1, chưa chép DNA. Nhân có bao nhiêu DNA?', 'A species has 2n = 4. The cell is in G1, before copying. How much DNA is in the nucleus?'), q('Mỗi NST lúc này là một phân tử.', 'Each chromosome is one molecule for now.')),
    count('d2', 4, true, [4, 2, 8], 2, q('Vẫn loài ấy, tế bào đã qua pha S và đang ở G2. Bây giờ thì sao?', 'The same species, after S phase, now in G2. How much is there?'), q('Chép xong thì gấp đôi.', 'Copying doubles it.')),
    count('d3', 6, true, [3, 6, 12], 2, q('Loài có 2n = 6. NST kép đang xếp hàng ở kì giữa. Đếm DNA nào.', 'A species has 2n = 6. Its doubled chromosomes are lined up in metaphase. Count the DNA.'), q('6 NST kép, mỗi cái hai sợi.', '6 doubled chromosomes with two strands each.')),
    count('d4', 8, false, [16, 8, 4], 1, q('Ruồi giấm 2n = 8. Tế bào con vừa tách ra. Nó có bao nhiêu?', 'A fruit fly has 2n = 8. A daughter cell has just split off. How much has it?'), q('Hai sợi của mỗi NST kép chia đều cho hai con.', 'The two strands of each go one to each daughter.')),
    count('d5', 8, true, [8, 16, 32], 1, q('Ruồi giấm 2n = 8, tế bào vừa vào kì đầu. Có bao nhiêu?', 'A fruit fly cell, 2n = 8, has just entered prophase. How much is there?'), q('DNA đã chép từ trước đó, ở pha S.', 'The DNA was copied earlier, in S phase.')),
    count('d6', 6, false, [6, 12, 3], 0, q('Loài có 2n = 6. Tế bào đã rời chu kì, nghỉ hẳn ở G0. Có bao nhiêu?', 'A species has 2n = 6. The cell has left the cycle and rests in G0. How much is there?'), q('Nó nghỉ trước khi chép.', 'It went to rest before copying.'))
  ];
  var RULING = [q('Cho đi tiếp', 'Let it go on'), q('Dừng lại để sửa hoặc chờ', 'Stop to mend or wait'), q('Cho tế bào tự huỷ', 'Make the cell destroy itself')];
  function gate(id, breaks, loose, answer, ask, why) { return { id: id, game: 'gate', breaks: breaks, loose: loose, opts: RULING, answer: answer, ask: ask, why: why }; }
  var GATES = [
    gate('e1', 9, 0, 2, q('DNA đứt nát khắp nơi, sửa không nổi. Chốt làm gì?', 'The DNA is in shreds, past mending. What does the checkpoint do?'), q('Mất một tế bào còn hơn giữ một tế bào hỏng.', 'Better to lose one cell than keep a broken one.')),
    gate('e2', 0, 0, 0, q('Tế bào đủ lớn, DNA lành, có tín hiệu cần thêm tế bào. Chốt làm gì?', 'The cell is big enough, its DNA is whole and new cells are wanted. What does the checkpoint do?'), q('Mọi thứ đều ổn.', 'All is well.')),
    gate('e3', 0, 0, 0, q('Kì giữa: mọi NST đã được thoi móc từ hai phía. Chốt làm gì?', 'Metaphase: every chromosome is hooked from both sides. What does the checkpoint do?'), q('Kéo lúc này thì chia đều.', 'Pulling now shares them evenly.')),
    gate('e4', 0, 1, 1, q('Kì giữa: còn một NST chưa được móc. Chốt làm gì?', 'Metaphase: one chromosome is not hooked yet. What does the checkpoint do?'), q('Kéo vội thì một con thừa, một con thiếu.', 'Pull too soon and one daughter gets extra, the other too few.')),
    gate('e5', 2, 0, 1, q('Phơi nắng xong, DNA đứt vài chỗ nhỏ. Chốt làm gì?', 'After sunbathing the DNA has a few small breaks. What does the checkpoint do?'), q('Enzyme sửa được thì sửa rồi mới chép.', 'Enzymes can mend it before it is copied.')),
    gate('e6', 8, 0, 2, q('Sửa mãi vẫn còn rất nhiều chỗ đứt. Chốt làm gì?', 'After many repairs a great many breaks remain. What does the checkpoint do?'), q('Cơ thể có tế bào khác thay thế.', 'The body has others to take its place.'))
  ];
  var GAMES = [
    { id: 'dna', task: 'b10cy-t1', name: q('Đếm DNA', 'Count the DNA'), rule: q('Qua pha S thì DNA gấp đôi. Chia xong thì lại về như cũ.', 'S phase doubles the DNA. Division brings it back.'), cases: CELLS },
    { id: 'gate', task: 'b10cy-t2', name: q('Làm người gác chốt', 'Be the gatekeeper'), rule: q('Ổn thì qua, hỏng ít thì dừng, hỏng quá nặng thì bỏ.', 'Fine: pass. Slight damage: stop. Too much: give up the cell.'), cases: GATES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  /** One chromosome: a single rod, or two joined strands when copied. Each strand has class dna. */
  function chrom(x, y, h, copied, c) {
    var one = function (d) { return '<path class="dna" d="M' + r1(x + d * 7) + ',' + r1(y - h) + ' Q' + r1(x + d) + ',' + y + ' ' + r1(x + d * 7) + ',' + r1(y + h) + '" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>'; };
    return copied ? one(-1) + one(1) + '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + INK + '"/>' : one(0);
  }
  function ladder(x, y, w, breaks) {
    var s = path('M' + x + ',' + y + ' h' + w + ' M' + x + ',' + (y + 34) + ' h' + w, '#2563eb', 7), i, k;
    for (i = 1; i < 16; i++) s += path('M' + r1(x + i * w / 16) + ',' + y + ' v34', '#93c5fd', 4);
    for (k = 0; k < breaks; k++) s += '<rect class="cut" x="' + r1(x + (k + 0.6) * w / breaks - 9) + '" y="' + (k % 2 ? y - 8 : y + 22) + '" width="14" height="20" fill="#f1f5f9"/>';
    return s;
  }
  function light(x, y, on) { return '<rect x="' + (x - 78) + '" y="' + (y - 24) + '" width="156" height="48" rx="24" fill="' + INK + '"/>' + ['#22c55e', '#facc15', '#ef4444'].map(function (c, i) { return '<circle cx="' + (x - 50 + i * 50) + '" cy="' + y + '" r="17" fill="' + (on === i ? c : '#475569') + '"/>'; }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, x;
    if (c.game === 'dna') {
      s += '<ellipse cx="200" cy="112" rx="180" ry="96" fill="#fff7ed" stroke="#c2410c" stroke-width="4"/>';
      for (i = 0; i < c.n; i++) s += chrom(200 + (i - (c.n - 1) / 2) * 38, 112, 26 + 10 * (i >> 1) % 30, c.copied, i % 2 ? '#2563eb' : '#db2777');
      return s + (done ? '<g class="found" data-n="' + n + '">' + big(200, 252, c.copied ? c.n + ' × 2 = ' + n : String(n), RED, 30) + '</g>' : '');
    }
    if (c.id === 'e3' || c.id === 'e4') {
      s += dot(30, 100, 10, ORANGE) + dot(370, 100, 10, ORANGE);
      for (i = 0; i < 4; i++) { x = c.loose && i === 3 ? 262 : 200; s += (c.loose && i === 3 ? '' : path('M30,100 L200,' + (34 + i * 44) + ' M370,100 L200,' + (34 + i * 44), '#fdba74', 3)) + chrom(x, 34 + i * 44, 15, true, i % 2 ? '#2563eb' : '#db2777'); }
    } else s += ladder(40, 84, 320, c.breaks);
    return s + (done ? '<g class="found" data-n="' + n + '">' + light(200, 236, n) + '</g>' : light(200, 236, -1));
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-cell-cycle-w', '.b10cy .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10cy .wk-seg{flex-wrap:wrap}.b10cy .wk-seg button{min-height:46px;min-width:48px}.b10cy .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10cy'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CELLS: CELLS, GATES: GATES, molecules: molecules, chrom: chrom, ladder: ladder, light: light, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-cell-cycle/gate-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

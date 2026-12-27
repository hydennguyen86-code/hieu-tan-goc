/* Widget for b12-gene: (1) start, stop or another amino acid; (2) replication, transcription or translation.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (mm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** codon game: a DNA template triplet is first transcribed; AUG starts, UAA UAG UGA stop, the rest are other amino acids. step game: decided by what is made. */
  var RNA = { A: 'U', T: 'A', G: 'C', C: 'G' };
  function mrna(c) { return c.dna ? c.t.split('').map(function (l) { return RNA[l]; }).join('') : c.t; }
  function codon(c) { var m = mrna(c); return m === 'AUG' ? 0 : ['UAA', 'UAG', 'UGA'].indexOf(m) >= 0 ? 1 : 2; }
  function step(c) { return { rna: 0, protein: 1, dna: 2 }[c.makes]; }
  function found(c) { return c.game === 'codon' ? codon(c) : step(c); }
  var CT = [q('Mở đầu (Met)', 'Start (Met)'), q('Kết thúc', 'Stop'), q('Một amino acid khác', 'Another amino acid')];
  function m(id, dna, t, answer, why) { return { id: id, game: 'codon', dna: dna, t: t, opts: CT, answer: answer, ask: dna ? q('Khuôn DNA 3′-' + t + '-5′. Bộ ba trên mRNA nghĩa là gì?', 'DNA template 3′-' + t + '-5′. What does its mRNA codon mean?') : q('mRNA có bộ ba ' + t + '. Nghĩa là gì?', 'The mRNA has the codon ' + t + '. What does it mean?'), why: why }; }
  var CODONS = [
    m('a1', false, 'AUG', 0, q('Hầu như chuỗi nào cũng bắt đầu từ đây.', 'Nearly every chain starts here.')),
    m('a2', false, 'UUU', 2, q('Đó là phenylalanine, bộ ba đầu tiên người ta giải ra.', 'That is phenylalanine, the first codon ever solved.')),
    m('a3', false, 'GGC', 2, q('Đó là glycine, amino acid nhỏ nhất.', 'That is glycine, the smallest amino acid.')),
    m('a4', false, 'UAA', 1, q('Không có tRNA nào mang amino acid cho bộ ba này.', 'No tRNA brings an amino acid for this codon.')),
    m('a5', true, 'ATT', 1, q('Chép ra mRNA là UAA.', 'Copied into mRNA it is UAA.')),
    m('a6', true, 'TAC', 0, q('Chép ra mRNA là AUG.', 'Copied into mRNA it is AUG.'))
  ];
  var ST = [q('Phiên mã', 'Transcription'), q('Dịch mã', 'Translation'), q('Tái bản DNA', 'DNA replication')];
  function r(id, makes, v, e, answer, why) { return { id: id, game: 'step', makes: makes, opts: ST, answer: answer, ask: q(v + '. Bước nào?', e + '. Which step?'), why: why }; }
  var STEPS = [
    r('b1', 'dna', 'Chép cả bộ gene trước khi tế bào chia đôi', 'All the genes are copied before a cell divides', 2, q('Mỗi tế bào con nhận đủ một bộ.', 'Each new cell gets a full set.')),
    r('b2', 'rna', 'RNA polymerase chạy dọc một gene', 'RNA polymerase runs along a gene', 0, q('Nó chỉ dùng một trong hai sợi làm khuôn.', 'It uses just one of the two strands as the template.')),
    r('b3', 'rna', 'U được ghép với chữ A của khuôn DNA', 'U is paired with an A of the DNA template', 0, q('Có chữ U là đang làm RNA.', 'A letter U means that RNA is being made.')),
    r('b4', 'protein', 'Ribosome đọc từng bộ ba', 'A ribosome reads codon by codon', 1, q('Nhiều ribosome cùng đọc một mRNA.', 'Many ribosomes read one mRNA at once.')),
    r('b5', 'protein', 'tRNA chở amino acid tới', 'tRNA delivers amino acids', 1, q('Một đầu mang amino acid, đầu kia khớp bộ ba.', 'One end holds an amino acid, the other fits the codon.')),
    r('b6', 'dna', 'Cả hai sợi mẹ đều làm khuôn, sản phẩm có chữ T', 'Both parent strands are templates and the product has T', 2, q('Có T là DNA.', 'T means DNA.'))
  ];
  var GAMES = [
    { id: 'codon', task: 'b12ge-t1', name: q('Bộ ba nói gì', 'What the codon says'), rule: q('AUG là mở đầu. UAA, UAG, UGA là kết thúc. Khuôn DNA thì chép ra mRNA trước.', 'AUG is start. UAA, UAG and UGA are stop. With a DNA template, copy it into mRNA first.'), cases: CODONS },
    { id: 'step', task: 'b12ge-t2', name: q('Đang ở bước nào', 'Which step is it'), rule: q('Làm ra DNA: tái bản. Làm ra RNA: phiên mã. Làm ra chuỗi amino acid: dịch mã.', 'Making DNA is replication, making RNA is transcription, making an amino acid chain is translation.'), cases: STEPS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dot(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  function row(y, t, c) { return t.split('').map(function (l, i) { return '<rect x="' + (104 + i * 68) + '" y="' + y + '" width="56" height="56" rx="8" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>' + big(132 + i * 68, y + 40, l, INK, 34); }).join(''); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'codon') {
      s += row(34, c.t, c.dna ? '#bfdbfe' : '#fed7aa');
      if (!done) return s + big(200, 190, '?', RED, 64);
      s += '<g class="found" data-n="' + n + '">';
      if (c.dna) s += row(104, mrna(c), '#fed7aa');
      if (n === 0) s += path('M176,190 V246 L230,218 Z', '#16a34a', 8);
      if (n === 1) s += '<rect x="174" y="192" width="52" height="52" rx="6" fill="#dc2626" stroke="' + INK + '" stroke-width="4"/>';
      if (n === 2) s += dot(200, 218, 24, '#a78bfa');
      return s + '</g>';
    }
    s += path('M50,60 H350 M50,86 H350', '#2563eb', 8);
    if (!done) return s + big(200, 200, '?', RED, 64);
    s += path('M200,104 V146 M188,134 L200,148 L212,134', INK, 5) + '<g class="found" data-n="' + n + '">';
    if (n === 0) s += path('M70,196 H330', '#ea580c', 9);
    if (n === 1) s += dot(100, 196, 20, '#a78bfa') + dot(150, 196, 20, '#fde047') + dot(200, 196, 20, '#86efac') + dot(250, 196, 20, '#a78bfa') + dot(300, 196, 20, '#fca5a5');
    if (n === 2) s += path('M50,176 H350 M50,226 H350', '#2563eb', 8) + path('M50,194 H350 M50,208 H350', '#16a34a', 8);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-gene-w', '.b12ge .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12ge .wk-seg{flex-wrap:wrap}.b12ge .wk-seg button{min-height:46px;min-width:48px}.b12ge .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12ge'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CODONS: CODONS, STEPS: STEPS, codon: codon, step: step, mrna: mrna, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-gene/code-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

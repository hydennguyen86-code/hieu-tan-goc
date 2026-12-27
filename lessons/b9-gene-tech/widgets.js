/* Widget for b9-gene-tech: (1) find the gene piece whose sticky end fits a cut plasmid, (2) predict what grows on a plate.
 * Every guess comes before its result; only the first guess of a case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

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

  var PAIR = { A: 'T', T: 'A', G: 'C', C: 'G' };
  function pairOf(s) { return s.split('').map(function (c) { return PAIR[c]; }).join(''); }

  /* site: row of letters the enzyme cuts after its first letter. options: letters hanging from three gene pieces. */
  function endCase(id, site, options, answer) {
    var hang = site.slice(1, 5);
    return { id: id, site: site, hang: pairOf(hang), options: options, answer: answer,
      why: q('Đầu thò ra của plasmid là ' + pairOf(hang) + ', chỉ ' + hang + ' ghép đủ bốn cặp. Enzyme này cắt ở ' + site + ', nên DNA nào nó cắt cũng thò ra ' + hang + '.',
        'The plasmid end is ' + pairOf(hang) + '; only ' + hang + ' makes all four pairs. This enzyme cuts at ' + site + ', so any DNA it cuts has the end ' + hang + '.') };
  }
  var ENDS = [
    endCase('e1', 'GAATTC', ['AATT', 'TTAA', 'GATC'], 0),
    endCase('e2', 'GGATCC', ['CTAG', 'AGCT', 'GATC'], 2),
    endCase('e3', 'AAGCTT', ['TCGA', 'CATG', 'AGCT'], 2),
    endCase('e4', 'TCTAGA', ['GATC', 'CTAG', 'AATT'], 1),
    endCase('e5', 'CCATGG', ['TCGA', 'CATG', 'GTAC'], 1),
    endCase('e6', 'CTCGAG', ['TCGA', 'AGCT', 'CTAG'], 0)
  ];

  var GROW = { none: q('Không mọc gì', 'Nothing grows'), few: q('Mọc vài khuẩn lạc', 'A few colonies grow'), full: q('Mọc kín cả đĩa', 'The whole plate is covered') };
  /* mix: plasmid state in the tube (no / with resistance gene / without it / all cells already have it); anti: antibiotic on the plate */
  function grows(mix, anti) { return !anti || mix === 'all' ? 'full' : mix === 'res' ? 'few' : 'none'; }
  function plateCase(id, mix, anti, options, say, why) { return { id: id, mix: mix, anti: anti, options: options, answer: options.indexOf(grows(mix, anti)), say: say, why: why }; }
  var PLATES = [
    plateCase('p1', 'no', true, ['few', 'none', 'full'],
      q('Hàng triệu vi khuẩn không trộn với plasmid nào. Trải chúng lên đĩa có kháng sinh.', 'Millions of bacteria were not mixed with any plasmid. They are spread on a plate with antibiotic.'),
      q('Không con nào có gene kháng nên kháng sinh diệt hết.', 'None has the resistance gene, so the antibiotic kills them all.')),
    plateCase('p2', 'res', true, ['few', 'full', 'none'],
      q('Trộn hàng triệu vi khuẩn với plasmid có gene kháng kháng sinh. Trải lên đĩa có kháng sinh đó.', 'Millions of bacteria are mixed with plasmids that carry the resistance gene, then spread on a plate with that antibiotic.'),
      q('Rất ít con nhận plasmid. Chỉ chúng sống, mỗi con thành một khuẩn lạc.', 'Very few take the plasmid. Only they live, each making one colony.')),
    plateCase('p3', 'res', false, ['full', 'few', 'none'],
      q('Vẫn trộn vi khuẩn với plasmid có gene kháng, nhưng trải lên đĩa không có kháng sinh.', 'Bacteria are again mixed with plasmids that carry the resistance gene, but the plate has no antibiotic.'),
      q('Con có plasmid, con không có đều sống. Nhìn đĩa này không biết con nào đã nhận.', 'With or without a plasmid, all live. This plate cannot tell which ones took it.')),
    plateCase('p4', 'plain', true, ['few', 'full', 'none'],
      q('Trộn vi khuẩn với plasmid, nhưng plasmid này không có gene kháng. Trải lên đĩa có kháng sinh.', 'Bacteria are mixed with plasmids, but these plasmids have no resistance gene. The plate has antibiotic.'),
      q('Nhận plasmid này cũng không chống được kháng sinh.', 'Taking this plasmid gives no protection from the antibiotic.')),
    plateCase('p5', 'all', true, ['none', 'few', 'full'],
      q('Lấy một khuẩn lạc đã sống được trên đĩa kháng sinh, nuôi thành hàng triệu con rồi trải lên đĩa kháng sinh mới.', 'One colony that lived on the antibiotic is grown into millions of cells, then spread on a new plate with antibiotic.'),
      q('Khi chia đôi, vi khuẩn chép cả plasmid cho con cháu, nên gần như con nào cũng chống được.', 'When bacteria divide they copy the plasmid too, so nearly every one is protected.')),
    plateCase('p6', 'no', false, ['none', 'full', 'few'],
      q('Hàng triệu vi khuẩn không trộn plasmid, trải lên đĩa không có kháng sinh.', 'Millions of bacteria without any plasmid are spread on a plate with no antibiotic.'),
      q('Đĩa có đủ thức ăn, không có gì cản nên chúng mọc khắp nơi.', 'There is food and nothing stops them, so they grow everywhere.'))
  ];
  var GAMES = [
    { id: 'ends', task: 'b9gt-t1', name: q('Ghép đầu lẻ', 'Match the ends'), cases: ENDS },
    { id: 'plates', task: 'b9gt-t2', name: q('Đĩa nào mọc', 'What grows'), cases: PLATES }
  ];
  var NEED = 4, H = 236;

  var INK = '#0f172a', RED = '#b91c1c', LINE = '#334155', BLUE = '#1d4ed8', ORANGE = '#f97316';
  function text(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 22, weight: 700, fill: fill || INK }); }
  function lab(x, y, vi, en, fill) { return KL.svg.t(x, y, vi, en, { size: 22, weight: 700, fill: fill || INK }); }
  function cell(x, y, c, fill, cls) { return '<rect class="' + cls + '" data-b="' + c + '" x="' + x + '" y="' + y + '" width="36" height="34" fill="' + fill + '" stroke="' + LINE + '" stroke-width="2"/>' + text(x + 18, y + 25, c); }
  /** Cut plasmid (blue) on the left; before the guess the place of the gene piece is empty, then the chosen piece (orange) stands there. */
  function drawEnds(c, pick) {
    var x0 = 92, top = 66, low = 122, s = '<path d="M14,' + (top + 17) + ' H' + x0 + ' M14,' + (low + 17) + ' H' + x0 + '" stroke="' + BLUE + '" stroke-width="9"/>' + cell(x0, top, c.site[0], '#dbeafe', 'own') + cell(x0, low, PAIR[c.site[0]], '#dbeafe', 'own');
    c.hang.split('').forEach(function (b, i) { s += cell(x0 + 36 * (i + 1), low, b, '#dbeafe', 'hang'); });
    s += text(84, 40, 'PLASMID', BLUE);
    if (pick === null) return s + '<rect class="blank" x="' + (x0 + 40) + '" y="' + (top - 8) + '" width="140" height="42" rx="8" fill="none" stroke="#64748b" stroke-width="2.5" stroke-dasharray="7 5"/>';
    var g = c.options[pick], ok = pick === c.answer;
    g.split('').forEach(function (b, i) {
      var x = x0 + 36 * (i + 1), fit = PAIR[b] === c.hang[i];
      s += cell(x, top, b, '#fed7aa', 'piece') + (fit ? '<path class="fit" d="M' + (x + 18) + ',' + (top + 36) + ' v18" stroke="#15803d" stroke-width="5"/>' : '<path class="miss" d="M' + (x + 11) + ',' + (top + 38) + ' l14,14 M' + (x + 25) + ',' + (top + 38) + ' l-14,14" stroke="' + RED + '" stroke-width="4"/>');
    });
    s += '<path d="M' + (x0 + 180) + ',' + (top + 17) + ' H386" stroke="' + ORANGE + '" stroke-width="9"/>' + text(320, 40, 'GENE', '#c2410c');
    return s + (ok ? lab(200, 192, 'khớp cả bốn cặp', 'all four pairs fit', '#166534') : lab(200, 192, 'chưa khớp', 'does not fit', RED));
  }
  function ring(cx, cy, res) { return '<circle cx="' + cx + '" cy="' + cy + '" r="8" fill="none" stroke="' + BLUE + '" stroke-width="4"/>' + (res ? '<path d="' + KL.svg.arcPath(cx, cy, 8, 210, 330) + '" fill="none" stroke="#22c55e" stroke-width="4"/>' : ''); }
  function bug(cx, cy, r) { return '<rect x="' + (cx - 23) + '" y="' + (cy - 13) + '" width="46" height="26" rx="13" fill="#fef9c3" stroke="#a16207" stroke-width="2.5"/>' + (r ? ring(cx, cy, r === 'green') : ''); }
  var FEW = [[-34, -22], [20, -38], [2, 4], [40, 14], [-20, 36], [22, 44]];
  function drawPlate(c, open) {
    var s = '', cx = 284, cy = 94, i;
    for (i = 0; i < 8; i++) s += bug(42 + 60 * (i % 2), 34 + 40 * Math.floor(i / 2), c.mix === 'all' ? 'green' : '');
    if (c.mix === 'res' || c.mix === 'plain') [[72, 54], [72, 94], [72, 134], [142, 74], [142, 114]].forEach(function (p) { s += ring(p[0], p[1], c.mix === 'res'); });
    s += KL.svg.arrow(158, 94, 190, 94) + '<circle cx="' + cx + '" cy="' + cy + '" r="82" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="3"/><circle class="plate" data-anti="' + (c.anti ? 1 : 0) + '" cx="' + cx + '" cy="' + cy + '" r="74" fill="' + (c.anti ? '#fecdd3' : '#fef3c7') + '" stroke="' + (c.anti ? '#be123c' : '#d97706') + '" stroke-width="2"/>';
    s += c.anti ? lab(279, 204, 'có kháng sinh', 'with antibiotic', '#be123c') : lab(279, 204, 'không kháng sinh', 'no antibiotic', '#92400e');
    if (!open) return s + '<circle class="blank" cx="' + cx + '" cy="' + cy + '" r="24" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.5"/>' + text(cx, cy + 8, '?');
    var g = grows(c.mix, c.anti);
    if (g === 'few') FEW.forEach(function (p) { s += '<circle class="colony" cx="' + (cx + p[0]) + '" cy="' + (cy + p[1]) + '" r="7" fill="#fef08a" stroke="#a16207" stroke-width="2"/>'; });
    if (g === 'full') {
      s += '<circle class="lawn" cx="' + cx + '" cy="' + cy + '" r="72" fill="#fde047"/>';
      for (var a = -5; a <= 5; a++) for (var b = -5; b <= 5; b++) if (Math.hypot(a, b) <= 5) s += '<circle cx="' + (cx + 13 * a) + '" cy="' + (cy + 13 * b) + '" r="6" fill="#fef08a" stroke="#a16207" stroke-width="1.5"/>';
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một ca mới rồi hãy quay lại ca này.', ' Get a new case right, then come back to this one.');
  var REOPEN = q(' Các ca còn lại đã mở lại, con bấm vào một ca để thử tiếp.', ' The remaining cases are open again. Press one to go on.');
  var FREED = q(' Ca đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }
  var ASK = q('Enzyme đã cắt plasmid, một mạch thò ra bốn chữ. Đoạn gene nào có đầu lẻ khớp với bốn chữ ấy? Đọc từ trái sang phải.', 'The enzyme has cut the plasmid; one strand hangs out by four letters. Which gene piece has an end that fits those letters? Read from left to right.');

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b9-gene-w', '.b9gt .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b9gt .wk-seg{flex-wrap:wrap}.b9gt .wk-seg button{min-height:46px;min-width:48px}.b9gt .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b9gt'), redraw = [];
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
    var pic = KL.svg.create(400, H, { alt: q('Ca đang làm: plasmid đã cắt và chỗ chờ đoạn gene, hoặc vi khuẩn và đĩa nuôi; đoán xong mới hiện kết quả', 'The current case: a cut plasmid with a place for the gene, or bacteria and a plate; the result shows after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Ca số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, c = GAMES[g].cases[i];
      st.at[g] = i;
      st.shown[g] = book[g].ok[c.id] || book[g].lock[c.id] ? { id: c.id, old: true, pick: book[g].ok[c.id] ? c.answer : null } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var o = now().options[i], s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: GROW[o] || q(o, o) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a case first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function draw() {
      var c = now(), s = st.shown[st.game];
      pic.innerHTML = '<rect width="400" height="' + H + '" rx="16" fill="#f8fafc"/>' + (st.game === 0 ? drawEnds(c, s && s.pick !== null ? s.pick : null) : drawPlate(c, !!s));
    }
    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' ca cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Ca này đã hiện kết quả. Con chọn một ca khác nhé.', 'This one already shows its result. Pick another case.');
      if (s.old) return book[g].ok[s.id] ? join(q('Ca này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(st.game === 0 ? ASK : now().say));
      draw();
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, pairOf: pairOf, grows: grows, ENDS: ENDS, PLATES: PLATES, GAMES: GAMES, GROW: GROW, NEED: NEED };
  KL.registerWidget('b9-gene-tech/gene-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

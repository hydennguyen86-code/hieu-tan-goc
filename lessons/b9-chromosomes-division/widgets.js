/* Widget for b9-chromosomes-division: two guessing games (mitosis, meiosis). The pupil sees the mother cell and picks the
 * right picture out of three. Only the first guess of a question counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function q(vi, en) { return { vi: vi, en: en }; }

  var SPECIES = [
    { id: 'fruit-fly', vi: 'Ruồi giấm', en: 'Fruit fly', twoN: 8 },
    { id: 'pea', vi: 'Đậu hà lan', en: 'Pea', twoN: 14 },
    { id: 'cabbage', vi: 'Bắp cải', en: 'Cabbage', twoN: 18 },
    { id: 'corn', vi: 'Ngô', en: 'Corn', twoN: 20 },
    { id: 'rice', vi: 'Lúa nước', en: 'Rice', twoN: 24 },
    { id: 'tomato', vi: 'Cà chua', en: 'Tomato', twoN: 24 },
    { id: 'human', vi: 'Người', en: 'Human', twoN: 46 },
    { id: 'chimp', vi: 'Tinh tinh', en: 'Chimpanzee', twoN: 48 },
    { id: 'chicken', vi: 'Gà', en: 'Chicken', twoN: 78 }
  ];
  function divide(kind, twoN) {
    var meiosis = kind === 'meiosis', n2 = Math.floor(Number(twoN));
    if (!isFinite(n2) || n2 < 2) n2 = 8;
    if (n2 % 2 !== 0) n2 = n2 + 1;
    return { kind: meiosis ? 'meiosis' : 'mitosis', parentChromosomes: n2, daughterCells: meiosis ? 4 : 2, chromosomesPerCell: meiosis ? n2 / 2 : n2, ploidy: meiosis ? 'n' : '2n', divisions: meiosis ? 2 : 1 };
  }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, they all open again, and right ones stay right. */
  function marks(ids) {
    var ok = {}, lock = {};
    function empty(o) { Object.keys(o).forEach(function (k) { delete o[k]; }); }
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) { ok[id] = true; out.freed = Object.keys(lock).length > 0; empty(lock); }
        else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) { out.reopened = true; empty(lock); }
        }
        return out;
      }
    };
  }

  /* Chromosomes: token = size (L, M, S) + parent (1 mother, 2 father) + x when it has two sister chromatids.
   * One path.ct for each chromatid, one circle.cen for each centromere, so every drawing can be counted. */
  var LEN = { L: 36, M: 25, S: 15 }, RED = '#dc2626', BLUE = '#1d4ed8';
  function chr(tok, x, y) {
    var h = LEN[tok[0]] / 2, dad = tok[1] === '2', two = tok[2] === 'x', c = dad ? BLUE : RED;
    var d = two ? ['M-8,' + -h + ' Q3,0 -8,' + h, 'M8,' + -h + ' Q-3,0 8,' + h] : ['M0,' + -h + ' V' + h];
    return '<g class="chr" data-c="' + tok + '" transform="translate(' + x + ' ' + y + ')">' + d.map(function (p) {
      return '<path class="ct" d="' + p + '" fill="none" stroke="' + c + '" stroke-width="7" stroke-linecap="round"/>' + (dad ? '<path class="band" d="' + p + '" fill="none" stroke="#ffffff" stroke-width="3" stroke-dasharray="3 4"/>' : '');
    }).join('') + '<circle class="cen" cx="0" cy="0" r="3.5" fill="#0f172a"/></g>';
  }
  function list(s) { return s.split(' ').filter(Boolean); }
  function row(toks, cx, y, gap) {
    return toks.map(function (t, i) { return chr(t, cx + (i - (toks.length - 1) / 2) * gap, y); }).join('');
  }
  /** What lies in a 120 x 124 cell. "a|b" = two groups on their way to the two ends. */
  function inside(s) {
    var g = s.split('|');
    if (g.length === 2) return row(list(g[0]), 60, 33, /x/.test(s) ? 28 : 17) + row(list(g[1]), 60, 91, /x/.test(s) ? 28 : 17);
    var t = list(s), per = t.length === 4 || t.length === 6 ? 2 : t.length > 6 ? 4 : t.length, rows = [], all = -6;
    while (t.length) rows.push(t.splice(0, per));
    var hs = rows.map(function (r) { var h = Math.max.apply(null, r.map(function (k) { return LEN[k[0]]; })) + 7; all += h + 6; return h; }), y = 62 - all / 2;
    return rows.map(function (r, i) { var out = row(r, 60, y + hs[i] / 2, per === 4 ? 22 : 32); y += hs[i] + 6; return out; }).join('');
  }
  function cell(x, y, k, s, line, wide, zoom) {
    return '<g class="cell" data-s="' + s + '" transform="translate(' + x + ' ' + y + ') scale(' + k + ')"><rect x="0" y="0" width="120" height="124" rx="34" fill="#fefce8" stroke="' + (line || '#a16207') + '" stroke-width="' + (wide || 3) + '"/>' + (zoom ? '<g transform="translate(' + 60 * (1 - zoom) + ' ' + 62 * (1 - zoom) + ') scale(' + zoom + ')">' + inside(s) + '</g>' : inside(s)) + '</g>';
  }

  var ASK = {
    copy: q('Tế bào sắp chia nên chép lại mọi NST. Ngay sau khi chép, tế bào giống hình nào?', 'The cell is about to divide, so it copies every chromosome. Which picture shows it right after copying?'),
    ana: q('NST đã chép xong. Tế bào đang nguyên phân, hai nhóm NST rời nhau. Hình nào đúng?', 'The chromosomes are copied. In mitosis two groups now move apart. Which picture is right?'),
    end: q('Tế bào này nguyên phân xong. Mỗi tế bào con giống hình nào?', 'This cell finishes mitosis. Which picture shows each daughter cell?'),
    ana1: q('NST đã chép xong. Ở lần chia thứ nhất của giảm phân, hai nhóm NST rời nhau. Hình nào đúng?', 'The chromosomes are copied. In the first division of meiosis two groups move apart. Which picture is right?'),
    one: q('Tế bào này vừa qua lần chia thứ nhất của giảm phân. Một tế bào con có thể giống hình nào?', 'This cell has just gone through the first division of meiosis. Which picture could be one daughter cell?'),
    all: q('Tế bào này qua đủ hai lần chia của giảm phân. Một tế bào con cuối cùng có thể giống hình nào?', 'This cell goes through both divisions of meiosis. Which picture could be one final daughter cell?')
  };
  var MITOSIS = [
    { id: 'm1', ask: 'copy', from: 'L1 L2 S1 S2', options: ['L1 L1 L2 L2 S1 S1 S2 S2', 'L1x L2x S1x S2x', 'L1x L2x S1 S2'], answer: 1,
      why: q('NST nào cũng được chép, và hai bản vẫn dính nhau ở tâm động.', 'Every chromosome is copied, and the two copies stay joined at the centromere.') },
    { id: 'm2', ask: 'end', from: 'L1 L2 M1 M2', options: ['L1 M2', 'L1 L2 M1 M2', 'L1 L1 M2 M2'], answer: 1,
      why: q('Tế bào con nhận một bản của từng NST, nên có đủ cả chiếc từ mẹ lẫn chiếc từ bố.', 'A daughter cell gets one copy of each chromosome, so it has both the mother’s and the father’s.') },
    { id: 'm3', ask: 'ana', from: 'L1x L2x S1x S2x', options: ['L1 L2 S1 S2|L1 L2 S1 S2', 'L1x S1x|L2x S2x', 'L1 L1 S1 S1|L2 L2 S2 S2'], answer: 0,
      why: q('Hai bản của cùng một NST tách nhau, mỗi bản về một phía. Hai phía giống hệt nhau.', 'The two copies of each chromosome split, one to each side. The two sides are the same.') },
    { id: 'm4', ask: 'copy', from: 'M1 M2', options: ['M1x M2x', 'M1 M1 M2 M2', 'M1x M2'], answer: 0,
      why: q('Cả hai chiếc đều được chép. Hai bản mới chưa rời nhau.', 'Both chromosomes are copied. The copies have not come apart yet.') },
    { id: 'm5', ask: 'ana', from: 'L1x L2x', options: ['L1x|L2x', 'L1 L1|L2 L2', 'L1 L2|L1 L2'], answer: 2,
      why: q('Chiếc đỏ tách làm hai, chiếc xanh cũng tách làm hai. Phía nào cũng có một đỏ, một xanh.', 'The red one splits in two and so does the blue one. Each side has one red and one blue.') },
    { id: 'm6', ask: 'end', from: 'L1 L2 M1 M2 S1 S2', options: ['L1 M2 S1', 'L1 L1 M2 M2 S1 S1', 'L1 L2 M1 M2 S1 S2'], answer: 2,
      why: q('Đủ số NST chưa chắc đã đúng, còn phải đủ cả đỏ lẫn xanh ở từng cỡ như tế bào mẹ.', 'The right number is not enough: each size needs its red and its blue one, as in the mother cell.') }
  ];
  var MEIOSIS = [
    { id: 'g1', ask: 'ana1', from: 'L1x L2x S1x S2x', options: ['L1 L2 S1 S2|L1 L2 S1 S2', 'L1x S2x|L2x S1x', 'L1x L2x|S1x S2x'], answer: 1,
      why: q('Lần này hai chiếc cùng cỡ rời nhau. Hai bản của mỗi chiếc vẫn dính nhau.', 'This time the two chromosomes of the same size part. The two copies of each stay joined.') },
    { id: 'g2', ask: 'one', from: 'L1x L2x M1x M2x', options: ['L2x M1x', 'L1 M1', 'L1x L2x'], answer: 0,
      why: q('Tế bào con có một chiếc của mỗi cặp, và chiếc nào cũng còn hai chromatid.', 'The daughter cell has one of each pair, and each one still has two chromatids.') },
    { id: 'g3', ask: 'all', from: 'L1x L2x S1x S2x', options: ['L2 S2', 'L1x S1x', 'S1 S2'], answer: 0,
      why: q('Có một chiếc của mỗi cặp, và hai chromatid đã tách nhau ở lần chia thứ hai.', 'There is one of each pair, and the chromatids came apart in the second division.') },
    { id: 'g4', ask: 'ana1', from: 'L1x L2x', options: ['L1 L2|L1 L2', 'L1x L2x|', 'L1x|L2x'], answer: 2,
      why: q('Mỗi chiếc của cặp về một phía, không chiếc nào tách đôi.', 'Each one of the pair goes to its own side, and neither splits.') },
    { id: 'g5', ask: 'all', from: 'L1x L2x M1x M2x S1x S2x', options: ['L1 L2 M1 M2 S1 S2', 'L1 M1 M2', 'L1 M2 S2'], answer: 2,
      why: q('Cỡ nào cũng còn đúng một chiếc. Chiếc đó đỏ hay xanh thì tuỳ lần chia.', 'Exactly one of each size is left. Red or blue depends on how they parted.') },
    { id: 'g6', ask: 'one', from: 'L1x L2x M1x M2x S1x S2x', options: ['L2 M1 S2', 'L1x M1x S2x', 'L1x L2x S1x'], answer: 1,
      why: q('Mỗi cặp chỉ gửi một chiếc sang tế bào này, chiếc đó chưa tách đôi.', 'Each pair sends just one chromosome to this cell, and it has not split yet.') }
  ];
  var GAMES = [
    { id: 'mitosis', task: 'b9cd-t1', name: q('Nguyên phân', 'Mitosis'), cases: MITOSIS },
    { id: 'meiosis', task: 'b9cd-t2', name: q('Giảm phân', 'Meiosis'), cases: MEIOSIS }
  ];
  var NEED = 4;

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new question right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining questions are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b9-divide-w', '.b9cd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b9cd .wk-seg{flex-wrap:wrap}.b9cd .wk-seg button{min-height:46px;min-width:48px}.b9cd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: the result on screen, or null while the question is open
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b9cd'), redraw = [];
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
    var pic = KL.svg.create(400, 320, { alt: q('Trên là tế bào mẹ, dưới là ba hình A, B, C để chọn', 'The mother cell on top; three pictures A, B, C to choose from below') });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Question'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(ask);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game], n = 'ABC'[i];
      return { pressed: !!s && s.pick === i, label: q('Hình ' + n, 'Picture ' + n) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose another question first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function draw() {
      var c = now(), s = st.shown[st.game], X = [8, 140, 272];
      pic.innerHTML = '<rect width="400" height="320" rx="16" fill="#f8fafc"/>' + cell(140, 8, 1, c.from) + KL.svg.arrow(200, 137, 200, 154, '#475569', 4) + c.options.map(function (o, i) {
        var good = s && i === c.answer, bad = s && s.pick === i && !good;
        return cell(X[i], 160, 1, o, good ? '#15803d' : bad ? '#b91c1c' : '#a16207', good || bad ? 6 : 3) + KL.svg.t(X[i] + 60, 309, 'ABC'[i], 'ABC'[i], { size: 23, weight: 700, fill: '#0f172a' }) +
          (good ? '<path class="good" d="M' + (X[i] + 80) + ',300 l6,7 l12,-14" fill="none" stroke="#15803d" stroke-width="4"/>' : bad ? '<path class="bad" d="M' + (X[i] + 82) + ',294 l12,12 m0,-12 l-12,12" fill="none" stroke="#b91c1c" stroke-width="4"/>' : '');
      }).join('');
    }
    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Con đoán đi. Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Make your guess. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con bấm vào một số ở hàng Câu số để làm tiếp.', 'This one already shows its result. Press a number in the Question row to go on.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng, hình ' + 'ABC'[c.answer] + ' mới đúng. ', 'Not yet, it is picture ' + 'ABC'[c.answer] + '. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(ask).appendChild(bi(ASK[now().ask]));
      draw();
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { divide: divide, species: SPECIES, marks: marks, GAMES: GAMES, NEED: NEED, LEN: LEN };
  KL.registerWidget('b9-chromosomes-division/cell-divider', mount);
})(typeof window !== 'undefined' ? window : globalThis);

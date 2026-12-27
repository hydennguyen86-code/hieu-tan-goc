/* Widget for b12-population: (1) share of allele a in ten plants; (2) whether alleles or pairs change over generations.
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
  /** pool game: ten plants carry 20 copies; share of the a copies. change game: selection or tiny numbers shift the alleles; selfing just removes mixed pairs; otherwise nothing. */
  function share(c) { return (c.het + 2 * c.rec) / (2 * (c.dom + c.het + c.rec)) * 100; }
  function change(c) { return c.shift ? 2 : c.selfing ? 1 : 0; }
  function found(c) { return c.game === 'pool' ? { 20: 0, 30: 1, 50: 2 }[share(c)] : change(c); }
  var ST = [q('20%', '20%'), q('30%', '30%'), q('50%', '50%')];
  function m(id, dom, het, rec, answer, v, e) { return { id: id, game: 'pool', dom: dom, het: het, rec: rec, opts: ST, answer: answer, ask: q('Mười cây: ' + dom + ' cây AA, ' + het + ' cây Aa, ' + rec + ' cây aa. Allele a chiếm bao nhiêu?', 'Ten plants: ' + dom + ' AA, ' + het + ' Aa, ' + rec + ' aa. What share is allele a?'), why: q(v, e) }; }
  var POOLS = [
    m('a1', 7, 2, 1, 0, '2 + 2 = 4 bản a trong 20 bản.', '2 + 2 = 4 copies of a out of 20.'),
    m('a2', 4, 2, 4, 2, '2 + 8 = 10 bản a trong 20 bản.', '2 + 8 = 10 copies of a out of 20.'),
    m('a3', 2, 6, 2, 2, '6 + 4 = 10 bản a trong 20 bản.', '6 + 4 = 10 copies of a out of 20.'),
    m('a4', 5, 4, 1, 1, '4 + 2 = 6 bản a trong 20 bản.', '4 + 2 = 6 copies of a out of 20.'),
    m('a5', 4, 6, 0, 1, 'Không cây nào aa mà vẫn có 6 bản a.', 'No aa plant, yet there are 6 copies of a.'),
    m('a6', 6, 4, 0, 0, '4 bản a đều nằm ẩn.', 'All 4 copies of a are hidden.')
  ];
  var CT = [q('Không gì đổi', 'Nothing changes'), q('Allele như cũ, cặp Aa ít đi', 'Same alleles, fewer Aa'), q('Tỉ lệ allele đổi', 'Allele shares shift')];
  function r(id, shift, selfing, v, e, answer, why) { return { id: id, game: 'change', shift: shift, selfing: selfing, opts: CT, answer: answer, ask: q(v + '. Qua nhiều đời thì sao?', e + '. What happens over generations?'), why: why }; }
  var CHANGES = [
    r('b1', true, false, 'Ruộng phun thuốc, chỉ sâu kháng thuốc còn sống', 'A sprayed field where just resistant caterpillars survive', 2, q('Allele kháng thuốc tăng lên.', 'The resistance allele grows.')),
    r('b2', false, false, 'Đàn cá rất đông, kết đôi tự do, không con nào có lợi hơn', 'A huge shoal, pairing freely, none better off', 0, q('Xáo mãi mà vốn gene vẫn vậy.', 'Shuffling leaves the gene pool as it was.')),
    r('b3', false, false, 'Ruộng ngô rất lớn, gió thổi phấn đi khắp, không ai chọn lọc', 'A vast maize field, wind spreads pollen, nobody selects', 0, q('Phấn của mọi cây trộn đều.', 'Pollen from all plants is mixed.')),
    r('b4', false, true, 'Ruộng đậu lớn, hoa nào cũng tự thụ phấn', 'A large pea field where each flower pollinates itself', 1, q('Mỗi đời, số cây Aa giảm một nửa.', 'Each generation halves the Aa plants.')),
    r('b5', false, true, 'Nhiều dòng ngô, dòng nào cũng bị buộc tự thụ phấn', 'Many maize lines, each made to pollinate itself', 1, q('Dần dần chỉ còn AA và aa.', 'Little by little just AA and aa remain.')),
    r('b6', true, false, 'Bão qua, trên đảo chỉ còn năm con thằn lằn', 'After a storm just five lizards are left on an island', 2, q('Năm con không đại diện cho cả đàn cũ.', 'Five cannot stand for the whole old group.'))
  ];
  var GAMES = [
    { id: 'pool', task: 'b12po-t1', name: q('Đếm allele', 'Count alleles'), rule: q('Mỗi cây có hai bản, mười cây có hai mươi bản. Đếm số bản a rồi chia.', 'Each plant has two copies, so ten plants have twenty. Count copies of a and divide.'), cases: POOLS },
    { id: 'change', task: 'b12po-t2', name: q('Có đổi không', 'Does it change'), rule: q('Có gì chọn lọc hay số con quá ít không? Có tự thụ phấn không?', 'Is something selecting, or are there very few? Do they pollinate themselves?'), cases: CHANGES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function bead(x, y, r, a) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (a ? '#fb923c' : '#60a5fa') + '" stroke="' + INK + '" stroke-width="2.5"/>'; }
  function bar(y, k) { return '<rect x="50" y="' + y + '" width="300" height="34" fill="#60a5fa" stroke="' + INK + '" stroke-width="3"/><rect x="50" y="' + y + '" width="' + 300 * k + '" height="34" fill="#fb923c" stroke="' + INK + '" stroke-width="3"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, x, y, k;
    if (c.game === 'pool') {
      for (i = 0; i < 10; i += 1) { x = 56 + (i % 5) * 72; y = 48 + Math.floor(i / 5) * 60; s += bead(x - 11, y, 11, i >= c.dom + c.het) + bead(x + 13, y, 11, i >= c.dom); }
      if (!done) return s + big(200, 226, '?', RED, 56);
      return s + '<g class="found" data-n="' + n + '">' + bar(192, share(c) / 100) + '</g>';
    }
    k = [0, 1, 1, 0, 1, 0];
    for (i = 0; i < 6; i += 1) s += bead(48 + i * 58, 60, 12, 0) + bead(73 + i * 58, 60, 12, k[i]);
    if (!done) return s + big(200, 200, '?', RED, 64);
    s += path('M200,92 V132 M186,118 L200,132 L214,118', INK, 6) + '<g class="found" data-n="' + n + '">';
    k = [[[0, 1], [0, 0], [0, 1], [0, 0], [0, 1], [0, 0]], [[0, 0], [0, 0], [1, 1], [0, 0], [0, 1], [0, 0]], [[1, 1], [0, 1], [1, 1], [0, 1], [1, 1], [0, 1]]][n];
    for (i = 0; i < 6; i += 1) s += bead(48 + i * 58, 188, 12, k[i][0]) + bead(73 + i * 58, 188, 12, k[i][1]);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b12-population-w', '.b12po .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b12po .wk-seg{flex-wrap:wrap}.b12po .wk-seg button{min-height:46px;min-width:48px}.b12po .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b12po'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, POOLS: POOLS, CHANGES: CHANGES, share: share, change: change, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b12-population/pool-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

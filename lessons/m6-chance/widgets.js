/* m6-chance widgets (Toán 6 tập hai, Chương IX Bài 42–43, Kết nối tri thức).
 * "coin-lab": a random coin. The model takes a seed (no Math.random); the view seeds it from the clock, so every visit is different.
 * Tab 1: say how many heads you expect, toss 10 times, then work out k / n from the coins on screen.
 * Tab 2: say how the ratios of the 100-toss group will lie, toss, then find that group among four rows of dots.
 * - A prediction can only be made BEFORE the coins of its round fall; tossing is closed until it is made.
 * - Only the first answer of a round counts, every round is new, and a task needs two right rounds in a row.
 *   The right button moves at random, and never to the place where a steady rhythm of presses would go next.
 * - Every sentence is worked out from the tosses, so it stays true for all outcomes (0 heads and 10 heads included).
 * Pure model: KL.widgets['m6-chance/coin-lab'].model (no DOM).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var NEED = 2, FRIENDS = 6, ROWS = ['A', 'B', 'C', 'D'];
  var INK = '#1e293b', LINE = '#64748b', GRID = '#cbd5e1', BLUE = '#1d4ed8', RUST = '#c2410c', GREEN = '#15803d';

  /** Deterministic Park–Miller generator: numbers from 0 up to 1. */
  function createRng(seed) {
    var s = Math.floor(Number(seed) || 1) % 2147483647;
    if (s <= 0) s += 2147483646;
    return function next() { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  /** Experimental probability k / n (0 when nothing was tried). */
  function experimentalP(hits, n) {
    if (!n || n <= 0) return 0;
    return Math.max(0, Math.min(n, Number(hits) || 0)) / n;
  }
  function tossWith(rng, n) {
    var out = [], heads = 0;
    for (var i = 0; i < n; i++) { var h = rng() < 0.5; if (h) heads++; out.push(h ? 'S' : 'N'); }
    return { n: n, heads: heads, tails: n - heads, pHeads: experimentalP(heads, n), pTails: experimentalP(n - heads, n), outcomes: out };
  }
  function tossCoins(n, seed) { return tossWith(createRng(seed === undefined ? 20261217 : seed), Math.max(0, Math.floor(Number(n) || 0))); }
  /** The ratios of some friends who each toss n times. */
  function ratios(rng, friends, n) { var a = []; while (a.length < friends) a.push(tossWith(rng, n).pHeads); return a; }
  function spread(list) { return Math.max.apply(null, list) - Math.min.apply(null, list); }

  /* ---------- state ---------- */
  function createState(seed) {
    var rng = createRng(seed);
    for (var i = 0; i < 5; i++) rng();   // the first numbers after a small seed are all small
    return { mode: 'few', rng: rng, few: tab(rng), many: tab(rng) };
  }
  function tab(rng) { return { place: Math.floor(rng() * 4), before: null, step: 1, pred: null, guessed: false, round: null, last: null, pick: null, streak: 0, best: 0, rounds: 0 }; }

  function predict(state, value) {
    var t = state[state.mode];
    if (t.round || (state.mode === 'many' && t.guessed)) return false;   // the coins have fallen: too late
    t.pred = value; return true;
  }
  function canToss(state) { var t = state[state.mode]; return !t.round && (t.pred !== null || t.guessed); }
  function toss(state) {
    if (!canToss(state)) return false;
    var t = state[state.mode];
    if (state.mode === 'few') { t.round = tossWith(state.rng, 10); t.round.choices = fewChoices(t.round.heads, t.place); }
    else t.round = { rows: ROWS.map(function (_, i) { return ratios(state.rng, FRIENDS, i === t.place ? 100 : 10); }), big: t.place, first: !t.guessed };
    t.rounds++;
    return true;
  }
  /** Four different ratios; the wrong ones come from real slips. */
  function fewChoices(k, place) {
    var right = k / 10, list = [];
    [['tails', (10 - k) / 10], ['half', 0.5], ['hundred', k / 100], ['count', (k + 1) / 10], ['count', (k - 1) / 10]].forEach(function (c) {
      if (list.length < 3 && c[1] >= 0 && c[1] <= 1 && c[1] !== right && !list.some(function (x) { return x.v === c[1]; })) list.push({ v: c[1], slip: c[0] });
    });
    list.splice(place, 0, { v: right, slip: null });
    return list;
  }
  /** The right button of the next round: a random place, but never the button just pressed nor the one that goes on
   *  with the child's last step (left to right, there and back, ...), so a fixed rhythm cannot win two rounds in a row by design. */
  function nextPlace(rng, t) {
    var go = [0, 1, 2, 3].filter(function (p) { return p !== t.pick && p !== (t.pick + t.step) % 4; });
    return go[Math.floor(rng() * go.length)];
  }
  /** pick is the place 0..3 of the button. Returns 'ok', 'wrong', 'luck' (another row happened to lie just as close) or false. */
  function pick(state, i) {
    var t = state[state.mode], r = t.round;
    if (!r || t.pick !== null) return false;
    if (t.before !== null) t.step = (i - t.before + 4) % 4;
    t.pick = t.before = i;
    if (i === t.place) { t.streak++; t.best = Math.max(t.best, t.streak); r.result = 'ok'; }
    else if (state.mode === 'many' && spread(r.rows[i]) <= spread(r.rows[r.big]) + 1e-9) r.result = 'luck';
    else { t.streak = 0; r.result = 'wrong'; }
    return r.result;
  }
  function nextRound(state) {
    var t = state[state.mode];
    if (!t.round || t.pick === null) return false;
    t.place = nextPlace(state.rng, t);
    t.last = t.round; t.round = null; t.pick = null; t.pred = null; t.guessed = true;
    if (state.mode === 'few') t.guessed = false;   // tab 1 asks for a new prediction every round
    return true;
  }
  /** { total } alone is the old shape of the state. */
  function tasksDone(state) {
    var s = state || {}, total = Number(s.total) || 0;
    if (s.few) return { tossed10: s.few.best >= NEED, tossed100: s.many.best >= NEED };
    return { tossed10: total >= 10, tossed100: total >= 100 };
  }

  /* ---------- pictures (viewBox 400) ---------- */
  function r1(v) { return Math.round(v * 10) / 10; }
  function dec(v) { var s = String(Math.round(v * 1000) / 1000); return { vi: s.replace('.', ','), en: s }; }
  function tx(x, y, t, fill, anchor) {
    var a = ' x="' + r1(x) + '" text-anchor="' + (anchor || 'middle') + '" fill="' + (fill || INK) + '"';
    if (typeof t === 'string' || t.vi === t.en) return '<text' + a + ' y="' + y + '" font-size="23" font-weight="700">' + (t.vi || t) + '</text>';
    return '<g class="bi-svg"><text class="vi"' + a + ' y="' + y + '" font-size="23" font-weight="700">' + t.vi + '</text><text class="en"' + a + ' y="' + (y + 23) + '" font-size="18" font-weight="700">' + t.en + '</text></g>';
  }
  /** side: 'S' heads, 'N' tails, '?' not tossed yet */
  function coin(cx, cy, side) {
    var heads = side === 'S', c = side === '?' ? LINE : heads ? BLUE : RUST;
    return '<circle class="coin-' + (side === '?' ? 'q' : side) + '" cx="' + cx + '" cy="' + cy + '" r="31" fill="' + (side === '?' ? '#ffffff' : heads ? '#dbeafe' : '#ffedd5') + '" stroke="' + c + '" stroke-width="2.5"/>' +
      (side === '?' ? tx(cx, cy + 8, '?', c) : tx(cx, cy - 1, heads ? { vi: 'S', en: 'H' } : { vi: 'N', en: 'T' }, c));
  }
  function coins(list) { return list.map(function (s, i) { return coin(48 + 76 * (i % 5), 44 + 72 * Math.floor(i / 5), s); }).join(''); }
  /** One row of dots on a line from 0 to 1 (x0..x1 at height y). Dots that would touch are piled up. */
  function dots(list, x0, x1, y, fill) {
    var put = [], s = '<line class="scale" x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" stroke="' + LINE + '" stroke-width="2"/>';
    list.slice().sort(function (a, b) { return a - b; }).forEach(function (p) {
      var x = r1(x0 + p * (x1 - x0)), k = 0;
      function clash(d) { return d[1] === k && Math.abs(d[0] - x) < 10.5; }
      while (put.some(clash)) k++;
      put.push([x, k]);
      s += '<circle class="dot" data-p="' + p + '" cx="' + x + '" cy="' + (y - 7 - 10.5 * k) + '" r="5" fill="' + (fill || BLUE) + '"/>';
    });
    return s;
  }
  function scaleMarks(x0, x1, y) {
    return [[0, '0'], [0.5, { vi: '0,5', en: '0.5' }], [1, '1']].map(function (m) { var x = x0 + m[0] * (x1 - x0); return '<line x1="' + x + '" y1="' + (y - 5) + '" x2="' + x + '" y2="' + (y + 5) + '" stroke="' + INK + '" stroke-width="2"/>' + tx(x, y + 28, m[1], LINE); }).join('');
  }
  function svg(h, inner) { return '<svg viewBox="0 0 400 ' + h + '" aria-hidden="true">' + inner + '</svg>'; }
  function picture(state) {
    var t = state[state.mode], r = t.round, i;
    if (state.mode === 'few') return svg(162, coins(r ? r.outcomes : '??????????'.split('')));
    var s = '', open = r && t.pick !== null;
    for (i = 0; i < 4; i++) {
      var y = 104 + 70 * i, big = r && i === r.big;
      s += tx(26, y + 4, ROWS[i], open && big ? GREEN : INK) + (r ? dots(r.rows[i], 54, 300, y, open && big ? GREEN : BLUE) : dots([], 54, 300, y)) + (open ? tx(350, y + 4, big ? '100' : '10', big ? GREEN : INK) : '');
    }
    return svg(372, (open ? tx(386, 26, { vi: 'Số lần tung', en: 'Tosses each' }, INK, 'end') : '') + s + scaleMarks(54, 300, 314));
  }

  /* ---------- words, always worked out from the state ---------- */
  var RANGES = [{ id: '0-3', lo: 0, hi: 3, vi: '0 đến 3 lần', en: '0 to 3 times' }, { id: '4-6', lo: 4, hi: 6, vi: '4 đến 6 lần', en: '4 to 6 times' }, { id: '7-10', lo: 7, hi: 10, vi: '7 đến 10 lần', en: '7 to 10 times' }];
  var SHAPES = [{ id: 'wide', vi: 'Rải rộng hơn', en: 'More spread out' }, { id: 'close', vi: 'Sát nhau hơn', en: 'Closer together' }, { id: 'same', vi: 'Rải như nhau', en: 'Spread the same' }];
  function predictions(mode) { return mode === 'few' ? RANGES : SHAPES; }
  /** What this round really showed: is the 100-toss row closer than every other row, wider than every other, or neither? */
  function shapeOf(round) {
    var b = spread(round.rows[round.big]), o = round.rows.filter(function (_, i) { return i !== round.big; }).map(spread);
    return o.every(function (x) { return b < x - 1e-9; }) ? 'close' : o.every(function (x) { return b > x + 1e-9; }) ? 'wide' : 'same';
  }
  function question(state) {
    var t = state[state.mode];
    if (state.mode === 'few') return t.round ? { vi: 'Xác suất thực nghiệm ra mặt sấp ở lượt này là bao nhiêu?', en: 'What is the experimental probability of heads in this round?' }
      : { vi: 'Con sắp tung đồng xu 10 lần. Theo con, mặt sấp (S) ra mấy lần?', en: 'You will toss a coin 10 times. How many heads (H) do you expect?' };
    if (t.round) return { vi: 'Mỗi chấm là tỉ số ra mặt sấp của một bạn. Nhóm nào tung 100 lần?', en: 'Each dot is one friend’s ratio of heads. Which group tossed 100 times?' };
    var intro = { vi: 'Có 4 nhóm, mỗi nhóm 6 bạn. Ở một nhóm, mỗi bạn tung 100 lần; ở ba nhóm kia chỉ 10 lần. ', en: 'There are 4 groups of 6 friends. In one group each friend tosses 100 times; in the other three only 10. ' };
    return t.guessed ? { vi: intro.vi + 'Con tung lượt mới rồi tìm nhóm đó.', en: intro.en + 'Toss a new round and find that group.' }
      : { vi: intro.vi + 'Con đoán xem, tỉ số ra mặt sấp ở nhóm 100 lần nằm thế nào so với nhóm khác?', en: intro.en + 'How will the ratios of heads in the 100-toss group lie, compared with the others?' };
  }
  var SLIPS = {
    tails: { vi: 'Đó là tỉ số của mặt ngửa. ', en: 'That is the ratio for tails. ' },
    half: { vi: 'Tỉ số không phải lúc nào cũng là một nửa, con phải đếm. ', en: 'The ratio is not always one half; you have to count. ' },
    hundred: { vi: 'Con chia cho 100, mà lượt này chỉ tung 10 lần. ', en: 'You divided by 100, but this round had only 10 tosses. ' },
    count: { vi: 'Con đếm lệch một lần. ', en: 'Your count is off by one. ' }
  };
  function message(state) {
    var t = state[state.mode], r = t.round;
    if (!r) return canToss(state) ? { tone: '', vi: 'Giờ con bấm nút tung.', en: 'Now press the toss button.' } : { tone: '', vi: 'Con đoán trước, rồi mới tung được.', en: 'Make a prediction first; then you can toss.' };
    if (t.pick === null) return state.mode === 'few' ? { tone: '', vi: 'Tung xong rồi. Con đếm mặt sấp rồi chọn.', en: 'All tossed. Count the heads, then choose.' } : { tone: '', vi: 'Tung xong rồi. Con nhìn các chấm của từng nhóm.', en: 'All tossed. Look at the dots of each group.' };
    var more = t.streak >= NEED ? { vi: '', en: '' } : t.streak === 1 ? { vi: ' Con cần thêm 1 lượt đúng ngay sau lượt này.', en: ' You need 1 more right round straight after this one.' } : { vi: ' Con tung lượt mới nhé.', en: ' Toss a new round.' };
    if (r.result === 'luck') more = { vi: ' Lượt này không tính, con tung lượt khác.', en: ' This round does not count; toss another one.' };
    var ok = r.result === 'ok', a, tone = ok ? 'ok' : 'warn';
    if (state.mode === 'few') {
      var d = dec(r.pHeads), p = RANGES.filter(function (x) { return x.id === t.pred; })[0], inside = r.heads >= p.lo && r.heads <= p.hi, slip = ok ? null : SLIPS[r.choices[t.pick].slip];
      a = { vi: (ok ? 'Đúng rồi! ' : 'Chưa đúng. ' + slip.vi) + 'Có ' + r.heads + ' lần sấp trong 10 lần, nên tỉ số là ' + d.vi + '. Con đoán ' + p.vi + ': ' + (inside ? 'đồng xu ra trong khoảng đó.' : 'lần này đồng xu ra ngoài khoảng đó, vì không ai biết trước được.'),
        en: (ok ? 'Right! ' : 'Not quite. ' + slip.en) + 'There are ' + r.heads + ' heads in 10 tosses, so the ratio is ' + d.en + '. You expected ' + p.en + ': ' + (inside ? 'the coin landed inside that range.' : 'this time the coin landed outside it, because nobody can know beforehand.') };
      if (t.last) a = { vi: a.vi + (t.last.heads === r.heads ? ' Lượt trước tình cờ cũng ra ' + r.heads + ' lần sấp.' : ' Lượt trước ra ' + t.last.heads + ' lần sấp.'), en: a.en + (t.last.heads === r.heads ? ' The round before happened to give ' + r.heads + ' heads too.' : ' The round before gave ' + t.last.heads + ' heads.') };
    } else {
      var B = ROWS[r.big], shape = shapeOf(r);
      a = r.result === 'luck' ? { vi: 'Nhóm tung 100 lần là ' + B + '. Lần này nhóm ' + ROWS[t.pick] + ' tình cờ cũng nằm sát nhau như thế.', en: 'The 100-toss group is ' + B + '. This time group ' + ROWS[t.pick] + ' happened to lie just as close together.' }
        : { vi: (ok ? 'Đúng rồi! ' : 'Chưa đúng. ') + 'Nhóm tung 100 lần là ' + B + '.', en: (ok ? 'Right! ' : 'Not quite. ') + 'The 100-toss group is ' + B + '.' };
      var see = { close: { vi: ' Các chấm của nhóm này sát nhau hơn mọi nhóm khác.', en: ' Its dots lie closer together than in every other group.' }, wide: { vi: ' Lần này các chấm của nhóm này tình cờ rải rộng nhất, chuyện hiếm gặp.', en: ' This time its dots happened to be the most spread out, which is rare.' }, same: { vi: ' Lần này có nhóm khác tình cờ cũng sát nhau như vậy.', en: ' This time another group happened to lie as close together.' } }[shape];
      if (r.result !== 'luck') a = { vi: a.vi + see.vi, en: a.en + see.en };
      if (r.first && shape !== 'same') { var same = t.pred === shape; a = { vi: a.vi + (same ? ' Đúng như con đoán.' : ' Khác với điều con đoán.'), en: a.en + (same ? ' That is what you expected.' : ' That is not what you expected.') }; }
    }
    return { tone: r.result === 'luck' ? '' : tone, vi: a.vi + more.vi, en: a.en + more.en };
  }
  function scoreText(state) { var n = Math.min(NEED, Math.max(state[state.mode].best >= NEED ? NEED : 0, state[state.mode].streak)); return { vi: 'Lượt đúng liền nhau: ' + n + '/' + NEED, en: 'Right rounds in a row: ' + n + '/' + NEED }; }

  var model = { NEED: NEED, createRng: createRng, experimentalP: experimentalP, tossCoins: tossCoins, tossWith: tossWith, ratios: ratios, spread: spread, createState: createState, predict: predict, canToss: canToss, toss: toss, pick: pick, nextRound: nextRound,
    fewChoices: fewChoices, shapeOf: shapeOf, message: message, tasksDone: tasksDone, coins: coins, coin: coin, dots: dots, scaleMarks: scaleMarks, predictions: predictions };

  function widget(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi, clear = ui.clear, seed = ctx && ctx.props && ctx.props.seed;
    var state = createState(seed || Date.now());
    ui.addStyle('m6cc-w',
      '.m6cc [data-role="picture"] svg{display:block;width:100%;max-width:440px;margin:8px auto;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px}' +
      '.m6cc .wk-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:8px 0}.m6cc .wk-label{display:inline-block}.m6cc .wk-seg button,.m6cc .wk-btn{min-height:44px;min-width:44px}.m6cc .wk-btn:disabled{cursor:default;opacity:.55}' +
      '.m6cc .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#1e3a8a;border-color:#1d4ed8}.m6cc .wk-seg button[aria-pressed="true"] .en{color:#334155}' +
      '.m6cc [data-role="choices"] button:disabled{cursor:default;opacity:.6}.m6cc [data-role="choices"] button[aria-pressed="true"]:disabled{opacity:1}' +
      '.m6cc [data-role="choices"] button.hit{background:#dcfce7;color:#14532d;border-color:#15803d;opacity:1}' +
      '.m6cc [data-role="msg"].ok{background:#dcfce7;color:#14532d}.m6cc [data-role="msg"].warn{background:#fef3c7;color:#713f12}.m6cc [data-role="msg"] .en{color:#334155}');

    var TABS = { few: { vi: '1. Tung 10 lần', en: '1. Toss 10 times' }, many: { vi: '2. Tung 100 lần', en: '2. Toss 100 times' } };
    var tabs = h('div.wk-seg', { role: 'group', 'data-role': 'mode-tabs' }, Object.keys(TABS).map(function (m) {
      return h('button', { type: 'button', 'data-mode': m, onclick: function () { state.mode = m; render(); } }, bi(TABS[m]));
    }));
    var ask = h('div.wk-value', { 'data-role': 'question' });
    var predRow = h('div.wk-seg', { role: 'group', 'data-role': 'predict' });
    var pic = h('div', { 'data-role': 'picture' });
    var choiceRow = h('div.wk-seg', { role: 'group', 'data-role': 'choices' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    var score = h('span.wk-label', { 'data-role': 'score' });
    var tossBtn = h('button.wk-btn', { type: 'button', 'data-role': 'toss', onclick: function () { if (toss(state)) { render(); focusOn(choiceRow.children[0]); } } });
    var next = h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () { if (nextRound(state)) { render(); focusOn(predRow.children[0] || tossBtn); } } }, bi({ vi: 'Lượt mới', en: 'New round' }));
    function focusOn(b) { if (b && b.focus) b.focus({ preventScroll: true }); }   // the pressed button is gone: keep the keyboard here
    host.appendChild(h('div.m6cc', null, [h('div.wk-row', null, [tabs]), ask, h('div.wk-row', null, [predRow]), h('div.wk-row', null, [tossBtn]), pic, h('div.wk-row', null, [choiceRow]), msg, h('div.wk-row', null, [next, score])]));

    function show(e, on) { e.hidden = !on; e.style.display = on ? '' : 'none'; }
    var made = '';
    function render() {
      var m = state.mode, t = state[m], r = t.round, asking = !r && !(m === 'many' && t.guessed);
      Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-mode') === m)); });
      clear(ask).appendChild(bi(question(state)));
      if (made !== m + asking) {   // these buttons are made once for each question, so the keyboard stays on the pressed one
        made = m + asking; clear(predRow);
        if (asking) predictions(m).forEach(function (p) { predRow.appendChild(h('button', { type: 'button', 'data-predict': p.id, onclick: function () { if (predict(state, p.id)) render(); } }, bi({ vi: p.vi, en: p.en }))); });
      }
      Array.prototype.forEach.call(predRow.children, function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-predict') === t.pred)); });
      clear(tossBtn).appendChild(bi(m === 'few' ? { vi: 'Tung 10 lần', en: 'Toss 10 times' } : { vi: 'Cả bốn nhóm cùng tung', en: 'All four groups toss' }));
      tossBtn.disabled = !canToss(state); show(tossBtn, !r);
      pic.innerHTML = picture(state);
      clear(choiceRow);
      if (r) [0, 1, 2, 3].forEach(function (i) {
        var done = t.pick !== null;
        choiceRow.appendChild(h('button' + (done && i === t.place ? '.hit' : ''), { type: 'button', 'data-pick': String(i), 'aria-pressed': String(t.pick === i), disabled: done, onclick: function () {
          if (!pick(state, i)) return;
          var d = tasksDone(state);
          if (ctx && ctx.done) { if (d.tossed10) ctx.done('toss-10'); if (d.tossed100) ctx.done('toss-100'); }
          render(); focusOn(next);
        } }, bi(m === 'few' ? dec(r.choices[i].v) : { vi: 'Nhóm ' + ROWS[i], en: 'Group ' + ROWS[i] })));
      });
      show(next, !!r && t.pick !== null);
      var w = message(state);
      msg.setAttribute('class', 'wk-msg' + (w.tone ? ' ' + w.tone : ''));
      clear(msg).appendChild(bi({ vi: w.vi, en: w.en }));
      clear(score).appendChild(bi(scoreText(state)));
    }
    render();
  }

  widget.model = model;
  KL.registerWidget('m6-chance/coin-lab', widget);
})(typeof window === 'undefined' ? globalThis : window);

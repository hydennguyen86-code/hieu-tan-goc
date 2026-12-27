/* Widget for b11-minerals: (1) which nutrient is missing from the sick leaves; (2) whether the feeding is right, too much or out of reach.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** lack game: young leaves sick first means iron; old leaves burnt at the edge means potassium; old leaves evenly yellow means nitrogen. feed game: too much, locked away, or right. */
  function lack(c) { return c.young ? 2 : c.edge ? 1 : 0; }
  function feed(c) { return c.over ? 1 : c.locked ? 2 : 0; }
  function found(c) { return c.game === 'lack' ? lack(c) : feed(c); }
  var LK = [q('Đạm (N)', 'Nitrogen (N)'), q('Kali (K)', 'Potassium (K)'), q('Sắt (Fe)', 'Iron (Fe)')];
  function k1(id, f, answer, v, e, why) { return { id: id, game: 'lack', young: f === 'young', edge: f === 'edge', opts: LK, answer: answer, ask: q(v, e), why: why }; }
  var LACKS = [
    k1('a1', '', 0, 'Rau lùn, mấy lá sát gốc vàng đều.', 'Stunted greens, evenly yellow near the base.', q('Cây tháo diệp lục ở dưới lấy đạm đưa lên.', 'It takes chlorophyll apart below and sends the nitrogen up.')),
    k1('a2', 'young', 2, 'Ngọn cam vàng, gân lá vẫn xanh.', 'An orange shoot turns yellow but its veins stay green.', q('Sắt không chuyển lên được nên ngọn đói trước.', 'Iron cannot be moved up, so the tip starves first.')),
    k1('a3', 'young', 2, 'Đọt lúa trắng bệch, lá dưới còn xanh.', 'New rice leaves are nearly white, lower ones still green.', q('Thiếu sắt thì cây không làm được diệp lục mới.', 'Without iron it cannot make new chlorophyll.')),
    k1('a4', 'edge', 1, 'Lá chuối phía dưới cháy nâu quanh mép.', 'Lower banana leaves go brown around the rim.', q('Kali bị rút khỏi mép lá trước.', 'Potassium is withdrawn from the rim first.')),
    k1('a5', 'edge', 1, 'Lá bắp phía dưới khô từ chóp dọc theo mép.', 'Lower maize leaves dry from the tip along the rim.', q('Thiếu kali, thân cũng yếu và dễ đổ.', 'Short of potassium, stems are weak and fall over.')),
    k1('a6', '', 0, 'Lúa vàng từ dưới lên, đẻ nhánh ít.', 'Rice yellows from the bottom up, with few side shoots.', q('Thiếu đạm thì không đủ protein để ra nhánh.', 'With little nitrogen there is not enough protein for new shoots.'))
  ];
  var FD = [q('Ổn, cây ăn vừa đủ', 'Fine, just enough'), q('Bón quá tay', 'Too much'), q('Có trong đất mà không lấy được', 'There, but out of reach')];
  function f2(id, f, answer, v, e, why) { return { id: id, game: 'feed', over: f === 'over', locked: f === 'locked', opts: FD, answer: answer, ask: q(v, e), why: why }; }
  var FEEDS = [
    f2('b1', 'locked', 2, 'Đất vôi đầy sắt mà ngọn cây vẫn vàng.', 'Chalky soil full of iron, yet the shoots are yellow.', q('Đất kiềm giữ sắt thành chất không tan.', 'Alkaline soil holds iron in a form that will not dissolve.')),
    f2('b2', '', 0, 'Chia phân làm ba lần theo tuổi cây.', 'Fertiliser split into three doses as the crop grows.', q('Cây cần tới đâu có tới đó.', 'It arrives as the crop needs it.')),
    f2('b3', '', 0, 'So màu lá lúa với bảng màu rồi mới bón.', 'Checking leaf colour against a chart before feeding.', q('Lá còn đủ xanh thì khoan bón.', 'If leaves are green enough, wait.')),
    f2('b4', 'over', 1, 'Bón gấp ba liều. Đất ướt mà cây rũ, mép lá cháy.', 'Triple dose. The soil is wet, yet plants droop and leaf rims burn.', q('Đất mặn hơn trong rễ nên rễ mất nước.', 'The soil is saltier than the roots, so they lose water.')),
    f2('b5', 'over', 1, 'Rải hết một lần trước cơn mưa. Kênh gần đó nổi đầy tảo.', 'All spread at once before a storm. The canal nearby fills with algae.', q('Phân trôi xuống kênh, tảo ăn thay cây.', 'It washed into the canal and fed algae, not the crop.')),
    f2('b6', 'locked', 2, 'Vườn ngập nước cả tuần, rễ thối, phân vẫn còn.', 'A garden under water for a week: roots rot, fertiliser is still there.', q('Rễ ngạt thì không có ATP để bơm khoáng.', 'Choked roots have no ATP to pump minerals.'))
  ];
  var GAMES = [
    { id: 'lack', task: 'b11mn-t1', name: q('Cây đang thiếu gì', 'What is missing'), rule: q('Ngọn non bệnh trước là thiếu sắt. Lá già cháy mép là thiếu kali. Lá già vàng đều là thiếu đạm.', 'New tips sick first: iron. Old leaves burnt at the rim: potassium. Old leaves evenly yellow: nitrogen.'), cases: LACKS },
    { id: 'feed', task: 'b11mn-t2', name: q('Bón vậy ổn không', 'Is this feeding right'), rule: q('Hỏi: phân có dư quá không? Nếu không dư, rễ có lấy được không?', 'Ask: is there far too much? If not, can the roots take it in?'), cases: FEEDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function leaf(x, y, k, c, rim) { return '<path d="M' + x + ',' + y + ' Q' + (x + 34 * k) + ',' + (y - 44) + ' ' + (x + 84 * k) + ',' + (y - 22) + ' Q' + (x + 54 * k) + ',' + (y + 20) + ' ' + x + ',' + y + ' Z" fill="' + c + '" stroke="' + (rim || INK) + '" stroke-width="' + (rim ? 9 : 5) + '" stroke-linejoin="round"/>'; }
  function draw(c, done) {
    var G = '#4ade80', Y = '#fde047', s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), isL = c.game === 'lack', x = 130;
    s += '<path d="M' + (x - 62) + ',222 H' + (x + 62) + ' L' + (x + 48) + ',262 H' + (x - 48) + ' Z" fill="#b45309" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' + path('M' + x + ',222 V72', '#15803d', 9);
    var low = isL ? (c.young ? G : c.edge ? G : Y) : c.over ? G : G, top = isL ? (c.young ? '#fef9c3' : G) : c.locked ? '#fef08a' : G, rim = (isL && c.edge) || c.over ? '#92400e' : null;
    s += leaf(x, 198, 1, low, rim) + leaf(x, 198, -1, low, rim) + leaf(x, 144, 1, G) + leaf(x, 144, -1, G) + leaf(x, 90, 1, top) + leaf(x, 90, -1, top);
    if (!done) return s + big(312, 170, '?', RED, 100);
    s += '<g class="found" data-n="' + n + '">';
    if (isL) return s + '<circle cx="312" cy="136" r="54" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + big(312, 154, ['N', 'K', 'Fe'][n], [BLUE, ORANGE, RED][n], 50) + '</g>';
    if (n === 0) s += path('M272,140 L302,170 L356,98', GREEN, 14);
    else if (n === 1) s += path('M312,186 V90 M282,120 L312,88 L342,120', RED, 13);
    else s += '<rect x="268" y="126" width="88" height="68" rx="8" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="6"/>' + path('M286,126 V104 Q286,78 312,78 Q338,78 338,104 V126', INK, 9);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-minerals-w', '.b11mn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11mn .wk-seg{flex-wrap:wrap}.b11mn .wk-seg button{min-height:46px;min-width:48px}.b11mn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11mn'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, LACKS: LACKS, FEEDS: FEEDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-minerals/leaf-clinic', mount);
})(typeof window !== 'undefined' ? window : globalThis);

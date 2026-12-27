/* Widget for p11-electric-power: (1) which of two resistors gives off more heat; (2) heat before and after one change.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (cm|Hz|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  function go(x1, y1, x2, y2, c) { return KL.svg.arrow(x1, y1, x2, y2, c || INK, 6); }
  /** Heat power of a resistor: from the current (I), from the voltage (U), or lost in a line sending 100 units of power at voltage x (L). */
  function heat(f, s) { return f === 'I' ? s[0] * s[0] * s[1] : f === 'U' ? s[0] * s[0] / s[1] : Math.pow(100 / s[0], 2) * s[1]; }
  /** Two resistors on one 12 V supply: power of each. */
  function pair(c) { return c.way === 'row' ? [heat('I', [12 / (c.ra + c.rb), c.ra]), heat('I', [12 / (c.ra + c.rb), c.rb])] : [heat('U', [12, c.ra]), heat('U', [12, c.rb])]; }
  function found(c) { var p = c.game === 'pair' ? pair(c) : [heat(c.f, c.a), heat(c.f, c.b)]; return Math.abs(p[0] - p[1]) < 1e-9 ? 2 : p[0] > p[1] ? 0 : 1; }
  var WHO = [q('Dây A', 'Wire A'), q('Dây B', 'Wire B'), q('Bằng nhau', 'Equal')];
  function two(id, way, ra, rb, answer, ask, why) { return { id: id, game: 'pair', way: way, ra: ra, rb: rb, opts: WHO, answer: answer, ask: ask, why: why }; }
  var PAIRS = [
    two('a1', 'side', 2, 6, 0, q('Hai dây nung mắc song song. Dây nào toả nhiệt mạnh hơn?', 'Two heating wires in parallel. Which one gives off more heat?'), q('Cùng số vôn, dây cản ít lấy dòng lớn hơn.', 'Same volts, so the one that hinders less draws more current.')),
    two('a2', 'row', 4, 4, 2, q('Hai dây giống nhau mắc nối tiếp, A gần cực dương hơn. Dây nào toả nhiệt mạnh hơn?', 'Two equal wires in series, A nearer the plus end. Which gives off more heat?'), q('Dòng qua cả hai như nhau. Đứng trước hay sau không quan trọng.', 'The same current passes both. First or second makes no difference.')),
    two('a3', 'side', 3, 3, 2, q('Hai dây giống nhau mắc song song, A ở nhánh xa pin hơn B. Dây nào toả nhiệt mạnh hơn?', 'Two equal wires in parallel, A on the branch farther from the cell than B. Which gives off more heat?'), q('Cả hai cùng nối vào hai cực, nên cùng số vôn.', 'Both join the same two ends, so they get the same volts.')),
    two('a4', 'row', 2, 6, 1, q('Hai dây nung mắc nối tiếp. Dây nào toả nhiệt mạnh hơn?', 'Two heating wires in series. Which gives off more heat?'), q('Cùng một dòng, dây cản nhiều hơn thì nóng hơn.', 'Same current, so the one that hinders more gets hotter.')),
    two('a5', 'side', 6, 3, 1, q('Hai dây mắc song song, đổi sang hai con số khác. Dây nào toả nhiệt mạnh hơn?', 'Two wires in parallel with new numbers. Which gives off more heat?'), q('Dòng qua B gấp đôi dòng qua A.', 'The current through B is twice that through A.')),
    two('a6', 'row', 5, 1, 0, q('Hai dây mắc nối tiếp, đổi sang hai con số khác. Dây nào toả nhiệt mạnh hơn?', 'Two wires in series with new numbers. Which gives off more heat?'), q('A nhận phần lớn số vôn của nguồn.', 'A takes most of the volts of the supply.'))
  ];
  var MORE = [q('Nhiều hơn', 'More'), q('Ít hơn', 'Less'), q('Vẫn vậy', 'The same')];
  function chg(id, f, pic, tag, b, a, answer, ask, why) { return { id: id, game: 'chg', f: f, pic: pic, tag: tag, b: b, a: a, opts: MORE, answer: answer, ask: ask, why: why }; }
  var CHANGES = [
    chg('b1', 'I', 'coil', '+ −', [2, 5], [-2, 5], 2, q('Đảo hai cực pin nối với dây nung. Nhiệt toả ra mỗi giây thế nào?', 'Swap the two ends of the cell feeding a heating wire. What about the heat each second?'), q('Electron đi chiều nào cũng va vào các ion như nhau.', 'Electrons bump into ions just as much either way.')),
    chg('b2', 'I', 'coil', 'I → 2·I', [1, 5], [2, 5], 0, q('Cho dòng qua một dây tăng gấp đôi. Nhiệt toả ra mỗi giây thế nào?', 'Double the current through a wire. What about the heat each second?'), q('Không chỉ gấp đôi mà gấp bốn lần.', 'Not just twice, but four times.')),
    chg('b3', 'U', 'coil', 'ℓ → ℓ : 2', [12, 6], [12, 3], 0, q('Cắt dây nung còn một nửa, vẫn nối vào nguồn cũ. Nhiệt toả ra mỗi giây thế nào?', 'Cut a heating wire to half its length and use the same supply. What about the heat each second?'), q('Dây cản ít đi nên dòng tăng. Dây dễ cháy đứt.', 'It hinders less, so more current flows. It may well burn out.')),
    chg('b4', 'L', 'line', 'U → 2·U', [10, 5], [20, 5], 1, q('Gửi đi cùng một công suất nhưng tăng gấp đôi số vôn. Nhiệt mất trên đường dây thế nào?', 'Send the same power at twice the volts. What about the heat lost in the line?'), q('Dòng chỉ còn một nửa, nhiệt mất chỉ còn một phần tư.', 'Half the current, so a quarter of the loss.')),
    chg('b5', 'U', 'coil', 'ℓ → 2·ℓ', [12, 3], [12, 6], 1, q('Thay dây nung bằng dây cùng loại dài gấp đôi, nguồn vẫn vậy. Nhiệt toả ra mỗi giây thế nào?', 'Use a heating wire of the same kind but twice as long on the same supply. What about the heat each second?'), q('Dài hơn nhưng dòng yếu đi, nên bếp nguội hơn.', 'Longer, yet with less current, so the stove is cooler.')),
    chg('b6', 'U', 'both', '+1', [12, 4], [12, 4], 2, q('Cắm thêm một bếp vào ổ bên cạnh. Bếp đang nấu toả nhiệt mỗi giây thế nào?', 'Plug a second stove into the next socket. What about the heat of the first one each second?'), q('Mỗi bếp có đủ số vôn của mình. Chỉ dây chung trong tường phải tải nhiều hơn.', 'Each gets its full volts. Only the shared wire in the wall carries more.'))
  ];
  var GAMES = [
    { id: 'pair', task: 'p11ep-t1', name: q('Dây nào nóng hơn', 'Which gets hotter'), rule: q('Cột xanh là dây A, cột cam là dây B. Cột cao là toả nhiệt mạnh.', 'Blue column for A, orange for B. Taller means more heat.'), cases: PAIRS },
    { id: 'chg', task: 'p11ep-t2', name: q('Đổi một thứ', 'Change one thing'), rule: q('Cột xám là lúc đầu, cột đỏ là lúc sau.', 'Grey column before, red column after.'), cases: CHANGES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function box(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + c + '" stroke="' + INK + '" stroke-width="3"/>'; }
  /** Power pylon, foot at (x, y), about 84 high. */
  function pylon(x, y) { return path('M' + (x - 18) + ',' + y + ' L' + x + ',' + (y - 84) + ' L' + (x + 18) + ',' + y + ' M' + (x - 26) + ',' + (y - 60) + ' H' + (x + 26) + ' M' + (x - 11) + ',' + (y - 32) + ' H' + (x + 11), '#475569', 4); }
  function source(y) { return path('M50,' + y + ' H150 M172,' + y + ' H270', INK, 4) + path('M150,' + (y - 20) + ' v40', '#dc2626', 4) + path('M172,' + (y - 10) + ' v20', INK, 8); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', p, m, h, col;
    if (c.pic === 'line') s += pylon(80, 150) + pylon(230, 150) + path('M10,90 H54 M106,90 Q155,108 204,90 M256,90 H288', '#b45309', 4) + big(150, 206, c.tag, INK, 26);
    else {
      s += source(226) + path('M50,226 V44 H270 V226', INK, 4);
      if (c.way === 'row') s += box(55, 26, 100, 36, '#bfdbfe') + box(165, 26, 100, 36, '#fed7aa') + big(105, 52, 'A: ' + c.ra + ' Ω', INK, 22) + big(215, 52, 'B: ' + c.rb + ' Ω', INK, 22);
      else if (c.way === 'side') s += path('M50,126 H270', INK, 4) + box(108, 26, 104, 36, '#bfdbfe') + box(108, 108, 104, 36, '#fed7aa') + big(160, 52, 'A: ' + c.ra + ' Ω', INK, 22) + big(160, 134, 'B: ' + c.rb + ' Ω', INK, 22);
      else {
        s += '<rect x="112" y="24" width="96" height="40" fill="#f1f5f9"/>' + path('M112,44 l8,-14 l16,28 l16,-28 l16,28 l16,-28 l16,28 l8,-14', '#dc2626', 6);
        if (c.pic === 'both') s += path('M50,110 H112 M208,110 H270', INK, 4) + path('M112,110 l8,-14 l16,28 l16,-28 l16,28 l16,-28 l16,28 l8,-14', '#dc2626', 6);
        s += big(160, 170, c.tag, INK, 26);
      }
    }
    if (!done) return s;
    p = c.game === 'pair' ? pair(c) : [heat(c.f, c.b), heat(c.f, c.a)]; m = Math.max(p[0], p[1]); h = [Math.round(p[0] / m * 170), Math.round(p[1] / m * 170)]; col = c.game === 'pair' ? ['#2563eb', '#ea580c'] : ['#94a3b8', '#dc2626'];
    return s + '<g class="found" data-n="' + found(c) + '" data-h="' + h.join(';') + '"><rect x="306" y="' + (222 - h[0]) + '" width="32" height="' + h[0] + '" fill="' + col[0] + '"/><rect x="352" y="' + (222 - h[1]) + '" width="32" height="' + h[1] + '" fill="' + col[1] + '"/>' + path('M296,222 H394', INK, 3) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-electric-power-w', '.p11ep .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11ep .wk-seg{flex-wrap:wrap}.p11ep .wk-seg button{min-height:46px;min-width:48px}.p11ep .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11ep'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PAIRS: PAIRS, CHANGES: CHANGES, heat: heat, pair: pair, pylon: pylon, box: box, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-electric-power/heat-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

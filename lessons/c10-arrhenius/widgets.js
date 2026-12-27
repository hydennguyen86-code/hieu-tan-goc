/* Widget for c10-arrhenius: (1) does the constant k get bigger, stay or get smaller; (2) which reaction speeds up more when both are warmed.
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
  /** rate game: k = A * exp(-Ea / RT) after the change, compared with Ea = 50 kJ/mol at 300 K. heat game: which of two reactions speeds up by the larger factor when warmed 10 K. Ea in kJ/mol, T in K. */
  var RG = 0.0083145;
  function k(ea, t) { return Math.exp(-ea / RG / t); }
  function rate(c) { var x = k(c.ea, c.t) / k(50, 300); return Math.abs(x - 1) < 0.01 ? 1 : x > 1 ? 0 : 2; }
  function boost(s) { return k(s[0], s[1] + 10) / k(s[0], s[1]); }
  function heat(c) { var d = boost(c.l) - boost(c.m); return Math.abs(d) < 0.01 ? 1 : d > 0 ? 0 : 2; }
  function found(c) { return c.game === 'rate' ? rate(c) : heat(c); }
  var RT = [q('Lớn hơn', 'Bigger'), q('Y như cũ', 'Just the same'), q('Nhỏ đi', 'Smaller')];
  function g1(id, ea, t, answer, v, e, why) { return { id: id, game: 'rate', ea: ea, t: t, opts: RT, answer: answer, ask: q(v, e), why: why }; }
  var RATES = [
    g1('a1', 50, 330, 0, 'Ngâm bình phản ứng vào nước ấm.', 'Stand the flask in warm water.', q('Nhiều hạt đủ sức vượt đồi hơn.', 'More particles can clear the hill.')),
    g1('a2', 50, 255, 2, 'Bỏ bình vào ngăn đá.', 'Put the flask in the freezer.', q('Rất ít hạt còn đủ sức vượt đồi.', 'Very few can still clear the hill.')),
    g1('a3', 70, 300, 2, 'Đổi sang chất có liên kết khó đứt hơn.', 'Switch to a substance with tougher bonds.', q('Đồi cao hơn, ít hạt qua được hơn.', 'A higher hill lets fewer across.')),
    g1('a4', 50, 300, 1, 'Rót thêm dung dịch y hệt, cùng độ đặc, cùng nhiệt độ.', 'Pour in more of the same solution, equally strong, equally warm.', q('Bình đầy hơn, nhưng đồi và nhiệt độ không đổi.', 'A fuller flask, but the same hill and temperature.')),
    g1('a5', 50, 300, 1, 'Pha loãng gấp đôi, giữ nguyên nhiệt độ.', 'Dilute it by half at the same temperature.', q('Phản ứng chậm đi vì ít hạt, còn hằng số k thì không đổi.', 'It slows as there are fewer particles, but the constant k stays.')),
    g1('a6', 35, 300, 0, 'Rắc vào một chút chất xúc tác phù hợp.', 'Sprinkle in a little of the right catalyst.', q('Có lối đi khác với ngọn đồi thấp hơn.', 'It opens another path with a lower hill.'))
  ];
  var HT = [q('Bên trái', 'The left one'), q('Ngang nhau', 'Both alike'), q('Bên phải', 'The right one')];
  function g2(id, l, m, answer, v, e, why) { return { id: id, game: 'heat', l: l, m: m, opts: HT, answer: answer, ask: q(v, e), why: why }; }
  var HEATS = [
    g2('b1', [30, 300], [80, 300], 2, 'Trái: đồi thấp. Phải: đồi cao. Nhiệt độ đầu như nhau.', 'Left: low hill. Right: high hill. Same starting temperature.', q('Đồi cao thì lúc đầu gần như không ai qua, nóng lên là khác hẳn.', 'Hardly any clear a high hill at first, so warming matters more.')),
    g2('b2', [90, 300], [40, 300], 0, 'Trái: đồi rất cao. Phải: đồi vừa. Nhiệt độ đầu như nhau.', 'Left: very high hill. Right: medium hill. Same starting temperature.', q('Eₐ càng lớn càng nhạy với nhiệt độ.', 'The larger Eₐ is, the more temperature counts.')),
    g2('b3', [60, 260], [60, 500], 0, 'Hai đồi bằng nhau. Trái đang lạnh, phải đã rất nóng.', 'Equal hills. The left is cold, the right is already very hot.', q('Đang lạnh thì thêm vài độ đáng kể hơn.', 'When it is cold, a few more degrees count for more.')),
    g2('b4', [60, 300], [60, 300], 1, 'Hai đồi bằng nhau, nhiệt độ đầu cũng bằng nhau.', 'Equal hills and equal starting temperatures.', q('Cùng đồi, cùng nhiệt độ thì cùng nhạy.', 'Same hill, same temperature, same response.')),
    g2('b5', [45, 310], [45, 310], 1, 'Cùng một phản ứng, bên trái dùng bình to gấp đôi.', 'The same reaction, with a flask twice as big on the left.', q('Bình to hay nhỏ không đổi được chiều cao đồi.', 'The size of the flask does not change the hill.')),
    g2('b6', [50, 700], [50, 280], 2, 'Hai đồi bằng nhau. Trái trong lò nung, phải trong tủ mát.', 'Equal hills. The left is in a furnace, the right in a cool box.', q('Trong lò nung, phần lớn hạt vốn đã khoẻ rồi.', 'In the furnace many particles are strong already.'))
  ];
  var GAMES = [
    { id: 'rate', task: 'c10ar-t1', name: q('Hằng số k ra sao', 'What of the constant k'), rule: q('k là tốc độ khi mọi nồng độ bằng 1. Làm việc này thì k đổi thế nào?', 'k is the rate when each concentration is 1. How does this step change k?'), cases: RATES },
    { id: 'heat', task: 'c10ar-t2', name: q('Ai nhạy nóng hơn', 'Which feels heat more'), rule: q('Cùng nóng thêm 10 độ. Phản ứng nào nhanh lên gấp nhiều lần hơn?', 'Both warm up by 10 degrees. Which reaction speeds up by more times?'), cases: HEATS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function hill(x, w, ea, fill) { var top = 214 - ea * 3, m = x + w / 2; return '<path d="M' + x + ',214 Q' + (m - w * 0.2) + ',214 ' + (m - w * 0.14) + ',' + ((214 + top) / 2) + ' Q' + (m - w * 0.08) + ',' + top + ' ' + m + ',' + top + ' Q' + (m + w * 0.08) + ',' + top + ' ' + (m + w * 0.14) + ',' + ((214 + top) / 2) + ' Q' + (m + w * 0.2) + ',214 ' + (x + w) + ',214 Z" fill="' + fill + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>'; }
  function ball(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="8" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function heatCol(t) { return t > 450 ? '#fca5a5' : t > 320 ? '#fdba74' : t < 290 ? '#bfdbfe' : '#e2e8f0'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, m;
    if (c.game === 'rate') {
      s += hill(30, 240, done ? c.ea : 50, done ? heatCol(c.t) : '#e2e8f0') + path('M30,214 H270', INK, 5);
      m = !done || n === 1 ? 2 : n === 0 ? 5 : 1;
      for (i = 0; i < 6; i += 1) s += ball(44 + (i % 3) * 20, 200 - Math.floor(i / 3) * 20, BLUE);
      if (!done) return s + big(334, 170, '?', RED, 90);
      for (i = 0; i < m; i += 1) s += ball(214 + (i % 3) * 20, 200 - Math.floor(i / 3) * 20, ORANGE);
      s += '<g class="found" data-n="' + n + '">';
      if (n === 0) s += path('M334,190 V90 M306,118 L334,88 L362,118', GREEN, 13);
      else if (n === 1) s += path('M302,122 H366 M302,154 H366', INK, 13);
      else s += path('M334,88 V188 M306,160 L334,190 L362,160', ORANGE, 13);
      return s + '</g>';
    }
    s += hill(24, 160, Math.min(c.l[0], 60), done && n === 0 ? '#86efac' : heatCol(c.l[1])) + hill(216, 160, Math.min(c.m[0], 60), done && n === 2 ? '#86efac' : heatCol(c.m[1])) + path('M200,40 V96 M200,176 V236', '#94a3b8', 4);
    if (!done) return s + '<circle cx="200" cy="136" r="30" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' + big(200, 150, '?', RED, 42);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 1) return s + '<circle cx="200" cy="136" r="30" fill="#86efac" stroke="' + INK + '" stroke-width="5"/>' + path('M186,128 H214 M186,144 H214', INK, 6) + '</g>';
    i = n === 0 ? 104 : 296;
    return s + path('M' + (i - 18) + ',240 L' + (i - 4) + ',256 L' + (i + 22) + ',226', GREEN, 10) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-arrhenius-w', '.c10ar .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10ar .wk-seg{flex-wrap:wrap}.c10ar .wk-seg button{min-height:46px;min-width:48px}.c10ar .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10ar'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, RATES: RATES, HEATS: HEATS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-arrhenius/hill-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

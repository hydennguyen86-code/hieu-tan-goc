/* Widget for c12-alkali: (1) flame colour by metal ion; (2) which sodium salt fits the use.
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
  /** flame game: colour depends on the metal ion only. salt game: chloride = table salt, gives gas on mild heating = baking soda, otherwise washing soda. */
  var FLAME = { Li: 0, Na: 1, K: 2 }, COLOR = ['#dc2626', '#facc15', '#a78bfa'];
  function flame(c) { return FLAME[c.metal]; }
  function salt(c) { return c.chloride ? 0 : c.gas ? 1 : 2; }
  function found(c) { return c.game === 'flame' ? flame(c) : salt(c); }
  var FL = [q('Đỏ', 'Red'), q('Vàng', 'Yellow'), q('Tím nhạt', 'Pale violet')];
  function m(id, metal, v, e, answer, why) { return { id: id, game: 'flame', metal: metal, opts: FL, answer: answer, ask: q('Rắc ' + v + ' vào ngọn lửa xanh. Lửa đổi sang màu gì?', 'Sprinkle ' + e + ' into a blue flame. What colour does it turn?'), why: why }; }
  var FLAMES = [
    m('a1', 'Li', 'LiCl', 'LiCl', 0, q('Li cho màu đỏ, người ta dùng làm pháo sáng.', 'Li burns red and is used in flares.')),
    m('a2', 'K', 'KNO₃', 'KNO₃', 2, q('K cho màu tím nhạt, dễ bị màu khác lấn át.', 'K gives pale violet, easily hidden by other colours.')),
    m('a3', 'K', 'tro củi đã lọc sạch sodium', 'wood ash cleaned of sodium', 2, q('Tro củi có nhiều K₂CO₃.', 'Wood ash is rich in K₂CO₃.')),
    m('a4', 'Na', 'muối ăn', 'table salt', 1, q('Na⁺ có trong muối, màu này rất mạnh.', 'Salt holds Na⁺, and its colour is very strong.')),
    m('a5', 'Na', 'baking soda', 'baking soda', 1, q('NaHCO₃ khác muối ăn, nhưng cùng có Na⁺.', 'NaHCO₃ is not table salt, but it has Na⁺ too.')),
    m('a6', 'Li', 'Li₂CO₃', 'Li₂CO₃', 0, q('Đổi phần âm, giữ Li⁺ thì màu không đổi.', 'Change the minus part, keep Li⁺, and the colour stays.'))
  ];
  var SA = [q('NaCl', 'NaCl'), q('NaHCO₃', 'NaHCO₃'), q('Na₂CO₃', 'Na₂CO₃')];
  function s2(id, chloride, gas, v, e, answer, why) { return { id: id, game: 'salt', chloride: chloride, gas: gas, opts: SA, answer: answer, ask: q(v + '. Chất nào?', e + '. Which one?'), why: why }; }
  var SALTS = [
    s2('b1', false, false, 'Nấu chung với cát để làm thuỷ tinh', 'It is melted with sand to make glass', 2, q('Soda làm cát chảy ở nhiệt độ thấp hơn.', 'Washing soda makes sand melt at a lower temperature.')),
    s2('b2', true, false, 'Muối dưa, ướp cá', 'It pickles vegetables and cures fish', 0, q('Chất này lấy từ nước biển.', 'This one comes from sea water.')),
    s2('b3', true, false, 'Điện phân dung dịch thì được khí chlorine', 'Its solution gives chlorine gas on electrolysis', 0, q('Có chlorine bay ra thì trong muối phải có Cl⁻.', 'If chlorine comes out, there must be Cl⁻ in it.')),
    s2('b4', false, true, 'Trộn vào bột, hấp lên thì bánh nở', 'Mixed in dough, it makes buns rise when steamed', 1, q('Nóng lên thì sinh khí CO₂ thổi phồng bánh.', 'Heated, it gives CO₂ that puffs up the bun.')),
    s2('b5', false, true, 'Bột trong bình chữa cháy, gặp nóng sinh khí', 'Powder in an extinguisher that gives gas when hot', 1, q('Khí sinh ra ngay trong đám cháy.', 'The gas forms right in the fire.')),
    s2('b6', false, false, 'Chất rắn còn lại khi nung baking soda thật lâu', 'The solid left after heating baking soda for long', 2, q('CO₂ và hơi nước đã bay đi rồi.', 'CO₂ and steam have already left.'))
  ];
  var GAMES = [
    { id: 'flame', task: 'c12na-t1', name: q('Lửa màu gì', 'Flame colours'), rule: q('Màu do ion kim loại quyết định. Lithium, sodium, potassium mỗi thứ một màu.', 'The metal ion sets the colour. Lithium, sodium and potassium each have their own.'), cases: FLAMES },
    { id: 'salt', task: 'c12na-t2', name: q('Muối nào đây', 'Which salt'), rule: q('Hỏi: có chlorine không? Nung nhẹ có ra khí không?', 'Ask: does it hold chlorine? Does mild heat give gas?'), cases: SALTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function fire(x, y, k, c) { return '<path d="M' + x + ',' + y + ' Q' + (x - 44 * k) + ',' + (y - 34 * k) + ' ' + x + ',' + (y - 120 * k) + ' Q' + (x + 44 * k) + ',' + (y - 34 * k) + ' ' + x + ',' + y + ' Z" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c);
    if (c.game === 'flame') {
      s += '<rect x="166" y="206" width="68" height="46" rx="6" fill="#64748b" stroke="' + INK + '" stroke-width="4"/>';
      if (!done) return s + fire(200, 204, 1.2, '#60a5fa') + big(320, 140, '?', RED, 60);
      return s + '<g class="found" data-n="' + n + '">' + fire(200, 204, 1.35, COLOR[n]) + '</g>' + big(320, 146, c.metal + '⁺', INK, 40);
    }
    s += '<path d="M90,210 Q200,90 310,210 Z" fill="#fff" stroke="' + INK + '" stroke-width="4"/><path d="M60,212 H340" stroke="' + INK + '" stroke-width="6"/>';
    if (!done) return s + big(200, 90, '?', RED, 54);
    s += '<g class="found" data-n="' + n + '">' + big(200, 196, ['NaCl', 'NaHCO₃', 'Na₂CO₃'][n], INK, 30);
    if (n === 1) s += [[150, 92], [200, 66], [250, 92]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="13" fill="#e2e8f0" stroke="' + INK + '" stroke-width="3"/>'; }).join('');
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-alkali-w', '.c12na .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12na .wk-seg{flex-wrap:wrap}.c12na .wk-seg button{min-height:46px;min-width:48px}.c12na .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12na'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, FLAMES: FLAMES, SALTS: SALTS, flame: flame, salt: salt, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-alkali/flame-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

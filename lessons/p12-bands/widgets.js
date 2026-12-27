/* Widget for p12-bands: (1) conductor, semiconductor or insulator from the band gap; (2) what colour an LED glows.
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
  /** solid game: gap 0 is a metal, a small gap a semiconductor, a wide gap an insulator. colour game: the photon carries about the gap energy in eV. */
  function solid(c) { return c.gap === 0 ? 0 : c.gap < 4 ? 1 : 2; }
  function colour(c) { return c.gap >= 1.7 && c.gap <= 2.0 ? 0 : c.gap >= 2.6 && c.gap <= 2.9 ? 1 : 2; }
  function found(c) { return c.game === 'solid' ? solid(c) : colour(c); }
  var SD = [q('Dẫn điện', 'Conductor'), q('Bán dẫn', 'Semiconductor'), q('Cách điện', 'Insulator')];
  function s1(id, gap, answer, v, e, why) { return { id: id, game: 'solid', gap: gap, opts: SD, answer: answer, ask: q(v, e), why: why }; }
  var SOLIDS = [
    s1('a1', 0, 0, 'Dây đồng: hai vùng chồng lên nhau.', 'Copper wire: its two bands overlap.', q('Không có khe thì electron đi lại thoải mái.', 'With no gap, electrons roam freely.')),
    s1('a2', 5.5, 2, 'Kim cương: khe rộng 5,5 eV.', 'Diamond: a wide gap of 5.5 eV.', q('Khe quá rộng, hầu như không electron nào qua nổi.', 'The gap is so wide that hardly any electron gets across.')),
    s1('a3', 9, 2, 'Thuỷ tinh cửa sổ: khe rộng cỡ 9 eV.', 'Window glass: a gap of about 9 eV.', q('Vì vậy người ta dùng sứ, thuỷ tinh để đỡ dây điện.', 'That is why glass and china hold up power lines.')),
    s1('a4', 1.1, 1, 'Silicon trong chip điện thoại: khe hẹp 1,1 eV.', 'Silicon in a phone chip: a narrow gap of 1.1 eV.', q('Khe hẹp nên lúc dẫn lúc không, điều khiển được.', 'With a narrow gap it can be switched on and off.')),
    s1('a5', 0.7, 1, 'Germanium trong radio đời cũ: khe hẹp 0,7 eV.', 'Germanium in old radios: a narrow gap of 0.7 eV.', q('Bóng bán dẫn đầu tiên làm bằng germanium.', 'The first transistor was made of germanium.')),
    s1('a6', 0, 0, 'Lá nhôm gói đồ ăn: hai vùng chồng nhau.', 'Kitchen foil, aluminium: its bands overlap.', q('Kim loại nào cũng vậy.', 'All metals are like this.'))
  ];
  var CL = [q('Đỏ', 'Red'), q('Xanh dương', 'Blue'), q('Mắt không thấy', 'Eyes cannot see it')];
  function l2(id, gap, answer, v, e, why) { return { id: id, game: 'colour', gap: gap, opts: CL, answer: answer, ask: q(v, e), why: why }; }
  var LEDS = [
    l2('b1', 1.3, 2, 'LED trong cái điều khiển ti vi, khe 1,3 eV.', 'The LED in a TV remote, gap 1.3 eV.', q('Đó là hồng ngoại. Camera điện thoại có khi thấy được.', 'That is infrared. A phone camera can sometimes see it.')),
    l2('b2', 1.8, 0, 'LED báo nguồn trên ti vi, khe 1,8 eV.', 'The standby LED on a TV, gap 1.8 eV.', q('Khe hẹp vừa đủ cho màu có photon yếu nhất mắt thấy.', 'Just wide enough for the weakest photons eyes can see.')),
    l2('b3', 1.9, 0, 'LED đèn hậu xe đạp, khe 1,9 eV.', 'A bicycle’s rear LED, gap 1.9 eV.', q('Đèn hậu cần màu này để người sau biết mà tránh.', 'Rear lights use this colour to warn those behind.')),
    l2('b4', 2.7, 1, 'Gallium nitride pha indium, khe 2,7 eV.', 'Gallium nitride with indium, gap 2.7 eV.', q('Đây là loại tinh thể người ta tìm rất lâu.', 'This is the crystal people hunted for so long.')),
    l2('b5', 2.8, 1, 'Chip bên trong bóng LED trắng, khe 2,8 eV.', 'The chip inside a white LED bulb, gap 2.8 eV.', q('Bóng trắng có lõi màu này, phủ thêm bột màu vàng.', 'A white bulb has this colour at its core under a yellow powder.')),
    l2('b6', 4.5, 2, 'LED diệt khuẩn, khe 4,5 eV.', 'A germ-killing LED, gap 4.5 eV.', q('Đó là tử ngoại, hại mắt và da. Không nhìn vào.', 'That is ultraviolet. It harms eyes and skin. Do not look.'))
  ];
  var GAMES = [
    { id: 'solid', task: 'p12bd-t1', name: q('Dẫn hay không dẫn', 'Does it conduct'), rule: q('Không có khe: dẫn điện. Khe hẹp: bán dẫn. Khe rộng: cách điện.', 'No gap: conductor. Narrow gap: semiconductor. Wide gap: insulator.'), cases: SOLIDS },
    { id: 'colour', task: 'p12bd-t2', name: q('LED sáng màu gì', 'What colour is the LED'), rule: q('Mắt thấy được photon từ chừng 1,7 eV (đỏ) tới 3,1 eV (tím).', 'Eyes see photons from about 1.7 eV (red) to 3.1 eV (violet).'), cases: LEDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function dots(y, n, k) { var s = '', i; for (i = 0; i < n; i += 1) s += '<circle cx="' + (62 + i * k) + '" cy="' + y + '" r="7" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="3"/>'; return s; }
  function draw(c, done) {
    var n = found(c), isS = c.game === 'solid', h = isS ? Math.min(c.gap, 7) * 15 : c.gap * 21, lo = 192, s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>';
    s += '<rect x="42" y="' + lo + '" width="140" height="52" fill="#93c5fd" stroke="' + INK + '" stroke-width="4"/><rect x="42" y="' + Math.round(lo - h - (c.gap ? 52 : 36)) + '" width="140" height="52" fill="' + (c.gap ? '#fef3c7' : '#bfdbfe') + '" fill-opacity="0.85" stroke="' + INK + '" stroke-width="4"/>' + dots(218, 6, 20);
    if (!done) return s + big(290, 172, '?', RED, 100);
    s += '<g class="found" data-n="' + n + '">';
    if (isS) {
      if (n === 0) s += dots(174, 4, 28) + path('M232,142 H344 M322,120 L346,142 L322,164', GREEN, 13);
      else if (n === 1) s += '<circle cx="112" cy="' + Math.round(lo - h - 24) + '" r="7" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="3"/>' + path('M232,142 H258 M274,142 H300 M316,142 H346 M326,122 L348,142 L326,162', ORANGE, 11);
      else s += path('M252,102 L332,182 M332,102 L252,182', RED, 14);
    } else {
      s += path('M112,' + Math.round(lo - h - 4) + ' V' + (lo + 14) + ' M102,' + (lo + 2) + ' L112,' + (lo + 16) + ' L122,' + (lo + 2), INK, 5);
      s += '<circle cx="290" cy="142" r="50" fill="' + ['#ef4444', '#2563eb', '#e2e8f0'][n] + '" stroke="' + INK + '" stroke-width="6"/>';
      if (n === 2) s += path('M262,142 Q290,112 318,142 Q290,172 262,142 Z M256,176 L324,108', INK, 7);
      else s += path('M290,72 V54 M290,212 V230 M220,142 H202 M360,142 H378', ['#ef4444', '#2563eb'][n], 8);
    }
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-bands-w', '.p12bd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12bd .wk-seg{flex-wrap:wrap}.p12bd .wk-seg button{min-height:46px;min-width:48px}.p12bd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12bd'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SOLIDS: SOLIDS, LEDS: LEDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-bands/gap-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

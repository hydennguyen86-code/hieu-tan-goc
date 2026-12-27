/* Widget for c12-polymer: (1) addition, condensation or no chain; (2) thermoplastic, thermoset or sharp melting on heating.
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
  /** join game: C=C adds up, two reactive ends condense, otherwise no chain. heat game: thermoplastic, thermoset, or a small-molecule/metal solid with a sharp melting point. */
  function joins(c) { return c.dbl ? 0 : c.ends > 1 ? 1 : 2; }
  function heats(c) { return c.net === 'chain' ? 0 : c.net === 'mesh' ? 1 : 2; }
  function found(c) { return c.game === 'join' ? joins(c) : heats(c); }
  var JOIN = [q('Trùng hợp', 'Addition'), q('Trùng ngưng', 'Condensation'), q('Không thành mạch', 'No chain')];
  function j(id, dbl, ends, v, e, answer, why) { return { id: id, game: 'join', dbl: dbl, ends: ends, opts: JOIN, answer: answer, ask: q(v + ' nối thành mạch bằng cách nào?', 'How does ' + e + ' join into a chain?'), why: why }; }
  var JOINS = [
    j('a1', true, 0, 'Ethylene, CH₂=CH₂,', 'ethylene, CH₂=CH₂,', 0, q('Nối đôi mở ra, tay thừa nắm phân tử kế bên.', 'The double bond opens and its spare hand takes the next molecule.')),
    j('a2', false, 0, 'Ethane, CH₃–CH₃,', 'ethane, CH₃–CH₃,', 2, q('Không có nối đôi, cũng không có nhóm để nối.', 'It has no double bond and no group to join with.')),
    j('a3', false, 1, 'Ethanol, C₂H₅OH,', 'ethanol, C₂H₅OH,', 2, q('Chỉ một đầu nối được, nối xong là hết.', 'With one working end, it joins once and stops.')),
    j('a4', false, 2, 'Một diamine và một diacid', 'a diamine with a diacid', 1, q('Mỗi chất có hai đầu, mỗi lần nối nhả ra nước.', 'Each has two ends, and every join gives off water.')),
    j('a5', false, 2, 'H₂N–[CH₂]₅–COOH', 'H₂N–[CH₂]₅–COOH', 1, q('Đầu NH₂ nối đầu COOH, nhả ra nước.', 'NH₂ joins COOH and gives off water.')),
    j('a6', true, 0, 'Vinyl chloride, CH₂=CHCl,', 'vinyl chloride, CH₂=CHCl,', 0, q('Có nối đôi thì mở ra nối được. Mạch này là PVC.', 'A double bond can open and join. The chain is PVC.'))
  ];
  var HEAT = [q('Mềm dần, đúc lại được', 'Softens, can be remoulded'), q('Không mềm, rồi cháy', 'Stays hard, then chars'), q('Chảy ở đúng một nhiệt độ', 'Melts at one temperature')];
  function h(id, net, v, e, answer, why) { return { id: id, game: 'heat', net: net, opts: HEAT, answer: answer, ask: q(v + ' nóng dần lên thì sao?', 'What happens to ' + e + ' as it heats up?'), why: why }; }
  var HEATS = [
    h('b1', 'small', 'Viên nước đá', 'an ice cube', 2, q('Các phân tử nhỏ, giống hệt nhau, rời ra cùng lúc.', 'Small, equal molecules come loose all at once.')),
    h('b2', 'chain', 'Hộp nhựa PP', 'a PP food box', 0, q('Các mạch rời nhau nên trượt qua nhau được.', 'The chains are separate, so they can slide past one another.')),
    h('b3', 'chain', 'Ống nước PVC', 'a PVC pipe', 0, q('Thợ hơ nóng ống cho mềm để uốn cong.', 'Plumbers warm the pipe until it is soft enough to bend.')),
    h('b4', 'mesh', 'Cán chảo màu đen', 'a black pan handle', 1, q('Mạch nối thành lưới ba chiều nên không trượt được.', 'The chains form a three-dimensional net and cannot slide.')),
    h('b5', 'mesh', 'Vỏ lốp xe', 'a car tyre', 1, q('Cao su lốp đã được khâu thành lưới bằng sulfur.', 'Tyre rubber has been stitched into a net with sulfur.')),
    h('b6', 'small', 'Thiếc hàn nguyên chất', 'pure tin solder', 2, q('Kim loại nguyên chất chảy ở một nhiệt độ xác định.', 'A pure metal melts at one definite temperature.'))
  ];
  var GAMES = [
    { id: 'join', task: 'c12po-t1', name: q('Nối kiểu nào', 'Which way to join'), rule: q('Có nối đôi thì cộng vào nhau. Có hai đầu phản ứng thì nối và nhả ra phân tử nhỏ.', 'A double bond adds on. Two reactive ends join and give off a small molecule.'), cases: JOINS },
    { id: 'heat', task: 'c12po-t2', name: q('Hơ nóng thì sao', 'When it heats up'), rule: q('Chỉ đoán thôi, đừng tự đốt nhựa: khói rất độc.', 'Just guess; never burn plastic yourself, as the smoke is toxic.'), cases: HEATS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function bead(x, y, r, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" stroke="' + INK + '" stroke-width="4"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, k;
    if (c.game === 'join') {
      for (i = 0; i < 3; i += 1) s += bead(80 + i * 120, 74, 26, '#fde68a') + (c.dbl ? path('M' + (68 + i * 120) + ',66 H' + (92 + i * 120) + ' M' + (68 + i * 120) + ',82 H' + (92 + i * 120), '#dc2626', 5) : '');
      if (!done) return s + big(200, 220, '?', RED, 54);
      s += '<g class="found" data-n="' + n + '">';
      if (n < 2) s += path('M106,196 H174 M226,196 H294 M20,196 H54 M346,196 H380', '#16a34a', 9);
      for (i = 0; i < 3; i += 1) s += bead(80 + i * 120, 196, 26, n === 2 ? '#e2e8f0' : '#86efac');
      if (n === 1) s += bead(140, 244, 9, '#38bdf8') + bead(260, 244, 9, '#38bdf8');
      return s + '</g>';
    }
    if (c.net === 'small') { for (i = 0; i < 6; i += 1) for (k = 0; k < 3; k += 1) s += bead(100 + i * 40, 40 + k * 34, 11, '#bae6fd'); }
    else { for (k = 0; k < 3; k += 1) s += path('M60,' + (40 + k * 36) + ' H340', '#7c3aed', 8); if (c.net === 'mesh') s += path('M110,40 V76 M200,40 V76 M290,40 V76 M150,76 V112 M250,76 V112', '#eab308', 8); }
    if (!done) return s + big(200, 220, '?', RED, 54);
    return s + '<g class="found" data-n="' + n + '">' + (n === 0 ? path('M60,184 Q110,150 160,184 Q210,218 260,184 Q300,156 340,184 M60,224 Q120,190 180,224 Q240,258 340,218', '#7c3aed', 8) : n === 1 ? '<rect x="110" y="166" width="180" height="70" rx="12" fill="#1e293b" stroke="' + INK + '" stroke-width="4"/>' : '<path d="M90,226 Q200,186 310,226 Q200,254 90,226 Z" fill="#38bdf8" stroke="' + INK + '" stroke-width="4"/>') + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c12-polymer-w', '.c12po .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c12po .wk-seg{flex-wrap:wrap}.c12po .wk-seg button{min-height:46px;min-width:48px}.c12po .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c12po'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, JOINS: JOINS, HEATS: HEATS, joins: joins, heats: heats, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c12-polymer/link-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

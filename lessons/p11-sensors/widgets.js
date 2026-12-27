/* Widget for p11-sensors: (1) how a sensor shares volts with a fixed resistor; (2) what a circuit with two set levels does.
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
  /** share game: a sensor in series with a fixed resistor; does its share of the volts rise (0), fall (1) or stay (2)? climate game: two set levels; 0 heater, 1 fan, 2 rest. */
  /** light and heat: -1 less, 0 unchanged, 1 more. LDR resistance falls with light; NTC resistance falls with heat. */
  function resist(c) { return -(c.sensor === 'light' ? c.light : c.heat); }
  function share(c) { var d = resist(c); return d > 0 ? 0 : d < 0 ? 1 : 2; }
  function climate(c) { return c.now < c.low ? 0 : c.now > c.high ? 1 : 2; }
  function found(c) { return c.game === 'share' ? share(c) : climate(c); }
  var SH = [q('Tăng', 'Rises'), q('Giảm', 'Falls'), q('Như cũ', 'Stays')];
  function s1(id, sensor, light, heat, answer, v, e, why) { return { id: id, game: 'share', sensor: sensor, light: light, heat: heat, opts: SH, answer: answer, ask: q(v, e), why: why }; }
  var SHARES = [
    s1('a1', 'light', -1, 0, 0, 'Quang trở: mây đen kéo tới che nắng.', 'Light sensor: dark clouds cover the sun.', q('Tối hơn, điện trở lớn hơn, giữ nhiều vôn hơn.', 'Darker means more resistance and more volts held.')),
    s1('a2', 'light', 0, 1, 2, 'Quang trở: phòng ấm lên, đèn vẫn sáng như cũ.', 'Light sensor: the room warms, the lamp is unchanged.', q('Nó chỉ để ý ánh sáng.', 'It minds light alone.')),
    s1('a3', 'heat', 1, 0, 2, 'Cảm biến nhiệt NTC: bật thêm bóng đèn ở xa.', 'NTC heat sensor: a faraway lamp is switched on.', q('Nhiệt độ ở cảm biến không đổi.', 'The sensor’s temperature has not changed.')),
    s1('a4', 'heat', 0, 1, 1, 'Cảm biến nhiệt NTC: áp vào cốc nước nóng.', 'NTC heat sensor: pressed against a hot cup.', q('Nóng lên thì điện trở nhỏ, giữ ít vôn hơn.', 'Hotter means less resistance and fewer volts held.')),
    s1('a5', 'light', 1, 0, 1, 'Quang trở: kéo rèm cho nắng vào.', 'Light sensor: the curtain is drawn back.', q('Sáng hơn thì dòng điện qua dễ hơn.', 'Brighter lets current through more easily.')),
    s1('a6', 'heat', 0, -1, 0, 'Cảm biến nhiệt NTC: bỏ vào ngăn đá.', 'NTC heat sensor: put in the freezer.', q('Lạnh đi thì điện trở tăng.', 'Colder raises its resistance.'))
  ];
  var DO = [q('Sưởi', 'Heat'), q('Quạt', 'Fan'), q('Nghỉ', 'Rest')];
  function k2(id, now, low, high, answer, why) { return { id: id, game: 'climate', now: now, low: low, high: high, opts: DO, answer: answer, ask: q('Đang ' + now + ' °C. Đặt: dưới ' + low + ' thì sưởi, trên ' + high + ' thì quạt.', 'Now ' + now + ' °C. Set: heat below ' + low + ', fan above ' + high + '.'), why: why }; }
  var ROOMS = [
    k2('b1', 26, 20, 30, 2, q('Nằm giữa hai mức thì máy không làm gì.', 'Between the two levels nothing runs.')),
    k2('b2', 17, 20, 30, 0, q('Thấp hơn mức dưới.', 'Below the lower level.')),
    k2('b3', 23, 24, 32, 0, q('Vẫn 23 độ, nhưng mức dưới đã được nâng lên 24.', 'Still 23 degrees, but the lower level was raised to 24.')),
    k2('b4', 34, 20, 30, 1, q('Vượt mức trên.', 'Above the upper level.')),
    k2('b5', 27, 18, 26, 1, q('Chỉ hơn 1 độ, vậy cũng đủ để mạch bật.', 'Just 1 degree over, yet enough to switch on.')),
    k2('b6', 29, 24, 32, 2, q('Đổi mức đặt thì cùng độ nóng, máy lại xử khác.', 'Change the levels and the same warmth gets another answer.'))
  ];
  var GAMES = [
    { id: 'share', task: 'p11sn-t1', name: q('Số vôn đổi sao', 'How the volts change'), rule: q('Cảm biến nối tiếp một điện trở cố định. Số vôn trên cảm biến sẽ thế nào?', 'The sensor is in series with a fixed resistor. What happens to the volts across the sensor?'), cases: SHARES },
    { id: 'climate', task: 'p11sn-t2', name: q('Máy sẽ làm gì', 'What the machine does'), rule: q('So nhiệt độ đo được với hai mức đã đặt.', 'Compare the reading with the two set levels.'), cases: ROOMS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, y;
    if (c.game === 'share') {
      s += path('M40,230 V44 H150 V76 M150,206 V230 H40', INK, 5) + path('M24,128 H56 M32,146 H48', INK, 7) + '<rect x="32" y="131" width="16" height="12" fill="#f1f5f9"/>';
      s += '<rect x="132" y="76" width="36" height="50" rx="4" fill="#cbd5e1" stroke="' + INK + '" stroke-width="4"/>' + path('M150,126 V150', INK, 5);
      s += '<circle cx="150" cy="178" r="28" fill="' + (c.sensor === 'light' ? '#fef08a' : '#fecaca') + '" stroke="' + INK + '" stroke-width="4"/>';
      if (c.sensor === 'light') s += path('M136,192 V166 H146 V190 H156 V166 H166 V192', INK, 4); else s += path('M150,160 V186', RED, 7) + '<circle cx="150" cy="190" r="8" fill="' + RED + '"/>';
      if (!done) return s + big(292, 180, '?', RED, 100);
      s += '<g class="found" data-n="' + n + '">' + path('M224,226 H372', INK, 5) + '<rect x="240" y="136" width="42" height="88" fill="#94a3b8" stroke="' + INK + '" stroke-width="3"/>';
      y = [80, 180, 136][n];
      return s + '<rect x="314" y="' + y + '" width="42" height="' + (224 - y) + '" fill="' + [GREEN, ORANGE, BLUE][n] + '" stroke="' + INK + '" stroke-width="3"/></g>';
    }
    function at(t) { return 236 - (t - 14) * 9; }
    s += '<rect x="70" y="30" width="34" height="212" rx="16" fill="#fff" stroke="' + INK + '" stroke-width="4"/><rect x="77" y="' + at(c.now) + '" width="20" height="' + (236 - at(c.now)) + '" rx="6" fill="' + RED + '"/>';
    s += path('M58,' + at(c.low) + ' H134', BLUE, 6) + path('M58,' + at(c.high) + ' H134', ORANGE, 6);
    if (!done) return s + big(270, 176, '?', RED, 100);
    s += '<g class="found" data-n="' + n + '">';
    if (n === 0) { s += '<rect x="200" y="86" width="140" height="106" rx="10" fill="#7f1d1d" stroke="' + INK + '" stroke-width="5"/>'; for (i = 0; i < 4; i++) s += path('M' + (225 + i * 30) + ',104 V174', '#fb923c', 9); }
    else if (n === 1) s += '<circle cx="270" cy="126" r="74" fill="#e0f2fe" stroke="' + INK + '" stroke-width="5"/><path d="M270,126 Q236,88 270,62 Q300,84 270,126 Q322,120 330,152 Q302,172 270,126 Q256,176 222,166 Q214,134 270,126 Z" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="3"/>' + path('M270,200 V236 M232,238 H308', INK, 7);
    else s += path('M210,136 H330', '#64748b', 14);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-sensors-w', '.p11sn .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11sn .wk-seg{flex-wrap:wrap}.p11sn .wk-seg button{min-height:46px;min-width:48px}.p11sn .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11sn'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SHARES: SHARES, ROOMS: ROOMS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-sensors/sensor-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

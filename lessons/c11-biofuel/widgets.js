/* Widget for c11-biofuel: (1) where the carbon in a fuel came from; (2) whether using a fuel this way is fine, too thick or dangerous.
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
  /** carbon game: no carbon at all, carbon buried long ago, or carbon a plant took in lately. tank game: dangerous first, then too thick, else fine. */
  function carbon(c) { return c.none ? 2 : c.old ? 1 : 0; }
  function tank(c) { return c.danger ? 2 : c.thick ? 1 : 0; }
  function found(c) { return c.game === 'carbon' ? carbon(c) : tank(c); }
  var CB = [q('Cây vừa lấy từ không khí', 'Plants just took it from the air'), q('Chôn dưới đất từ xưa', 'Buried long ago'), q('Không có carbon', 'There is no carbon')];
  function c1(id, f, answer, v, e, why) { return { id: id, game: 'carbon', none: f === 'none', old: f === 'old', opts: CB, answer: answer, ask: q(v, e), why: why }; }
  var CARBONS = [
    c1('a1', '', 0, 'Biodiesel làm từ dầu chiên cũ.', 'Biodiesel made from used frying oil.', q('Dầu ăn ép từ hạt, hạt lớn lên nhờ CO₂.', 'The oil came from seeds, and seeds grow on CO₂.')),
    c1('a2', 'none', 2, 'Hydrogen tách từ nước bằng điện mặt trời.', 'Hydrogen split from water with solar power.', q('H₂ cháy chỉ ra hơi nước.', 'H₂ burns to water vapour alone.')),
    c1('a3', 'none', 2, 'Ammonia NH₃ dùng cho tàu biển.', 'Ammonia, NH₃, for ships.', q('Trong NH₃ chỉ có N và H.', 'NH₃ holds just N and H.')),
    c1('a4', 'old', 1, 'Khí làm từ than đá và hơi nước.', 'Gas made from coal and steam.', q('Than là cây bị vùi từ thời rất xa xưa.', 'Coal is plants buried in the distant past.')),
    c1('a5', 'old', 1, 'Xăng chưng cất từ dầu mỏ.', 'Petrol distilled from crude oil.', q('Dầu mỏ hình thành từ sinh vật biển cổ xưa.', 'Crude oil formed from ancient sea life.')),
    c1('a6', '', 0, 'Biogas từ hầm phân heo.', 'Biogas from a pig-manure tank.', q('Heo ăn cám, cám từ cây.', 'Pigs eat bran, and bran comes from plants.'))
  ];
  var TK = [q('Ổn', 'Fine'), q('Đặc quá, máy tắc', 'Too thick, it clogs'), q('Nguy hiểm, không làm', 'Dangerous, do not')];
  function t2(id, f, answer, v, e, why) { return { id: id, game: 'tank', danger: f === 'danger', thick: f === 'thick', opts: TK, answer: answer, ask: q(v, e), why: why }; }
  var TANKS = [
    t2('b1', 'danger', 2, 'Tự nấu methanol với xút trên bếp ga ở nhà.', 'Cooking methanol with caustic soda on a gas stove at home.', q('Hơi methanol độc và bắt lửa. Xút gây bỏng.', 'Methanol vapour is poisonous and catches fire. Caustic soda burns.')),
    t2('b2', '', 0, 'Dầu diesel ở cây xăng, pha một ít biodiesel đạt chuẩn.', 'Diesel from a fuel station with a little approved biodiesel in it.', q('Pha ít và đúng chuẩn thì máy diesel chạy bình thường.', 'A small, approved share runs well in diesel engines.')),
    t2('b3', '', 0, 'Máy phát điện diesel dùng đúng loại dầu ghi trong sách hướng dẫn.', 'A diesel generator on the fuel named in its manual.', q('Sách hướng dẫn cho biết máy chịu được loại nào.', 'The manual says what the engine can take.')),
    t2('b4', 'thick', 1, 'Rót thẳng dầu chiên vào xe tải diesel.', 'Pouring frying oil straight into a diesel lorry.', q('Dầu ăn đặc, phun không thành sương, để lại muội.', 'Cooking oil is thick, sprays badly and leaves soot.')),
    t2('b5', 'thick', 1, 'Biodiesel nguyên chất trong đêm lạnh trên núi.', 'Pure biodiesel on a freezing mountain night.', q('Lạnh thì nó vẩn đục rồi đông như mỡ.', 'In the cold it clouds, then sets like fat.')),
    t2('b6', 'danger', 2, 'Ủ than cháy âm ỉ trong phòng đóng kín.', 'Leaving coal smouldering in a closed room.', q('Khí CO không mùi, làm người ta ngất rồi chết.', 'CO has no smell; people faint, then die.'))
  ];
  var GAMES = [
    { id: 'carbon', task: 'c11fu-t1', name: q('Carbon từ đâu ra', 'Where the carbon is from'), rule: q('Lần ngược lại: chất này làm từ gì, và cái đó từ đâu mà có?', 'Trace it back: what is it made from, and where did that come from?'), cases: CARBONS },
    { id: 'tank', task: 'c11fu-t2', name: q('Dùng vậy ổn không', 'Is that all right'), rule: q('Hỏi trước: có độc, có cháy nổ không? Rồi mới hỏi: có đặc quá không?', 'First ask: could it poison or explode? Then ask: is it too thick?'), cases: TANKS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), isC = c.game === 'carbon';
    s += '<rect x="60" y="72" width="104" height="142" rx="12" fill="' + (isC ? '#fde68a' : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="6"/><rect x="82" y="50" width="34" height="22" rx="4" fill="#94a3b8" stroke="' + INK + '" stroke-width="5"/>' + path('M116,60 H138 V72', INK, 6);
    s += '<path d="M112,104 Q142,138 138,160 Q134,188 112,188 Q90,188 86,160 Q82,138 112,104 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
    if (!done) return s + big(290, 172, '?', RED, 100);
    s += '<g class="found" data-n="' + n + '">';
    if (isC) {
      if (n === 0) s += path('M290,214 V120', GREEN, 10) + '<path d="M290,150 Q306,96 354,104 Q346,152 290,150 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/><path d="M290,176 Q274,126 226,136 Q236,182 290,176 Z" fill="#4ade80" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
      else if (n === 1) s += '<rect x="222" y="82" width="136" height="36" fill="#bbf7d0" stroke="' + INK + '" stroke-width="4"/><rect x="222" y="118" width="136" height="50" fill="#d6b48a" stroke="' + INK + '" stroke-width="4"/><rect x="222" y="168" width="136" height="42" fill="#1e293b" stroke="' + INK + '" stroke-width="4"/>';
      else s += '<circle cx="290" cy="142" r="54" fill="#fff" stroke="' + INK + '" stroke-width="6"/>' + big(290, 163, 'H', BLUE, 60);
    } else if (n === 0) s += path('M246,146 L280,182 L342,100', GREEN, 15);
    else if (n === 1) s += '<rect x="216" y="112" width="148" height="64" fill="#fff" stroke="' + INK + '" stroke-width="6"/><path d="M274,115 H318 Q304,130 314,144 Q302,158 316,173 H270 Q282,158 272,144 Q284,130 274,115 Z" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' + path('M230,144 H258 M248,133 L260,144 L248,155', BLUE, 7) + path('M334,132 L352,156 M352,132 L334,156', RED, 7);
    else s += '<path d="M290,84 L356,204 H224 Z" fill="#fecaca" stroke="' + RED + '" stroke-width="8" stroke-linejoin="round"/>' + path('M290,122 V162 M290,180 V184', RED, 11);
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-biofuel-w', '.c11fu .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11fu .wk-seg{flex-wrap:wrap}.c11fu .wk-seg button{min-height:46px;min-width:48px}.c11fu .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11fu'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CARBONS: CARBONS, TANKS: TANKS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-biofuel/fuel-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

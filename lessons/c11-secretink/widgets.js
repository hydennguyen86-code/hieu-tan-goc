/* Widget for c11-secretink: (1) heat, pH or ultraviolet makes the ink show; (2) reversible, permanent, or just while lit.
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
  /** show game: k = 0 heat, 1 pH change, 2 ultraviolet lamp. back game: w = 0 reversible, 1 permanent, 2 just while lit. */
  function found(c) { return c.game === 'show' ? c.k : c.w; }
  var WAYS = [q('Hơ nóng', 'Warm it'), q('Đổi độ chua', 'Change the pH'), q('Rọi đèn cực tím', 'Shine ultraviolet')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'show', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Viết bằng nước chanh, để khô', 'Written in lemon juice, then dried', q('Nóng lên thì chữ ngả nâu trước giấy.', 'With heat the words brown before the paper.')),
    g1('a2', 2, 2, 'Viết bằng bút mực phát quang không màu', 'Written with a colourless glow pen', q('Ánh sáng thường thì không thấy gì.', 'In normal light there is nothing to see.')),
    g1('a3', 2, 2, 'Viết bằng nước tonic có quinine', 'Written in tonic water, which has quinine', q('Quinine sáng xanh dưới đèn cực tím.', 'Quinine glows blue under ultraviolet.')),
    g1('a4', 1, 1, 'Viết bằng baking soda, rồi xịt nước nghệ', 'Written in baking soda, then sprayed with turmeric water', q('Chỗ có kiềm, nghệ từ vàng sang đỏ nâu.', 'Where there is alkali, yellow turmeric turns red-brown.')),
    g1('a5', 1, 1, 'Viết bằng giấm, rồi xịt nước bắp cải tím', 'Written in vinegar, then sprayed with red-cabbage water', q('Chỗ có axit thì hoá hồng.', 'Where there is acid it goes pink.')),
    g1('a6', 0, 0, 'Viết bằng sữa, để khô', 'Written in milk, then dried', q('Đường và đạm trong sữa dễ ngả nâu.', 'Sugar and protein in milk brown easily.'))
  ];
  var BACKS = [q('Đổi lại được', 'It can change back'), q('Không đổi lại được', 'It cannot change back'), q('Chỉ hiện lúc rọi đèn', 'Shows just while lit')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'back', w: w, opts: BACKS, answer: answer, ask: q(vi, e), why: why }; }
  var AFTER = [
    g2('b1', 2, 2, 'Sợi phát sáng trong tờ tiền', 'Glowing threads in a banknote', q('Tắt đèn cực tím là hết sáng.', 'Lamp off, glow gone.')),
    g2('b2', 0, 0, 'Nghệ đỏ nâu vì baking soda, nhỏ thêm giấm', 'Turmeric gone red-brown from baking soda, then vinegar is added', q('Hết kiềm thì vàng trở lại.', 'No alkali left, so it is yellow again.')),
    g2('b3', 0, 0, 'Nước bắp cải tím hoá hồng vì giấm, thêm baking soda', 'Cabbage water pink from vinegar, then baking soda is added', q('Màu chạy theo độ chua, tới lui đều được.', 'The colour follows the pH, both ways.')),
    g2('b4', 1, 1, 'Chữ nước chanh đã ngả nâu', 'Lemon-juice words that have browned', q('Đường và giấy ở đó đã thành chất khác.', 'The sugar and paper there are now something else.')),
    g2('b5', 1, 1, 'Lát bánh mì nướng bị sém', 'A scorched slice of toast', q('Để nguội cũng không trắng lại.', 'Cooling will not make it white again.')),
    g2('b6', 2, 2, 'Ly nước tonic sáng xanh trong phòng có đèn cực tím', 'Tonic water glowing blue near an ultraviolet lamp', q('Chất trong ly không hề đổi.', 'Nothing in the glass has changed.'))
  ];
  var GAMES = [
    { id: 'show', task: 'c11iv-t1', name: q('Làm sao cho chữ hiện', 'How to make it show'), rule: q('Chọn cách làm hiện chữ.', 'Choose how to make the words show.'), cases: THINGS },
    { id: 'back', task: 'c11iv-t2', name: q('Có quay lại được không', 'Can it go back'), rule: q('Màu này rồi sẽ ra sao?', 'What becomes of this colour?'), cases: AFTER }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f8fafc"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'show') {
      s += '<rect x="90" y="30" width="220" height="130" rx="6" fill="' + ['#fffbeb', '#fef9c3', '#312e81'][n] + '" stroke="' + INK + '" stroke-width="8"/>' + path('M122,72 H278 M122,112 H236', ['#92400e', '#b91c1c', '#67e8f9'][n], 14);
      if (n === 0) return s + path('M140,250 Q124,226 142,204 Q158,186 142,176 M200,250 Q184,226 202,204 Q218,186 202,176 M260,250 Q244,226 262,204 Q278,186 262,176', RED, 11) + '</g>';
      if (n === 1) return s + big(200, 232, 'pH', INK, 56) + '</g>';
      return s + '<rect x="120" y="222" width="160" height="28" rx="12" fill="#a855f7" stroke="' + INK + '" stroke-width="7"/>' + path('M150,212 V180 M200,212 V180 M250,212 V180', '#a855f7', 9) + '</g>';
    }
    if (n === 0) return s + path('M90,104 H300 M272,76 L302,104 L272,132', GREEN, 16) + path('M310,176 H100 M128,148 L98,176 L128,204', GREEN, 16) + '</g>';
    if (n === 1) return s + path('M90,136 H300 M268,104 L302,136 L268,168', RED, 18) + path('M330,84 V188', INK, 16) + '</g>';
    return s + '<circle cx="200" cy="140" r="46" fill="#67e8f9" stroke="' + INK + '" stroke-width="8"/>' + path('M200,70 V40 M200,210 V240 M130,140 H98 M270,140 H302 M150,90 L128,68 M250,90 L272,68 M150,190 L128,212 M250,190 L272,212', '#a855f7', 11) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c11-secretink-w', '.c11iv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c11iv .wk-seg{flex-wrap:wrap}.c11iv .wk-seg button{min-height:46px;min-width:48px}.c11iv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c11iv'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, AFTER: AFTER, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c11-secretink/letter-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

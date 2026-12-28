/* Widget for b10-rainsmell: (1) what makes a smell; (2) how strongly rain smells of earth.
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
  /** source game: k = 0 microbes, 1 plants, 2 not a living thing. rain game: w = 0 strong smell, 1 faint, 2 almost none. */
  function found(c) { return c.game === 'source' ? c.k : c.w; }
  var MAKERS = [q('Vi sinh vật', 'Microbes'), q('Cây cỏ', 'Plants'), q('Không phải sinh vật', 'Not a living thing')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'source', k: k, opts: MAKERS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Mùi chua của hũ sữa chua', 'The sour smell of yoghurt', q('Vi khuẩn lactic làm ra axit.', 'Lactic bacteria make acid.')),
    g1('a2', 2, 2, 'Mùi hăng của nước Javel', 'The sharp smell of bleach', q('Đó là hoá chất của nhà máy.', 'It is a factory chemical.')),
    g1('a3', 2, 2, 'Mùi ozone sau tia sét', 'The ozone smell after lightning', q('Điện làm đổi oxygen trong không khí.', 'Electricity changes oxygen in the air.')),
    g1('a4', 1, 1, 'Mùi lá chanh vò nát', 'The smell of crushed lime leaves', q('Tinh dầu nằm trong túi nhỏ ở lá.', 'Oil sits in small pockets in the leaf.')),
    g1('a5', 1, 1, 'Mùi cỏ mới cắt', 'The smell of fresh-cut grass', q('Lá bị cắt nhả ra chất bay hơi.', 'Cut blades let out vapours.')),
    g1('a6', 0, 0, 'Mùi của đống lá ủ phân', 'The smell of a compost heap', q('Nấm và vi khuẩn đang phân huỷ lá.', 'Fungi and bacteria are breaking leaves down.'))
  ];
  var RAINS = [q('Mùi đất rất rõ', 'Strong earthy smell'), q('Chỉ thoang thoảng', 'Just faint'), q('Gần như không', 'Almost none')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'rain', w: w, opts: RAINS, answer: answer, ask: q(vi, e), why: why }; }
  var PLACES = [
    g2('b1', 2, 2, 'Mưa rơi giữa mặt hồ rộng', 'Rain in the middle of a wide lake', q('Không có đất khô ở đó.', 'There is no dry soil there.')),
    g2('b2', 0, 0, 'Mưa rào nhẹ, trận đầu sau nhiều tuần nắng', 'A light shower, the first after weeks of sun', q('Mùi đã dồn lại trong đất khô.', 'Scent has built up in dry soil.')),
    g2('b3', 0, 0, 'Chiều nắng, tưới mảnh vườn khô', 'Watering a dry garden on a sunny evening', q('Nước nào cũng được, đâu cần mưa.', 'Any water will do, not just rain.')),
    g2('b4', 1, 1, 'Đã mưa dầm gần một tuần, đất sũng nước', 'Nearly a week of rain, soil soaked', q('Lỗ trong đất đầy nước.', 'The gaps in the soil are full of water.')),
    g2('b5', 1, 1, 'Mưa trên sân bê tông, cạnh một bồn đất nhỏ', 'Rain on a concrete yard with one small flower bed', q('Chỉ có chút đất góp mùi.', 'Just a little soil adds scent.')),
    g2('b6', 2, 2, 'Mưa tạt vào nền gạch men vừa lau', 'Rain blowing onto freshly mopped tiles', q('Gạch men không có đất, không có lỗ.', 'Glazed tiles have no soil and no gaps.'))
  ];
  var GAMES = [
    { id: 'source', task: 'b10ra-t1', name: q('Mùi này của ai', 'Who makes this smell'), rule: q('Cái gì tạo ra mùi này?', 'What makes this smell?'), cases: THINGS },
    { id: 'rain', task: 'b10ra-t2', name: q('Có mùi đất không', 'Will it smell of earth'), rule: q('Lúc ấy con ngửi thấy gì?', 'What would you smell then?'), cases: PLACES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f0f9ff"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'source') {
      if (n === 0) { for (i = 0; i < 5; i++) s += '<rect x="' + (80 + (i % 3) * 86) + '" y="' + (70 + (i > 2 ? 86 : 0)) + '" width="66" height="34" rx="17" fill="#86efac" stroke="' + INK + '" stroke-width="7"/>'; return s + '</g>'; }
      if (n === 1) return s + path('M200,240 V120', GREEN, 14) + '<path d="M200,170 Q100,170 96,80 Q190,80 200,170 Z" fill="#86efac" stroke="' + INK + '" stroke-width="7"/><path d="M200,140 Q300,140 304,50 Q210,50 200,140 Z" fill="#86efac" stroke="' + INK + '" stroke-width="7"/></g>';
      return s + '<rect x="150" y="90" width="100" height="140" rx="12" fill="#e2e8f0" stroke="' + INK + '" stroke-width="8"/><rect x="174" y="52" width="52" height="38" rx="6" fill="' + BLUE + '" stroke="' + INK + '" stroke-width="8"/></g>';
    }
    s += '<rect x="40" y="206" width="320" height="44" fill="' + ['#a16207', '#78350f', '#bae6fd'][n] + '" stroke="' + INK + '" stroke-width="7"/>';
    s += path('M90,30 V60 M200,30 V60 M310,30 V60', BLUE, 9);
    if (n === 0) return s + path('M110,190 Q86,160 110,136 Q134,112 110,88 M200,190 Q176,160 200,136 Q224,112 200,88 M290,190 Q266,160 290,136 Q314,112 290,88', ORANGE, 11) + '</g>';
    if (n === 1) return s + path('M200,190 Q184,170 200,150 Q216,130 200,112', ORANGE, 8) + '</g>';
    return s + path('M160,110 L240,180 M240,110 L160,180', '#94a3b8', 12) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-rainsmell-w', '.b10ra .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10ra .wk-seg{flex-wrap:wrap}.b10ra .wk-seg button{min-height:46px;min-width:48px}.b10ra .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10ra'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, PLACES: PLACES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-rainsmell/rain-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

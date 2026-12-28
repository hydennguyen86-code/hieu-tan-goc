/* Widget for b11-nosebleed: (1) what makes nosebleeds likelier; (2) first aid.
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
  /** risk game: k = 0 more bleeding, 1 less, 2 no effect. aid game: w = 0 do it, 1 wrong way, 2 emergency. */
  function found(c) { return c.game === 'risk' ? c.k : c.w; }
  var RISKS = [q('Dễ chảy máu hơn', 'More likely to bleed'), q('Ít chảy máu hơn', 'Less likely to bleed'), q('Không liên quan', 'No connection')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'risk', k: k, opts: RISKS, answer: answer, ask: q(vi, e), why: why }; }
  var DAYS = [
    g1('a1', 0, 0, 'Ngồi phòng máy lạnh khô suốt ngày', 'Sitting all day in dry air conditioning', q('Mặt trong mũi khô, dễ nứt.', 'The lining dries and cracks.')),
    g1('a2', 2, 2, 'Giải một bài toán khó', 'Solving a hard maths problem', q('Suy nghĩ không làm nứt mạch máu mũi.', 'Thinking does not crack vessels in the nose.')),
    g1('a3', 2, 2, 'Mặc áo màu đỏ', 'Wearing a red shirt', q('Màu áo không chạm gì tới mũi.', 'The colour has nothing to do with your nose.')),
    g1('a4', 1, 1, 'Nhỏ nước muối sinh lí khi mũi khô', 'Using saline drops when the nose is dry', q('Mặt trong mũi được giữ ẩm.', 'The lining is kept moist.')),
    g1('a5', 1, 1, 'Cắt móng tay ngắn', 'Keeping fingernails short', q('Lỡ quệt mũi cũng ít trầy hơn.', 'A stray scratch does less harm.')),
    g1('a6', 0, 0, 'Hỉ mũi thật mạnh khi đang cảm', 'Blowing hard during a cold', q('Mũi đang sưng, mạch máu căng.', 'The nose is swollen and its vessels are full.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Sai cách', 'Wrong way'), q('Đi cấp cứu', 'Get emergency help')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'aid', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var AIDS = [
    g2('b1', 2, 2, 'Bóp đúng cách nửa tiếng, máu vẫn chảy', 'Pinched properly for half an hour, still bleeding', q('Lâu như vậy là cần bác sĩ.', 'That long needs a doctor.')),
    g2('b2', 0, 0, 'Ngồi yên, thở bằng miệng', 'Sitting still and breathing through the mouth', q('Vẫn đủ không khí trong lúc bóp mũi.', 'You get air while the nose is pinched.')),
    g2('b3', 0, 0, 'Nhổ máu trong miệng ra chậu', 'Spitting blood from the mouth into a basin', q('Nuốt máu vào dễ buồn nôn.', 'Swallowed blood can make you feel sick.')),
    g2('b4', 1, 1, 'Nhét giấy vo thật sâu vào mũi', 'Stuffing rolled tissue deep into the nose', q('Giấy làm trầy thêm, rút ra lại chảy.', 'It scratches, and pulling it out restarts the flow.')),
    g2('b5', 1, 1, 'Bóp khúc xương cứng trên cao', 'Pinching the hard bone high up', q('Xương che, ép không tới chỗ chảy.', 'Bone is in the way; the leak is not pressed.')),
    g2('b6', 2, 2, 'Mũi chảy máu sau khi té đập đầu', 'Nose bleeding after a hard fall on the head', q('Có thể bị thương bên trong đầu.', 'There may be an injury inside the head.'))
  ];
  var GAMES = [
    { id: 'risk', task: 'b11cc-t1', name: q('Dễ hay khó chảy', 'More or less likely'), rule: q('Việc này ảnh hưởng ra sao tới chuyện chảy máu mũi?', 'How does this affect nosebleeds?'), cases: DAYS },
    { id: 'aid', task: 'b11cc-t2', name: q('Sơ cứu thế nào', 'First aid check'), rule: q('Việc này thì sao?', 'What about this?'), cases: AIDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function drop(x, y) { return '<path d="M' + x + ',' + y + ' Q' + (x + 28) + ',' + (y + 40) + ' ' + (x + 22) + ',' + (y + 58) + ' Q' + (x + 14) + ',' + (y + 72) + ' ' + x + ',' + (y + 72) + ' Q' + (x - 14) + ',' + (y + 72) + ' ' + (x - 22) + ',' + (y + 58) + ' Q' + (x - 28) + ',' + (y + 40) + ' ' + x + ',' + y + ' Z" fill="' + RED + '" stroke="' + INK + '" stroke-width="6"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fef2f2"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'risk') {
      if (n === 0) return s + drop(130, 100) + path('M270,208 V76 M236,110 L270,72 L304,110', RED, 15) + '</g>';
      if (n === 1) return s + drop(130, 100) + path('M270,72 V204 M236,170 L270,208 L304,170', GREEN, 15) + '</g>';
      return s + drop(130, 100) + path('M224,118 H316 M224,156 H316', '#94a3b8', 15) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M138,76 L262,200 M262,76 L138,200', RED, 24) + '</g>';
    return s + '<rect x="78" y="86" width="164" height="100" rx="8" fill="#ffffff" stroke="' + INK + '" stroke-width="7"/><path d="M242,116 H290 L320,150 V186 H242 Z" fill="#e2e8f0" stroke="' + INK + '" stroke-width="7"/>' + path('M160,108 V164 M132,136 H188', RED, 15) + '<circle cx="126" cy="196" r="20" fill="' + INK + '"/><circle cx="272" cy="196" r="20" fill="' + INK + '"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-nosebleed-w', '.b11cc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11cc .wk-seg{flex-wrap:wrap}.b11cc .wk-seg button{min-height:46px;min-width:48px}.b11cc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11cc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, DAYS: DAYS, AIDS: AIDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-nosebleed/nose-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

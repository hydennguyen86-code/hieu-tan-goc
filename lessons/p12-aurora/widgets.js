/* Widget for p12-aurora: (1) what makes an aurora easier or harder to see; (2) safety on a cold dark night.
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
  /** k = found result of game one, w = found result of game two */
  function found(c) { return c.game === 'sky' ? c.k : c.w; }
  var ENDS = [q('Dễ thấy hơn', 'Easier to see'), q('Không đổi', 'No change'), q('Khó thấy hơn', 'Harder to see')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'sky', k: k, opts: ENDS, answer: answer, ask: q(vi, e), why: why }; }
  var SKY = [
    g1('a1', 0, 0, 'Đi tới vùng gần cực hơn', 'Travelling closer to a pole', q('Electron đổ xuống nhiều nhất quanh hai cực.', 'Most electrons pour down around the poles.')),
    g1('a2', 2, 2, 'Mây dày che kín trời', 'Thick cloud all over the sky', q('Cực quang ở cao hơn mây rất nhiều.', 'Auroras are far above the clouds.')),
    g1('a3', 2, 2, 'Đứng giữa phố đèn sáng trưng', 'Standing on a brightly lit street', q('Đèn đường lấn mất ánh sáng yếu.', 'Street lamps drown out faint light.')),
    g1('a4', 1, 1, 'Huýt sáo gọi nó', 'Whistling for it', q('Nó ở xa cả trăm kilômét, đâu nghe thấy.', 'It is a hundred kilometres off and cannot hear.')),
    g1('a5', 1, 1, 'Mặc áo khoác màu xanh lá', 'Wearing a green coat', q('Áo đẹp, trời vẫn vậy.', 'Nice coat, same sky.')),
    g1('a6', 0, 0, 'Đúng hôm có bão Mặt Trời mạnh', 'A night with a strong solar storm', q('Nhiều electron hơn thì trời sáng hơn.', 'More electrons, brighter sky.'))
  ];
  var MEANS = [q('Nên làm', 'Do it'), q('Không ích gì', 'No use'), q('Nguy hiểm, đừng làm', 'Dangerous, do not')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'night', w: w, opts: MEANS, answer: answer, ask: q(vi, e), why: why }; }
  var NIGHT = [
    g2('b1', 2, 2, 'Đi bộ ra giữa mặt hồ đóng băng mỏng', 'Walking out on thin lake ice', q('Băng vỡ là rơi xuống nước lạnh cóng.', 'If it breaks you fall into freezing water.')),
    g2('b2', 0, 0, 'Mặc nhiều lớp áo ấm', 'Wearing several warm layers', q('Lớp khí ở giữa giữ nhiệt.', 'The air between them holds heat.')),
    g2('b3', 0, 0, 'Đi cùng người lớn biết đường', 'Going with an adult who knows the way', q('Đêm tối và tuyết rất dễ lạc.', 'Dark and snow make it easy to get lost.')),
    g2('b4', 1, 1, 'Đặt tên cho từng dải sáng', 'Naming each band of light', q('Chưa kịp gọi thì nó đã đổi hình.', 'It changes shape before you can call it.')),
    g2('b5', 1, 1, 'Đếm xem mình ngáp mấy lần', 'Counting your yawns', q('Ngáp nhiều chắc tại khuya rồi.', 'Lots of them? It must be late.')),
    g2('b6', 2, 2, 'Dừng xe giữa đường cao tốc để ngắm', 'Stopping on a motorway to look', q('Xe sau không thấy kịp.', 'Drivers behind may not see you in time.'))
  ];
  var GAMES = [
    { id: 'sky', task: 'p12au-t1', name: q('Dễ hay khó thấy', 'Easy or hard to see'), rule: q('Cực quang sẽ ra sao?', 'What about the aurora?'), cases: SKY },
    { id: 'night', task: 'p12au-t2', name: q('Đêm lạnh và tối', 'A cold dark night'), rule: q('Việc này thì sao?', 'What about this?'), cases: NIGHT }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#e0e7ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'sky') {
      s += '<path d="M60,54 H240 V206 H60 Z" fill="#1e1b4b" stroke="' + INK + '" stroke-width="7"/><path d="M80,130 Q104,92 130,126 Q158,160 184,116 Q204,86 224,112" fill="none" stroke="#4ade80" stroke-width="20"/><path d="M80,98 Q104,62 130,94 Q158,126 184,84" fill="none" stroke="#dc2626" stroke-width="7"/><path d="M64,202 L104,168 L140,202 L184,160 L236,202 Z" fill="#ffffff"/>';
      if (n === 0) return s + path('M286,130 L308,154 L350,100', '#16a34a', 13) + '</g>';
      if (n === 1) return s + path('M288,130 H350', '#94a3b8', 15) + '</g>';
      return s + path('M292,104 L342,154 M342,104 L292,154', '#dc2626', 13) + '</g>';
    }
    if (n === 0) return s + path('M120,142 L178,196 L286,84', GREEN, 24) + '</g>';
    if (n === 1) return s + path('M126,137 H274', '#94a3b8', 24) + '</g>';
    return s + path('M138,76 L262,200 M262,76 L138,200', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p12-aurora-w', '.p12au .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p12au .wk-seg{flex-wrap:wrap}.p12au .wk-seg button{min-height:46px;min-width:48px}.p12au .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p12au'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, SKY: SKY, NIGHT: NIGHT, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p12-aurora/skyglow-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

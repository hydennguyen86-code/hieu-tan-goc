/* Widget for b10-wart: (1) how warts spread or do not; (2) wart, callus, or a spot to show a doctor.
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
  /** pass game: k = 0 to another person, 1 no risk, 2 to other places on your own skin. look game: w = 0 like a wart, 1 like a callus, 2 see a doctor soon. */
  function found(c) { return c.game === 'pass' ? c.k : c.w; }
  var WAYS = [q('Dễ lây sang người khác', 'May pass to others'), q('Không lây kiểu này', 'Does not spread this way'), q('Lan trên da mình', 'Spreads on your own skin')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'pass', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var THINGS = [
    g1('a1', 0, 0, 'Dùng chung đồ bấm móng với người có mụn cóc', 'Sharing nail clippers with someone who has a wart', q('Vảy da bám trên đồ bấm.', 'Skin flakes stick to the clippers.')),
    g1('a2', 2, 2, 'Cạy mụn cóc trên tay rồi gãi đầu gối', 'Picking a wart on the hand, then scratching a knee', q('Móng tay chở virus đi.', 'Fingernails carry the virus along.')),
    g1('a3', 2, 2, 'Cắn da quanh ngón tay đang có mụn cóc', 'Biting the skin around a finger that has a wart', q('Vết cắn mở cửa cho virus.', 'Each bite opens a door for the virus.')),
    g1('a4', 1, 1, 'Sờ vào một con cóc', 'Touching a toad', q('Cóc không mang virus này. Nhưng nhớ rửa tay vì da cóc có độc.', 'Toads do not carry this virus. Still, wash your hands: toad skin is toxic.')),
    g1('a5', 1, 1, 'Ngồi nói chuyện với bạn có mụn cóc', 'Sitting and chatting with a friend who has a wart', q('Virus này không bay theo hơi thở.', 'This virus does not travel on breath.')),
    g1('a6', 0, 0, 'Lau chung khăn ẩm với người có mụn cóc', 'Sharing a damp towel with someone who has a wart', q('Khăn ẩm giữ vảy da có virus.', 'A damp towel holds flakes with the virus.'))
  ];
  var LOOKS = [q('Giống mụn cóc', 'Looks like a wart'), q('Giống chai da', 'Looks like a callus'), q('Nên đi khám sớm', 'See a doctor soon')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'look', w: w, opts: LOOKS, answer: answer, ask: q(vi, e), why: why }; }
  var SPOTS = [
    g2('b1', 2, 2, 'Một nốt sậm màu lớn nhanh, viền lởm chởm', 'A dark spot growing fast, with a ragged edge', q('Nốt đổi hình đổi màu thì phải khám.', 'A spot that changes needs a check.')),
    g2('b2', 0, 0, 'Cục nhỏ trên ngón tay, mặt sần như bông cải', 'A small bump on a finger, rough like cauliflower', q('Mặt sần là dấu hiệu hay gặp.', 'A rough top is a common sign.')),
    g2('b3', 0, 0, 'Cục cứng dưới bàn chân, vân da vòng tránh qua nó', 'A hard spot under the foot; skin lines go round it', q('Vân da bị cục này cắt ngang.', 'The bump breaks up the skin lines.')),
    g2('b4', 1, 1, 'Mảng da dày, nhẵn, ở chỗ hay cầm cán cuốc', 'Thick smooth skin where a hoe handle rubs', q('Da dày lên vì bị cọ nhiều.', 'Skin thickens where it is rubbed.')),
    g2('b5', 1, 1, 'Gót chân dày và khô, vân da vẫn chạy liền', 'A thick dry heel; the skin lines run straight on', q('Vân da còn nguyên.', 'The skin lines are unbroken.')),
    g2('b6', 2, 2, 'Cục trên mặt, đau và chảy máu hoài', 'A bump on the face that hurts and keeps bleeding', q('Đừng tự bôi thuốc lên mặt.', 'Do not treat the face by yourself.'))
  ];
  var GAMES = [
    { id: 'pass', task: 'b10wa-t1', name: q('Có lây không', 'Does it spread'), rule: q('Làm vậy thì chuyện gì dễ xảy ra?', 'What is likely to come of it?'), cases: THINGS },
    { id: 'look', task: 'b10wa-t2', name: q('Cục này là gì', 'What is this bump'), rule: q('Đoán thôi, không thay bác sĩ. Nó giống gì?', 'Just a guess, not a doctor’s word. What is it like?'), cases: SPOTS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function man(x, c) { return '<circle cx="' + x + '" cy="80" r="30" fill="#fcd9b6" stroke="' + INK + '" stroke-width="8"/>' + path('M' + (x - 46) + ',220 V170 Q' + (x - 46) + ',126 ' + x + ',126 Q' + (x + 46) + ',126 ' + (x + 46) + ',170 V220 Z', INK, 8) + '<circle cx="' + (x + 24) + '" cy="180" r="11" fill="' + c + '" stroke="' + INK + '" stroke-width="5"/>'; }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#fff7ed"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'pass') {
      if (n === 0) return s + man(90, ORANGE) + man(310, ORANGE) + path('M160,150 H238 M218,130 L240,150 L218,170', RED, 12) + '</g>';
      if (n === 1) return s + man(90, ORANGE) + man(310, '#fcd9b6') + path('M174,124 L226,176 M226,124 L174,176', GREEN, 14) + '</g>';
      return s + man(200, ORANGE) + '<circle cx="176" cy="156" r="9" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="5"/><circle cx="184" cy="200" r="9" fill="' + ORANGE + '" stroke="' + INK + '" stroke-width="5"/></g>';
    }
    if (n === 0) return s + '<path d="M40,190 H130 Q124,150 146,142 Q150,110 178,118 Q200,92 222,118 Q250,110 254,142 Q276,150 270,190 H360 V250 H40 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="8"/></g>';
    if (n === 1) return s + '<path d="M40,190 H90 Q200,120 310,190 H360 V250 H40 Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="8"/></g>';
    return s + '<circle cx="200" cy="140" r="84" fill="#fff" stroke="' + RED + '" stroke-width="12"/>' + path('M200,92 V188 M152,140 H248', RED, 24) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b10-wart-w', '.b10wa .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b10wa .wk-seg{flex-wrap:wrap}.b10wa .wk-seg button{min-height:46px;min-width:48px}.b10wa .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b10wa'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, THINGS: THINGS, SPOTS: SPOTS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b10-wart/skin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

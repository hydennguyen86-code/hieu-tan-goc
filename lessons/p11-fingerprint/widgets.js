/* Widget for p11-fingerprint: (1) how capacitance changes; (2) will a capacitive pad read this finger.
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
  /** capacitance game: k = 0 falls, 1 rises, 2 stays. finger game: w = 0 valleys filled, 1 skin too far, 2 should open. */
  function found(c) { return c.game === 'cap' ? c.k : c.w; }
  var WAYS = [q('Giảm', 'Falls'), q('Tăng', 'Rises'), q('Không đổi', 'Stays the same')];
  function g1(id, k, answer, vi, e, why) { return { id: id, game: 'cap', k: k, opts: WAYS, answer: answer, ask: q(vi, e), why: why }; }
  var PLATES = [
    g1('a1', 0, 0, 'Kéo hai bản tụ ra xa nhau', 'Pull the two plates apart', q('Khoảng cách càng lớn, điện dung càng nhỏ.', 'The wider the gap, the smaller the capacitance.')),
    g1('a2', 2, 2, 'Nối tụ vào nguồn có hiệu điện thế gấp đôi', 'Connect it to a source of twice the voltage', q('Điện tích tăng theo, còn điện dung thì không.', 'The charge grows with it; the capacitance does not.')),
    g1('a3', 2, 2, 'Thay dây nối đỏ bằng dây nối xanh', 'Swap the red lead for a blue one', q('Màu dây không dính gì tới tụ.', 'Lead colour has nothing to do with it.')),
    g1('a4', 1, 1, 'Đẩy hai bản tụ lại gần nhau', 'Push the two plates closer', q('Gần hơn thì tích được nhiều hơn.', 'Closer plates store more.')),
    g1('a5', 1, 1, 'Thay bằng hai bản rộng hơn, khoảng cách như cũ', 'Use wider plates at the same gap', q('Rộng hơn thì có nhiều chỗ cho điện tích.', 'Wider plates have more room for charge.')),
    g1('a6', 0, 0, 'Rút tấm nhựa ở giữa ra, để lại không khí', 'Slide out the plastic sheet, leaving air', q('Nhựa giúp tụ tích điện tốt hơn không khí.', 'Plastic helps a capacitor more than air.'))
  ];
  var LOOKS = [q('Rãnh bị lấp, khó nhận', 'Valleys filled, hard to read'), q('Da ở quá xa, khó nhận', 'Skin too far, hard to read'), q('Nên mở được', 'Should open')];
  function g2(id, w, answer, vi, e, why) { return { id: id, game: 'finger', w: w, opts: LOOKS, answer: answer, ask: q(vi, e), why: why }; }
  var FINGERS = [
    g2('b1', 2, 2, 'Ngón sạch, khô, đặt ngay giữa ô', 'A clean, dry finger right on the pad', q('Gờ và rãnh hiện ra rõ.', 'Ridges and valleys stand out.')),
    g2('b2', 0, 0, 'Tay còn ướt vì vừa rửa chén', 'A hand still wet from washing up', q('Nước nằm đầy trong rãnh.', 'Water sits in the valleys.')),
    g2('b3', 0, 0, 'Ngón tay dính lớp kem dày', 'A finger with a thick layer of cream', q('Kem trét phẳng cả gờ lẫn rãnh.', 'Cream levels ridge and valley.')),
    g2('b4', 1, 1, 'Ngón tay trong găng len', 'A finger inside a woollen glove', q('Lớp len đẩy da ra xa mặt cảm biến.', 'Wool holds the skin away from the pad.')),
    g2('b5', 1, 1, 'Ngón tay dán băng cá nhân', 'A finger wearing a sticking plaster', q('Miếng băng che luôn đường vân.', 'The plaster covers the pattern.')),
    g2('b6', 2, 2, 'Ngón cái kia, sạch, đã cài sẵn từ trước', 'The other thumb, clean and already enrolled', q('Máy lưu được nhiều ngón.', 'A phone can store several fingers.'))
  ];
  var GAMES = [
    { id: 'cap', task: 'p11fp-t1', name: q('Điện dung đổi ra sao', 'How does capacitance change'), rule: q('Điện dung của tụ sẽ thế nào?', 'What happens to the capacitance?'), cases: PLATES },
    { id: 'finger', task: 'p11fp-t2', name: q('Máy có nhận không', 'Will the phone read it'), rule: q('Cảm biến điện dung gặp ngón này thì sao?', 'What will a capacitive pad make of this finger?'), cases: FINGERS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#eff6ff"/>', n = found(c), i;
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'cap') {
      s += path('M150,60 V214 M' + [290, 190, 230][n] + ',60 V214', INK, 14) + path('M70,137 H143 M' + ([290, 190, 230][n] + 7) + ',137 H336', INK, 6);
      return s + '</g>';
    }
    for (i = 0; i < 5; i++) s += '<rect x="' + (72 + i * 54) + '" y="206" width="40" height="18" rx="4" fill="#fde047" stroke="' + INK + '" stroke-width="4"/>';
    var up = n === 1 ? 70 : 0, y = 196 - up;
    if (n === 0) s += '<path d="M66,130 H334 V196 H66 Z" fill="#7dd3fc"/>';
    if (n === 1) s += '<path d="M60,146 H340 V190 H60 Z" fill="#94a3b8" stroke="' + INK + '" stroke-width="5"/>';
    s += '<path d="M66,' + (y - 110) + ' H334 V' + (y - 30) + ' Q320,' + y + ' 302,' + (y - 14) + ' Q290,' + (y - 44) + ' 268,' + (y - 14) + ' Q250,' + y + ' 234,' + (y - 14) + ' Q218,' + (y - 44) + ' 200,' + (y - 14) + ' Q182,' + y + ' 166,' + (y - 14) + ' Q150,' + (y - 44) + ' 132,' + (y - 14) + ' Q112,' + y + ' 98,' + (y - 14) + ' Q82,' + (y - 44) + ' 66,' + (y - 30) + ' Z" fill="#fcd9b6" stroke="' + INK + '" stroke-width="6"/>';
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-fingerprint-w', '.p11fp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11fp .wk-seg{flex-wrap:wrap}.p11fp .wk-seg button{min-height:46px;min-width:48px}.p11fp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11fp'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PLATES: PLATES, FINGERS: FINGERS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-fingerprint/pad-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

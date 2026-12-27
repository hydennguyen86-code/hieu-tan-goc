/* Widget for b11-vision: (1) cones, rods or neither; (2) what colour a mix of light looks.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (kg|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  /** cell game: nm = wavelength, bright = 1 in good light, disc = image falls where the nerve leaves. mix game: r, g, b = which cones are excited. */
  function found(c) { return c.game === 'cell' ? (c.disc || c.nm > 750 ? 2 : c.bright ? 0 : 1) : (c.r && c.g && c.b ? 1 : c.b ? 2 : 0); }
  var CELL = [q('Tế bào nón', 'Cones'), q('Tế bào que', 'Rods'), q('Không tế bào nào', 'Neither')];
  function g1(id, nm, bright, disc, answer, vi, e, why) { return { id: id, game: 'cell', nm: nm, bright: bright, disc: disc, opts: CELL, answer: answer, ask: q(vi, e), why: why }; }
  var CELLS = [
    g1('a1', 550, 1, 0, 0, 'Đọc dòng chữ nhỏ trên hộp thuốc giữa trưa', 'Reading the small print on a medicine box at noon', q('Chi tiết nhỏ và đủ sáng là việc của tế bào nón.', 'Fine detail in good light is cone work.')),
    g1('a2', 550, 1, 1, 2, 'Ảnh rơi đúng chỗ dây thần kinh chui ra khỏi mắt', 'The image falls just where the nerve leaves the eye', q('Ở đó toàn dây, không có tế bào bắt sáng.', 'It is all wiring there, with nothing to catch light.')),
    g1('a3', 940, 1, 0, 2, 'Tia hồng ngoại từ điều khiển tivi', 'Infrared from a TV remote', q('Bước sóng dài quá, mắt người không bắt được. Camera điện thoại thì có thể thấy.', 'The wavelength is too long for our eyes. A phone camera may see it.')),
    g1('a4', 500, 0, 0, 1, 'Đi ra vườn giữa đêm, không đèn', 'Walking into the garden at midnight, no lamp', q('Ít sáng tới mức này thì tế bào nón chịu thua.', 'In light this faint, cones give up.')),
    g1('a5', 500, 0, 0, 1, 'Tìm một ngôi sao rất mờ', 'Looking for a very faint star', q('Phải dùng loại nhạy nhất.', 'You need the most sensitive kind.')),
    g1('a6', 600, 1, 0, 0, 'Lựa trái ớt đỏ giữa đống ớt xanh ngoài chợ', 'Picking a red chilli from green ones at the market', q('Muốn phân biệt màu thì phải có tế bào nón.', 'Telling colours apart takes cones.'))
  ];
  var MIX = [q('Vàng', 'Yellow'), q('Trắng', 'White'), q('Hồng tím', 'Magenta')];
  function g2(id, r, g, b, answer, vi, e, why) { return { id: id, game: 'mix', r: r, g: g, b: b, opts: MIX, answer: answer, ask: q(vi, e), why: why }; }
  var MIXES = [
    g2('b1', 1, 0, 1, 2, 'Đèn đỏ và đèn xanh dương cùng chiếu lên tường', 'A red and a blue lamp shine on one spot of wall', q('Nón đỏ và nón xanh dương cùng báo.', 'Red and blue cones both report.')),
    g2('b2', 1, 1, 0, 0, 'Đèn đỏ và đèn xanh lá cùng chiếu lên tường', 'A red and a green lamp shine on one spot of wall', q('Mắt không đo bước sóng, nó so tín hiệu các loại nón.', 'Eyes do not measure wavelength; they compare the cones.')),
    g2('b3', 1, 1, 0, 0, 'Màn hình: điểm đỏ và điểm xanh lá sáng, điểm xanh dương tắt', 'A screen: red and green dots on, blue dots off', q('Màn hình không hề có điểm màu vàng.', 'The screen has no yellow dots at all.')),
    g2('b4', 1, 1, 1, 1, 'Cả ba đèn đỏ, xanh lá, xanh dương cùng chiếu', 'Red, green and blue lamps all together', q('Cả ba loại nón báo gần bằng nhau.', 'All three kinds report about equally.')),
    g2('b5', 1, 1, 1, 1, 'Nắng giữa trưa trên tờ giấy', 'Noon sunlight on a sheet of paper', q('Nắng có đủ mọi màu.', 'Sunlight has every colour.')),
    g2('b6', 1, 0, 1, 2, 'Màn hình: điểm đỏ và điểm xanh dương sáng, điểm xanh lá tắt', 'A screen: red and blue dots on, green dots off', q('Cầu vồng không có màu này. Não tự tạo ra nó.', 'No rainbow has this colour. The brain makes it up.'))
  ];
  var GAMES = [
    { id: 'cell', task: 'b11vs-t1', name: q('Ai đang làm việc', 'Who is at work'), rule: q('Tế bào nào lo phần lớn việc nhìn lúc này?', 'Which cells do most of the seeing here?'), cases: CELLS },
    { id: 'mix', task: 'b11vs-t2', name: q('Trộn ánh sáng', 'Mixing light'), rule: q('Mắt thấy màu gì?', 'What colour do you see?'), cases: MIXES }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function cone(x, col) { return '<path d="M' + x + ',52 L' + (x + 24) + ',150 H' + (x - 24) + ' Z" fill="' + col + '" stroke="' + INK + '" stroke-width="7"/><circle cx="' + x + '" cy="186" r="24" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + path('M' + x + ',210 V246', INK, 7); }
  function rod(x) { return '<rect x="' + (x - 13) + '" y="48" width="26" height="104" rx="9" fill="#94a3b8" stroke="' + INK + '" stroke-width="7"/><circle cx="' + x + '" cy="186" r="22" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + path('M' + x + ',208 V246', INK, 7); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f5f3ff"/>', n = found(c);
    if (!done) return s + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'cell') return s + (n === 0 ? cone(110, '#f87171') + cone(200, '#4ade80') + cone(290, '#60a5fa') : n === 1 ? rod(110) + rod(170) + rod(230) + rod(290) : '<circle cx="200" cy="138" r="70" fill="#fff" stroke="' + INK + '" stroke-width="7"/>' + path('M166,104 L234,172 M234,104 L166,172', RED, 14)) + '</g>';
    return s + '<rect x="96" y="44" width="208" height="186" rx="22" fill="' + ['#fde047', '#ffffff', '#e879f9'][n] + '" stroke="' + INK + '" stroke-width="8"/></g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b11-vision-w', '.b11vs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b11vs .wk-seg{flex-wrap:wrap}.b11vs .wk-seg button{min-height:46px;min-width:48px}.b11vs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b11vs'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, CELLS: CELLS, MIXES: MIXES, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('b11-vision/retina-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

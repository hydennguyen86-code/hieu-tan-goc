/* Widget for p11-polarised: (1) how much light a filter lets through; (2) how a light swings.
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
  /** pass game: a = angle in degrees between the light's swing and the filter. kind game: p = share of light swinging one way (1 = all, 0 = none, between = partly). */
  function found(c) { var t; if (c.game === 'pass') { t = Math.pow(Math.cos(c.a * Math.PI / 180), 2); return t > 0.9 ? 0 : t < 0.1 ? 2 : 1; } return c.p === 1 ? 0 : c.p === 0 ? 1 : 2; }
  var PASS = [q('Qua gần hết', 'Nearly all gets through'), q('Qua một phần', 'Some gets through'), q('Bị chặn', 'Blocked')];
  function g1(id, a, answer, vi, e, why) { return { id: id, game: 'pass', a: a, opts: PASS, answer: answer, ask: q(vi, e), why: why }; }
  var PASSES = [
    g1('a1', 0, 0, 'Ánh sáng rung dọc gặp tấm lọc để dọc', 'Light swinging upright meets an upright filter', q('Cùng chiều nên lọt qua.', 'Same direction, so it passes.')),
    g1('a2', 90, 2, 'Ánh sáng rung dọc gặp tấm lọc để ngang', 'Light swinging upright meets a sideways filter', q('Vuông góc thì không còn phần nào lọt.', 'At right angles nothing is left to pass.')),
    g1('a3', 90, 2, 'Ánh sáng rung ngang gặp tấm lọc để dọc', 'Light swinging sideways meets an upright filter', q('Vẫn là vuông góc, vẫn bị chặn.', 'Still at right angles, still blocked.')),
    g1('a4', 45, 1, 'Ánh sáng rung dọc gặp tấm lọc nghiêng nửa chừng', 'Light swinging upright meets a filter tilted halfway', q('Phần rung cùng chiều với tấm lọc thì qua được.', 'The part swinging along the filter gets through.')),
    g1('a5', 45, 1, 'Ánh sáng đèn bàn thường gặp một tấm lọc', 'Plain desk-lamp light meets one filter', q('Đèn rung đủ mọi chiều, tấm lọc giữ lại chừng một nửa.', 'The lamp swings every way; about half gets through.')),
    g1('a6', 180, 0, 'Tấm lọc để dọc, rồi xoay đủ nửa vòng, gặp ánh sáng rung dọc', 'An upright filter turned a full half-turn meets light swinging upright', q('Nửa vòng thì lại dọc như cũ.', 'After half a turn it is upright again.'))
  ];
  var KIND = [q('Chỉ rung một chiều', 'Swings one way only'), q('Rung đủ mọi chiều', 'Swings every way'), q('Nghiêng về một chiều', 'Leans to one way')];
  function g2(id, p, answer, vi, e, why) { return { id: id, game: 'kind', p: p, opts: KIND, answer: answer, ask: q(vi, e), why: why }; }
  var KINDS = [
    g2('b1', 0.6, 2, 'Ánh chói hắt lên từ mặt hồ', 'Glare bouncing off a lake', q('Phản xạ trên mặt nước, phần rung ngang còn lại nhiều hơn.', 'Off water, more of the sideways swing survives.')),
    g2('b2', 1, 0, 'Ánh sáng từ màn hình LCD', 'Light from an LCD screen', q('Trước khi ra ngoài, nó đã qua một tấm lọc.', 'It has passed a filter on the way out.')),
    g2('b3', 1, 0, 'Ánh sáng vừa ra khỏi một tấm lọc phân cực', 'Light that has just left a polarising filter', q('Đó là việc của tấm lọc.', 'That is what the filter does.')),
    g2('b4', 0, 1, 'Ánh sáng ngọn nến', 'Candlelight', q('Vô số nguyên tử phát sáng, mỗi cái một chiều.', 'Countless atoms glow, each its own way.')),
    g2('b5', 0, 1, 'Ánh sáng bóng đèn dây tóc', 'Light from a filament bulb', q('Dây nóng sáng thì không chọn chiều nào.', 'A glowing wire prefers no direction.')),
    g2('b6', 0.6, 2, 'Khoảng trời xanh cách xa Mặt Trời', 'Blue sky well away from the Sun', q('Không khí tán xạ làm một chiều trội hơn. Ong nhìn thấy điều này.', 'Scattering in air favours one way. Bees can see it.'))
  ];
  var GAMES = [
    { id: 'pass', task: 'p11fc-t1', name: q('Có lọt qua không', 'Does it get through'), rule: q('Ánh sáng lọt qua tấm lọc được bao nhiêu?', 'How much light passes the filter?'), cases: PASSES },
    { id: 'kind', task: 'p11fc-t2', name: q('Rung kiểu nào', 'How does it swing'), rule: q('Ánh sáng này rung thế nào?', 'How does this light swing?'), cases: KINDS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function ray(cx, cy, r, deg, col) { var a = deg * Math.PI / 180, x = Math.round(Math.cos(a) * r), y = Math.round(Math.sin(a) * r); return path('M' + (cx - x) + ',' + (cy - y) + ' L' + (cx + x) + ',' + (cy + y), col, 8); }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#1e293b"/>', n = found(c), i;
    if (!done) return '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>' + big(200, 172, '?', RED, 96);
    s += '<g class="found" data-n="' + n + '">';
    if (c.game === 'pass') {
      s += '<rect x="90" y="52" width="220" height="170" rx="10" fill="' + (n === 0 ? '#fef9c3' : n === 1 ? '#a19a6b' : '#020617') + '" stroke="#94a3b8" stroke-width="7"/>';
      return s + '</g>';
    }
    if (n === 0) s += ray(200, 137, 84, 90, '#fde047');
    if (n === 1) for (i = 0; i < 6; i++) s += ray(200, 137, 84, i * 30, '#fde047');
    if (n === 2) s += ray(200, 137, 96, 0, '#fde047') + ray(200, 137, 56, 30, '#a19a6b') + ray(200, 137, 56, 150, '#a19a6b') + ray(200, 137, 36, 90, '#a19a6b');
    return s + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-polarised-w', '.p11fc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11fc .wk-seg{flex-wrap:wrap}.p11fc .wk-seg button{min-height:46px;min-width:48px}.p11fc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11fc'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, PASSES: PASSES, KINDS: KINDS, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-polarised/filter', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Widget for p11-radio: (1) telling AM, FM and digital waves apart; (2) what noise does after many relay stations.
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
  /** wave game: 0 AM (height changes), 1 FM (spacing changes), 2 digital (two levels). relay game: an analogue signal piles noise up hop after hop; a digital one is rebuilt at every hop. Up to 9 parts clear, up to 50 hissy, more is lost. */
  var KIND = { am: 0, fm: 1, digital: 2 };
  function noise(c) { return c.digital ? (c.each > 50 ? c.each : 0) : c.each * c.hops; }
  function sound(c) { var n = noise(c); return n < 10 ? 0 : n <= 50 ? 1 : 2; }
  function found(c) { return c.game === 'wave' ? KIND[c.kind] : sound(c); }
  var WT = [q('Đổi độ cao (AM)', 'Height changes (AM)'), q('Đổi độ dày (FM)', 'Spacing changes (FM)'), q('Tín hiệu số', 'Digital')];
  function w1(id, kind, shape, answer, v, e, why) { return { id: id, game: 'wave', kind: kind, shape: shape, opts: WT, answer: answer, ask: q(v, e), why: why }; }
  var WAVES = [
    w1('a1', 'am', 1, 0, 'Sóng này chở tiếng bằng cách nào?', 'How does this wave carry sound?', q('Các đỉnh cách đều, chỉ cao thấp khác nhau.', 'Peaks are evenly spaced; just their height differs.')),
    w1('a2', 'digital', 1, 2, 'Còn sóng vuông vức này?', 'And this square one?', q('Hai mức thôi: cao là 1, thấp là 0.', 'Two levels: high is 1, low is 0.')),
    w1('a3', 'digital', 2, 2, 'Sóng này bị nhiễu làm méo rồi. Loại nào?', 'Noise has bent this one. Which kind?', q('Méo vậy vẫn nhận ra hai mức.', 'Bent as it is, two levels still show.')),
    w1('a4', 'fm', 1, 1, 'Nhìn khoảng cách giữa các đỉnh.', 'Look at the gaps between peaks.', q('Chỗ dày chỗ thưa, đỉnh cao bằng nhau.', 'Crowded here, spread there, all equally high.')),
    w1('a5', 'fm', 2, 1, 'Sóng này giữ nguyên thứ gì, đổi thứ gì?', 'What stays and what changes here?', q('Độ cao giữ nguyên, nhịp thì đổi.', 'Height stays while the rhythm changes.')),
    w1('a6', 'am', 2, 0, 'Sóng này lớn dần rồi nhỏ dần.', 'This one swells, then shrinks.', q('Nhịp không đổi, biên độ đổi.', 'The rhythm holds; the amplitude changes.'))
  ];
  var ST = [q('Rõ', 'Clear'), q('Rè nhưng còn nghe', 'Hissy but heard'), q('Mất hẳn', 'Lost')];
  function r2(id, digital, hops, each, answer, why) { return { id: id, game: 'relay', digital: digital, hops: hops, each: each, opts: ST, answer: answer, ask: digital ? q('Tín hiệu số qua ' + hops + ' chặng, mỗi chặng dính ' + each + ' phần nhiễu.', 'Digital, over ' + hops + ' hops, each adding ' + each + ' parts of noise.') : q('Tín hiệu kiểu cũ qua ' + hops + ' chặng, mỗi chặng dính ' + each + ' phần nhiễu.', 'Old-style, over ' + hops + ' hops, each adding ' + each + ' parts of noise.'), why: why }; }
  var RELAYS = [
    r2('b1', false, 6, 10, 2, q('Cộng dồn thành 60 phần, át cả tiếng.', 'It piles up to 60 parts and drowns the voice.')),
    r2('b2', true, 6, 10, 0, q('Trạm nào cũng dựng lại như mới.', 'Every station rebuilds it as new.')),
    r2('b3', true, 9, 30, 0, q('Đi xa hơn vẫn sạch, vì nhiễu không cộng dồn.', 'Farther yet clean, as noise never piles up.')),
    r2('b4', false, 3, 10, 1, q('30 phần nhiễu: rè rè mà còn hiểu.', '30 parts of noise: hissy but understood.')),
    r2('b5', false, 2, 20, 1, q('40 phần nhiễu, chưa tới 50.', '40 parts of noise, not yet 50.')),
    r2('b6', true, 1, 60, 2, q('Một chặng quá méo thì trạm đoán sai 0 với 1.', 'Too bent in one hop, and the station mistakes 0 for 1.'))
  ];
  var GAMES = [
    { id: 'wave', task: 'p11rd-t1', name: q('Sóng loại nào', 'Which kind of wave'), rule: q('Xem độ cao đổi, độ dày đổi, hay chỉ có hai mức.', 'Does the height change, the spacing change, or are there just two levels?'), cases: WAVES },
    { id: 'relay', task: 'p11rd-t2', name: q('Qua nhiều trạm', 'Through many stations'), rule: q('Kiểu cũ: nhiễu cộng dồn; từ 10 phần là rè, quá 50 là mất. Kiểu số: trạm xoá nhiễu, trừ khi một chặng quá 50.', 'Old style: noise adds up; from 10 parts it hisses, over 50 it is lost. Digital: stations wipe noise unless one hop exceeds 50.'), cases: RELAYS }
  ];
  var NEED = 4;

  function big(x, y, s, fill, size) { return KL.svg.t(x, y, s, s, { size: size || 26, weight: 800, fill: fill || INK }); }
  function wave(c) {
    var d = '', i, x, y, a, ph = 0, t;
    if (c.kind === 'digital') {
      var bits = c.shape === 1 ? [1, 0, 1, 1, 0, 0, 1, 0] : [0, 1, 1, 0, 1, 0, 0, 1];
      for (i = 0; i <= 320; i += 4) { t = Math.min(7, Math.floor(i / 40)); y = bits[t] ? 60 : 160; if (c.shape === 2) y += Math.round(12 * Math.sin(i * 0.7) + 8 * Math.sin(i * 0.31)); d += (i ? ' L' : 'M') + (40 + i) + ',' + y; if (c.shape === 1 && i < 320 && bits[Math.min(7, Math.floor((i + 4) / 40))] !== bits[t]) d += ' L' + (44 + i) + ',' + y; }
      return path(d, BLUE, 5);
    }
    for (i = 0; i <= 320; i += 2) {
      t = i / 320; a = 58;
      if (c.kind === 'am') { a = c.shape === 1 ? 36 + 24 * Math.sin(t * 4 * Math.PI) : 12 + 48 * Math.sin(t * Math.PI); ph += 2 * Math.PI * 2 / 20; }
      else ph += 2 * Math.PI * 2 / (c.shape === 1 ? 26 + 13 * Math.sin(t * 4 * Math.PI) : 38 - 25 * Math.sin(t * Math.PI));
      x = 40 + i; y = Math.round((110 - a * Math.sin(ph)) * 10) / 10; d += (i ? ' L' : 'M') + x + ',' + y;
    }
    return path(d, c.kind === 'am' ? RED : GREEN, 4);
  }
  function draw(c, done) {
    var s = '<rect width="400" height="274" rx="16" fill="#f1f5f9"/>', n = found(c), i, x;
    if (c.game === 'wave') {
      s += wave(c);
      if (!done) return s + big(200, 250, '?', RED, 60);
      return s + '<g class="found" data-n="' + n + '">' + big(200, 246, ['AM', 'FM', '0 1'][n], [RED, GREEN, BLUE][n], 48) + '</g>';
    }
    for (i = 0; i <= c.hops; i++) { x = 30 + i * (340 / c.hops); s += path('M' + x + ',44 L' + (x - 11) + ',112 M' + x + ',44 L' + (x + 11) + ',112 M' + (x - 6) + ',84 H' + (x + 6), c.digital ? BLUE : ORANGE, 4); }
    s += path('M14,114 H386', INK, 4);
    if (!done) return s + big(200, 222, '?', RED, 90);
    s += '<g class="found" data-n="' + n + '"><rect x="50" y="160" width="300" height="50" rx="6" fill="#fff" stroke="' + INK + '" stroke-width="4"/>';
    if (noise(c)) s += '<rect x="52" y="162" width="' + Math.round(Math.min(noise(c), 60) * 296 / 60) + '" height="46" rx="4" fill="' + [GREEN, ORANGE, RED][n] + '"/>';
    return s + path('M299,150 V222', INK, 5) + '</g>';
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p11-radio-w', '.p11rd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p11rd .wk-seg{flex-wrap:wrap}.p11rd .wk-seg button{min-height:46px;min-width:48px}.p11rd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p11rd'), redraw = [];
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, WAVES: WAVES, RELAYS: RELAYS, noise: noise, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('p11-radio/radio-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

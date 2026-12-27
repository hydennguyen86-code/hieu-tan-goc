/* Widget for c10-isotopes: (1) read nuclear symbols, (2) average mass of a mixture of isotopes.
 * Every guess comes before its result; only the first guess of a case counts. Answers follow from found().
 * Frame copied from p10-pressure. Drawing functions are pure. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;
  function nb(s) { return s.replace(/(\d) (amu|kg\/m³|g\/cm³|kPa|Pa|cm³|cm|g|N\/m|rad\/s|kg·m\/s|N·m|Hz|J|W|m\/s²|m\/s|kN|N|kg|m|s)(?![a-zà-ỹ\/])/g, '$1\u00a0$2'); }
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
  var UNIT = { n: '', amu: 'amu', pct: '%' };
  /** An atom or ion: Z protons, N neutrons, charge q (3 means 3+). show lists what the picture tells. */
  function atom(id, o, want, keys, answer, ask, why) { return { id: id, game: 'atom', o: o, want: want, keys: keys, opts: opts(keys, '').map(trim), answer: answer, ask: ask, why: why }; }
  function trim(o) { return { vi: o.vi.trim(), en: o.en.trim() }; }
  var ATOMS = [
    atom('i1', { el: 'P', Z: 15, N: 16 }, 'N', [16, 31, 46], 0, q('Hạt nhân này có bao nhiêu neutron?', 'How many neutrons are in this nucleus?'), q('31 hạt trong nhân, bớt đi 15 proton.', '31 particles in the nucleus, take away 15 protons.')),
    atom('i2', { el: 'Mg', Z: 12, N: 13 }, 'E', [25, 13, 12], 2, q('Nguyên tử trung hoà này có bao nhiêu electron?', 'How many electrons does this neutral atom have?'), q('Trung hoà thì số electron bằng số proton, tức số ở dưới.', 'Neutral means as many electrons as protons: the lower number.')),
    atom('i3', { el: 'F', Z: 9, N: 10, count: true }, 'A', [9, 10, 19], 2, q('Hạt nhân có 9 proton và 10 neutron. Số khối?', 'The nucleus has 9 protons and 10 neutrons. The mass number?'), q('Số khối đếm cả hai loại hạt trong nhân.', 'The mass number counts both kinds of particle in the nucleus.')),
    atom('i4', { el: 'Al', Z: 13, N: 14, q: 3 }, 'E', [13, 10, 16], 1, q('Ion nhôm này mất 3 electron. Còn lại bao nhiêu electron?', 'This aluminium ion has lost 3 electrons. How many are left?'), q('Lúc đầu có 13, mất 3.', 'It started with 13 and lost 3.')),
    atom('i5', { el: 'Ar', Z: 18, N: 22, two: { el: 'K', Z: 19, N: 21 } }, 'same', [q('Có, vì cùng số khối', 'Yes, equal mass numbers'), q('Không, vì khác số proton', 'No, different protons'), q('Không, vì khác số khối', 'No, different masses')], 1, q('Hai nguyên tử này có phải đồng vị của nhau?', 'Are these two atoms isotopes of each other?'), q('Đồng vị phải cùng một nguyên tố, tức cùng số proton.', 'Isotopes must be one element, so the same number of protons.')),
    atom('i6', { el: '?', Z: 17, N: 20, hide: true }, 'Z', [17, 20, 57], 0, q('Số khối 37, có 20 neutron. Số proton?', 'Mass number 37, with 20 neutrons. How many protons?'), q('37 bớt 20.', '37 take away 20.'))
  ];
  /** Mixtures: list of [mass, percent]. */
  function mix(id, o, unit, keys, answer, ask, why) { return { id: id, game: 'mix', o: o, keys: keys, opts: unit === '%' ? keys.map(function (n) { return q(n + '%', n + '%'); }) : opts(keys, unit), answer: answer, ask: ask, why: why }; }
  var MEAN = q('Khối lượng trung bình là bao nhiêu?', 'What is the average mass?');
  var MIXES = [
    mix('m1', { parts: [[6, 10], [7, 90]] }, 'amu', [6.5, 6.1, 6.9], 2, MEAN, q('Loại 7 nhiều hơn hẳn, nên trung bình nằm sát 7.', 'There is far more of the 7 kind, so the average sits close to 7.')),
    mix('m2', { parts: [[35, 75], [37, 25]] }, 'amu', [35.5, 36, 36.5], 0, MEAN, q('Cứ 4 nguyên tử thì 3 loại 35 và 1 loại 37: 142 : 4.', 'In every 4 atoms, 3 are 35 and 1 is 37: 142 : 4.')),
    mix('m3', { parts: [[107, 50], [109, 50]] }, 'amu', [108, 107.5, 108.5], 0, MEAN, q('Hai loại nhiều như nhau thì trung bình nằm chính giữa.', 'With equal shares the average is right in the middle.')),
    mix('m4', { parts: [[69, 60], [71, 40]] }, 'amu', [70, 69.8, 70.2], 1, MEAN, q('Loại 69 nhiều hơn, nên trung bình lệch về phía 69.', 'There is more of the 69 kind, so the average leans towards 69.')),
    mix('m5', { parts: [[20, 90], [22, 10]], back: true }, '%', [20, 90, 10], 1, q('Trung bình là 20,2. Loại 20 chiếm bao nhiêu phần trăm?', 'The average is 20.2. What share is the 20 kind?'), q('20,2 cách 20 có 0,2 trên tổng khoảng cách 2, tức một phần mười là loại 22.', '20.2 is 0.2 from 20 out of a gap of 2. So one tenth is the 22 kind.')),
    mix('m6', { parts: [[28, 90], [29, 5], [30, 5]] }, 'amu', [29, 28.5, 28.15], 2, MEAN, q('Phần lớn là 28, hai loại kia chỉ kéo lên một chút.', 'Most of it is 28. The other two pull it up just a little.'))
  ];
  var GAMES = [
    { id: 'atom', task: 'c10is-t1', name: q('Đọc kí hiệu', 'Read the symbol'), rule: q('Số trên: số khối A. Số dưới: số proton Z.', 'Upper number: mass number A. Lower number: protons Z.'), cases: ATOMS },
    { id: 'mix', task: 'c10is-t2', name: q('Trung bình ở đâu?', 'Where is the average?'), rule: q('Cột cao thì loại nguyên tử đó nhiều.', 'A tall bar means plenty of that atom.'), cases: MIXES }
  ];
  var NEED = 4;

  function mean(parts) { return Math.round(parts.reduce(function (s, p) { return s + p[0] * p[1]; }, 0)) / 100; }
  /** The number asked for; for "same": 0 isotopes, 1 different protons. */
  function found(c) {
    var o = c.o;
    if (c.game === 'mix') return o.back ? o.parts[0][1] : mean(o.parts);
    if (c.want === 'same') return o.Z === o.two.Z ? 0 : 1;
    return c.want === 'A' ? o.Z + o.N : c.want === 'E' ? o.Z - (o.q || 0) : o[c.want];
  }
  /** Nuclear symbol centred on x: big letters, A upper left, Z lower left, charge upper right. */
  function sym(x, y, o, A, Z, charge) {
    function put(dx, dy, s, size, fill, anchor) { return KL.svg.t(x + dx, y + dy, s, s, { size: size, weight: 800, fill: fill, anchor: anchor }); }
    return put(10, 0, o.el, 64, INK) + put(-38, -34, String(A), 26, BLUE, 'end') + put(-38, 14, String(Z), 26, RED, 'end') + (charge ? put(64, -34, charge, 26, GREEN, 'start') : '');
  }
  function atomPic(c, done) {
    var o = c.o, n = found(c), A = o.count && !done ? '?' : o.Z + o.N, Z = o.hide && !done ? '?' : o.Z;
    if (o.two) return sym(110, 120, o, A, o.Z) + sym(300, 120, o.two, o.two.Z + o.two.N, o.two.Z) + (done ? '<g class="found" data-n="' + n + '">' + lab(110, 200, '18 proton', '18 protons', RED) + lab(300, 200, '19 proton', '19 protons', RED) + '</g>' : '');
    var s = sym(200, 120, o, A, Z, o.q ? o.q + '+' : ''), W = { N: ['neutron', 'neutrons'], E: ['electron', 'electrons'], A: ['hạt trong nhân', 'in the nucleus'], Z: ['proton', 'protons'] }[c.want];
    return s + (done ? '<g class="found" data-n="' + n + '">' + lab(200, 210, n + ' ' + W[0], n + ' ' + W[1], RED) + '</g>' : same(200, 210, '?', RED));
  }
  var BASE = 190, HIGH = 1.4;   // y of the axis, pixels per percent
  function mixPic(c, done) {
    var o = c.o, p = o.parts, a = p[0][0], b = p[p.length - 1][0], X = function (m) { return 80 + 240 * (m - a) / (b - a); }, avg = mean(p), dA = dec(avg);
    var s = path('M30,' + BASE + ' H370', INK, 4);
    p.forEach(function (k, i) {
      var h = k[1] * HIGH, hid = o.back && !done;
      s += '<rect class="bar" data-m="' + k[0] + '" data-p="' + (hid ? 0 : k[1]) + '" x="' + r1(X(k[0]) - 20) + '" y="' + r1(BASE - (hid ? 60 : h)) + '" width="40" height="' + r1(hid ? 60 : h) + '" fill="' + (hid ? '#e2e8f0' : ['#93c5fd', '#fdba74', '#86efac'][i]) + '"/>';
      s += same(X(k[0]), BASE + 28, String(k[0])) + same(X(k[0]), BASE - (hid ? 60 : h) - 10, hid ? '?' : k[1] + '%', BLUE);
    });
    if (done || o.back) s += (done ? '<g class="found" data-n="' + found(c) + '">' : '<g>') + path('M' + r1(X(avg)) + ',' + (BASE + 40) + ' l-9,15 h18 z', RED, 4) + KL.svg.t(Math.max(60, Math.min(340, X(avg))), BASE + 78, dA.vi, dA.en, { size: 22, weight: 800, fill: RED }) + '</g>';
    else s += same(200, 262, '?', RED);
    return s;
  }
  function draw(c, done) { return '<rect width="400" height="306" rx="16" fill="#f1f5f9"/>' + (c.game === 'atom' ? atomPic(c, done) : mixPic(c, done)); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c10-isotopes-w', '.c10is .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c10is .wk-seg{flex-wrap:wrap}.c10is .wk-seg button{min-height:46px;min-width:48px}.c10is .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c10is'), redraw = [];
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
    var pic = KL.svg.create(400, 306, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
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

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED, found: found, num: num, ATOMS: ATOMS, MIXES: MIXES, mean: mean, sym: sym, draw: { path: path, dot: dot, r1: r1 } };
  KL.registerWidget('c10-isotopes/nucleus-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

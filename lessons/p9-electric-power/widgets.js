/* Widget for p9-electric-power: guess which machine used more electrical energy, then how long a machine takes to use 1 kWh.
 * Every guess comes before its result; only the first guess of a case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }

  function energyKWh(pWatt, hours) { return (pWatt / 1000) * hours; }
  function energyJoule(u, i, tSec) { return u * i * tSec; }
  function powerUI(u, i) { return u * i; }
  function kwhToJoule(kwh) { return kwh * 3600000; }

  /** First tries of a group of cases. A miss locks the case until a NEW case is right the first time;
   *  when every case left is locked, all of them open again. Right ones are kept. */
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

  function group(n, sep) { return String(n).replace(/\B(?=(\d{3})+$)/g, sep); }
  /** 1500 -> 1 500 / 1,500; 0.25 -> 0,25 / 0.25 */
  function num(n) {
    var p = String(Math.round(n * 100) / 100).split('.');
    return q(group(p[0], ' ') + (p[1] ? ',' + p[1] : ''), group(p[0], ',') + (p[1] ? '.' + p[1] : ''));
  }
  function time(min) {
    var h = Math.floor(min / 60), m = min % 60, vi = [], en = [];
    if (min === 150) return q('2,5 giờ', '2.5 hours');
    if (h) { vi.push(h + ' giờ'); en.push(h + (h === 1 ? ' hour' : ' hours')); }
    if (m) { vi.push(m + ' phút'); en.push(m + ' minutes'); }
    return q(vi.join(' '), en.join(' '));
  }
  function wh(m) { return m.p * m.min / 60; }

  /* p in W, min = running time in minutes; pick: a = the first machine, b = the second, same = equal */
  var PAIRS = [
    { id: 'g1', a: { name: q('Bếp điện', 'Hotplate'), icon: 'hob', p: 1500, min: 10 }, b: { name: q('Bộ phát wifi', 'Wi-Fi router'), icon: 'router', p: 15, min: 1440 }, options: ['b', 'a', 'same'], answer: 0 },
    { id: 'g2', a: { name: q('Nồi chiên', 'Air fryer'), icon: 'pot', p: 1200, min: 15 }, b: { name: q('Bóng đèn', 'Light bulb'), icon: 'bulb', p: 100, min: 180 }, options: ['a', 'b', 'same'], answer: 2 },
    { id: 'g3', a: { name: q('Máy sưởi', 'Heater'), icon: 'heater', p: 900, min: 120 }, b: { name: q('Tivi', 'TV'), icon: 'screen', p: 120, min: 300 }, options: ['b', 'same', 'a'], answer: 2 },
    { id: 'g4', a: { name: q('Nồi cơm', 'Rice cooker'), icon: 'pot', p: 700, min: 30 }, b: { name: q('Máy tính', 'Computer'), icon: 'screen', p: 70, min: 300 }, options: ['a', 'same', 'b'], answer: 1 },
    { id: 'g5', a: { name: q('Bàn là', 'Iron'), icon: 'iron', p: 1500, min: 20 }, b: { name: q('Bóng đèn', 'Light bulb'), icon: 'bulb', p: 12, min: 600 }, options: ['same', 'a', 'b'], answer: 1 },
    { id: 'g6', a: { name: q('Lò vi sóng', 'Microwave'), icon: 'microwave', p: 1400, min: 6 }, b: { name: q('Màn hình', 'Monitor'), icon: 'screen', p: 30, min: 360 }, options: ['b', 'same', 'a'], answer: 0 }
  ];
  /* options: running time in minutes; the right one uses exactly 1 kWh */
  var ONES = [
    { id: 'h1', name: q('Máy sưởi nhỏ', 'Small heater'), icon: 'heater', p: 500, options: [30, 120, 300], answer: 1 },
    { id: 'h2', name: q('Bóng đèn', 'Light bulb'), icon: 'bulb', p: 100, options: [600, 60, 6000], answer: 0 },
    { id: 'h3', name: q('Bình nóng lạnh', 'Water heater'), icon: 'tank', p: 2500, options: [24, 150, 240], answer: 0 },
    { id: 'h4', name: q('Quạt', 'Fan'), icon: 'fan', p: 40, options: [240, 2400, 1500], answer: 2 },
    { id: 'h5', name: q('Máy tính', 'Computer'), icon: 'screen', p: 250, options: [150, 1500, 240], answer: 2 },
    { id: 'h6', name: q('Bàn là', 'Iron'), icon: 'iron', p: 1250, options: [75, 48, 480], answer: 1 }
  ];
  var GAMES = [
    { id: 'more', task: 'p9ep-t1', name: q('Máy nào tốn hơn', 'Which used more'), cases: PAIRS },
    { id: 'one', task: 'p9ep-t2', name: q('Đủ một số điện', 'Reach one unit'), cases: ONES }
  ];
  var NEED = 4;

  function label(c, i) {
    var o = c.options[i];
    if (!c.a) return time(o);
    return o === 'same' ? q('Bằng nhau', 'The same') : c[o].name;
  }
  function ask(c) {
    var p;
    if (c.a) return q('Bên trái là ' + c.a.name.vi.toLowerCase() + ', bên phải là ' + c.b.name.vi.toLowerCase() + '. Máy nào tốn nhiều điện năng hơn?', 'The ' + lower(c.a.name.en) + ' is on the left, the ' + lower(c.b.name.en) + ' on the right. Which used more electrical energy?');
    p = num(c.p);
    return q(c.name.vi + ' ' + p.vi + ' W phải chạy bao lâu thì công tơ mới nhảy thêm 1 kWh?', 'How long must a ' + p.en + ' W ' + c.name.en.toLowerCase() + ' run before the meter goes up by 1 kWh?');
  }
  function why(c) {
    var x, y, r, t;
    if (c.a) {
      x = num(wh(c.a)); y = num(wh(c.b));
      return q(c.a.name.vi + ' dùng ' + x.vi + ' Wh, ' + c.b.name.vi.toLowerCase() + ' dùng ' + y.vi + ' Wh.', 'The ' + lower(c.a.name.en) + ' used ' + x.en + ' Wh, the ' + lower(c.b.name.en) + ' ' + y.en + ' Wh.');
    }
    x = num(c.p / 1000); r = num(1 / (c.p / 1000)); t = time(c.options[c.answer]);
    return q('1 kWh chia cho ' + x.vi + ' kW được ' + r.vi + ' giờ' + (t.vi === r.vi + ' giờ' ? '.' : ', tức là ' + t.vi + '.'), '1 kWh divided by ' + x.en + ' kW is ' + r.en + ' hours' + (t.en === r.en + ' hours' ? '.' : ', or ' + t.en + '.'));
  }
  function lower(s) { return /^(TV|Wi-Fi)/.test(s) ? s : s.toLowerCase(); }

  /* ---------- pictures ---------- */
  var INK = '#1e293b', LINE = '#334155', GREEN = '#15803d', RED = '#b91c1c';
  /* small drawings around (0, 0), inside -34..34 */
  var ICON = {
    hob: '<rect x="-34" y="-2" width="68" height="28" rx="6" fill="#cbd5e1" stroke="#334155" stroke-width="3"/><rect x="-22" y="-14" width="44" height="12" rx="4" fill="#f97316" stroke="#9a3412" stroke-width="3"/><circle cx="20" cy="12" r="5" fill="#334155"/>',
    router: '<rect x="-32" y="4" width="64" height="22" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="3"/><path d="M-20,4 V-22 M20,4 V-22" fill="none" stroke="#334155" stroke-width="4"/><circle cx="-14" cy="15" r="3.5" fill="#16a34a"/><circle cx="0" cy="15" r="3.5" fill="#16a34a"/>',
    pot: '<rect x="-28" y="-14" width="56" height="42" rx="12" fill="#fde68a" stroke="#92400e" stroke-width="3"/><path d="M-28,-2 H28 M-8,-20 H8" fill="none" stroke="#92400e" stroke-width="4"/><circle cx="0" cy="13" r="6" fill="#dc2626"/>',
    bulb: '<circle cx="0" cy="-8" r="21" fill="#fef08a" stroke="#a16207" stroke-width="3"/><path d="M-7,-2 L-3,-12 L3,-2 L7,-12" fill="none" stroke="#a16207" stroke-width="2.5"/><rect x="-9" y="13" width="18" height="16" rx="3" fill="#94a3b8" stroke="#334155" stroke-width="3"/>',
    heater: '<rect x="-30" y="-26" width="60" height="50" rx="7" fill="#e2e8f0" stroke="#334155" stroke-width="3"/><path d="M-20,-14 H20 M-20,-2 H20 M-20,10 H20" fill="none" stroke="#ea580c" stroke-width="5"/><path d="M-20,24 V31 M20,24 V31" stroke="#334155" stroke-width="4"/>',
    screen: '<rect x="-34" y="-26" width="68" height="42" rx="5" fill="#93c5fd" stroke="#1e3a8a" stroke-width="4"/><path d="M0,16 V27 M-16,28 H16" fill="none" stroke="#1e3a8a" stroke-width="4"/>',
    iron: '<path d="M-32,24 H32 C30,2 16,-4 -14,-4 Z" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3" stroke-linejoin="round"/><path d="M-12,-4 V-20 H16 V-3" fill="none" stroke="#1e3a8a" stroke-width="5"/>',
    microwave: '<rect x="-34" y="-22" width="68" height="46" rx="5" fill="#e2e8f0" stroke="#334155" stroke-width="3"/><rect x="-26" y="-14" width="38" height="30" rx="3" fill="#475569"/><circle cx="23" cy="-6" r="4" fill="#334155"/><circle cx="23" cy="9" r="4" fill="#334155"/>',
    fan: '<circle cx="0" cy="-8" r="24" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><path d="M0,-8 L-8,-27 L8,-27 Z M0,-8 L20,-5 L12,9 Z M0,-8 L-12,9 L-20,-5 Z" fill="#0284c7"/><path d="M0,16 V30 M-15,31 H15" fill="none" stroke="#0369a1" stroke-width="4"/>',
    tank: '<rect x="-32" y="-24" width="64" height="40" rx="14" fill="#f1f5f9" stroke="#334155" stroke-width="3"/><path d="M-14,16 V31" stroke="#2563eb" stroke-width="5"/><path d="M14,16 V31" stroke="#dc2626" stroke-width="5"/><circle cx="0" cy="-4" r="5" fill="#dc2626"/>'
  };
  function icon(name, x, y) { return '<g transform="translate(' + x + ' ' + y + ')">' + ICON[name] + '</g>'; }
  function text(x, y, t, fill, size) { return KL.svg.t(x, y, t.vi, t.en, { size: size || 23, weight: 700, fill: fill || INK }); }
  function unit(n, u) { var v = num(n); return q(v.vi + ' ' + u, v.en + ' ' + u); }
  function pairPicture(c, open) {
    var most = Math.max(wh(c.a), wh(c.b)), s = '';
    [c.a, c.b].forEach(function (m, i) {
      var x = i ? 205 : 9, mid = x + 93, w = wh(m) / most * 150;
      s += '<rect x="' + x + '" y="8" width="186" height="262" rx="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>' + icon(m.icon, mid, 48) + text(mid, 108, unit(m.p, 'W')) + text(mid, 158, time(m.min));
      if (open) s += '<rect class="bar" data-wh="' + wh(m) + '" x="' + (mid - 75) + '" y="194" width="' + w.toFixed(1) + '" height="18" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>' + text(mid, 238, unit(wh(m), 'Wh'));
      else s += '<rect class="blank" x="' + (mid - 75) + '" y="194" width="150" height="18" fill="none" stroke="#64748b" stroke-width="2" stroke-dasharray="6 5"/>';
    });
    return s;
  }
  /** One-unit game: the meter shows what the guessed time gives. The mark for 1 kWh is at x = 160, 136 px from the start. */
  function onePicture(c, min) {
    var k = min == null ? 0 : energyKWh(c.p, min / 60), w = Math.min(344, 136 * k), over = 136 * k > 344;
    var s = icon(c.icon, 86, 52) + text(86, 116, unit(c.p, 'W')) +
      '<rect x="180" y="14" width="204" height="132" rx="12" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>' + text(282, 42, q('Công tơ', 'Meter'), '#0c4a6e') +
      '<rect class="screen" data-kwh="' + k + '" x="194" y="76" width="176" height="60" rx="8" fill="#0f172a"/>' + text(282, k % 1 ? 104 : 115, unit(k, 'kWh'), '#4ade80', 24);
    s += '<rect x="24" y="170" width="352" height="30" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>';
    if (w) s += '<rect class="fill" x="24" y="172" width="' + w.toFixed(1) + '" height="26" fill="#f59e0b"/>';
    if (over) s += KL.svg.arrow(330, 185, 366, 185, '#7c2d12');
    return s + '<path class="goal" d="M160,160 V212" stroke="' + RED + '" stroke-width="4"/>' + text(160, 238, q('1 kWh', '1 kWh'), RED);
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p9-ep-w', '.p9ep .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p9ep .wk-seg{flex-wrap:wrap}.p9ep .wk-seg button{min-height:46px;min-width:48px}.p9ep .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: { id, pick, right, res } while a result is on screen
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p9ep'), redraw = [];
    container.appendChild(wrap);

    /** A labelled group of buttons, made once; look(value) is read again after each press. */
    function seg(role, name, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(name)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }
    var pic = KL.svg.create(400, 278, { alt: q('Số W của máy và thời gian chạy hoặc công tơ điện; đoán xong mới hiện điện năng', 'The watts of the machines with their running time or a meter; the energy shows after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Question'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: label(now(), i) };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a question first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function draw() {
      var c = now(), s = st.shown[st.game];
      pic.innerHTML = '<rect width="400" height="278" rx="16" fill="#f8fafc"/>' + (c.a ? pairPicture(c, !!s) : onePicture(c, s ? c.options[s.old ? c.answer : s.pick] : null));
    }
    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now(), got;
      if (!s) return q('Giả sử máy chạy đều đúng số W đã ghi. Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Suppose each machine runs steadily at its marked watts. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another question.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), why(c)) : join(why(c), AGAIN);
      if (s.right) return join(join(q('Đúng. ', 'Right. '), why(c)), s.res.freed ? FREED : null);
      got = c.a ? null : num(energyKWh(c.p, c.options[s.pick] / 60));
      return join(join(got ? q('Chưa đúng. Chạy ' + label(c, s.pick).vi + ' thì công tơ nhảy ' + got.vi + ' kWh. ', 'Not yet. After ' + label(c, s.pick).en + ' the meter goes up by ' + got.en + ' kWh. ') : q('Chưa đúng. ', 'Not yet. '), why(c)), s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(now())));
      draw();
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { energyKWh: energyKWh, energyJoule: energyJoule, powerUI: powerUI, kwhToJoule: kwhToJoule, marks: marks, PAIRS: PAIRS, ONES: ONES, GAMES: GAMES, NEED: NEED, why: why, ask: ask, time: time, num: num };
  KL.registerWidget('p9-electric-power/mini-bill', mount);
})(typeof window !== 'undefined' ? window : globalThis);

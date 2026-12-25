/* Widget for p9-rooftop-solar: guess the smallest number of panels, then compare two arrays.
 * Every guess comes before its result; only the first guess of a question counts.
 * kWh for 1 kWp in one month: EVN, theoretical monthly PVout 2026 (source in lesson.js). Panels of 0.4 kWp and the needs are assumed. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- Pure functions of the first version (yearly values, 0.4 kWp panels, 300 kWh a month) ---------- */
  var PANEL_KWP = 0.4, TARGET_KWH = 300, DAYS = 30, MIN_PANELS = 1, MAX_PANELS = 12;
  var CITIES = {
    lamdong: { id: 'lamdong', vi: 'Lâm Đồng', en: 'Lam Dong', annualPvout: 1583, dailyPvout: +(1583 / 365).toFixed(2) },
    hcm: { id: 'hcm', vi: 'TP.HCM', en: 'HCMC', annualPvout: 1426, dailyPvout: +(1426 / 365).toFixed(2) },
    hanoi: { id: 'hanoi', vi: 'Hà Nội', en: 'Hanoi', annualPvout: 912, dailyPvout: +(912 / 365).toFixed(2) }
  };
  function createModel() { return { city: 'lamdong', panels: 4 }; }
  function evaluateRoof(st) {
    var c = CITIES[st.city] || CITIES.lamdong, daily = c.annualPvout / 365, month = st.panels * PANEL_KWP * daily * DAYS;
    return { city: c, panels: st.panels, dailyExact: daily, monthlyExact: month, monthly: +month.toFixed(1), met: month >= TARGET_KWH, minNeeded: Math.ceil(TARGET_KWH / (PANEL_KWP * daily * DAYS)) };
  }
  function stepPanels(st, delta) { st.panels = Math.max(MIN_PANELS, Math.min(MAX_PANELS, st.panels + delta)); return st; }
  function getTaskStates(st) { var ev = evaluateRoof(st); return { 'size-lam-dong': st.city === 'lamdong' && ev.met, 'size-hcm': st.city === 'hanoi' && ev.met }; }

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

  function place(vi, en, m, y) { return { vi: vi, en: en, month: m, y: y }; }   // y: kWh for 1 kWp in month m
  var NEEDS = [
    { id: 'n1', at: place('Khánh Hoà', 'Khanh Hoa', 5, 155), need: 300, counts: [5, 6, 7], answer: 0 },
    { id: 'n2', at: place('Hà Tĩnh', 'Ha Tinh', 12, 64), need: 200, counts: [6, 7, 8], answer: 2 },
    { id: 'n3', at: place('Lâm Đồng', 'Lam Dong', 4, 152), need: 250, counts: [3, 4, 5], answer: 2 },
    { id: 'n4', at: place('Cà Mau', 'Ca Mau', 9, 90), need: 240, counts: [6, 7, 8], answer: 1 },
    { id: 'n5', at: place('Huế', 'Hue', 11, 88), need: 180, counts: [5, 6, 7], answer: 1 },
    { id: 'n6', at: place('Lào Cai', 'Lao Cai', 10, 92), need: 400, counts: [11, 12, 13], answer: 0 }
  ];
  function pair(id, m, a, b, answer) { return { id: id, a: { kwp: a[0], at: place(a[1], a[2], m, a[3]) }, b: { kwp: b[0], at: place(b[1], b[2], m, b[3]) }, answer: answer }; }
  var PAIRS = [   // answer: 0 = A, 1 = B, 2 = equal
    pair('c1', 12, [4, 'Thái Nguyên', 'Thai Nguyen', 60], [2, 'Lâm Đồng', 'Lam Dong', 120], 2),
    pair('c2', 6, [5, 'Đà Nẵng', 'Da Nang', 139], [6, 'Hà Nội', 'Hanoi', 105], 0),
    pair('c3', 1, [3, 'Gia Lai', 'Gia Lai', 120], [7, 'Hưng Yên', 'Hung Yen', 45], 0),
    pair('c4', 3, [5, 'Bắc Ninh', 'Bac Ninh', 49], [2, 'Khánh Hoà', 'Khanh Hoa', 146], 1),
    pair('c5', 7, [3, 'Khánh Hoà', 'Khanh Hoa', 145], [5, 'Cao Bằng', 'Cao Bang', 115], 1),
    pair('c6', 1, [2, 'Điện Biên', 'Dien Bien', 110], [4, 'Quảng Ninh', 'Quang Ninh', 55], 2)
  ];
  var GAMES = [
    { id: 'count', task: 'size-lam-dong', name: q('Cần mấy tấm', 'How many panels'), cases: NEEDS },
    { id: 'compare', task: 'size-hcm', name: q('So hai dàn pin', 'Compare two arrays'), cases: PAIRS }
  ];
  var NEED = 4, ABC = ['A', 'B'];
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  function r1(v) { return Math.round(v * 10) / 10; }
  function dec(n) { n = String(r1(n)); return q(n.replace('.', ','), n); }
  function perPanel(c) { return r1(PANEL_KWP * c.at.y); }
  function made(side) { return side.kwp * side.at.y; }
  function ask(c) {
    if (c.at) return q(c.at.vi + ', tháng ' + c.at.month + ': mỗi kWp cho ' + c.at.y + ' kWh. Nhà cần ít nhất ' + c.need + ' kWh trong tháng đó. Mỗi tấm pin 0,4 kWp. Lắp ít nhất mấy tấm thì đủ?',
      c.at.en + ', ' + MONTHS[c.at.month - 1] + ': each kWp gives ' + c.at.y + ' kWh. The home needs at least ' + c.need + ' kWh that month. Each panel is 0.4 kWp. What is the smallest number of panels that is enough?');
    function one(n, s, l) { return n + (l === 'vi' ? ': dàn ' + s.kwp + ' kWp ở ' + s.at.vi + ', mỗi kWp cho ' : ': ' + s.kwp + ' kWp in ' + s.at.en + ', each kWp gives ') + s.at.y + ' kWh. '; }
    return q('Tháng ' + c.a.at.month + '. ' + one('A', c.a, 'vi') + one('B', c.b, 'vi') + 'Dàn nào cho nhiều điện hơn?', MONTHS[c.a.at.month - 1] + '. ' + one('A', c.a, 'en') + one('B', c.b, 'en') + 'Which array gives more electricity?');
  }
  function why(c) {
    if (c.at) {
      var p = perPanel(c), n = c.counts[c.answer], a = dec(p), low = dec((n - 1) * p), up = dec(n * p);
      return q('Mỗi tấm cho 0,4 · ' + c.at.y + ' = ' + a.vi + ' kWh. ' + (n - 1) + ' tấm được ' + low.vi + ' kWh, còn thiếu; ' + n + ' tấm được ' + up.vi + ' kWh.',
        'Each panel gives 0.4 · ' + c.at.y + ' = ' + a.en + ' kWh. ' + (n - 1) + ' panels make ' + low.en + ' kWh, too little; ' + n + ' panels make ' + up.en + ' kWh.');
    }
    function sum(s) { return s.kwp + ' · ' + s.at.y + ' = ' + made(s) + ' kWh'; }
    var t = [q('Dàn A nhiều hơn.', 'Array A gives more.'), q('Dàn B nhiều hơn.', 'Array B gives more.'), q('Hai dàn bằng nhau.', 'They are equal.')][c.answer];
    return q('A: ' + sum(c.a) + '. B: ' + sum(c.b) + '. ' + t.vi, 'A: ' + sum(c.a) + '. B: ' + sum(c.b) + '. ' + t.en);
  }

  /* ---------- Pictures ---------- */
  var INK = '#1e293b', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309', RED = '#b91c1c';
  function text(x, y, s, fill, anchor) { return KL.svg.t(x, y, s, s, { size: 23, weight: 700, fill: fill || INK, anchor: anchor }); }
  function blank(y, h) { return '<rect class="blank" x="56" y="' + y + '" width="290" height="' + h + '" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 5"/>'; }
  /** Count game: one row of panels for each choice; 200 px stand for the energy needed. */
  function countPicture(c, open) {
    var k = 200 / c.need, line = 256, s = text(line, 28, c.need + ' kWh', RED);
    c.counts.forEach(function (n, i) {
      var y = 48 + 48 * i, w = perPanel(c) * k, ok = n * perPanel(c) >= c.need;
      s += text(28, y + 27, String(n));
      if (!open) { s += blank(y, 38); return; }
      for (var j = 0; j < n; j++) s += '<rect class="unit" data-row="' + n + '" x="' + (56 + j * w).toFixed(2) + '" y="' + y + '" width="' + w.toFixed(2) + '" height="38" fill="' + (ok ? '#bbf7d0' : '#fecaca') + '" stroke="' + (ok ? GREEN : RED) + '" stroke-width="2"/>';
      s += ok ? '<path class="fits" d="M365,' + (y + 20) + ' l7,8 l13,-16" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'
        : '<path class="short" d="M366,' + (y + 11) + ' l16,16 M382,' + (y + 11) + ' l-16,16" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>';
    });
    return s + '<path class="need" d="M' + line + ',38 V190" stroke="' + RED + '" stroke-width="4" stroke-dasharray="8 6" fill="none"/>';
  }
  /** Compare game: blocks of 1 kWp for each array; then one bar for the energy, 0.28 px for 1 kWh. */
  function pairPicture(c, open) {
    return [c.a, c.b].map(function (d, i) {
      var y = 14 + 98 * i, s = text(28, y + 25, ABC[i]);
      for (var j = 0; j < d.kwp; j++) s += '<rect class="kwp" data-side="' + ABC[i] + '" x="' + (56 + 40 * j) + '" y="' + y + '" width="36" height="32" rx="4" fill="#dbeafe" stroke="' + BLUE + '" stroke-width="2.5"/><path d="M' + (74 + 40 * j) + ',' + (y + 2) + ' v28 M' + (58 + 40 * j) + ',' + (y + 16) + ' h32" stroke="' + BLUE + '" stroke-width="1.5" fill="none"/>';
      if (!open) return s + blank(y + 40, 34);
      var w = made(d) * 0.28;
      return s + '<rect class="energy" data-kwh="' + made(d) + '" x="56" y="' + (y + 40) + '" width="' + w.toFixed(1) + '" height="34" fill="#fde68a" stroke="' + AMBER + '" stroke-width="2.5"/>' + text(56 + w + 12, y + 65, made(d) + ' kWh', INK, 'start');
    }).join('');
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new question right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining questions are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function rooftopWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p9-rooftop-solar-w', '.p9rsw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p9rsw .wk-seg button{min-height:46px;min-width:48px}.p9rsw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: the result on screen, if any
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p9rsw'), redraw = [];
    host.appendChild(wrap);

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
    var pic = KL.svg.create(400, 218, { alt: q('Hình các tấm pin; đoán xong mới hiện điện năng', 'A picture of the panels; the energy shows after the guess') });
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
      var c = now(), s = st.shown[st.game], n = c.counts && c.counts[i];
      return { pressed: !!s && s.pick === i, label: n ? q(n + ' tấm', n + ' panels') : [q('Dàn A', 'Array A'), q('Dàn B', 'Array B'), q('Bằng nhau', 'Equal')][i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a question first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Con tính nhẩm rồi đoán. Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Work it out, then guess. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn câu khác nhé.', 'This question already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), why(c)) : join(why(c), AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), why(c)), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      var c = now(), open = !!st.shown[st.game];
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(c)));
      pic.innerHTML = '<rect width="400" height="218" rx="16" fill="#f8fafc"/>' + (c.at ? countPicture(c, open) : pairPicture(c, open));
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  var first = { PANEL_KWP: PANEL_KWP, TARGET_KWH: TARGET_KWH, DAYS: DAYS, CITIES: CITIES, createModel: createModel, evaluateRoof: evaluateRoof, stepPanels: stepPanels, getTaskStates: getTaskStates };
  KL.models = KL.models || {};
  KL.models['p9-rooftop-solar/roof-sizer'] = first;
  rooftopWidget.model = Object.assign({ marks: marks, NEEDS: NEEDS, PAIRS: PAIRS, GAMES: GAMES, NEED: NEED, perPanel: perPanel, made: made, ask: ask, why: why }, first);
  KL.registerWidget('p9-rooftop-solar/roof-sizer', rooftopWidget);
})(typeof window !== 'undefined' ? window : globalThis);

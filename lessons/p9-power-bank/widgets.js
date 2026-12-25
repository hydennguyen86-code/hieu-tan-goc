/* Widget for p9-power-bank: guess the Wh level of a battery, then the largest size within 100 Wh.
 * Every guess comes before its result; only the first guess of a battery counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  function q(vi, en) { return { vi: vi, en: en }; }

  var LIMITS = { carryOn: 100, approval: 160, maxScale: 200 };
  var VOLTAGES = [3.2, 3.7, 7.4];
  function calcWh(mAh, v) { return Math.round((mAh * v) / 100) / 10; }
  function zoneOf(wh) { return wh <= LIMITS.carryOn ? 'ok' : wh <= LIMITS.approval ? 'approve' : 'ban'; }
  function maxWholeThousandMah(v, limitWh) {
    var lim = limitWh == null ? LIMITS.carryOn : limitWh;
    return Math.floor((lim * 1000) / v / 1000) * 1000;
  }
  function xOfWh(wh) {
    var clamped = Math.max(0, Math.min(LIMITS.maxScale, wh));
    return Math.round((30 + (clamped / LIMITS.maxScale) * 340) * 10) / 10;
  }
  function check(task, ans) {
    if (task === 'predict-label') return ans === zoneOf(calcWh(30000, 3.7));
    if (task === 'predict-max-mah') return Number(ans) === maxWholeThousandMah(3.7, 100);
    return false;
  }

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

  var ZONES = ['ok', 'approve', 'ban'];
  var LEVELS = [
    { id: 'l1', mAh: 20000, v: 3.7, answer: 0 }, { id: 'l2', mAh: 12000, v: 14.8, answer: 2 }, { id: 'l3', mAh: 45000, v: 3.7, answer: 2 },
    { id: 'l4', mAh: 9000, v: 14.8, answer: 1 }, { id: 'l5', mAh: 30000, v: 3.7, answer: 1 }, { id: 'l6', mAh: 6000, v: 14.8, answer: 0 }
  ];
  /* sizes in mAh; the answer is the largest one that stays within 100 Wh */
  var SIZES = [
    { id: 's1', v: 3.6, sizes: [21000, 24000, 27000], answer: 2 }, { id: 's2', v: 14.8, sizes: [6500, 7000, 8000], answer: 0 }, { id: 's3', v: 11.1, sizes: [9000, 10000, 11000], answer: 0 },
    { id: 's4', v: 7.4, sizes: [12000, 13000, 14000], answer: 1 }, { id: 's5', v: 3.7, sizes: [24000, 26000, 28000], answer: 1 }, { id: 's6', v: 18, sizes: [3000, 4000, 5000], answer: 2 }
  ];
  var GAMES = [
    { id: 'level', task: 'predict-label', name: q('Xếp mức Wh', 'Find the level'), cases: LEVELS },
    { id: 'size', task: 'predict-max-mah', name: q('Chọn cỡ lớn nhất', 'Pick the largest'), cases: SIZES }
  ];
  var NEED = 4, ABC = ['A', 'B', 'C'];

  function group(n, sep) { return String(n).replace(/\B(?=(\d{3})+$)/g, sep); }
  function big(n) { return q(group(n, ' '), group(n, ',')); }
  function dec(n) { return q(String(n).replace('.', ','), String(n)); }
  var LEVEL_NAMES = [q('Đến 100 Wh', 'Up to 100 Wh'), q('Trên 100 đến 160 Wh', 'Above 100 up to 160 Wh'), q('Trên 160 Wh', 'Above 160 Wh')];
  var MEANS = [q('Con được tự mang theo.', 'You may simply take it.'), q('Đến hết năm 2026 phải được hãng đồng ý trước. Từ 01/01/2027, IATA không cho mang.', 'Until the end of 2026 the airline must agree first. From 1 January 2027, IATA does not allow it.'), q('Không được mang lên máy bay.', 'It is not allowed on the plane.')];

  function ask(c) {
    var v = dec(c.v);
    if (c.sizes) return q('Bộ pin ' + v.vi + ' V có ba cỡ. Cỡ nào lớn nhất mà vẫn không quá 100 Wh?', 'A ' + v.en + ' V battery comes in three sizes. Which is the largest that stays within 100 Wh?');
    var m = big(c.mAh);
    return q('Cục sạc ghi ' + m.vi + ' mAh, ' + v.vi + ' V. Số Wh của nó ở mức nào?', 'A power bank says ' + m.en + ' mAh, ' + v.en + ' V. Which Wh level is it in?');
  }
  function why(c) {
    var v = dec(c.v);
    if (!c.sizes) {
      var m = big(c.mAh), w = dec(calcWh(c.mAh, c.v)), t = MEANS[c.answer];
      return q(v.vi + ' · ' + m.vi + ' / 1 000 = ' + w.vi + ' Wh. ' + t.vi, v.en + ' · ' + m.en + ' / 1,000 = ' + w.en + ' Wh. ' + t.en);
    }
    var wh = c.sizes.map(function (s) { return dec(calcWh(s, c.v)); });
    function list(l) { return wh.map(function (x, i) { return ABC[i] + ' ' + x[l] + ' Wh'; }).join('; '); }
    return q('Số mAh không quá 100 000 / ' + v.vi + '. Tính ra ' + list('vi') + '.', 'The mAh is at most 100,000 / ' + v.en + '. That gives ' + list('en') + '.');
  }

  var INK = '#1e293b', LINE = '#334155', GREEN = '#15803d', AMBER = '#b45309', RED = '#dc2626';
  function text(x, y, s, fill) { return KL.svg.t(x, y, s, s, { size: 23, weight: 700, fill: fill || INK }); }
  function zone(a, b, y, h, fill, stroke, id) {
    var x = xOfWh(a);
    return '<rect data-gauge-zone="' + id + '" x="' + x + '" y="' + y + '" width="' + (xOfWh(b) - x).toFixed(1) + '" height="' + h + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2.5"/>';
  }
  function tick(x, y) { return '<path class="fits" d="M' + (x - 9) + ',' + y + ' l7,8 l13,-16" fill="none" stroke="' + GREEN + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cross(x, y) { return '<path class="over" d="M' + (x - 8) + ',' + (y - 8) + ' l16,16 M' + (x + 8) + ',' + (y - 8) + ' l-16,16" fill="none" stroke="' + RED + '" stroke-width="5" stroke-linecap="round"/>'; }
  /** Level game: the scale; the pointer comes only after the guess. */
  function levelPicture(c, open) {
    var s = zone(0, 100, 84, 50, '#dcfce7', GREEN, 'ok') + zone(100, 160, 84, 50, '#fef3c7', AMBER, 'approve') + zone(160, 200, 84, 50, '#fee2e2', RED, 'ban') +
      text(30, 170, '0') + text(200, 170, '100 Wh') + text(302, 170, '160');
    if (!open) return s + '<rect class="blank" x="176" y="20" width="48" height="44" rx="10" fill="#ffffff" stroke="#64748b" stroke-width="2.5" stroke-dasharray="7 5"/>' + text(200, 50, '?');
    var wh = calcWh(c.mAh, c.v), x = xOfWh(wh);
    return s + '<path data-pointer="' + wh + '" d="M' + x + ',138 V42" stroke="' + INK + '" stroke-width="5" fill="none"/><path d="M' + (x - 13) + ',22 h26 l-13,20 z" fill="' + INK + '"/>';
  }
  /** Size game: three empty rows, then three bars drawn to scale beside the 100 Wh line. */
  function sizePicture(c, open) {
    var s = '<path class="limit" d="M' + xOfWh(100) + ',40 V176" stroke="' + GREEN + '" stroke-width="4" stroke-dasharray="8 6" fill="none"/>' + text(xOfWh(100), 28, '≤ 100 Wh', GREEN);
    c.sizes.forEach(function (m, i) {
      var y = 52 + 42 * i, wh = calcWh(m, c.v), ok = wh <= 100;
      s += text(15.5, y + 24, ABC[i]);
      if (open) s += '<rect data-bar="' + wh + '" x="30" y="' + y + '" width="' + (xOfWh(wh) - 30).toFixed(1) + '" height="32" fill="' + (ok ? '#86efac' : '#fca5a5') + '" stroke="' + (ok ? GREEN : RED) + '" stroke-width="2.5"/>' + (ok ? tick(330, y + 16) : cross(330, y + 16));
      else s += '<rect class="blank" x="30" y="' + y + '" width="340" height="32" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 5"/>';
    });
    return s;
  }

  var AGAIN = q(' Con đoán đúng một bộ pin mới rồi hãy quay lại bộ này.', ' Get a new battery right, then come back to this one.');
  var REOPEN = q(' Các bộ pin còn lại đã mở lại, con bấm vào một bộ để thử tiếp.', ' The remaining batteries are open again. Press one to go on.');
  var FREED = q(' Bộ pin đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function powerBankWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p9-power-bank-w', '.p9pb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p9pb .wk-seg button{min-height:46px;min-width:48px}.p9pb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };   // shown: the result on screen, if any
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p9pb'), redraw = [];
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
    var pic = KL.svg.create(400, 218, { alt: q('Thước đo Wh; đoán xong mới hiện kết quả của bộ pin', 'A Wh scale; the result for the battery shows after the guess') });
    pic.setAttribute('data-role', 'picture');
    var say = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Bộ pin số', 'Battery'), [0, 1, 2, 3, 4, 5], function (i) {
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
      var c = now(), s = st.shown[st.game], m = c.sizes && big(c.sizes[i]);
      return { pressed: !!s && s.pick === i, label: m ? q(ABC[i] + '. ' + m.vi + ' mAh', ABC[i] + '. ' + m.en + ' mAh') : LEVEL_NAMES[i] };
    }, function (i) {
      var g = st.game, c = now();
      if (st.shown[g]) { st.shown[g].late = true; return; }   // a result is on screen: choose a battery first
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Con tính số Wh rồi đoán. Đã đúng ' + n + ' trên ' + NEED + ' bộ cần có.', 'Work out the Wh, then guess. Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Bộ pin này đã hiện kết quả. Con chọn một bộ khác nhé.', 'This battery already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Bộ này con đã đoán đúng. ', 'You got this one right. '), why(c)) : join(why(c), AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), why(c)), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      var c = now(), open = !!st.shown[st.game];
      redraw.forEach(function (f) { f(); });
      clear(say).appendChild(bi(ask(c)));
      pic.innerHTML = '<rect width="400" height="218" rx="16" fill="#f8fafc"/>' + (c.sizes ? sizePicture(c, open) : levelPicture(c, open));
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  powerBankWidget.model = { LIMITS: LIMITS, VOLTAGES: VOLTAGES, calcWh: calcWh, zoneOf: zoneOf, maxWholeThousandMah: maxWholeThousandMah, xOfWh: xOfWh, check: check,
    marks: marks, ZONES: ZONES, LEVELS: LEVELS, SIZES: SIZES, GAMES: GAMES, NEED: NEED, ask: ask, why: why };
  KL.registerWidget('p9-power-bank/power-bank-check', powerBankWidget);
})(typeof window !== 'undefined' ? window : globalThis);

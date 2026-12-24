/* m5-time-calc widgets: "time-strip" = a strip of time where the child predicts first and then sees the result.
 * Mode 1 (Multiply): choose the length of one session (steps of 10 min or 1 h) and the number of sessions (2..5); once the minutes
 * reach 60, predict how many hours they make. Mode 2 (Divide): share 6 h, 5 h or 3 h among 2..5 parts; when hours are left over,
 * predict the extra minutes of each part.
 * Only the first guess of each case counts. After a wrong one that case stays closed and another case has to be right at its first guess.
 * Pure model: KL.widgets['m5-time-calc/time-strip'].model (no DOM). */
(function (root) {
  'use strict';
  var KL = root.KL;

  var STRIP_X0 = 20;
  var STRIP_W = 320;
  var FACTORS = [2, 3, 4, 5];
  var DIV_PRESETS = [360, 300, 180]; // 6 h, 5 h, 3 h (each divides cleanly by 2, 3, 4, 5 into integer minutes)
  var STEP = 10;
  var MIN_UNIT = 10;
  var MAX_UNIT = 100;

  /** Can the length of one session change by `delta` minutes and stay between 10 min and 1 h 40 min? */
  function canStep(unit, delta) { return unit + delta >= MIN_UNIT && unit + delta <= MAX_UNIT; }

  /** Split total minutes into { h, m }. */
  function toHM(totalMin) {
    var h = Math.floor(totalMin / 60);
    var m = totalMin - h * 60;
    return { h: h, m: m };
  }

  /** Multiply (h hours, m minutes) by factor n; returns raw parts, carryHours, and normalized { h, m }. */
  function mulTime(h, m, n) {
    var rawH = h * n;
    var rawM = m * n;
    var carryHours = Math.floor(rawM / 60);
    var finalH = rawH + carryHours;
    var finalM = rawM - carryHours * 60;
    return {
      rawH: rawH,
      rawM: rawM,
      carryHours: carryHours,
      h: finalH,
      m: finalM,
      totalMin: finalH * 60 + finalM
    };
  }

  /** Multiply (m minutes, s seconds) by factor n; returns { h, m, s, totalSec }. */
  function mulMinSec(m, s, n) {
    var totalSec = (m * 60 + s) * n;
    var h = Math.floor(totalSec / 3600);
    var rem = totalSec - h * 3600;
    var min = Math.floor(rem / 60);
    var sec = rem - min * 60;
    return { h: h, m: min, s: sec, totalSec: totalSec };
  }

  /** Divide (h hours, m minutes) by n; shows hour quotient, remHours converted to minutes, and minute quotient. */
  function divTime(h, m, n) {
    var qH = Math.floor(h / n);
    var remHours = h - qH * n;
    var remToMin = remHours * 60;
    var poolMin = remToMin + m;
    var qM = Math.floor(poolMin / n);
    var remMin = poolMin - qM * n;
    var qS = Math.round((remMin * 60) / n);
    return {
      qH: qH,
      remHours: remHours,
      remToMin: remToMin,
      poolMin: poolMin,
      qM: qM,
      qS: qS,
      partMin: (h * 60 + m) / n
    };
  }

  /** Convert total hours to { days, hours }. */
  function toDaysHours(totalHours) {
    var days = Math.floor(totalHours / 24);
    var hours = totalHours - days * 24;
    return { days: days, hours: hours };
  }

  /** Whole hours on the scale (at least 2 h) so that the strip fits. */
  function scaleMaxMin(totalMin) {
    return Math.max(120, Math.ceil(totalMin / 60) * 60);
  }

  /** Three different numbers with the right one at `pos`, the others in rising order. */
  function place(right, others, pos) {
    var two = [];
    others.forEach(function (v) { if (two.length < 2 && v > 0 && v % 1 === 0 && v !== right && two.indexOf(v) < 0) two.push(v); });
    two.sort(function (a, b) { return a - b; });
    two.splice(pos, 0, right);
    return two;
  }

  /** The case on screen: its key, the right number and the three guesses; null when there is nothing to trade.
   *  Wrong guesses are real slips: 100 min taken as 1 h, one hour too few or too many, only one leftover hour traded, hours forgotten. */
  function mulCase(unit, n) {
    var u = toHM(unit), raw = u.m * n, right = Math.floor(raw / 60);
    if (raw < 60) return null;
    return { key: 'm' + unit + 'x' + n, right: right, choices: place(right, [Math.floor(raw / 100), right + 1, right + 2], (unit / STEP + u.h + n) % 3) };
  }
  function divCase(total, n) {
    var d = divTime(total / 60, 0, n), i = DIV_PRESETS.indexOf(total);
    if (!d.remHours) return null;
    return { key: 'd' + total + ':' + n, right: d.qM, choices: place(d.qM, [d.remHours > 1 ? 60 / n : 0, d.remHours * 100 / n, d.qH * 60 + d.qM, d.qM + 10], (n + i) % 3) };
  }
  function allKeys(mode) {
    var out = [], c, u;
    FACTORS.forEach(function (n) {
      if (mode === 'mul') for (u = MIN_UNIT; u <= MAX_UNIT; u += STEP) { c = mulCase(u, n); if (c) out.push(c.key); }
      else DIV_PRESETS.forEach(function (tot) { c = divCase(tot, n); if (c) out.push(c.key); });
    });
    return out;
  }

  /** Exact pixel width of a block of `minutes` inside a strip of `maxMin`. */
  function blockPx(minutes, maxMin) {
    return +((minutes / maxMin) * STRIP_W).toFixed(2);
  }

  function fmtHM(h, m) {
    if (h > 0 && m > 0) return { vi: h + ' giờ ' + m + ' phút', en: h + ' h ' + m + ' min' };
    if (h > 0) return { vi: h + ' giờ', en: h + ' h' };
    return { vi: m + ' phút', en: m + ' min' };
  }

  var model = {
    STRIP_X0: STRIP_X0,
    STRIP_W: STRIP_W,
    FACTORS: FACTORS,
    DIV_PRESETS: DIV_PRESETS,
    MIN_UNIT: MIN_UNIT,
    MAX_UNIT: MAX_UNIT,
    STEP: STEP,
    canStep: canStep,
    mulCase: mulCase,
    divCase: divCase,
    allKeys: allKeys,
    toHM: toHM,
    mulTime: mulTime,
    mulMinSec: mulMinSec,
    divTime: divTime,
    toDaysHours: toDaysHours,
    scaleMaxMin: scaleMaxMin,
    blockPx: blockPx,
    fmtHM: fmtHM
  };

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function timeStrip(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var TASK = { mul: 't-mul-carry', div: 't-div-rem' };
    // Opens with 20 min x 2 = 40 min (nothing to trade) and 6 h : 2 (no hour left over)
    var st = { mode: 'mul', unitMin: 20, factor: 2, divTotalMin: 360, divisor: 2 };
    var guesses = {};   // case key -> the first guess made there
    var finished = { mul: false, div: false };

    KL.ui.addStyle('m5-time-calc',
      '.tc5-lab .wk-btn{min-height:46px;font-size:.95rem;font-weight:700}' +
      '.tc5-lab .tc5-row{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:.35rem;margin:.45rem 0}' +
      '.tc5-lab .tc5-two{grid-template-columns:repeat(2,minmax(0,1fr))}' +
      '.tc5-lab .tc5-three{grid-template-columns:repeat(3,minmax(0,1fr))}' +
      '.tc5-lab [hidden]{display:none!important}' +
      '.tc5-lab .wk-btn[aria-pressed="true"]{background:#6d28d9;color:#fff;border-color:#6d28d9}' +
      '.tc5-lab .wk-btn[aria-pressed="true"] .en{color:#fff}' +
      '.tc5-lab .wk-btn[aria-disabled="true"]:not([aria-pressed="true"]){opacity:.45;cursor:default}' +
      '.tc5-lab .tc5-guess .wk-btn{border-color:#c2410c}' +
      '.tc5-lab .tc5-ask{font-weight:800;margin:.5rem 0 0}' +
      '.tc5-lab .wk-value.big{font-size:1.12rem;font-weight:800}'
    );

    function current() { return st.mode === 'mul' ? mulCase(st.unitMin, st.factor) : divCase(st.divTotalMin, st.divisor); }

    /* The buttons are built once and only repainted, so the keyboard focus stays where the child is. */
    function btn(attrs, label, go) {
      attrs.type = 'button';
      attrs.onclick = function (e) { if (e.currentTarget.getAttribute('aria-disabled') !== 'true') go(); };
      return h('button.wk-btn', attrs, label ? [bi(label)] : null);
    }
    function row(cls, role, buttons) { return h('div', { class: 'wk-seg tc5-row' + cls, role: 'group', 'data-role': role }, buttons.map(function (b) { return b.el; })); }

    var modes = [
      { v: 'mul', vi: 'Nhân', en: 'Multiply' },
      { v: 'div', vi: 'Chia', en: 'Divide' }
    ].map(function (m) { return { v: m.v, el: btn({ 'data-mode': m.v }, m, function () { st.mode = m.v; paint(); }) }; });
    var steps = [
      { act: 'm-minus', vi: '−10 phút', en: '−10 min', delta: -10 },
      { act: 'm-plus', vi: '+10 phút', en: '+10 min', delta: 10 },
      { act: 'h-minus', vi: '−1 giờ', en: '−1 h', delta: -60 },
      { act: 'h-plus', vi: '+1 giờ', en: '+1 h', delta: 60 }
    ].map(function (b) { return { delta: b.delta, el: btn({ 'data-act': b.act }, b, function () { st.unitMin += b.delta; paint(); }) }; });
    var factors = FACTORS.map(function (n) { return { v: n, el: btn({ 'data-factor': String(n) }, { vi: '× ' + n + ' buổi', en: '× ' + n }, function () { st.factor = n; paint(); }) }; });
    var totals = DIV_PRESETS.map(function (tot) { return { v: tot, el: btn({ 'data-total': String(tot) }, fmtHM(tot / 60, 0), function () { st.divTotalMin = tot; paint(); }) }; });
    var divisors = FACTORS.map(function (n) { return { v: n, el: btn({ 'data-div': String(n) }, { vi: ': ' + n + ' phần', en: '÷ ' + n }, function () { st.divisor = n; paint(); }) }; });
    var picks = [0, 1, 2].map(function (i) { return { el: btn({}, null, function () { guess(i); }) }; });

    var svg = S.create(400, 256, {});
    svg.setAttribute('data-role', 'strip');
    var mulBox = h('div', { 'data-role': 'mul-controls' }, [row('', 'step-btns', steps), row('', 'factors', factors)]);
    var divBox = h('div', { 'data-role': 'div-controls' }, [row(' tc5-three', 'presets', totals), row('', 'divisors', divisors)]);
    var ask = h('p.tc5-ask', { 'data-role': 'ask' });
    var askBox = h('div', { 'data-role': 'guess-box' }, [ask, row(' tc5-three tc5-guess', 'guesses', picks)]);
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    host.appendChild(h('div.tc5-lab', null, [row(' tc5-two', 'modes', modes), mulBox, divBox, svg, askBox, readout, msg]));

    function guess(i) {
      var c = current();
      if (!c || c.key in guesses) return;   // only the first guess of a case counts
      guesses[c.key] = c.choices[i];
      if (c.choices[i] === c.right && !finished[st.mode]) { finished[st.mode] = true; ctx.done(TASK[st.mode]); }
      paint();
      /* every case of this mode missed: open them again, or the child could not go on */
      if (!finished[st.mode] && allKeys(st.mode).every(function (k) { return k in guesses; })) allKeys(st.mode).forEach(function (k) { delete guesses[k]; });
    }

    function axis(maxMin) {
      var s = '', hours = maxMin / 60, cell = hours <= 4 ? 10 : 30, stepH = hours <= 6 ? 1 : 2, i, x;
      for (i = cell; i < maxMin; i += cell) {
        x = +(STRIP_X0 + blockPx(i, maxMin)).toFixed(2);
        if (i % 60) s += '<line x1="' + x + '" y1="138" x2="' + x + '" y2="148" stroke="#64748b" stroke-width="1.5"/>';
      }
      for (i = 0; i <= hours; i++) {
        x = +(STRIP_X0 + blockPx(i * 60, maxMin)).toFixed(2);
        s += '<line class="hour-tick" x1="' + x + '" y1="84" x2="' + x + '" y2="158" stroke="#334155" stroke-width="2.5"/>';
        if (i % stepH === 0) s += '<text class="hour-num" x="' + x + '" y="182" text-anchor="middle" font-size="23" font-weight="800" fill="#334155">' + i + '</text>';
      }
      return s + S.t(370, 182, 'giờ', 'h', { size: 23, weight: 800, fill: '#334155' });
    }
    function strip(cls, minutes, startMin, maxMin, fill, stroke) {
      return '<rect class="' + cls + '" x="' + (+(STRIP_X0 + blockPx(startMin, maxMin)).toFixed(2)) + '" y="94" width="' + blockPx(minutes, maxMin) + '" height="44" rx="3" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
    }
    /** n equal parts of `part` minutes: whole hours blue or green, the extra minutes orange. */
    function parts(cls, n, part, maxMin, fill, stroke) {
      var s = '', hm = toHM(part), i;
      for (i = 0; i < n; i++) {
        if (hm.h) s += strip(cls + '-h', hm.h * 60, i * part, maxMin, fill, stroke);
        if (hm.m) s += strip(cls + '-m', hm.m, i * part + hm.h * 60, maxMin, '#fed7aa', '#c2410c');
      }
      return s;
    }
    function title(vi, en) { return S.t(200, 32, vi, en, { size: 23, weight: 800, fill: '#1e293b' }); }
    function foot(vi, en, fill) { return S.t(200, 226, vi, en, { size: 23, weight: 800, fill: fill }); }
    var FRAME = '<rect x="' + STRIP_X0 + '" y="92" width="' + STRIP_W + '" height="48" rx="5" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';

    function drawMul(c, seen) {
      var u = toHM(st.unitMin), one = fmtHM(u.h, u.m), res = mulTime(u.h, u.m, st.factor), maxMin = scaleMaxMin(res.totalMin);
      var s = title(one.vi + ' × ' + st.factor + ' buổi', one.en + ' × ' + st.factor + ' sessions') + FRAME + parts('time-block', st.factor, st.unitMin, maxMin, '#bfdbfe', '#1d4ed8');
      if (!seen) return s;
      var left = res.m ? fmtHM(res.carryHours, res.m) : fmtHM(res.carryHours, 0);
      return s + axis(maxMin) + foot(res.rawM + ' phút = ' + left.vi, res.rawM + ' min = ' + left.en, '#c2410c');
    }
    function drawDiv(c, seen) {
      var H = st.divTotalMin / 60, d = divTime(H, 0, st.divisor), maxMin = st.divTotalMin, i, s;
      s = title(H + ' giờ : ' + st.divisor, H + ' h ÷ ' + st.divisor) + FRAME;
      if (c && !seen) {   // the whole hours, not cut yet
        for (i = 0; i < H; i++) s += strip('whole-hour', 60, i * 60, maxMin, '#dcfce7', '#15803d');
        return s + axis(maxMin);
      }
      s += parts('div-block', st.divisor, d.partMin, maxMin, '#bbf7d0', '#15803d') + axis(maxMin);
      return s + (c ? foot('Dư ' + d.remHours + ' giờ = ' + d.remToMin + ' phút', d.remHours + ' h left = ' + d.remToMin + ' min', '#c2410c')
        : foot('Chia hết, không dư giờ', 'No hours left over', '#15803d'));
    }

    function sayMul(c, g) {
      var u = toHM(st.unitMin), raw = u.m * st.factor;
      if (!c) return { vi: 'Chưa đủ 60 phút để gom. Con thử nhiều buổi hơn hoặc buổi có nhiều phút hơn.', en: 'Fewer than 60 min, nothing to trade. Try more sessions, or more minutes in each.' };
      if (g === undefined) return { vi: 'Con nhân riêng số phút, rồi đoán số phút ấy gom được mấy giờ.', en: 'Multiply just the minutes, then predict how many hours they make.' };
      var m = raw % 60, sum = u.m + ' × ' + st.factor + ' = ' + raw;
      var why = { vi: sum + ' phút, có ' + c.right + ' lần 60 phút' + (m ? ', lẻ ' + m + ' phút.' : ', vừa hết.'), en: sum + ' min holds ' + c.right + (c.right === 1 ? ' lot' : ' lots') + ' of 60 min' + (m ? ' and ' + m + ' min more.' : ' exactly.') };
      return verdict(c, g, why, { vi: g + ' giờ', en: g + ' h' });
    }
    function sayDiv(c, g) {
      var H = st.divTotalMin / 60, d = divTime(H, 0, st.divisor);
      if (!c) return { vi: H + ' giờ chia hết cho ' + st.divisor + '. Con chọn số phần khác hoặc tổng khác để có giờ dư.', en: H + ' h divides exactly by ' + st.divisor + '. Pick another number of parts or another total to get leftover hours.' };
      if (g === undefined) return { vi: 'Chia số giờ trước. Giờ dư đổi ra phút rồi chia tiếp: mỗi phần thêm mấy phút?', en: 'Share the hours first. Trade the leftover hours for minutes and share again: how many more minutes each?' };
      return verdict(c, g, { vi: 'Dư ' + d.remHours + ' giờ, tức ' + d.remToMin + ' phút; ' + d.remToMin + ' : ' + st.divisor + ' = ' + d.qM + ' phút.', en: d.remHours + ' h left is ' + d.remToMin + ' min; ' + d.remToMin + ' ÷ ' + st.divisor + ' = ' + d.qM + ' min.' }, { vi: g + ' phút', en: g + ' min' });
    }
    function verdict(c, g, why, mine) {
      if (g === c.right) return { vi: 'Đúng rồi! ' + why.vi, en: 'Right! ' + why.en };
      var go = finished[st.mode] ? { vi: '', en: '' } : { vi: ' Con thử một trường hợp khác nhé.', en: ' Now try another case.' };
      return { vi: 'Chưa khớp, con đoán ' + mine.vi + '. ' + why.vi + go.vi, en: 'Not a match, you said ' + mine.en + '. ' + why.en + go.en };
    }

    function paint() {
      var mul = st.mode === 'mul', c = current(), g = c ? guesses[c.key] : undefined, seen = g !== undefined;
      function press(list, v) { list.forEach(function (b) { b.el.setAttribute('aria-pressed', b.v === v ? 'true' : 'false'); }); }
      press(modes, st.mode); press(factors, st.factor); press(totals, st.divTotalMin); press(divisors, st.divisor);
      steps.forEach(function (b) { b.el.setAttribute('aria-disabled', canStep(st.unitMin, b.delta) ? 'false' : 'true'); });
      mulBox.hidden = !mul; divBox.hidden = mul; askBox.hidden = !c;

      if (c) {
        setBi(ask, mul ? { vi: 'Gom được mấy giờ từ số phút?', en: 'How many hours come out of the minutes?' } : { vi: 'Mỗi phần có mấy phút lẻ?', en: 'How many extra minutes in each part?' });
        picks.forEach(function (p, i) {
          var v = c.choices[i];
          setBi(p.el, mul ? { vi: v + ' giờ', en: v + ' h' } : { vi: v + ' phút', en: v + ' min' });
          p.el.setAttribute('data-guess', String(v));
          p.el.setAttribute('aria-pressed', g === v ? 'true' : 'false');
          p.el.setAttribute('aria-disabled', seen ? 'true' : 'false');
        });
      }

      svg.innerHTML = '<rect width="400" height="256" rx="16" fill="#f8fafc"/>' + (mul ? drawMul(c, seen) : drawDiv(c, seen));
      var u = toHM(st.unitMin), one = fmtHM(u.h, u.m), tot = fmtHM(st.divTotalMin / 60, 0), ans = { vi: '?', en: '?' };
      if (mul && seen) { var r = mulTime(u.h, u.m, st.factor); ans = fmtHM(r.h, r.m); }
      if (!mul && (seen || !c)) { var d = divTime(st.divTotalMin / 60, 0, st.divisor); ans = fmtHM(d.qH, d.qM); }
      svg.setAttribute('aria-label', KL.i18n.plain(mul
        ? { vi: 'Băng giờ gồm ' + st.factor + ' khối dài bằng nhau, mỗi khối ' + one.vi, en: 'Time strip of ' + st.factor + ' equal blocks, ' + one.en + ' each' }
        : c && !seen ? { vi: 'Băng giờ dài ' + tot.vi + ', chưa cắt', en: 'Time strip of ' + tot.en + ', not cut yet' }
          : { vi: 'Băng giờ dài ' + tot.vi + ' cắt thành ' + st.divisor + ' phần bằng nhau', en: 'Time strip of ' + tot.en + ' cut into ' + st.divisor + ' equal parts' }));
      KL.ui.clear(readout);
      readout.appendChild(bi(mul
        ? { vi: one.vi + ' × ' + st.factor + ' = ' + ans.vi, en: one.en + ' × ' + st.factor + ' = ' + ans.en }
        : { vi: tot.vi + ' : ' + st.divisor + ' = ' + ans.vi, en: tot.en + ' ÷ ' + st.divisor + ' = ' + ans.en }, 'span', 'wk-value big'));
      setBi(msg, mul ? sayMul(c, g) : sayDiv(c, g));
    }

    paint();
    return { destroy: function () {} };
  }

  timeStrip.model = model;
  KL.registerWidget('m5-time-calc/time-strip', timeStrip);
})(typeof window !== 'undefined' ? window : globalThis);

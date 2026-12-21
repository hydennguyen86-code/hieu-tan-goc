/* m5-time-calc widgets: "time-strip" = horizontal time bar with 5-minute cells and bold 60-minute hour ticks.
 * Mode 1 (Multiply): learners adjust one session duration (-5 min, +5 min, +1 h, -1 h) and number of sessions (2..5)
 * to watch minutes past 60 bundle into new hours.
 * Mode 2 (Divide): a full time strip is cut into 2..5 equal parts, highlighting leftover hours converted into minutes.
 * Pure model: KL.widgets['m5-time-calc/time-strip'].model (no DOM). */
(function (root) {
  'use strict';
  var KL = root.KL;

  var STRIP_X0 = 20;
  var STRIP_W = 360;
  var FACTORS = [2, 3, 4, 5];
  var DIV_PRESETS = [360, 300, 180]; // 6 h, 5 h, 3 h (each divides cleanly by 2, 3, 4, 5 into integer minutes)
  var MIN_UNIT = 5;
  var MAX_UNIT = 90;

  function clampUnit(min) {
    var v = Math.round(min / 5) * 5;
    if (v < MIN_UNIT) return MIN_UNIT;
    if (v > MAX_UNIT) return MAX_UNIT;
    return v;
  }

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

  /** Choose nice hour-multiple scale width (>= 120 min) for the SVG strip. */
  function scaleMaxMin(totalMin) {
    return Math.max(120, Math.ceil(totalMin / 60) * 60);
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
    clampUnit: clampUnit,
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
    // Default Multiply: 15 min x 2 = 30 min (no carry yet; 1 click on x4 or x5 triggers carry)
    // Default Divide: 6 h (360 min) : 2 = 3 h (remHours = 0; 1 click on :4 or :5 triggers hour remainder)
    var st = { mode: 'mul', unitMin: 15, factor: 2, divTotalMin: 360, divisor: 2 };

    KL.ui.addStyle('m5-time-calc',
      '.tc5-lab .wk-btn{min-height:44px;font-size:.95rem;font-weight:700}' +
      '.tc5-tabs{display:grid;grid-template-columns:1fr 1fr;gap:.4rem;margin-bottom:.5rem}' +
      '.tc5-row{display:grid;grid-template-columns:repeat(4,1fr);gap:.35rem;margin:.4rem 0}' +
      '.tc5-row3{display:grid;grid-template-columns:repeat(3,1fr);gap:.35rem;margin:.4rem 0}' +
      '.tc5-lab .wk-btn[aria-pressed="true"]{background:#7c3aed;color:#fff;border-color:#7c3aed}' +
      '.tc5-lab .wk-value.big{font-size:1.12rem;font-weight:800}'
    );

    var wrap = h('div.tc5-lab');
    host.appendChild(wrap);

    var modeRow = h('div.tc5-tabs', { role: 'group', 'data-role': 'modes' });
    wrap.appendChild(modeRow);

    var svg = S.create(400, 240, {
      alt: {
        vi: 'Băng thời gian chia ô 5 phút và vạch đậm từng giờ để quan sát phép nhân và phép chia thời gian',
        en: 'Time strip with 5-minute cells and bold hour ticks showing time multiplication and division'
      }
    });
    svg.setAttribute('data-role', 'strip');
    wrap.appendChild(svg);

    var ctrlBox = h('div', { 'data-role': 'controls' });
    wrap.appendChild(ctrlBox);

    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(readout);
    wrap.appendChild(msg);

    function paintControls() {
      KL.ui.clear(modeRow);
      [
        { id: 'mul', vi: 'Chế độ Nhân', en: 'Multiply mode' },
        { id: 'div', vi: 'Chế độ Chia', en: 'Divide mode' }
      ].forEach(function (m) {
        modeRow.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-mode': m.id,
          'aria-pressed': st.mode === m.id ? 'true' : 'false',
          onclick: function () { st.mode = m.id; paintControls(); draw(); }
        }, [bi({ vi: m.vi, en: m.en })]));
      });

      KL.ui.clear(ctrlBox);
      if (st.mode === 'mul') {
        var stepRow = h('div.tc5-row', { role: 'group', 'data-role': 'step-btns' });
        [
          { act: 'm-minus', vi: '−5 phút', en: '−5 min', delta: -5 },
          { act: 'm-plus',  vi: '+5 phút', en: '+5 min', delta: 5 },
          { act: 'h-minus', vi: '−1 giờ',  en: '−1 h',   delta: -60 },
          { act: 'h-plus',  vi: '+1 giờ',  en: '+1 h',   delta: 60 }
        ].forEach(function (b) {
          stepRow.appendChild(h('button.wk-btn', {
            type: 'button',
            'data-act': b.act,
            onclick: function () {
              st.unitMin = clampUnit(st.unitMin + b.delta);
              draw();
            }
          }, [bi({ vi: b.vi, en: b.en })]));
        });
        ctrlBox.appendChild(stepRow);

        var facRow = h('div.tc5-row', { role: 'group', 'data-role': 'factors' });
        FACTORS.forEach(function (f) {
          facRow.appendChild(h('button.wk-btn', {
            type: 'button',
            'data-factor': String(f),
            'aria-pressed': st.factor === f ? 'true' : 'false',
            onclick: function () { st.factor = f; paintControls(); draw(); }
          }, [bi({ vi: '× ' + f + ' buổi', en: '× ' + f })]));
        });
        ctrlBox.appendChild(facRow);
      } else {
        var preRow = h('div.tc5-row3', { role: 'group', 'data-role': 'presets' });
        DIV_PRESETS.forEach(function (tot) {
          var hm = toHM(tot);
          preRow.appendChild(h('button.wk-btn', {
            type: 'button',
            'data-total': String(tot),
            'aria-pressed': st.divTotalMin === tot ? 'true' : 'false',
            onclick: function () { st.divTotalMin = tot; paintControls(); draw(); }
          }, [bi(fmtHM(hm.h, hm.m))]));
        });
        ctrlBox.appendChild(preRow);

        var divRow = h('div.tc5-row', { role: 'group', 'data-role': 'divisors' });
        FACTORS.forEach(function (d) {
          divRow.appendChild(h('button.wk-btn', {
            type: 'button',
            'data-div': String(d),
            'aria-pressed': st.divisor === d ? 'true' : 'false',
            onclick: function () { st.divisor = d; paintControls(); draw(); }
          }, [bi({ vi: ': ' + d + ' phần', en: '÷ ' + d })]));
        });
        ctrlBox.appendChild(divRow);
      }
    }

    function drawAxis(maxMin) {
      var s = '';
      var hours = maxMin / 60;
      var i;
      // 5-minute faint grid lines when scale <= 4 hours, 15-minute lines otherwise
      var cellMin = hours <= 4 ? 5 : 15;
      for (i = 0; i <= maxMin; i += cellMin) {
        var gx = +(STRIP_X0 + (i / maxMin) * STRIP_W).toFixed(2);
        s += '<line x1="' + gx + '" y1="92" x2="' + gx + '" y2="148" stroke="#e2e8f0" stroke-width="1"/>';
      }
      // Bold hour ticks
      var stepH = hours <= 6 ? 1 : 2;
      for (i = 0; i <= hours; i++) {
        var hx = +(STRIP_X0 + (i * 60 / maxMin) * STRIP_W).toFixed(2);
        s += '<line class="hour-tick" x1="' + hx + '" y1="84" x2="' + hx + '" y2="158" stroke="#334155" stroke-width="2.5"/>';
        if (i % stepH === 0 || i === hours) {
          s += '<text x="' + hx + '" y="186" text-anchor="middle" font-size="22" font-weight="800" fill="#334155">' + i + 'h</text>';
        }
      }
      return s;
    }

    function draw() {
      var s = '<rect width="400" height="240" rx="16" fill="#f8fafc"/>';
      var i;
      if (st.mode === 'mul') {
        var u = toHM(st.unitMin);
        var res = mulTime(u.h, u.m, st.factor);
        var maxMin = scaleMaxMin(res.totalMin);
        var bw = blockPx(st.unitMin, maxMin);

        s += S.t(200, 32, 'Nhân ' + st.factor + ' khối bằng nhau', 'Multiply ' + st.factor + ' equal blocks', { size: 22, weight: 800, fill: '#1e293b' });
        s += '<rect x="' + STRIP_X0 + '" y="92" width="' + STRIP_W + '" height="56" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
        // Draw each equal block with proportional pixel width
        for (i = 0; i < st.factor; i++) {
          var bx = +(STRIP_X0 + i * bw).toFixed(2);
          var fill = i % 2 === 0 ? '#ddd6fe' : '#bfdbfe';
          var stroke = i % 2 === 0 ? '#7c3aed' : '#2563eb';
          s += '<rect class="time-block" x="' + bx + '" y="94" width="' + bw + '" height="52" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
        }
        // Highlight carry hours formed from minutes
        if (res.carryHours > 0) {
          var carryStart = +(STRIP_X0 + blockPx(res.rawH * 60, maxMin)).toFixed(2);
          var carryW = blockPx(res.carryHours * 60, maxMin);
          s += '<rect class="carry-band" x="' + carryStart + '" y="84" width="' + carryW + '" height="10" rx="4" fill="#ea580c"/>';
          s += S.t(200, 214, 'Gom ' + (res.carryHours * 60) + ' phút thành ' + res.carryHours + ' giờ', 'Bundle ' + (res.carryHours * 60) + ' min into ' + res.carryHours + ' h', { size: 22, weight: 800, fill: '#c2410c' });
        } else {
          s += S.t(200, 214, 'Phút chưa tới 60: chưa gom giờ', 'Under 60 min: no carry yet', { size: 22, weight: 700, fill: '#64748b' });
        }
        s += drawAxis(maxMin);
        svg.innerHTML = s;

        var uBi = fmtHM(u.h, u.m);
        var rBi = fmtHM(res.h, res.m);
        KL.ui.clear(readout);
        readout.appendChild(bi({
          vi: uBi.vi + ' × ' + st.factor + ' = ' + rBi.vi,
          en: uBi.en + ' × ' + st.factor + ' = ' + rBi.en
        }, 'span', 'wk-value big'));

        if (res.carryHours > 0) {
          setBi(msg, {
            vi: 'Nhân từng đơn vị ra ' + res.rawH + ' giờ ' + res.rawM + ' phút. Đổi ' + (res.carryHours * 60) + ' phút thành ' + res.carryHours + ' giờ, còn ' + res.m + ' phút.',
            en: 'Multiplying gives ' + res.rawH + ' h ' + res.rawM + ' min. Trade ' + (res.carryHours * 60) + ' min for ' + res.carryHours + ' h, leaving ' + res.m + ' min.'
          });
          ctx.done('t-mul-carry');
        } else {
          setBi(msg, {
            vi: 'Tổng số phút mới là ' + res.rawM + ' phút (nhỏ hơn 60). Thử tăng số buổi hoặc phút để gom thành giờ.',
            en: 'Total minutes are ' + res.rawM + ' min (under 60). Try increasing sessions or minutes to bundle an hour.'
          });
        }
      } else {
        var totHM = toHM(st.divTotalMin);
        var dRes = divTime(totHM.h, totHM.m, st.divisor);
        var dMax = scaleMaxMin(st.divTotalMin);
        var pw = blockPx(dRes.partMin, dMax);

        s += S.t(200, 32, 'Chia thành ' + st.divisor + ' phần bằng nhau', 'Split into ' + st.divisor + ' equal parts', { size: 22, weight: 800, fill: '#1e293b' });
        s += '<rect x="' + STRIP_X0 + '" y="92" width="' + STRIP_W + '" height="56" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>';
        for (i = 0; i < st.divisor; i++) {
          var px = +(STRIP_X0 + i * pw).toFixed(2);
          var pFill = i % 2 === 0 ? '#bbf7d0' : '#bae6fd';
          var pStroke = i % 2 === 0 ? '#15803d' : '#0284c7';
          s += '<rect class="div-block" x="' + px + '" y="94" width="' + pw + '" height="52" rx="4" fill="' + pFill + '" stroke="' + pStroke + '" stroke-width="2"/>';
        }
        if (dRes.remHours > 0) {
          var remW = blockPx(dRes.remToMin, dMax);
          var remX = +(STRIP_X0 + blockPx(dRes.qH * st.divisor * 60, dMax)).toFixed(2);
          s += '<rect class="rem-band" x="' + remX + '" y="84" width="' + remW + '" height="10" rx="4" fill="#dc2626"/>';
          s += S.t(200, 214, 'Dư ' + dRes.remHours + ' giờ = ' + dRes.remToMin + ' phút', 'Left ' + dRes.remHours + ' h = ' + dRes.remToMin + ' min', { size: 22, weight: 800, fill: '#dc2626' });
        } else {
          s += S.t(200, 214, 'Chia hết số giờ, không dư giờ', 'Hours divide cleanly, 0 h left', { size: 22, weight: 700, fill: '#15803d' });
        }
        s += drawAxis(dMax);
        svg.innerHTML = s;

        var tBi = fmtHM(totHM.h, totHM.m);
        var qBi = fmtHM(dRes.qH, dRes.qM);
        KL.ui.clear(readout);
        readout.appendChild(bi({
          vi: tBi.vi + ' : ' + st.divisor + ' = ' + qBi.vi,
          en: tBi.en + ' ÷ ' + st.divisor + ' = ' + qBi.en
        }, 'span', 'wk-value big'));

        if (dRes.remHours > 0) {
          setBi(msg, {
            vi: 'Chia giờ được ' + dRes.qH + ' giờ, dư ' + dRes.remHours + ' giờ. Đổi thành ' + dRes.remToMin + ' phút rồi chia ' + st.divisor + ' được thêm ' + dRes.qM + ' phút.',
            en: 'Hours give ' + dRes.qH + ' h with ' + dRes.remHours + ' h left. Trade for ' + dRes.remToMin + ' min, then divide by ' + st.divisor + ' for ' + dRes.qM + ' min.'
          });
          ctx.done('t-div-rem');
        } else {
          setBi(msg, {
            vi: totHM.h + ' giờ chia hết cho ' + st.divisor + '. Thử chọn số phần khác để thấy giờ dư đổi ra phút.',
            en: totHM.h + ' h divides cleanly by ' + st.divisor + '. Try another divisor to see leftover hours converted to minutes.'
          });
        }
      }
    }

    paintControls();
    draw();
    return { destroy: function () {} };
  }

  timeStrip.model = model;
  KL.registerWidget('m5-time-calc/time-strip', timeStrip);
})(typeof window !== 'undefined' ? window : globalThis);

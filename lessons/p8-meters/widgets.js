/* [Gemini] p8-meters/meter-lab — Mô phỏng ampe kế, vôn kế và cách mắc mạch đo */
(function (root) {
  'use strict';
  var KL = root.KL;

  function reading(range, step, value) {
    var clamped = Math.max(0, Math.min(range, value));
    var snapped = Math.round(clamped / step) * step;
    return Math.round(snapped * 1000) / 1000;
  }

  /* Semicircular dial: angle in degrees from -150 (0) to -30 (range), where 0 deg is right (+x) and -90 deg is straight up */
  function needleAngle(range, value) {
    if (!range || range <= 0) return -150;
    var frac = Math.max(0, Math.min(1, value / range));
    return -150 + frac * 120;
  }

  function toMilli(x) {
    return Math.round(x * 1000 * 1000) / 1000;
  }

  function placeOk(meter, position) {
    if (meter === 'ammeter') return position === 'series';
    if (meter === 'voltmeter') return position === 'parallel';
    return false;
  }

  function tasksDone(state) {
    var out = {};
    if (state.testedAmmeterSeries) out['t-ammeter-series'] = true;
    if (state.testedVoltmeterParallel) out['t-voltmeter-parallel'] = true;
    if (state.testedVoltage6) out['t-voltage-6'] = true;
    if (state.testedWrong) out['t-wrong-place'] = true;
    return out;
  }

  function fmtVi(num) {
    return String(num).replace('.', ',');
  }

  function meterLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, svg = KL.svg, el = svg.el;
    var state = {
      meter: 'ammeter',
      position: 'series',
      voltage: 3, /* 1.5, 3, or 6 V */
      testedAmmeterSeries: false,
      testedVoltmeterParallel: false,
      testedVoltage6: false,
      testedWrong: false
    };

    var board = svg.create(400, 232, {
      alt: {
        vi: 'Mô phỏng đồng hồ ampe kế và vôn kế có kim quay chính xác theo vạch chia cùng sơ đồ mắc nối tiếp hoặc song song',
        en: 'Analog ammeter and voltmeter dial with trigonometric needle angle and series or parallel connection diagram'
      }
    });
    var readout = h('p.wk-readout', { 'aria-live': 'polite' });
    var note = h('p.wk-msg', { 'aria-live': 'polite' });

    function checkTasks() {
      var done = tasksDone(state);
      Object.keys(done).forEach(function (id) { if (done[id]) ctx.done(id); });
    }

    function drawDial(cx, cy, r, range, step, val, unit, label) {
      /* Dial outer arc */
      board.appendChild(el('path', {
        d: 'M' + (cx - r) + ',' + cy + ' A' + r + ',' + r + ' 0 0,1 ' + (cx + r) + ',' + cy,
        fill: '#ffffff', stroke: '#334155', 'stroke-width': 2.5
      }));

      /* Scale ticks from -150 to -30 deg */
      var nTicks = Math.round(range / step);
      for (var i = 0; i <= nTicks; i++) {
        var v = i * step;
        var deg = needleAngle(range, v);
        var rad = deg * Math.PI / 180;
        var isMajor = (i % 2 === 0);
        var rIn = r - (isMajor ? 14 : 8);
        var x1 = cx + rIn * Math.cos(rad);
        var y1 = cy + rIn * Math.sin(rad);
        var x2 = cx + r * Math.cos(rad);
        var y2 = cy + r * Math.sin(rad);
        board.appendChild(el('line', {
          x1: x1.toFixed(1), y1: y1.toFixed(1), x2: x2.toFixed(1), y2: y2.toFixed(1),
          stroke: '#1e293b', 'stroke-width': isMajor ? 2.5 : 1.5
        }));
      }

      /* Needle */
      var ndeg = needleAngle(range, val);
      var nrad = ndeg * Math.PI / 180;
      var nx = cx + (r - 16) * Math.cos(nrad);
      var ny = cy + (r - 16) * Math.sin(nrad);
      board.appendChild(el('line', {
        x1: cx, y1: cy, x2: nx.toFixed(1), y2: ny.toFixed(1),
        stroke: '#dc2626', 'stroke-width': 3.5, 'stroke-linecap': 'round'
      }));
      board.appendChild(el('circle', { cx: cx, cy: cy, r: 5, fill: '#dc2626' }));
      board.appendChild(svg.biText(cx, cy - 28, label, { size: 20, weight: 800, fill: '#1d4ed8' }));
      board.appendChild(svg.biText(cx, cy + 28,
        { vi: fmtVi(val) + ' ' + unit, en: val + ' ' + unit },
        { size: 19, weight: 700, fill: '#0f172a' }
      ));
    }

    function draw() {
      KL.ui.clear(board);
      board.appendChild(el('rect', { width: 400, height: 232, rx: 14, fill: '#f8fafc' }));

      var ok = placeOk(state.meter, state.position);
      /* Lamp resistance ~ 12 ohm => 1.5V -> 0.125A (0.1), 3V -> 0.25A (0.3), 6V -> 0.5A */
      var currentMap = { '1.5': 0.1, '3': 0.3, '6': 0.5 };
      var isAmp = state.meter === 'ammeter';
      var range = isAmp ? 1 : 6;
      var step = isAmp ? 0.1 : 0.5;
      var rawVal = isAmp
        ? (ok ? currentMap[String(state.voltage)] : 1)
        : (ok ? state.voltage : 0);
      var val = reading(range, step, rawVal);

      /* Left side: analog dial */
      drawDial(118, 134, 86, range, step, val, isAmp ? 'A' : 'V', isAmp ? 'A' : 'V');

      /* Right side: status badge & schematic hint */
      board.appendChild(el('rect', {
        x: 224, y: 24, width: 158, height: 150, rx: 12,
        fill: ok ? '#ecfdf5' : '#fef2f2',
        stroke: ok ? '#059669' : '#dc2626',
        'stroke-width': 2.5
      }));
      board.appendChild(svg.biText(303, 56,
        { vi: 'Nguồn ' + fmtVi(state.voltage) + ' V', en: 'Source ' + state.voltage + ' V' },
        { size: 18, weight: 700, fill: '#1e293b' }
      ));
      board.appendChild(svg.biText(303, 98,
        state.position === 'series' ? { vi: 'Mắc nối tiếp', en: 'In series' } : { vi: 'Mắc song song', en: 'In parallel' },
        { size: 18, weight: 700, fill: '#334155' }
      ));
      board.appendChild(svg.biText(303, 146,
        ok ? { vi: 'Đúng cách mắc', en: 'Correct setup' } : { vi: 'Sai cách mắc!', en: 'Wrong setup!' },
        { size: 18, weight: 800, fill: ok ? '#047857' : '#b91c1c' }
      ));

      KL.ui.clear(readout);
      if (isAmp) {
        readout.appendChild(bi(ok
          ? { vi: 'Ampe kế mắc nối tiếp: I = ' + fmtVi(val) + ' A = ' + toMilli(val) + ' mA.', en: 'Ammeter in series: I = ' + val + ' A = ' + toMilli(val) + ' mA.' }
          : { vi: 'Nguy hiểm! Mắc ampe kế song song gây đoản mạch, kim vọt kịch thang và dễ hỏng máy.', en: 'Danger! Connecting an ammeter in parallel causes a short circuit and pegs the needle.' }
        ));
      } else {
        readout.appendChild(bi(ok
          ? { vi: 'Vôn kế mắc song song hai đầu đèn: U = ' + fmtVi(val) + ' V = ' + toMilli(val) + ' mV.', en: 'Voltmeter in parallel across the lamp: U = ' + val + ' V = ' + toMilli(val) + ' mV.' }
          : { vi: 'Sai cách mắc: vôn kế mắc nối tiếp cản dòng điện nên đèn không sáng.', en: 'Wrong setup: a voltmeter in series blocks current so the lamp stays dark.' }
        ));
      }

      KL.ui.clear(note);
      note.appendChild(bi({
        vi: 'Ghi nhớ: Ampe kế (A) mắc nối tiếp; Vôn kế (V) mắc song song; chốt (+) luôn về phía cực (+) của nguồn.',
        en: 'Remember: Ammeter (A) goes in series; Voltmeter (V) goes in parallel; (+) terminal toward source (+).'
      }));
    }

    function recordState() {
      if (state.meter === 'ammeter' && state.position === 'series') state.testedAmmeterSeries = true;
      if (state.meter === 'voltmeter' && state.position === 'parallel') state.testedVoltmeterParallel = true;
      if (state.voltage === 6 && placeOk(state.meter, state.position)) state.testedVoltage6 = true;
      if (!placeOk(state.meter, state.position)) state.testedWrong = true;
      checkTasks();
    }

    var meterBtns = [
      { id: 'ammeter', vi: 'Ampe kế (A)', en: 'Ammeter (A)' },
      { id: 'voltmeter', vi: 'Vôn kế (V)', en: 'Voltmeter (V)' }
    ].map(function (m) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () { state.meter = m.id; recordState(); draw(); }
      }, [bi({ vi: m.vi, en: m.en })]);
    });

    var posBtns = [
      { id: 'series', vi: 'Mắc nối tiếp', en: 'Connect in series' },
      { id: 'parallel', vi: 'Mắc song song', en: 'Connect in parallel' }
    ].map(function (p) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () { state.position = p.id; recordState(); draw(); }
      }, [bi({ vi: p.vi, en: p.en })]);
    });

    var voltBtns = [1.5, 3, 6].map(function (v) {
      return h('button.wk-btn', {
        type: 'button',
        onclick: function () { state.voltage = v; recordState(); draw(); }
      }, [bi({ vi: 'Nguồn ' + fmtVi(v) + ' V', en: 'Source ' + v + ' V' })]);
    });

    host.appendChild(board);
    host.appendChild(h('div.wk-controls', null, meterBtns.concat(posBtns)));
    host.appendChild(h('div.wk-controls', null, voltBtns));
    host.appendChild(readout);
    host.appendChild(note);
    draw();
  }

  meterLab.model = {
    reading: reading,
    needleAngle: needleAngle,
    toMilli: toMilli,
    placeOk: placeOk,
    tasksDone: tasksDone
  };

  KL.registerWidget('p8-meters/meter-lab', meterLab);
})(typeof window === 'undefined' ? globalThis : window);

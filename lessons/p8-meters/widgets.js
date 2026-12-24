/* [Gemini] p8-meters/meter-lab — Mô phỏng ampe kế, vôn kế và cách mắc mạch đo */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, INK = '#334155', RED = '#b91c1c', BLUE = '#1e3a8a';

  /* Sample values for a filament lamp marked 4.5 V: 1, 2 or 3 cells of 1.5 V. The current grows less than the voltage does. */
  var CURRENT = { '1.5': 0.12, '3': 0.18, '4.5': 0.22 };
  var SCALE = { ammeter: { max: 0.3, step: 0.02, major: 5, unit: 'A' }, voltmeter: { max: 5, step: 0.5, major: 2, unit: 'V' } };

  function reading(range, step, value) {
    var clamped = Math.max(0, Math.min(range, value));
    return Math.round(Math.round(clamped / step) * step * 1000) / 1000;
  }
  /* Dial: -150 degrees at 0, -30 degrees at the end of the scale; -90 is straight up */
  function needleAngle(range, value) {
    if (!range || range <= 0) return -150;
    return -150 + Math.max(0, Math.min(1, value / range)) * 120;
  }
  function toMilli(x) { return Math.round(x * 1000 * 1000) / 1000; }
  function placeOk(meter, position) {
    return (meter === 'ammeter' && position === 'series') || (meter === 'voltmeter' && position === 'parallel');
  }
  /** An ammeter joined straight to both ends of the lamp is a short circuit: the switch stays open and there is no reading. */
  function isShort(s) { return s.meter === 'ammeter' && s.position === 'parallel'; }
  /** What the meter shows: 0 with the switch open, null for a short circuit. */
  function shown(s) {
    if (isShort(s)) return null;
    if (!s.closed) return 0;
    return s.meter === 'ammeter' ? CURRENT[String(s.voltage)] : s.voltage;   // a voltmeter in series reads almost the source voltage
  }
  function lampLit(s) { return !!s.closed && placeOk(s.meter, s.position); }
  function tasksDone(s) {
    var out = {};
    if (!s.closed || isShort(s)) return out;
    if (s.meter === 'ammeter') out['t-ammeter-series'] = true;
    if (s.meter === 'voltmeter' && s.position === 'parallel') out['t-voltmeter-parallel'] = true;
    if (s.voltage === 4.5 && placeOk(s.meter, s.position)) out['t-voltage-6'] = true;
    if (s.meter === 'voltmeter' && s.position === 'series') out['t-wrong-place'] = true;
    return out;
  }
  function fmtVi(n) { return String(n).replace('.', ','); }

  /* ---------- drawing ---------- */
  function wire(d, cls) { return '<path class="' + (cls || 'wire') + '" d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'; }
  /* short thick plate = negative pole, same symbol as in p8-circuits */
  function minusPlate(d) { return '<path class="cell" d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="6"/>'; }
  function contact(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; }
  function label(x, y, vi, en, fill, size) { return S.t(x, y, vi, en, { size: size || 22, weight: 800, fill: fill || INK }); }
  function sign(x, y, s) { return label(x, y, s, s, s === '+' ? RED : BLUE, 24); }
  function meterSymbol(x, y, letter) {
    return '<circle class="meter" cx="' + x + '" cy="' + y + '" r="20" fill="#fff" stroke="#1d4ed8" stroke-width="3"/>' + label(x, y + 8, letter, letter, '#1d4ed8');
  }
  function circuit(s) {
    var series = s.position === 'series', letter = s.meter === 'ammeter' ? 'A' : 'V', lit = lampLit(s);
    var glow = { '1.5': '#fef3c7', '3': '#fde68a', '4.5': '#facc15' }[String(s.voltage)];
    var out = wire('M221,176 H30 V92 H91' + (series ? ' M129,92 H185 M225,92 H282' : ' M129,92 H282') + ' M318,92 H372 V176 H239') +
      '<path class="switch" d="M91,92 L129,' + (s.closed ? 92 : 70) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' + contact(91, 92) + contact(129, 92) +
      '<circle class="lamp" cx="300" cy="92" r="18" fill="' + (lit ? glow : '#e2e8f0') + '" stroke="' + INK + '" stroke-width="3"/>' + wire('M288,80 L312,104 M312,80 L288,104', 'cross') +
      wire('M221,160 V192', 'cell') + minusPlate('M239,167 V185') + sign(204, 200, '+') + sign(256, 200, '−') +
      label(122, 132, 'Nguồn ' + fmtVi(s.voltage) + ' V', 'Source ' + s.voltage + ' V');
    if (series) out += meterSymbol(205, 92, letter) + sign(170, 82, '+') + sign(240, 82, '−');
    else out += wire('M250,92 V34 H280 M320,34 H350 V92', 'branch') + '<circle cx="250" cy="92" r="4" fill="' + INK + '"/><circle cx="350" cy="92" r="4" fill="' + INK + '"/>' +
      meterSymbol(300, 34, letter) + sign(266, 27, '+') + sign(334, 27, '−');
    return out;
  }
  function point(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [(cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1)]; }
  function dial(s) {
    var d = SCALE[s.meter], v = shown(s), cx = 222, cy = 336, r = 90, arc = [], n = Math.round(d.max / d.step), out;
    for (var a = -150; a <= -30; a += 3) arc.push(point(cx, cy, r, a).join(','));
    out = '<rect x="10" y="222" width="380" height="126" rx="12" fill="#fff" stroke="#1d4ed8" stroke-width="2"/>' +
      '<polyline points="' + arc.join(' ') + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
    for (var i = 0; i <= n; i++) {
      var deg = needleAngle(d.max, i * d.step), p = point(cx, cy, r, deg), q = point(cx, cy, r - (i % d.major ? 8 : 15), deg);
      out += '<line class="tick" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="' + INK + '" stroke-width="' + (i % d.major ? 1.5 : 3) + '"/>';
    }
    out += label(126, 310, '0', '0') + label(341, 310, fmtVi(d.max) + ' ' + d.unit, d.max + ' ' + d.unit) +
      (s.meter === 'ammeter' ? label(70, 252, 'Ampe kế', 'Ammeter', '#1d4ed8') : label(70, 252, 'Vôn kế', 'Voltmeter', '#1d4ed8'));
    if (v === null) return out + label(222, 312, 'Đoản mạch!', 'Short circuit!', RED);
    var tip = point(cx, cy, r - 12, needleAngle(d.max, v));
    return out + '<line class="needle" x1="' + cx + '" y1="' + cy + '" x2="' + tip[0] + '" y2="' + tip[1] + '" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#dc2626"/>';
  }
  function picture(s) { return S.card(circuit(s) + dial(s), 356).replace('<svg ', '<svg class="kl-svg" '); }

  /* ---------- words ---------- */
  function message(s) {
    var v = shown(s), V = s.voltage;
    if (v === null) return {
      vi: 'Nguy hiểm: đoản mạch! Mô phỏng không cho đóng công tắc. Mắc ampe kế song song với đèn làm dòng điện quá lớn, dây nóng và đồng hồ hỏng. Không bao giờ thử thật.',
      en: 'Danger: short circuit! The simulator keeps the switch open. An ammeter in parallel with the lamp lets a huge current flow: wires get hot and the meter breaks. Never try this for real.'
    };
    if (!s.closed) return { vi: 'Công tắc đang mở: đèn tắt, kim chỉ số 0.', en: 'The switch is open: the lamp is off and the needle is at 0.' };
    if (s.meter === 'ammeter') return {
      vi: 'Đèn sáng. Dòng điện qua đèn: ' + fmtVi(v) + ' A = ' + toMilli(v) + ' mA.',
      en: 'The lamp is on. Current through the lamp: ' + v + ' A = ' + toMilli(v) + ' mA.'
    };
    if (s.position === 'parallel') return {
      vi: 'Đèn sáng. Hiệu điện thế giữa hai đầu đèn: ' + fmtVi(v) + ' V.',
      en: 'The lamp is on. Voltage across the lamp: ' + v + ' V.'
    };
    return {
      vi: 'Sai cách mắc: gần như không có dòng điện nên đèn tắt. Số chỉ ≈ ' + fmtVi(V) + ' V là gần bằng của nguồn, không phải của đèn.',
      en: 'Wrong setup: almost no current passes, so the lamp stays off. The reading ≈ ' + V + ' V is close to the source voltage, not the lamp’s.'
    };
  }
  function altText(s) {
    var amp = s.meter === 'ammeter', ser = s.position === 'series';
    return {
      vi: 'Mạch điện có nguồn ' + fmtVi(s.voltage) + ' V, công tắc ' + (s.closed ? 'đóng' : 'mở') + ', bóng đèn và ' + (amp ? 'ampe kế' : 'vôn kế') + (ser ? ' mắc nối tiếp' : ' mắc song song với đèn') + '; bên dưới là mặt đồng hồ.',
      en: 'A circuit with a ' + s.voltage + ' V source, ' + (s.closed ? 'a closed' : 'an open') + ' switch, a lamp and ' + (amp ? 'an ammeter' : 'a voltmeter') + (ser ? ' in series' : ' in parallel with the lamp') + '; the meter dial is below.'
    };
  }

  function meterLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, reported = {};
    var state = { meter: 'ammeter', position: 'series', voltage: 3, closed: false };
    var scene = h('div', { role: 'img', 'data-role': 'scene' });
    var out = h('p.wk-msg', { 'aria-live': 'polite', 'data-role': 'reading' });
    var groups = [];

    function group(role, key, name, items) {
      var btns = items.map(function (it) {
        return h('button.wk-btn', {
          type: 'button', 'data-value': it.id, 'aria-pressed': 'false',
          onclick: function () {   // any change of the setup opens the switch first
            if (state[key] === it.id) return;
            state[key] = it.id; state.closed = false; draw();
          }
        }, [bi({ vi: it.vi, en: it.en })]);
      });
      groups.push({ key: key, items: items, btns: btns });
      return h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': KL.i18n.plain(name) }, btns);
    }
    var switchBtn = h('button.wk-btn', {
      type: 'button', 'data-role': 'switch',
      onclick: function () {
        if (!isShort(state)) state.closed = !state.closed;
        draw();
        var done = tasksDone(state);
        Object.keys(done).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
      }
    });

    function draw() {
      scene.innerHTML = picture(state);
      scene.setAttribute('aria-label', KL.i18n.plain(altText(state)));
      groups.forEach(function (g) { g.btns.forEach(function (b, i) { b.setAttribute('aria-pressed', g.items[i].id === state[g.key] ? 'true' : 'false'); }); });
      KL.ui.clear(switchBtn);
      switchBtn.appendChild(bi(state.closed ? { vi: 'Mở công tắc', en: 'Open switch' } : { vi: 'Đóng công tắc', en: 'Close switch' }));
      KL.ui.clear(out);
      out.appendChild(bi(message(state)));
    }

    host.appendChild(scene);
    host.appendChild(h('div.wk-controls', null, [
      group('meter', 'meter', { vi: 'Đồng hồ', en: 'Meter' }, [{ id: 'ammeter', vi: 'Ampe kế (A)', en: 'Ammeter (A)' }, { id: 'voltmeter', vi: 'Vôn kế (V)', en: 'Voltmeter (V)' }]),
      group('position', 'position', { vi: 'Cách mắc', en: 'Connection' }, [{ id: 'series', vi: 'Nối tiếp', en: 'In series' }, { id: 'parallel', vi: 'Song song', en: 'In parallel' }])
    ]));
    host.appendChild(h('div.wk-controls', null, [
      group('voltage', 'voltage', { vi: 'Nguồn điện', en: 'Source' }, [1.5, 3, 4.5].map(function (v, i) {
        return { id: v, vi: (i + 1) + ' pin: ' + fmtVi(v) + ' V', en: (i + 1) + (i ? ' cells: ' : ' cell: ') + v + ' V' };
      })),
      switchBtn
    ]));
    host.appendChild(out);
    host.appendChild(h('p.wk-label', { 'data-role': 'hint' }, [bi({
      vi: 'Đổi cách mắc xong, con bấm Đóng công tắc để đọc số. Số liệu giả sử cho một đèn sợi đốt ghi 4,5 V.',
      en: 'After changing the setup, close the switch to read the meter. Assumed values for a filament lamp marked 4.5 V.'
    })]));
    draw();
  }

  meterLab.model = {
    CURRENT: CURRENT, SCALE: SCALE, reading: reading, needleAngle: needleAngle, toMilli: toMilli, placeOk: placeOk,
    isShort: isShort, shown: shown, lampLit: lampLit, tasksDone: tasksDone, picture: picture, message: message
  };

  KL.registerWidget('p8-meters/meter-lab', meterLab);
})(typeof window === 'undefined' ? globalThis : window);

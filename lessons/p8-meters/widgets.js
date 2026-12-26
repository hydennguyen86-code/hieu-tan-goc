/* p8-meters/meter-lab: two guess-first games. Game 1 (place): where does the meter go? Game 2 (read): what do the needle and the lamp do?
 * Only the first guess of a question counts. The meter in its place, the new needle and the lamp are drawn only after the guess.
 * The wrong setups exist in this simulator only. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, INK = '#334155', RED = '#b91c1c', BLUE = '#1e3a8a', METER = '#1d4ed8', NEED = 4, PAIR = 2, HEIGHT = [276, 356];

  /** First tries of a group of questions. A miss locks the question until a NEW one is right the first time;
   *  when every question left is locked, all of them open again. */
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

  /* ---------- physics ---------- */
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
  /** position: series (before the lamp), after (series, after the lamp), parallel (across the lamp), sameside (both terminals on one wire) */
  function inLoop(p) { return p === 'series' || p === 'after'; }
  function placeOk(meter, position) { return (meter === 'ammeter' && inLoop(position)) || (meter === 'voltmeter' && position === 'parallel'); }
  /** An ammeter joined straight to both ends of the lamp is a short circuit. */
  function isShort(s) { return s.meter === 'ammeter' && s.position === 'parallel'; }
  /** What the meter shows: 0 with the switch open, null for a short circuit. A voltmeter in series reads almost the source voltage. */
  function shown(s) {
    if (!s.closed) return 0;
    if (isShort(s)) return null;
    if (s.position === 'sameside') return 0;
    return s.meter === 'ammeter' ? CURRENT[String(s.voltage)] : s.voltage;
  }
  function lampLit(s) { return !!s.closed && (placeOk(s.meter, s.position) || s.position === 'sameside'); }

  /* ---------- questions. Game 1: spots = what stands at places 1, 2, 3 of the picture ----------
   * loop: one lamp or fan. fork: a lamp and a fan on two branches.
   * spots of "loop": line (in the loop), across (over the device), cell (over the cell), oneside (both terminals on one wire)
   * spots of "fork": main (in the shared wire), lampway, fanway (in one branch), overfan (over the fan), cell */
  var PLACE = [
    { id: 'am-lamp', meter: 'ammeter', plan: 'loop', load: 'lamp', spots: ['line', 'across', 'cell'], want: 'line', name: { vi: 'Ampe 1', en: 'Amps 1' },
      ask: { vi: 'Con cần đo cường độ dòng điện qua đèn. Đặt ampe kế vào chỗ số mấy?', en: 'You need the current through the lamp. At which place do you put the ammeter?' },
      why: { vi: 'Ampe kế nằm ngay trên đường đi, nên dòng điện qua đèn cũng đi qua nó.', en: 'The ammeter sits right on the path, so the current through the lamp goes through it too.' } },
    { id: 'vo-lamp', meter: 'voltmeter', plan: 'loop', load: 'lamp', spots: ['line', 'across', 'oneside'], want: 'across', name: { vi: 'Vôn 1', en: 'Volts 1' },
      ask: { vi: 'Con cần đo hiệu điện thế giữa hai đầu đèn. Đặt vôn kế vào chỗ số mấy?', en: 'You need the voltage across the lamp. At which place do you put the voltmeter?' },
      why: { vi: 'Ở đây một chốt chạm đầu này, chốt kia chạm đầu kia của đèn.', en: 'Here one terminal touches one end of the lamp and the other terminal touches the other end.' } },
    { id: 'am-fan', meter: 'ammeter', plan: 'fork', load: 'fan', spots: ['main', 'fanway', 'lampway'], want: 'fanway', name: { vi: 'Ampe 2', en: 'Amps 2' },
      ask: { vi: 'Đèn và quạt nằm trên hai nhánh. Con chỉ muốn đo dòng điện qua quạt. Đặt ampe kế vào chỗ số mấy?', en: 'The lamp and the fan are on two branches. You want only the current through the fan. Where does the ammeter go?' },
      why: { vi: 'Chỗ này chỉ có dòng điện của quạt. Hai chỗ kia có dòng điện của đèn.', en: 'Only the fan’s current passes here. The other two places carry the lamp’s current.' } },
    { id: 'vo-fan', meter: 'voltmeter', plan: 'loop', load: 'fan', spots: ['line', 'oneside', 'across'], want: 'across', name: { vi: 'Vôn 2', en: 'Volts 2' },
      ask: { vi: 'Thay đèn bằng quạt nhỏ. Con đo hiệu điện thế giữa hai đầu quạt. Đặt vôn kế vào chỗ số mấy?', en: 'A small fan replaces the lamp. You measure the voltage across the fan. Where does the voltmeter go?' },
      why: { vi: 'Hai chốt phải chạm hai đầu quạt. Chỗ có hai chốt nằm cùng một phía thì không so được gì.', en: 'The terminals must touch both ends of the fan. With both on one side, there is nothing to compare.' } },
    { id: 'am-all', meter: 'ammeter', plan: 'fork', load: 'fan', spots: ['lampway', 'cell', 'main'], want: 'main', name: { vi: 'Ampe 3', en: 'Amps 3' },
      ask: { vi: 'Con muốn đo dòng điện chung của cả đèn lẫn quạt. Đặt ampe kế vào chỗ số mấy?', en: 'You want the total current of the lamp and the fan together. Where does the ammeter go?' },
      why: { vi: 'Dòng điện của hai nhánh gặp nhau trên dây này rồi mới về pin.', en: 'The currents of both branches meet on this wire before they return to the cell.' } },
    { id: 'vo-fork', meter: 'voltmeter', plan: 'fork', load: 'fan', spots: ['overfan', 'fanway', 'main'], want: 'overfan', name: { vi: 'Vôn 3', en: 'Volts 3' },
      ask: { vi: 'Mạch có hai nhánh. Con đo hiệu điện thế giữa hai đầu quạt. Đặt vôn kế vào chỗ số mấy?', en: 'The circuit has two branches. You measure the voltage across the fan. Where does the voltmeter go?' },
      why: { vi: 'Mạch có rẽ nhánh hay không, vôn kế vẫn phải chạm hai đầu của vật cần đo.', en: 'With or without branches, a voltmeter must touch both ends of the thing you measure.' } }
  ];
  /* Game 2: from = the setup before, to = after the change; keys of the three buttons */
  function set(meter, position, voltage, closed) { return { meter: meter, position: position, voltage: voltage, closed: closed }; }
  var READ = [
    { id: 'move', group: 'needle', from: set('ammeter', 'series', 4.5, true), to: set('ammeter', 'after', 4.5, true), order: ['up', 'same', 'down'], name: { vi: 'Số chỉ 1', en: 'Reading 1' },
      ask: { vi: 'Ampe kế đang đứng trước đèn. Con dời nó sang chỗ dấu hỏi, phía sau đèn. Số chỉ thế nào?', en: 'The ammeter stands before the lamp. You move it to the question mark, after the lamp. What happens to the reading?' },
      why: { vi: 'Vẫn là 0,22 A. Đèn không ăn bớt dòng điện.', en: 'Still 0.22 A. The lamp does not eat up any current.' } },
    { id: 'in-line', group: 'mix', from: set('voltmeter', 'series', 4.5, false), to: set('voltmeter', 'series', 4.5, true), order: ['off', 'lit', 'more'], name: { vi: 'Nhầm 1', en: 'Mix-up 1' },
      ask: { vi: 'Bạn Minh nhầm, để vôn kế chen vào giữa đường đi của dòng điện. Đóng công tắc thì đèn thế nào?', en: 'Minh makes a mistake and puts the voltmeter into the path of the current. The switch closes. What does the lamp do?' },
      why: { vi: 'Vôn kế cản dòng điện rất mạnh, nên dòng điện còn quá nhỏ. Kim chỉ gần bằng số vôn của nguồn.', en: 'A voltmeter holds back current very strongly, so too little is left. The needle shows almost the source voltage.' } },
    { id: 'more', group: 'needle', from: set('ammeter', 'series', 3, true), to: set('ammeter', 'series', 4.5, true), order: ['up', 'same', 'down'], name: { vi: 'Số chỉ 2', en: 'Reading 2' },
      ask: { vi: 'Con thêm một pin, nguồn tăng từ 3 V lên 4,5 V. Số chỉ của ampe kế thế nào?', en: 'You add a cell, so the source goes from 3 V to 4.5 V. What happens to the ammeter reading?' },
      why: { vi: 'Từ 0,18 A lên 0,22 A. Nguồn nhiều vôn hơn đẩy dòng điện mạnh hơn.', en: 'From 0.18 A to 0.22 A. A source with more volts drives a stronger current.' } },
    { id: 'same-side', group: 'mix', from: set('voltmeter', 'sameside', 4.5, false), to: set('voltmeter', 'sameside', 4.5, true), order: ['off', 'more', 'lit'], name: { vi: 'Nhầm 2', en: 'Mix-up 2' },
      ask: { vi: 'Minh nối cả hai chốt vôn kế vào cùng một phía của đèn. Đóng công tắc thì đèn thế nào?', en: 'Minh joins both terminals of the voltmeter on the same side of the lamp. The switch closes. What does the lamp do?' },
      why: { vi: 'Đường đi qua đèn vẫn còn nguyên. Nhưng kim gần như chỉ 0, vì hai chốt không nằm ở hai đầu đèn.', en: 'The path through the lamp is untouched. But the needle stays near 0, because the terminals are not at the two ends of the lamp.' } },
    { id: 'less', group: 'needle', from: set('voltmeter', 'parallel', 4.5, true), to: set('voltmeter', 'parallel', 3, true), order: ['up', 'same', 'down'], name: { vi: 'Số chỉ 3', en: 'Reading 3' },
      ask: { vi: 'Vôn kế đang đo hai đầu đèn. Con bớt một pin, nguồn từ 4,5 V còn 3 V. Số chỉ thế nào?', en: 'The voltmeter is across the lamp. You take away a cell, so the source drops from 4.5 V to 3 V. What happens to the reading?' },
      why: { vi: 'Kim về 3 V. Đèn cũng mờ đi vì nguồn đẩy yếu hơn.', en: 'The needle drops to 3 V. The lamp gets dimmer too, because the source pushes less.' } },
    { id: 'short', group: 'mix', from: set('ammeter', 'parallel', 4.5, false), to: set('ammeter', 'parallel', 4.5, true), order: ['lit', 'off', 'more'], name: { vi: 'Nhầm 3', en: 'Mix-up 3' },
      ask: { vi: 'Minh nối ampe kế vào hai đầu đèn. Đóng công tắc thì đèn thế nào? Chỉ xem trong mô phỏng này.', en: 'Minh joins an ammeter to the two ends of the lamp. The switch closes. What does the lamp do? Watch this in the simulator only.' },
      why: { vi: 'Đoản mạch! Dòng điện đi tắt qua ampe kế, lớn tới mức nóng dây và hỏng đồng hồ. Không bao giờ thử thật.', en: 'Short circuit! The current takes the shortcut through the ammeter. It is so large that wires get hot and the meter breaks. Never try this for real.' } }
  ];
  var ANSWER = {
    p1: { vi: 'Chỗ số 1', en: 'Place 1' }, p2: { vi: 'Chỗ số 2', en: 'Place 2' }, p3: { vi: 'Chỗ số 3', en: 'Place 3' },
    up: { vi: 'Tăng lên', en: 'It goes up' }, same: { vi: 'Không đổi', en: 'No change' }, down: { vi: 'Giảm đi', en: 'It goes down' },
    lit: { vi: 'Sáng như thường', en: 'Shines as usual' }, off: { vi: 'Không sáng', en: 'Stays dark' }, more: { vi: 'Sáng chói hơn', en: 'Shines brighter' }
  };
  function orderOf(c) { return c.spots ? ['p1', 'p2', 'p3'] : c.order; }
  function rightOf(c) {
    if (c.spots) return 'p' + (c.spots.indexOf(c.want) + 1);
    if (c.group === 'mix') return lampLit(c.to) ? 'lit' : 'off';
    var d = shown(c.to) - shown(c.from);
    return d > 0 ? 'up' : d < 0 ? 'down' : 'same';
  }
  /** At least NEED right in a game, and PAIR of them of the task's own kind. */
  function tasksDone(state) {
    var out = {};
    [[PLACE, state.place, 'meter', { 't-ammeter-series': 'ammeter', 't-voltmeter-parallel': 'voltmeter' }], [READ, state.read, 'group', { 't-voltage-6': 'needle', 't-wrong-place': 'mix' }]].forEach(function (g) {
      var ok = g[0].filter(function (c) { return (g[1] || {})[c.id]; });
      if (ok.length < NEED) return;
      Object.keys(g[3]).forEach(function (t) { if (ok.filter(function (c) { return c[g[2]] === g[3][t]; }).length >= PAIR) out[t] = true; });
    });
    return out;
  }
  function fmtVi(n) { return String(n).replace('.', ','); }

  /* ---------- drawing ---------- */
  function wire(d, cls) { return '<path class="' + (cls || 'wire') + '" d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'; }
  /* short thick plate = negative pole, same symbol as in p8-circuits */
  function minusPlate(d) { return '<path class="cell" d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="6"/>'; }
  function contact(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#fff" stroke="' + INK + '" stroke-width="2"/>'; }
  function dot(x, y, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="' + (fill || INK) + '"/>'; }
  function label(x, y, vi, en, fill, size) { return S.t(x, y, vi, en, { size: size || 22, weight: 800, fill: fill || INK }); }
  function sign(x, y, s) { return label(x, y, s, s, s === '+' ? RED : BLUE, 24); }
  function meterSymbol(x, y, letter) {
    return '<circle class="meter" cx="' + x + '" cy="' + y + '" r="20" fill="#fff" stroke="' + METER + '" stroke-width="3"/>' + label(x, y + 8, letter, letter, METER);
  }
  function lamp(x, y, fill) {
    return '<circle class="lamp" cx="' + x + '" cy="' + y + '" r="18" fill="' + fill + '" stroke="' + INK + '" stroke-width="3"/>' +
      wire('M' + (x - 12) + ',' + (y - 12) + ' L' + (x + 12) + ',' + (y + 12) + ' M' + (x + 12) + ',' + (y - 12) + ' L' + (x - 12) + ',' + (y + 12), 'cross');
  }
  function fan(x, y, on) {
    var out = '<circle class="fan" cx="' + x + '" cy="' + y + '" r="18" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    [-90, 30, 150].forEach(function (a) {
      function at(r, deg) { var t = deg * Math.PI / 180; return (x + r * Math.cos(t)).toFixed(1) + ',' + (y + r * Math.sin(t)).toFixed(1); }
      out += '<path class="blade" d="M' + x + ',' + y + ' Q' + at(14, a - 50) + ' ' + at(14, a) + ' Q' + at(8, a + 40) + ' ' + x + ',' + y + ' Z" fill="' + (on ? '#38bdf8' : '#cbd5e1') + '" stroke="' + INK + '" stroke-width="1.5"/>';
    });
    return out;
  }

  /* Game 1. Each spot: place of the meter circle, wire of its own (none when it stands on a drawn wire), joints, places of + and − */
  var SPOT = {
    loop: {
      line: { x: 350, y: 180, plus: [378, 158], minus: [378, 216] },
      across: { x: 200, y: 44, d: 'M150,110 V44 H180 M220,44 H250 V110', dots: [[150, 110], [250, 110]], plus: [164, 35], minus: [236, 35] },
      cell: { x: 200, y: 190, d: 'M150,250 V190 H180 M220,190 H250 V250', dots: [[150, 250], [250, 250]] },
      oneside: { x: 95, y: 180, d: 'M50,136 H95 V160 M95,200 V222 H50', dots: [[50, 136], [50, 222]] }
    },
    fork: {
      main: { x: 310, y: 200, plus: [338, 178], minus: [338, 236] },
      lampway: { x: 264, y: 44 },
      fanway: { x: 264, y: 146, plus: [231, 128], minus: [294, 128] },
      overfan: { x: 200, y: 94, d: 'M160,146 V94 H180 M220,94 H236 V146', dots: [[160, 146], [236, 146]], plus: [138, 118], minus: [258, 118] },
      cell: { x: 200, y: 198, d: 'M150,250 V198 H180 M220,198 H250 V250', dots: [[150, 250], [250, 250]] }
    }
  };
  function placeScene(c, seen) {
    var fork = c.plan === 'fork', on = seen, L = SPOT[c.plan], out;
    function gap(k) { return seen ? c.want === k : c.spots.indexOf(k) >= 0; }   // the wire stops where a meter stands on it
    if (fork) out = wire('M191,250 H90 V44 H182 M218,44 ' + (gap('lampway') ? 'H244 M284,44 ' : '') + 'H310 ' + (gap('main') ? 'V180 M310,220 ' : '') + 'V250 H209') + wire('M90,146 H182 M218,146 ' + (gap('fanway') ? 'H244 M284,146 ' : '') + 'H310') + dot(90, 146) + dot(310, 146) + lamp(200, 44, on ? '#facc15' : '#e2e8f0') + fan(200, 146, on);
    else out = wire('M191,250 H50 V110 H182 M218,110 H350 ' + (gap('line') ? 'V160 M350,200 ' : '') + 'V250 H209') + (c.load === 'fan' ? fan(200, 110, on) : lamp(200, 110, on ? '#facc15' : '#e2e8f0'));
    out += wire('M191,234 V266', 'cell') + minusPlate('M209,241 V259') + sign(172, 240, '+') + sign(228, 240, '−');
    if (seen) {
      var s = L[c.want];
      return out + (s.d ? wire(s.d, 'branch') : '') + (s.dots || []).map(function (p) { return dot(p[0], p[1]); }).join('') +
        meterSymbol(s.x, s.y, c.meter === 'ammeter' ? 'A' : 'V') + sign(s.plus[0], s.plus[1], '+') + sign(s.minus[0], s.minus[1], '−');
    }
    c.spots.forEach(function (k, i) {
      var p = L[k];
      if (p.d) out += '<path class="maybe" d="' + p.d + '" fill="none" stroke="#c2410c" stroke-width="2.5" stroke-dasharray="6 5"/>' + p.dots.map(function (q) { return dot(q[0], q[1], '#c2410c'); }).join('');
      out += '<circle class="spot" cx="' + p.x + '" cy="' + p.y + '" r="20" fill="#ffedd5" stroke="#c2410c" stroke-width="3"/>' + label(p.x, p.y + 8, String(i + 1), String(i + 1), '#9a3412');
    });
    return out;
  }

  /* Game 2: the circuit, with the dial of its meter below */
  function circuit(s, ask) {
    var letter = s.meter === 'ammeter' ? 'A' : 'V', p = s.position, glow = { '1.5': '#fef3c7', '3': '#fde68a', '4.5': '#facc15' }[String(s.voltage)];
    var out = wire('M221,176 H30 V92 H91' + (p === 'series' ? ' M129,92 H185 M225,92 H282' : ' M129,92 H282') + (p === 'after' || ask ? ' M318,92 H372 V114 M372,154 V176 H239' : ' M318,92 H372 V176 H239')) +
      '<path class="switch" d="M91,92 L129,' + (s.closed ? 92 : 70) + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' + contact(91, 92) + contact(129, 92) +
      lamp(300, 92, lampLit(s) ? glow : '#e2e8f0') + wire('M221,160 V192', 'cell') + minusPlate('M239,167 V185') + sign(202, 200, '+') + sign(258, 200, '−') +
      label(122, 132, 'Nguồn ' + fmtVi(s.voltage) + ' V', 'Source ' + s.voltage + ' V');
    if (p === 'series') out += meterSymbol(205, 92, letter) + sign(170, 82, '+') + sign(240, 82, '−');
    else if (p === 'after') out += meterSymbol(372, 134, letter) + sign(334, 126, '+') + sign(334, 164, '−');
    else {
      var a = p === 'parallel' ? 250 : 166, b = p === 'parallel' ? 350 : 262, m = (a + b) / 2;
      out += wire('M' + a + ',92 V34 H' + (m - 20) + ' M' + (m + 20) + ',34 H' + b + ' V92', 'branch') + dot(a, 92) + dot(b, 92) + meterSymbol(m, 34, letter) + sign(m - 34, 26, '+') + sign(m + 34, 26, '−');
    }
    if (ask) out += '<circle class="spot" cx="372" cy="134" r="20" fill="#ffedd5" stroke="#c2410c" stroke-width="3" stroke-dasharray="5 4"/>' + label(372, 142, '?', '?', '#9a3412');
    return out;
  }
  function point(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [(cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1)]; }
  function dial(s, old) {
    var d = SCALE[s.meter], v = shown(s), cx = 222, cy = 336, r = 90, arc = [], n = Math.round(d.max / d.step), out;
    for (var a = -150; a <= -30; a += 3) arc.push(point(cx, cy, r, a).join(','));
    out = '<rect x="10" y="222" width="380" height="126" rx="12" fill="#fff" stroke="' + METER + '" stroke-width="2"/>' +
      '<polyline points="' + arc.join(' ') + '" fill="none" stroke="' + INK + '" stroke-width="2.5"/>';
    for (var i = 0; i <= n; i++) {
      var deg = needleAngle(d.max, i * d.step), p = point(cx, cy, r, deg), q = point(cx, cy, r - (i % d.major ? 8 : 15), deg);
      out += '<line class="tick" x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '" stroke="' + INK + '" stroke-width="' + (i % d.major ? 1.5 : 3) + '"/>';
    }
    out += label(124, 310, '0', '0') + label(343, 310, fmtVi(d.max) + ' ' + d.unit, d.max + ' ' + d.unit) +
      (s.meter === 'ammeter' ? label(72, 252, 'Ampe kế', 'Ammeter', METER) : label(72, 252, 'Vôn kế', 'Voltmeter', METER));
    if (v === null) return out + label(222, 317, 'Đoản mạch!', 'Short circuit!', RED);
    if (old !== null && old !== v) { var g = point(cx, cy, r - 18, needleAngle(d.max, old)); out += '<line class="old-needle" x1="' + cx + '" y1="' + cy + '" x2="' + g[0] + '" y2="' + g[1] + '" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 5"/>'; }
    var tip = point(cx, cy, r - 12, needleAngle(d.max, v));
    return out + '<line class="needle" x1="' + cx + '" y1="' + cy + '" x2="' + tip[0] + '" y2="' + tip[1] + '" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="#dc2626"/>';
  }
  function picture(c, seen) {
    if (c.spots) return S.card(placeScene(c, seen), HEIGHT[0]);
    var s = seen ? c.to : c.from;
    return S.card(circuit(s, !seen && c.to.position === 'after') + dial(s, seen && c.group === 'needle' ? shown(c.from) : null), HEIGHT[1]);
  }
  var AT = {
    line: { vi: 'ngay trên dây của vòng mạch', en: 'in the wire of the loop' }, across: { vi: 'trên dây nối hai đầu', en: 'on a wire joining both ends of the' }, cell: { vi: 'trên dây nối hai cực pin', en: 'on a wire joining the two poles of the cell' },
    oneside: { vi: 'trên dây có hai đầu nối cùng một phía', en: 'on a wire with both ends on one side' }, main: { vi: 'trên dây chung của hai nhánh', en: 'in the wire shared by both branches' },
    lampway: { vi: 'trên nhánh đèn', en: 'in the lamp branch' }, fanway: { vi: 'trên nhánh quạt', en: 'in the fan branch' }, overfan: { vi: 'trên dây nối hai đầu quạt', en: 'on a wire joining both ends of the fan' }
  };
  var POS = {
    series: { vi: 'nằm trên vòng mạch, trước đèn', en: 'in the loop before the lamp' }, after: { vi: 'nằm trên vòng mạch, sau đèn', en: 'in the loop after the lamp' },
    parallel: { vi: 'nối vào hai đầu đèn', en: 'joined to both ends of the lamp' }, sameside: { vi: 'có hai chốt nối cùng một phía của đèn', en: 'with both terminals on one side of the lamp' }
  };
  function altText(c, seen) {
    var amp = (c.spots ? c.meter : c.to.meter) === 'ammeter', mv = amp ? 'ampe kế' : 'vôn kế', me = amp ? 'an ammeter' : 'a voltmeter';
    if (c.spots) {
      var isFan = c.load === 'fan', at = function (k) { return k === 'across' ? { vi: AT[k].vi + (isFan ? ' quạt' : ' đèn'), en: AT[k].en + (isFan ? ' fan' : ' lamp') } : AT[k]; };
      var base = c.plan === 'fork' ? { vi: 'Mạch có pin, một nhánh đèn và một nhánh quạt. ', en: 'A circuit with a cell, a lamp branch and a fan branch. ' } : { vi: 'Vòng mạch có pin và ' + (isFan ? 'quạt. ' : 'đèn. '), en: 'A loop with a cell and a ' + (isFan ? 'fan. ' : 'lamp. ') };
      if (seen) return { vi: base.vi + mv.charAt(0).toUpperCase() + mv.slice(1) + ' ' + at(c.want).vi + '.', en: base.en + me.charAt(0).toUpperCase() + me.slice(1) + ' ' + at(c.want).en + '.' };
      return { vi: base.vi + c.spots.map(function (k, i) { return 'Chỗ ' + (i + 1) + ' ' + at(k).vi; }).join('; ') + '.', en: base.en + c.spots.map(function (k, i) { return 'Place ' + (i + 1) + ' ' + at(k).en; }).join('; ') + '.' };
    }
    var s = seen ? c.to : c.from, v = shown(s), u = SCALE[s.meter].unit;
    return {
      vi: 'Mạch có nguồn ' + fmtVi(s.voltage) + ' V, công tắc ' + (s.closed ? 'đóng' : 'mở') + ', đèn ' + (lampLit(s) ? 'sáng' : 'tắt') + ', ' + mv + ' ' + POS[s.position].vi + '. ' + (v === null ? 'Đoản mạch.' : 'Kim chỉ ' + fmtVi(v) + ' ' + u + '.'),
      en: 'A circuit with a ' + s.voltage + ' V source, the switch ' + (s.closed ? 'closed' : 'open') + ', the lamp ' + (lampLit(s) ? 'on' : 'off') + ', ' + me + ' ' + POS[s.position].en + '. ' + (v === null ? 'Short circuit.' : 'The needle shows ' + v + ' ' + u + '.')
    };
  }

  var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This question is waiting. Get a new one right first.' };
  var GAMES = [
    { list: PLACE, name: { vi: 'Trò 1: Đặt ở đâu?', en: 'Game 1: Which place?' }, start: { vi: 'Con lần theo đường dây rồi chọn chỗ đặt.', en: 'Trace the wires, then choose a place.' } },
    { list: READ, name: { vi: 'Trò 2: Kim và đèn', en: 'Game 2: Needle and lamp' }, start: { vi: 'Con đoán trước, rồi hình mới đổi. Số đo là số giả sử.', en: 'Guess first, then the picture changes. The readings are assumed values.' } }
  ];

  function meterLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-meters-w', '.p8me .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8me .wk-seg{flex-wrap:wrap}.p8me .wk-seg button{min-height:46px;min-width:48px}.p8me .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8me'), redraw = [], reported = {}, g = 0, was = '';
    var st = GAMES.map(function (x) { return { at: 0, pick: null, seen: false, note: null, b: marks(x.list.map(function (c) { return c.id; })) }; });
    function me() { return st[g]; }
    function now() { return GAMES[g].list[me().at]; }
    function full(c) { var a = ANSWER[rightOf(c)]; return { vi: a.vi + '. ' + c.why.vi, en: a.en + '. ' + c.why.en }; }

    function seg(role, title, n, look, press) {
      var btns = Array.from({ length: n }, function (_, i) { return { was: '', el: h('button', { type: 'button', 'data-value': String(i), onclick: function () { press(i); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (x, i) {
          var o = look(i);
          x.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          x.el.setAttribute('data-mark', o.mark || '');
          if (x.was !== o.label.vi) { clear(x.el).appendChild(bi(o.label)); x.was = o.label.vi; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(title)]), h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(title), 'data-role': role }, btns.map(function (x) { return x.el; }))]);
    }
    var pic = S.create(400, HEIGHT[0], { alt: altText(PLACE[0], false) });
    pic.setAttribute('data-role', 'picture');
    var ask = h('div.wk-readout', { 'data-role': 'ask' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    var games = seg('game', { vi: 'Con chơi trò nào?', en: 'Which game?' }, 2, function (i) { return { pressed: g === i, label: GAMES[i].name }; }, function (i) { g = i; });
    var cases = seg('case', { vi: 'Con chọn câu nào?', en: 'Which question?' }, 6, function (i) {
      var c = GAMES[g].list[i], b = me().b, m = b.ok[c.id] ? 'ok' : b.lock[c.id] ? 'lock' : '', t = m === 'ok' ? ' ✓' : m ? ' ✗' : '';
      return { pressed: me().at === i, mark: m, label: { vi: c.name.vi + t, en: c.name.en + t } };
    }, function (i) {
      var s = me(), c;
      s.at = i; c = now(); s.pick = null; s.seen = !!s.b.ok[c.id];
      s.note = s.seen ? full(c) : s.b.lock[c.id] ? WAIT : null;
      if (s.seen) s.pick = orderOf(c).indexOf(rightOf(c));
    });
    var picks = seg('pick', { vi: 'Con đoán', en: 'Your guess' }, 3, function (i) {
      return { pressed: me().pick === i, label: ANSWER[orderOf(now())[i]] };
    }, function (i) {
      var s = me(), c = now(), right = orderOf(c)[i] === rightOf(c), res, f = full(c), tail, done;
      if (s.b.lock[c.id]) { s.note = WAIT; return; }
      if (s.b.ok[c.id]) { s.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
      res = s.b.guess(c.id, right); s.pick = i; s.seen = true;
      tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The question you missed is open again.' } : { vi: '', en: '' })
        : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining questions again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new question right, then come back to this one.' };
      s.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
      done = tasksDone({ place: st[0].b.ok, read: st[1].b.ok });
      Object.keys(done).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
    });
    [games, cases, ask, pic, picks, msg].forEach(function (x) { wrap.appendChild(x); });
    host.appendChild(wrap);

    redraw.push(function () {
      var c = now(), s = me(), n = s.b.count(), start = GAMES[g].start;
      pic.setAttribute('viewBox', '0 0 400 ' + HEIGHT[g]);
      pic.innerHTML = picture(c, s.seen).replace(/^<svg[^>]*>|<\/svg>$/g, '');
      pic.setAttribute('aria-label', KL.i18n.plain(altText(c, s.seen)));
      if (was !== g + c.id) { clear(ask).appendChild(bi(c.ask)); was = g + c.id; }
      clear(msg).appendChild(bi(s.note || { vi: start.vi + ' Đã đúng ' + n + ' câu.', en: start.en + ' Right so far: ' + n + '.' }));
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }

  meterLab.model = {
    CURRENT: CURRENT, SCALE: SCALE, reading: reading, needleAngle: needleAngle, toMilli: toMilli, placeOk: placeOk, isShort: isShort, shown: shown, lampLit: lampLit,
    PLACE: PLACE, READ: READ, NEED: NEED, PAIR: PAIR, marks: marks, orderOf: orderOf, rightOf: rightOf, tasksDone: tasksDone, picture: picture, altText: altText
  };

  KL.registerWidget('p8-meters/meter-lab', meterLab);
})(typeof window === 'undefined' ? globalThis : window);

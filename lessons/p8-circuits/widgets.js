/* [GPT] One ideal DC loop, with an incandescent lamp and two distinct ways to break the loop. */
/* v9: two guess-first games. Game 1 (bench): does the lamp light? Game 2 (flow): which way does the current go?
 * Only the first guess of a question counts. Light, arrows and marks are drawn only after the guess. */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, INK = '#334155', BLUE = '#0369a1';
  var LOOP = [[76, 175], [76, 64], [326, 64], [326, 175]];
  function state(closed, connected, reversed) {
    var lit = !!closed && !!connected;
    return {
      lit: lit,
      positive: reversed ? 'right' : 'left',
      direction: lit ? (reversed ? 'anticlockwise' : 'clockwise') : null,
      trace: lit ? (reversed ? LOOP.slice().reverse() : LOOP.slice()).map(function (p) { return p.slice(); }) : []
    };
  }
  function label(x, y, vi, en, fill, size) {
    return S.t(x, y, vi, en || vi, { size: size || 23, fill: fill || INK, weight: 800 });
  }
  function wire(d) { return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>'; }
  function contact(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="white" stroke="' + INK + '" stroke-width="2"/>'; }
  /** Cell symbol: long thin line = positive pole, short thick line = negative pole. */
  function symbolCell(x, y, reversed) {
    var plus = reversed ? x + 9 : x - 9, minus = reversed ? x - 9 : x + 9;
    return '<path class="cell-plus" d="M' + plus + ',' + (y - 16) + 'v32" fill="none" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '<path class="cell-minus" d="M' + minus + ',' + (y - 9) + 'v18" fill="none" stroke="' + INK + '" stroke-width="6"/>';
  }
  function symbolSwitch(x, y, closed) {
    return wire('M' + (x - 19) + ',' + y + 'L' + (x + 19) + ',' + (closed ? y : y - 22)) +
      contact(x - 19, y) + contact(x + 19, y);
  }
  function symbolLamp(x, y, lit) {
    var r = 18;
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (lit ? '#fde68a' : '#fff') + '" stroke="' + INK + '" stroke-width="3"/>' +
      wire('M' + (x - 12) + ',' + (y - 12) + 'l24,24M' + (x + 12) + ',' + (y - 12) + 'l-24,24');
  }
  function schematic(closed, connected, reversed, showCurrent) {
    var result = state(closed, connected, reversed), plus = reversed ? 209 : 191, minus = reversed ? 191 : 209;
    var leftReturn = connected ? wire('M76,175H191') :
      wire('M76,175H114M149,175H191') + contact(114, 175) + contact(149, 175);
    var circuit = wire('M76,175V64H127M165,64H242M278,64H326V175H209') + leftReturn +
      symbolSwitch(146, 64, closed) + symbolLamp(260, 64, result.lit) + symbolCell(200, 175, reversed) +
      label(plus - (reversed ? -12 : 12), 144, '+', '+', '#b91c1c', 24) +
      label(minus - (reversed ? 12 : -12), 144, '−', '−', BLUE, 24);
    if (result.lit && showCurrent) {
      var blueArrow = function (x1, y1, x2, y2) { return reversed ? S.arrow(x2, y2, x1, y1, BLUE, 3) : S.arrow(x1, y1, x2, y2, BLUE, 3); };
      circuit += blueArrow(88, 144, 88, 100) + blueArrow(176, 78, 223, 78) +
        blueArrow(314, 100, 314, 144) + blueArrow(274, 163, 225, 163);
    }
    return S.card(circuit, 207);
  }

  /* ---------- guesses ---------- */
  var NEED = 4, PAIR = 2, HEIGHT = 244, RED = '#b91c1c', ORANGE = '#c2410c';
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

  /* Game 1. cells: side of the + end of each cell, left to right. left, right: what stands on that side of the loop:
   * wire, on / off (switch), cut (broken wire), bridge (cut, with a spare wire across), hidden (core broken inside the cover) */
  var LAMP = [
    { id: 'no-switch', group: 'light', name: { vi: 'Đèn 1', en: 'Lamp 1' }, cells: ['left'], left: 'wire', right: 'wire', order: ['lit', 'dim', 'off'],
      ask: { vi: 'Mạch này không có công tắc. Đèn thế nào?', en: 'This circuit has no switch. What does the lamp do?' },
      why: { vi: 'Dây nối đã liền một vòng thì dòng điện chạy luôn. Công tắc chỉ giúp tắt, bật cho tiện.', en: 'The wires already make a full loop, so current flows. A switch only makes it easy to turn on and off.' } },
    { id: 'way-back', group: 'gap', name: { vi: 'Dây 1', en: 'Wire 1' }, cells: ['left'], left: 'on', right: 'cut', order: ['dim', 'lit', 'off'],
      ask: { vi: 'Công tắc đã đóng. Dây từ đèn tới cực dương còn nguyên, dây tới cực âm bị đứt. Đèn thế nào?', en: 'The switch is closed. The wire from the lamp to the + pole is fine, but the wire to the − pole is broken. What does the lamp do?' },
      why: { vi: 'Nối được một nửa vòng thì vẫn chưa có dòng điện. Phải có cả đường đi lẫn đường về.', en: 'Half a loop gives no current. There must be a way out and a way back.' } },
    { id: 'clash', group: 'light', name: { vi: 'Đèn 2', en: 'Lamp 2' }, cells: ['right', 'left'], left: 'on', right: 'wire', order: ['lit', 'dim', 'off'],
      ask: { vi: 'Hai viên pin giống nhau, nhưng một viên bị lắp ngược. Công tắc đã đóng. Đèn thế nào?', en: 'Two identical cells, but one is in the wrong way round. The switch is closed. What does the lamp do?' },
      why: { vi: 'Vòng dây kín, nhưng hai viên đẩy ngược nhau, sức ngang nhau nên không có dòng điện. Lắp pin nhớ xem dấu + và −.', en: 'The loop is complete, but the two cells push against each other equally, so there is no current. Check + and − when you fit cells.' } },
    { id: 'bridge', group: 'gap', name: { vi: 'Dây 2', en: 'Wire 2' }, cells: ['left'], left: 'bridge', right: 'wire', order: ['off', 'lit', 'dim'],
      ask: { vi: 'Dây bị đứt. Con bắc một đoạn dây khác qua chỗ đứt. Đèn thế nào?', en: 'A wire is broken. You put a spare piece of wire across the break. What does the lamp do?' },
      why: { vi: 'Dòng điện đi theo đoạn dây mới, nên vòng dây lại kín.', en: 'Current takes the new piece of wire, so the loop is complete again.' } },
    { id: 'flip', group: 'light', name: { vi: 'Đèn 3', en: 'Lamp 3' }, cells: ['right'], left: 'on', right: 'wire', order: ['dim', 'lit', 'off'],
      ask: { vi: 'Mạch chỉ có một viên pin. Con tháo pin ra rồi lắp lại ngược đầu. Bóng sợi đốt này thế nào?', en: 'There is just one cell. You take it out and fit it back the other way round. What does this filament lamp do?' },
      why: { vi: 'Vòng dây vẫn kín. Dây tóc nóng lên và phát sáng, dù dòng điện đi theo chiều nào.', en: 'The loop is still complete. The filament gets hot and glows whichever way the current goes.' } },
    { id: 'hidden', group: 'gap', name: { vi: 'Dây 3', en: 'Wire 3' }, cells: ['left'], left: 'on', right: 'hidden', order: ['off', 'dim', 'lit'],
      ask: { vi: 'Vỏ nhựa của dây còn liền, nhưng lõi đồng bên trong đã đứt. Đèn thế nào?', en: 'The plastic cover of the wire is whole, but the copper core inside is broken. What does the lamp do?' },
      why: { vi: 'Vỏ nhựa không dẫn điện. Lõi đứt là mạch hở, dù nhìn ngoài dây vẫn lành.', en: 'Plastic does not conduct. A broken core opens the circuit even if the wire looks fine outside.' } }
  ];
  /* Game 2. plus: side of the + pole; clash: two cells with their + poles facing each other. of: the part the question is about */
  var FLOW = [
    { id: 'fan-first', plus: 'left', left: null, right: 'fan', of: 'right', closed: true, order: ['none', 'down', 'up'],
      ask: { vi: 'Công tắc đã đóng. Dòng điện qua quạt đi lối nào?', en: 'The switch is closed. Which way does current pass through the fan?' },
      why: { vi: 'Dòng điện ra ở cực + bên trái, đi vòng lên trên, rồi xuống qua quạt để về cực −.', en: 'Current leaves the + pole on the left, goes up and over the top, then down through the fan to the − pole.' } },
    { id: 'lamp-left', plus: 'left', left: 'lamp', right: null, of: 'left', closed: true, order: ['up', 'none', 'down'],
      ask: { vi: 'Vẫn viên pin ấy, nhưng đèn nằm ở cạnh trái. Dòng điện qua đèn đi lối nào?', en: 'The same cell, but the lamp is on the left side. Which way does current pass through the lamp?' },
      why: { vi: 'Đèn nằm ngay lối ra của cực +. Dòng điện vừa ra khỏi pin là đi lên qua đèn.', en: 'The lamp is right after the + pole. As soon as current leaves the cell, it goes up through the lamp.' } },
    { id: 'open', plus: 'right', left: 'lamp', right: null, of: 'left', closed: false, order: ['none', 'up', 'down'],
      ask: { vi: 'Con nhìn kĩ công tắc. Dòng điện qua đèn đi lối nào?', en: 'Look closely at the switch. Which way does current pass through the lamp?' },
      why: { vi: 'Công tắc đang mở. Mạch hở thì không có dòng điện, nên chưa có chiều nào cả.', en: 'The switch is open. An open circuit has no current, so there is no direction yet.' } },
    { id: 'fan-flip', plus: 'right', left: null, right: 'fan', of: 'right', closed: true, order: ['down', 'none', 'up'],
      ask: { vi: 'Đây là mạch ở câu 1 nhưng pin đã đảo đầu. Dòng điện qua quạt đi lối nào?', en: 'This is the circuit of question 1 with the cell turned round. Which way does current pass through the fan?' },
      why: { vi: 'Giờ cực + ở bên phải nên dòng điện gặp quạt trước. Quạt nhỏ chạy pin sẽ quay ngược lại so với lúc đầu.', en: 'Now the + pole is on the right, so current meets the fan first. A small battery fan now spins the other way.' } },
    { id: 'both', plus: 'right', left: 'lamp', right: 'fan', of: 'left', closed: true, order: ['up', 'none', 'down'],
      ask: { vi: 'Mạch có cả quạt và đèn. Dòng điện qua đèn đi lối nào?', en: 'The circuit has a fan and a lamp. Which way does current pass through the lamp?' },
      why: { vi: 'Từ cực + bên phải, dòng điện lên qua quạt, sang trái, rồi xuống qua đèn.', en: 'From the + pole on the right, current goes up through the fan, across to the left, then down through the lamp.' } },
    { id: 'facing', plus: 'clash', left: null, right: 'lamp', of: 'right', closed: true, order: ['down', 'none', 'up'],
      ask: { vi: 'Hai pin giống nhau, hai cực + quay vào nhau. Dòng điện qua đèn đi lối nào?', en: 'Two identical cells have their + poles facing each other. Which way does current pass through the lamp?' },
      why: { vi: 'Hai pin đẩy ngược chiều, sức ngang nhau, nên không bên nào thắng.', en: 'The two cells push opposite ways with equal strength, so neither side wins.' } }
  ];
  FLOW.forEach(function (c, i) { c.name = { vi: 'Câu ' + (i + 1), en: 'No. ' + (i + 1) }; });
  var ANSWER = {
    lit: { vi: 'Sáng bình thường', en: 'Shines as usual' }, dim: { vi: 'Sáng yếu', en: 'Glows weakly' }, off: { vi: 'Không sáng', en: 'Stays dark' },
    up: { vi: 'Đi lên', en: 'Upwards' }, down: { vi: 'Đi xuống', en: 'Downwards' }, none: { vi: 'Không có dòng điện', en: 'No current' }
  };
  function joins(part) { return part === 'wire' || part === 'on' || part === 'bridge'; }
  function lampLit(c) { return joins(c.left) && joins(c.right) && !(c.cells.length === 2 && c.cells[0] !== c.cells[1]); }
  /** Conventional current: with + on the left it goes up the left side and down the right side. */
  function wayOf(c) { return !c.closed || c.plus === 'clash' ? 'none' : (c.plus === c.of ? 'up' : 'down'); }
  function rightOf(c) { return c.cells ? (lampLit(c) ? 'lit' : 'off') : wayOf(c); }
  /** Game 1: NEED right, and PAIR of them of the task's own kind. Game 2: NEED right. */
  function tasksDone(lampOk, flowOk) {
    var out = {}, ok = LAMP.filter(function (c) { return lampOk[c.id]; });
    ['light', 'gap'].forEach(function (g) { if (ok.length >= NEED && ok.filter(function (c) { return c.group === g; }).length >= PAIR) out[g] = true; });
    if (FLOW.filter(function (c) { return flowOk[c.id]; }).length >= NEED) out.reverse = true;
    return out;
  }

  /* ---------- drawing ---------- */
  function lead(d, color) { return '<path class="lead" d="' + d + '" fill="none" stroke="' + (color || INK) + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function spot(x, y, fill) { return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="' + (fill || INK) + '"/>'; }
  /** A real bulb in its holder; the wires meet the holder at x - 40 and x + 40. */
  function bulb(x, y, lit) {
    var rays = '';
    if (lit) [-180, -145, -35, 0].forEach(function (a) {
      var p = a * Math.PI / 180, c = Math.cos(p), s = Math.sin(p);
      rays += 'M' + (x + 30 * c).toFixed(1) + ',' + (y - 42 + 30 * s).toFixed(1) + 'L' + (x + 43 * c).toFixed(1) + ',' + (y - 42 + 43 * s).toFixed(1);
    });
    return '<circle class="bulb" cx="' + x + '" cy="' + (y - 42) + '" r="22" fill="' + (lit ? '#fde047' : '#f1f5f9') + '" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M' + (x - 6) + ',' + (y - 22) + 'V' + (y - 38) + 'L' + (x - 3) + ',' + (y - 46) + 'L' + x + ',' + (y - 38) + 'L' + (x + 3) + ',' + (y - 46) + 'L' + (x + 6) + ',' + (y - 38) + 'V' + (y - 22) + '" fill="none" stroke="#92400e" stroke-width="2"/>' +
      '<rect x="' + (x - 11) + '" y="' + (y - 22) + '" width="22" height="16" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="' + (x - 40) + '" y="' + (y - 7) + '" width="80" height="15" rx="4" fill="#cbd5e1" stroke="' + INK + '" stroke-width="2"/>' +
      (rays ? '<path class="rays" d="' + rays + '" fill="none" stroke="#d97706" stroke-width="4" stroke-linecap="round"/>' : '');
  }
  /** A real cell lying down: body from x to x + w, a small metal knob at the + end. */
  function battery(x, y, w, plus) {
    var left = plus === 'left';
    return '<rect class="knob" data-plus="' + plus + '" x="' + (left ? x - 7 : x + w) + '" y="' + (y - 7) + '" width="7" height="14" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="' + x + '" y="' + (y - 20) + '" width="' + w + '" height="40" rx="5" fill="#fdba74" stroke="' + INK + '" stroke-width="3"/>' +
      label(left ? x + 17 : x + w - 17, y + 8, '+', '+', RED, 26) + label(left ? x + w - 17 : x + 17, y + 8, '−', '−', '#1e3a8a', 26);
  }
  /** One side of the loop at x, from y = 90 down to y = 200. dir: +1 when the inside of the loop is to the right. */
  function side(x, part, dir) {
    if (part === 'wire') return lead('M' + x + ',90V200');
    if (part === 'on' || part === 'off') {
      return '<rect x="' + (x - 13) + '" y="104" width="26" height="72" rx="5" fill="#e7e5e4" stroke="#a8a29e" stroke-width="2"/>' + lead('M' + x + ',90V118M' + x + ',162V200') +
        '<path class="arm" d="M' + x + ',162L' + (part === 'on' ? x + ',118' : (x + 32 * dir) + ',130') + '" fill="none" stroke="#b45309" stroke-width="6" stroke-linecap="round"/>' + spot(x, 118) + spot(x, 162);
    }
    if (part === 'hidden') {
      var m = x + 62 * dir;
      return lead('M' + x + ',90V128M' + x + ',152V200') + '<path class="cover" d="M' + x + ',126V154" fill="none" stroke="' + INK + '" stroke-width="5"/>' +
        '<circle cx="' + x + '" cy="140" r="10" fill="none" stroke="#0369a1" stroke-width="2.5"/><path d="M' + (x + 10 * dir) + ',140H' + (m + 34 * dir) + '" fill="none" stroke="#0369a1" stroke-width="2.5"/>' +
        '<circle cx="' + m + '" cy="140" r="34" fill="#fff" stroke="#0369a1" stroke-width="2.5"/>' +
        '<rect x="' + (m - 14) + '" y="112" width="28" height="56" fill="#94a3b8" stroke="' + INK + '" stroke-width="2"/>' +
        '<path class="core" d="M' + m + ',114V131M' + m + ',149V166" fill="none" stroke="#f97316" stroke-width="9"/>';
    }
    var cut = lead('M' + x + ',90V122M' + x + ',158V200') + '<path class="core" d="M' + x + ',122V128M' + x + ',158V152" fill="none" stroke="#f97316" stroke-width="4" stroke-linecap="round"/>';
    return part === 'cut' ? cut : cut + lead('M' + x + ',106H' + (x + 40 * dir) + 'V174H' + x, '#0f766e') + spot(x, 106, '#0f766e') + spot(x, 174, '#0f766e');
  }
  function bench(c, seen) {
    var two = c.cells.length === 2, a = two ? 106 : 150, b = two ? 294 : 250, out;
    out = lead('M160,90H50') + lead('M240,90H350') + lead('M50,200H' + (a - 2)) + lead('M350,200H' + (b + 2)) + side(50, c.left, 1) + side(350, c.right, -1) + bulb(200, 90, seen && lampLit(c));
    out += two ? battery(106, 200, 87, c.cells[0]) + battery(207, 200, 87, c.cells[1]) : battery(150, 200, 100, c.cells[0]);
    if (seen && two && c.cells[0] !== c.cells[1]) out += S.arrow(118, 162, 178, 162, ORANGE, 4) + S.arrow(282, 162, 222, 162, ORANGE, 4);
    if (seen) [[50, c.left, 1], [350, c.right, -1]].forEach(function (p) {
      if (joins(p[1])) return;
      out += p[1] === 'hidden' ? label(p[0] + 146 * p[2], 148, 'Chỗ hở', 'Gap', RED) :
        '<circle class="ring" cx="' + p[0] + '" cy="140" r="24" fill="none" stroke="' + RED + '" stroke-width="3" stroke-dasharray="6 4"/>' + label(p[0] + (p[1] === 'off' ? 90 : 74) * p[2], 148, 'Chỗ hở', 'Gap', RED);
    });
    return S.card(out, HEIGHT);
  }
  function symbolFan(x, y, on) {
    var out = '<circle class="fan" cx="' + x + '" cy="' + y + '" r="18" fill="#fff" stroke="' + INK + '" stroke-width="3"/>';
    [-90, 30, 150].forEach(function (a) {
      function at(r, deg) { var t = deg * Math.PI / 180; return (x + r * Math.cos(t)).toFixed(1) + ',' + (y + r * Math.sin(t)).toFixed(1); }
      out += '<path d="M' + x + ',' + y + 'Q' + at(14, a - 50) + ' ' + at(14, a) + 'Q' + at(8, a + 40) + ' ' + x + ',' + y + 'Z" fill="' + (on ? '#38bdf8' : '#cbd5e1') + '" stroke="' + INK + '" stroke-width="1.5"/>';
    });
    return out;
  }
  function flow(c, seen, extra) {
    var clash = c.plus === 'clash', a = clash ? 151 : 191, b = clash ? 249 : 209, on = seen && c.closed && !clash, out;
    function edge(x, part) { return part ? 'V112M' + x + ',148V200' : 'V200'; }
    out = wire('M181,60H60' + edge(60, c.left) + 'H' + a) + wire('M219,60H340' + edge(340, c.right) + 'H' + b) + symbolSwitch(200, 60, c.closed);
    [[60, c.left], [340, c.right]].forEach(function (p) { if (p[1]) out += p[1] === 'fan' ? symbolFan(p[0], 130, on) : symbolLamp(p[0], 130, on); });
    if (clash) out += wire('M169,200H231') + symbolCell(160, 200, true) + symbolCell(240, 200, false) + label(132, 180, '−', '−', BLUE, 26) + label(186, 180, '+', '+', RED, 26) + label(214, 180, '+', '+', RED, 26) + label(268, 180, '−', '−', BLUE, 26);
    else out += symbolCell(200, 200, c.plus === 'right') + label(170, 180, c.plus === 'left' ? '+' : '−', c.plus === 'left' ? '+' : '−', c.plus === 'left' ? RED : BLUE, 26) + label(230, 180, c.plus === 'left' ? '−' : '+', c.plus === 'left' ? '−' : '+', c.plus === 'left' ? BLUE : RED, 26);
    if (on) [[94, 156, 94, 104], [172, 82, 228, 82], [306, 104, 306, 156], [230, 226, 170, 226]].forEach(function (p) { out += c.plus === 'right' ? S.arrow(p[2], p[3], p[0], p[1], BLUE, 4) : S.arrow(p[0], p[1], p[2], p[3], BLUE, 4); });
    if (seen && clash) out += S.arrow(136, 226, 186, 226, ORANGE, 4) + S.arrow(264, 226, 214, 226, ORANGE, 4);
    if (seen && !c.closed) out += label(200, 98, 'Chỗ hở', 'Gap', RED);
    return S.card(out + (extra || ''), HEIGHT);
  }
  function picture(c, seen) { return c.cells ? bench(c, seen) : flow(c, seen); }
  var PART = {
    wire: { vi: 'dây liền', en: 'an unbroken wire' }, on: { vi: 'công tắc đóng', en: 'a closed switch' }, off: { vi: 'công tắc mở', en: 'an open switch' }, cut: { vi: 'dây bị đứt', en: 'a broken wire' },
    bridge: { vi: 'chỗ dây đứt có đoạn dây khác bắc qua', en: 'a broken wire with a spare wire across the break' }, hidden: { vi: 'dây liền vỏ nhưng đứt lõi', en: 'a wire with a whole cover and a broken core' }
  };
  var SIDE = { left: { vi: 'trái', en: 'left' }, right: { vi: 'phải', en: 'right' } }, DEV = { lamp: { vi: 'đèn', en: 'lamp' }, fan: { vi: 'quạt', en: 'fan' } };
  function altText(c, seen) {
    if (c.cells) {
      var cell = c.cells.length === 2 ? { vi: 'Hai viên pin quay hai đầu + vào nhau', en: 'Two cells with their + ends facing each other' } : { vi: 'Một viên pin có đầu + ở bên ' + SIDE[c.cells[0]].vi, en: 'One cell with its + end on the ' + SIDE[c.cells[0]].en };
      var end = !seen ? { vi: '.', en: '.' } : lampLit(c) ? { vi: '. Đèn sáng.', en: '. The lamp is lit.' } : { vi: '. Đèn tắt.', en: '. The lamp is off.' };
      return { vi: cell.vi + ', nối với bóng đèn. Cạnh trái có ' + PART[c.left].vi + ', cạnh phải có ' + PART[c.right].vi + end.vi, en: cell.en + ', joined to a lamp. The left side has ' + PART[c.left].en + ', the right side has ' + PART[c.right].en + end.en };
    }
    var src = c.plus === 'clash' ? { vi: 'hai pin quay cực + vào nhau', en: 'two cells with their + poles facing each other' } : { vi: 'pin có cực + ở bên ' + SIDE[c.plus].vi, en: 'a cell with its + pole on the ' + SIDE[c.plus].en };
    var dev = ['left', 'right'].filter(function (s) { return c[s]; }), w = wayOf(c);
    var res = !seen ? { vi: '', en: '' } : w === 'none' ? { vi: ' Không có dòng điện.', en: ' There is no current.' } : { vi: ' Mũi tên qua ' + DEV[c[c.of]].vi + (w === 'up' ? ' chỉ lên.' : ' chỉ xuống.'), en: ' The arrow at the ' + DEV[c[c.of]].en + ' points ' + w + '.' };
    return { vi: 'Sơ đồ mạch: ' + src.vi + ', công tắc ' + (c.closed ? 'đóng' : 'mở') + ', ' + dev.map(function (s) { return DEV[c[s]].vi + ' ở cạnh ' + SIDE[s].vi; }).join(', ') + '.' + res.vi,
      en: 'Circuit diagram: ' + src.en + ', ' + (c.closed ? 'a closed' : 'an open') + ' switch, ' + dev.map(function (s) { return 'a ' + DEV[c[s]].en + ' on the ' + SIDE[s].en; }).join(', ') + '.' + res.en };
  }

  var WAIT = { vi: 'Câu này đang để sau. Con đoán đúng một câu mới đã.', en: 'This question is waiting. Get a new one right first.' };
  var GAMES = [
    { list: LAMP, name: { vi: 'Trò 1: Đèn có sáng?', en: 'Game 1: Will it light?' }, start: { vi: 'Con lần theo dây từ đầu pin này sang đầu pin kia rồi đoán.', en: 'Trace the wire from one end of the cell to the other, then guess.' } },
    { list: FLOW, name: { vi: 'Trò 2: Đi lối nào?', en: 'Game 2: Which way?' }, start: { vi: 'Người ta quy ước dòng điện ra khỏi pin ở cực +, đi hết vòng dây rồi về cực −.', en: 'By agreement, current leaves the cell at the + pole, goes round the loop and returns to the − pole.' } }
  ];

  function circuitLab(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-circuits-w', '.p8ci .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ci .wk-seg{flex-wrap:wrap}.p8ci .wk-seg button{min-height:46px;min-width:48px}.p8ci .wk-group{margin-top:.6rem}');
    var wrap = h('div.p8ci'), redraw = [], reported = {}, g = 0, was = '';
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
    var pic = S.create(400, HEIGHT, { alt: altText(LAMP[0], false) });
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
      if (s.seen) s.pick = c.order.indexOf(rightOf(c));
    });
    var picks = seg('pick', { vi: 'Con đoán', en: 'Your guess' }, 3, function (i) {
      return { pressed: me().pick === i, label: ANSWER[now().order[i]] };
    }, function (i) {
      var s = me(), c = now(), right = c.order[i] === rightOf(c), res, f = full(c), tail, done;
      if (s.b.lock[c.id]) { s.note = WAIT; return; }
      if (s.b.ok[c.id]) { s.note = { vi: 'Câu này con đã đoán đúng. Con chọn câu khác nhé.', en: 'You already have this one. Pick another.' }; return; }
      res = s.b.guess(c.id, right); s.pick = i; s.seen = true;
      tail = right ? (res.freed ? { vi: ' Câu sai lúc trước đã mở lại.', en: ' The question you missed is open again.' } : { vi: '', en: '' })
        : res.reopened ? { vi: ' Con được thử lại các câu còn lại.', en: ' You can try the remaining questions again.' } : { vi: ' Con đoán đúng một câu mới rồi quay lại câu này.', en: ' Get a new question right, then come back to this one.' };
      s.note = { vi: (right ? 'Đúng. ' : 'Chưa đúng. ') + f.vi + tail.vi, en: (right ? 'Right. ' : 'Not yet. ') + f.en + tail.en };
      done = tasksDone(st[0].b.ok, st[1].b.ok);
      Object.keys(done).forEach(function (id) { if (!reported[id]) { reported[id] = true; ctx.done(id); } });
    });
    [games, cases, ask, pic, picks, msg].forEach(function (x) { wrap.appendChild(x); });
    host.appendChild(wrap);

    redraw.push(function () {
      var c = now(), s = me(), n = s.b.count(), start = GAMES[g].start;
      pic.innerHTML = picture(c, s.seen).replace(/^<svg[^>]*>|<\/svg>$/g, '');
      pic.setAttribute('aria-label', KL.i18n.plain(altText(c, s.seen)));
      if (was !== g + c.id) { clear(ask).appendChild(bi(c.ask)); was = g + c.id; }
      clear(msg).appendChild(bi(s.note || { vi: start.vi + ' Đã đúng ' + n + ' câu.', en: start.en + ' Right so far: ' + n + '.' }));
    });
    function render() { redraw.forEach(function (f) { f(); }); }
    render();
    return { destroy: function () {} };
  }
  circuitLab.model = {
    state: state, schematic: schematic, symbolCell: symbolCell, symbolSwitch: symbolSwitch, symbolLamp: symbolLamp,
    LAMP: LAMP, FLOW: FLOW, NEED: NEED, PAIR: PAIR, marks: marks, lampLit: lampLit, wayOf: wayOf, rightOf: rightOf, tasksDone: tasksDone,
    bench: bench, flow: flow, picture: picture, altText: altText, bulb: bulb, battery: battery, side: side
  };
  KL.registerWidget('p8-circuits/circuit-lab', circuitLab);
})(typeof window !== 'undefined' ? window : globalThis);

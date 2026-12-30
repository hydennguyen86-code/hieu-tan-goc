/* Widget for p8-stair-switch: (1) flip a switch in a battery stair-switch model and predict what
 * happens to the lamp, (2) read a clue from a model circuit and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (V|mV|kV|A|mA|lần|giây|phút)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (V|mV|kV|A|mA|times|min|s)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  /* ---------- pure SVG string drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', WIRE = '#475569', WIRE_OFF = '#94a3b8',
    LIVE = '#2563eb', RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c',
    BLUE = '#1d4ed8', YELLOW = '#fde047', AMBER = '#f59e0b', GREY = '#cbd5e1',
    SOFT = '#e2e8f0', SW_BG = '#ffffff', SW_ALT = '#fce7f3', BRASS = '#d97706';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function poly(points, fill, stroke, sw, extra) {
    return '<polygon points="' + points + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linejoin="round"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke, extra) {
    var sw = extra && extra.indexOf('stroke-width=') >= 0 ? '' : ' stroke-width="1.8"';
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '"' + sw : '') + (extra || '') + '/>';
  }

  /** Battery cell symbol centred at (cx, cy) along a horizontal wire. Long red line = +, short thick = −. */
  function battery(cx, cy, lit) {
    var col = lit ? LIVE : WIRE;
    var s = rect(cx - 18, cy - 16, 36, 32, '#f8fafc', null, 0, 4);
    s += path('M' + r1(cx - 18) + ',' + r1(cy) + ' H' + r1(cx - 5), col, lit ? 4 : 2.8);
    s += path('M' + r1(cx + 5) + ',' + r1(cy) + ' H' + r1(cx + 18), col, lit ? 4 : 2.8);
    s += path('M' + r1(cx - 5) + ',' + r1(cy - 14) + ' V' + r1(cy + 14), RED, 3, ' stroke-linecap="round"');
    s += path('M' + r1(cx + 5) + ',' + r1(cy - 8) + ' V' + r1(cy + 8), INK, 5.5, ' stroke-linecap="round"');
    /* Small vector + and − signs (strokes, not text) */
    s += path('M' + r1(cx - 15) + ',' + r1(cy - 10) + ' H' + r1(cx - 9) + ' M' + r1(cx - 12) + ',' + r1(cy - 13) + ' V' + r1(cy - 7), RED, 1.8);
    s += path('M' + r1(cx + 10) + ',' + r1(cy - 10) + ' H' + r1(cx + 16), INK, 1.8);
    return s;
  }

  /** Small filament bulb symbol centred at (cx, cy) with radius r. */
  function bulb(cx, cy, r, lit, extra) {
    var s = '';
    if (lit) {
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        var x1 = cx + (r + 3) * Math.cos(a), y1 = cy + (r + 3) * Math.sin(a);
        var x2 = cx + (r + 8.5) * Math.cos(a), y2 = cy + (r + 8.5) * Math.sin(a);
        s += path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), AMBER, 2.6, ' stroke-linecap="round"');
      }
    }
    var fill = lit ? YELLOW : SOFT;
    var stroke = lit ? AMBER : WIRE;
    s += dot(cx, cy, r, fill, stroke, ' stroke-width="2.5" class="lamp" data-lit="' + (lit ? '1' : '0') + '"' + (extra || ''));
    var d = r * 0.56;
    s += path('M' + r1(cx - d) + ',' + r1(cy - d) + ' L' + r1(cx + d) + ',' + r1(cy + d) +
      ' M' + r1(cx + d) + ',' + r1(cy - d) + ' L' + r1(cx - d) + ',' + r1(cy + d), lit ? '#b45309' : '#64748b', 2.2, ' stroke-linecap="round"');
    return s;
  }

  /** Simple 2-terminal switch along a horizontal wire from x1 to x2 at y. */
  function simpleSwitch(x1, x2, y, closed, live) {
    var s = rect(x1 - 2, y - 16, x2 - x1 + 4, 24, '#f8fafc', null, 0, 2);
    var col = closed && live ? LIVE : INK;
    var yEnd = closed ? y : y - 15;
    s += path('M' + r1(x1) + ',' + r1(y) + ' L' + r1(x2) + ',' + r1(yEnd), col, closed && live ? 4.5 : 3.5, ' stroke-linecap="round"');
    s += dot(x1, y, 4, '#ffffff', INK) + dot(x2, y, 4, '#ffffff', INK);
    return s;
  }

  /** Battery stair-switch circuit with two 3-terminal switches and two parallel (or crossed) wires.
   *  opts: { down: 1|2, up: 1|2, topY, midY, leftX, rightX, crossed, breakWire: 0|1|2,
   *          paintCover, flipArrow: 'down'|'up'|'both'|null, showLabels: bool, hideUp: bool,
   *          litOverride: bool|null } */
  function stairCircuit(opts) {
    opts = opts || {};
    var down = opts.down || 1, up = opts.up || 1;
    var crossed = !!opts.crossed;
    var breakWire = opts.breakWire || 0;
    var topY = opts.topY != null ? opts.topY : 46;
    var midY = opts.midY != null ? opts.midY : 130;
    var dy = opts.dy != null ? opts.dy : 26;
    var y1 = midY - dy, y2 = midY + dy;
    var lx = opts.leftX != null ? opts.leftX : 32;
    var rx = opts.rightX != null ? opts.rightX : 328;
    var cdx = lx + 24, tdx = cdx + 48;
    var cux = rx - 24, tux = cux - 48;
    var midX = (tdx + tux) / 2;

    /* Determine which traveler wire (1 or 2, named by downstairs end) completes the loop */
    var activeWire = 0;
    if (!crossed) {
      if (down === 1 && up === 1 && breakWire !== 1) activeWire = 1;
      if (down === 2 && up === 2 && breakWire !== 2) activeWire = 2;
    } else {
      if (down === 1 && up === 2 && breakWire !== 1) activeWire = 1;
      if (down === 2 && up === 1 && breakWire !== 2) activeWire = 2;
    }
    var lit = opts.litOverride != null ? !!opts.litOverride : activeWire > 0;
    var mainCol = lit ? LIVE : WIRE;
    var mainW = lit ? 4.5 : 2.8;
    var swFill = opts.paintCover ? SW_ALT : SW_BG;
    var swStroke = opts.paintCover ? '#db2777' : '#94a3b8';

    var s = '<g class="stair-ckt" data-down="' + down + '" data-up="' + up + '" data-lit="' + (lit ? '1' : '0') + '">';

    /* Switch housings */
    s += rect(cdx - 12, y1 - 12, (tdx - cdx) + 24, (y2 - y1) + 24, swFill, swStroke, 2, 8, ' class="sw-box" data-side="down"');
    if (!opts.hideUp) {
      s += rect(tux - 12, y1 - 12, (cux - tux) + 24, (y2 - y1) + 24, swFill, swStroke, 2, 8, ' class="sw-box" data-side="up"');
    }

    /* Outer loop: left vertical + top horizontal + right vertical */
    var batX = lx + (rx - lx) * 0.30;
    var lampX = lx + (rx - lx) * 0.72;
    s += path('M' + r1(cdx) + ',' + r1(midY) + ' H' + r1(lx) + ' V' + r1(topY) + ' H' + r1(rx) + ' V' + r1(midY) + ' H' + r1(cux),
      mainCol, mainW, ' stroke-linejoin="round" stroke-linecap="round"');

    /* Traveler wires 1 and 2 */
    var w1Col = activeWire === 1 ? LIVE : WIRE_OFF;
    var w1W = activeWire === 1 ? 4.5 : 2.6;
    var w2Col = activeWire === 2 ? LIVE : WIRE_OFF;
    var w2W = activeWire === 2 ? 4.5 : 2.6;

    if (!crossed) {
      if (breakWire === 1) {
        s += path('M' + r1(tdx) + ',' + r1(y1) + ' H' + r1(midX - 12), RED, 2.8);
        s += path('M' + r1(midX + 12) + ',' + r1(y1) + ' H' + r1(tux), RED, 2.8);
        s += path('M' + r1(midX - 12) + ',' + r1(y1 - 6) + ' V' + r1(y1 + 6) + ' M' + r1(midX + 12) + ',' + r1(y1 - 6) + ' V' + r1(y1 + 6), RED, 2.6);
      } else {
        s += path('M' + r1(tdx) + ',' + r1(y1) + ' H' + r1(tux), w1Col, w1W, ' class="wire1"');
      }
      if (breakWire === 2) {
        s += path('M' + r1(tdx) + ',' + r1(y2) + ' H' + r1(midX - 12), RED, 2.8);
        s += path('M' + r1(midX + 12) + ',' + r1(y2) + ' H' + r1(tux), RED, 2.8);
        s += path('M' + r1(midX - 12) + ',' + r1(y2 - 6) + ' V' + r1(y2 + 6) + ' M' + r1(midX + 12) + ',' + r1(y2 - 6) + ' V' + r1(y2 + 6), RED, 2.6);
      } else {
        s += path('M' + r1(tdx) + ',' + r1(y2) + ' H' + r1(tux), w2Col, w2W, ' class="wire2"');
      }
    } else {
      /* Crossed insulated wires: wire 1 (down 1 -> up 2), wire 2 (down 2 -> up 1) with clean bridge */
      var xL = midX - 24, xR = midX + 24;
      s += path('M' + r1(tdx) + ',' + r1(y1) + ' H' + r1(xL) + ' L' + r1(xR) + ',' + r1(y2) + ' H' + r1(tux),
        w1Col, w1W, ' stroke-linejoin="round" class="wire1"');
      s += path('M' + r1(tdx) + ',' + r1(y2) + ' H' + r1(xL) + ' L' + r1(midX - 5) + ',' + r1(midY + 5),
        w2Col, w2W, ' stroke-linejoin="round"');
      s += path('M' + r1(midX + 5) + ',' + r1(midY - 5) + ' L' + r1(xR) + ',' + r1(y1) + ' H' + r1(tux),
        w2Col, w2W, ' stroke-linejoin="round" class="wire2"');
      s += path('M' + r1(midX - 5) + ',' + r1(midY + 5) + ' A7,7 0 0 1 ' + r1(midX + 5) + ',' + r1(midY - 5),
        w2Col, w2W);
    }

    /* Downstairs switch lever and terminals */
    var dyEnd = down === 1 ? y1 : y2;
    s += path('M' + r1(cdx) + ',' + r1(midY) + ' L' + r1(tdx) + ',' + r1(dyEnd),
      lit ? LIVE : INK, lit ? 5 : 4, ' stroke-linecap="round" class="lever-down" data-pin="' + down + '"');
    s += dot(cdx, midY, 4.5, INK, '#ffffff');
    s += dot(tdx, y1, 4.2, down === 1 ? (lit ? LIVE : INK) : '#ffffff', INK);
    s += dot(tdx, y2, 4.2, down === 2 ? (lit ? LIVE : INK) : '#ffffff', INK);

    /* Upstairs switch lever and terminals (or hidden box for p2) */
    if (opts.hideUp) {
      s += rect(tux - 14, y1 - 14, (cux - tux) + 28, (y2 - y1) + 28, SOFT, '#64748b', 2, 8, ' stroke-dasharray="5 4"');
    } else {
      var uyEnd = up === 1 ? y1 : y2;
      s += path('M' + r1(cux) + ',' + r1(midY) + ' L' + r1(tux) + ',' + r1(uyEnd),
        lit ? LIVE : INK, lit ? 5 : 4, ' stroke-linecap="round" class="lever-up" data-pin="' + up + '"');
      s += dot(cux, midY, 4.5, INK, '#ffffff');
      s += dot(tux, y1, 4.2, up === 1 ? (lit ? LIVE : INK) : '#ffffff', INK);
      s += dot(tux, y2, 4.2, up === 2 ? (lit ? LIVE : INK) : '#ffffff', INK);
    }

    /* Battery and lamp on the top branch */
    s += battery(batX, topY, lit);
    s += bulb(lampX, topY, 14, lit);

    /* Optional wire labels 1 and 2 (placed safely clear of wires) */
    if (opts.showLabels !== false && !crossed) {
      s += KL.svg.t(midX, y1 - 11, '1', '1', { size: 22, weight: 800, fill: activeWire === 1 ? LIVE : INK });
      s += KL.svg.t(midX, y2 - 11, '2', '2', { size: 22, weight: 800, fill: activeWire === 2 ? LIVE : INK });
    }

    /* Optional orange action arrows pointing to switches to be flipped */
    if (opts.flipArrow === 'down' || opts.flipArrow === 'both') {
      s += KL.svg.arrow(cdx + 24, y2 + 30, cdx + 24, y2 + 12, ORANGE, 4.5);
    }
    if (opts.flipArrow === 'up' || opts.flipArrow === 'both') {
      s += KL.svg.arrow(cux - 24, y2 + 30, cux - 24, y2 + 12, ORANGE, 4.5);
    }
    s += '</g>';
    return s;
  }

  /* ---------- Game 1: After flipping, what happens to the lamp? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var FLIP_OPTS = [
    q('Đang tắt thành sáng', 'Off becomes on'),
    q('Không đổi', 'Stays the same'),
    q('Đang sáng thành tắt', 'On becomes off')
  ];
  var FLIP = [
    {
      id: 's1', game: 'flip', down0: 1, up0: 2, down1: 2, up1: 2, flip: 'down', answer: 0, opts: FLIP_OPTS,
      tag: q('khác dây: gạt cái dưới', 'different: flip downstairs'),
      ask: q('Mô hình pin lúc đầu khác dây (dưới ở dây 1, trên ở dây 2), đèn đang tắt. Gạt công tắc dưới một lần thì đèn ra sao?',
        'In this battery model the switches sit on different wires (down on 1, up on 2), so the lamp is off. Flip downstairs once: what happens?'),
      why: q('Công tắc dưới chuyển sang dây 2 gặp công tắc trên, khép kín vòng dây nên bóng đèn bật sáng.',
        'The downstairs lever shifts to wire 2 to meet the upstairs switch, closing the loop so the lamp turns on.')
    },
    {
      id: 's2', game: 'flip', down0: 1, up0: 1, down1: 1, up1: 2, flip: 'up', answer: 2, opts: FLIP_OPTS,
      tag: q('cùng dây 1: gạt cái trên', 'both on 1: flip upstairs'),
      ask: q('Lúc đầu hai công tắc cùng chạm dây 1, đèn đang sáng. Ta gạt riêng công tắc trên lầu một lần thì đèn thế nào?',
        'At first both switches touch wire 1, so the lamp is lit. Flip only the upstairs switch once: what happens?'),
      why: q('Hai cần gạt chuyển từ chung một lối sang lệch lối nên dòng điện ngừng lại và bóng đèn tắt.',
        'The levers shift from sharing one path to sitting on separate paths, stopping current so the lamp goes out.')
    },
    {
      id: 's3', game: 'flip', down0: 2, up0: 2, down1: 1, up1: 2, flip: 'down', answer: 2, opts: FLIP_OPTS,
      tag: q('cùng dây 2: gạt cái dưới', 'both on 2: flip downstairs'),
      ask: q('Lúc đầu hai công tắc đang cùng ở dây 2, đèn sáng. Ta gạt riêng công tắc dưới nhà một lần thì đèn ra sao?',
        'At first both switches sit on wire 2, so the lamp is lit. Flip only the downstairs switch once: what happens?'),
      why: q('Công tắc dưới đổi sang dây 1 trong khi công tắc trên còn ở dây 2 nên vòng dây bị ngắt, đèn tắt.',
        'Downstairs shifts to wire 1 while upstairs stays on wire 2, breaking the loop so the lamp goes off.')
    },
    {
      id: 's4', game: 'flip', down0: 1, up0: 1, down1: 2, up1: 2, flip: 'both', answer: 1, opts: FLIP_OPTS,
      tag: q('cùng dây 1: gạt cả hai', 'both on 1: flip both once'),
      ask: q('Lúc đầu hai công tắc cùng ở dây 1, đèn sáng. Gạt cả hai công tắc, mỗi cái một lần. Lúc xong xuôi, đèn so với ban đầu thế nào?',
        'At first both switches sit on wire 1, so the lamp is lit. Flip both switches once each. Compared with the start, how is the lamp now?'),
      why: q('Cả hai cùng chuyển sang dây 2 nên cuối cùng vẫn cùng một dây, mạch vẫn kín và đèn vẫn sáng như lúc đầu.',
        'Both shift over to wire 2, so they end up sharing one wire again; the loop stays closed and the lamp stays lit.')
    },
    {
      id: 's5', game: 'flip', down0: 1, up0: 2, down1: 1, up1: 2, flip: 'paint', answer: 1, opts: FLIP_OPTS,
      tag: q('khác dây: sơn đổi màu vỏ', 'different: paint the cover'),
      ask: q('Lúc đầu hai công tắc đang khác dây, đèn tắt. Ta không gạt mà chỉ sơn vỏ nhựa bên ngoài hai công tắc sang màu hồng. Đèn thế nào?',
        'At first the switches sit on different wires, so the lamp is off. Without flipping, you paint both plastic covers pink. What happens?'),
      why: q('Sơn vỏ nhựa ngoài không làm dịch chuyển cần gạt bên trong, nên mạch vẫn hở và đèn vẫn tắt như cũ.',
        'Painting the outer plastic covers does not move the levers inside, so the loop stays open and the lamp stays off.')
    },
    {
      id: 's6', game: 'flip', down0: 2, up0: 1, down1: 2, up1: 2, flip: 'up', answer: 0, opts: FLIP_OPTS,
      tag: q('khác dây: gạt cái trên', 'different: flip upstairs'),
      ask: q('Lúc đầu công tắc dưới ở dây 2, công tắc trên ở dây 1 nên đèn tắt. Ta gạt công tắc trên lầu một lần thì đèn thế nào?',
        'At first downstairs sits on wire 2 and upstairs sits on wire 1, so the lamp is off. Flip the upstairs switch once: what happens?'),
      why: q('Công tắc trên chuyển sang dây 2 cùng với công tắc dưới, nối kín đường dẫn dòng điện nên bóng đèn sáng.',
        'Upstairs moves to wire 2 to match downstairs, closing the current path so the lamp turns on.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'crossedUp', answer: 2,
      tag: q('hai lần cùng gạt lên', 'both levers up twice'),
      resTag: q('C. cần gạt chưa cho biết', 'C. lever alone tells little'),
      ask: q('Cùng một mô hình đèn cầu thang dùng pin: hai lần thử đều để cả hai cần gạt chỉ lên, lần đầu đèn sáng, lần sau đổi hai dây bắt chéo thì đèn tắt. Dấu này nói gì?',
        'In a battery stair model, both levers point up twice: first the lamp lights, then after swapping the two wires crossed it stays off. What does this tell?'),
      opts: [
        q('A. Cần gạt chỉ lên luôn bắt buộc bóng đèn phải bật sáng', 'A. Pointing levers upward always forces the lamp to turn on'),
        q('B. Dây bắt chéo làm viên pin cạn sạch điện ngay lập tức', 'B. Crossing the wires drains the battery completely at once'),
        q('C. Hướng gạt lên hay xuống tự nó không cho biết đèn sáng hay tắt', 'C. Lever direction up or down alone does not tell if the lamp is lit')
      ],
      why: q('Cần gạt cùng chỉ lên có thể kín mạch hay hở mạch tuỳ cách nối hai dây, nên hướng gạt tự nó không cho biết đèn sáng hay tắt.',
        'Levers both pointing up can close or open the loop depending on the wiring, so lever direction alone cannot tell if the lamp is lit.')
    },
    {
      id: 'd2', game: 'clue', kind: 'threePins', answer: 0,
      tag: q('mặt sau có ba chân nối', 'three terminals at back'),
      resTag: q('A. công tắc đổi đường', 'A. two-way switch type'),
      ask: q('Quan sát mặt sau chiếc công tắc của mô hình chạy pin, con đếm thấy có ba chân nối dây bằng đồng. Dấu này nói gì?',
        'Looking at the back of a switch in a battery model kit, you count three brass wire terminals. What does this tell?'),
      opts: [
        q('A. Đây là loại công tắc đổi đường, chuyển mạch giữa hai ngõ ra', 'A. This is a changeover switch that routes between two outputs'),
        q('B. Công tắc này bị thừa một chân lỗi và không lắp vào mạch được', 'B. This switch has one extra faulty terminal and cannot be used'),
        q('C. Phải lắp đồng thời ba viên pin riêng vào cả ba chân mới chạy', 'C. You must hook three separate batteries to all three terminals')
      ],
      why: q('Ba chân nối gồm một chân chung và hai chân ra, đúng cấu tạo của công tắc ba cực dùng để đổi đường trong mạch cầu thang.',
        'Three terminals mean one common terminal and two outputs—just the layout of a changeover switch for a stair circuit.')
    },
    {
      id: 'd3', game: 'clue', kind: 'seriesOnly', answer: 0,
      tag: q('phải đóng trên mới bật', 'needs top switch closed'),
      resTag: q('A. hai công tắc nối tiếp', 'A. two ordinary in series'),
      ask: q('Ở một mô hình dùng pin có hai công tắc, công tắc dưới chỉ bật tắt được đèn khi công tắc trên đang đóng. Dấu này nói gì?',
        'In a battery model with two switches, the downstairs switch can control the lamp only while the upstairs one is closed. What does this tell?'),
      opts: [
        q('A. Hai công tắc loại hai cực đang mắc nối tiếp trên cùng vòng', 'A. Two simple switches are wired in series on one single loop'),
        q('B. Hai công tắc đang mắc song song thành hai nhánh hoàn toàn riêng', 'B. Two switches are wired in parallel on two separate branches'),
        q('C. Bóng đèn trong mô hình đã cháy đứt dây tóc nên không sáng đều', 'C. The lamp filament has burned out so it cannot shine steadily')
      ],
      why: q('Khi hai công tắc hai cực mắc nối tiếp, cả hai phải cùng đóng thì vòng dây mới liền mạch.',
        'When two simple switches are in series, both must be closed together for the single loop to stay complete.')
    },
    {
      id: 'd4', game: 'clue', kind: 'parallelOff', answer: 1,
      tag: q('mở cả hai đèn mới tắt', 'open both to turn off'),
      resTag: q('B. hai cái mắc song song', 'B. two wired in parallel'),
      ask: q('Ở một mô hình pin khác, mở riêng công tắc trên hay mở riêng công tắc dưới đèn vẫn sáng; phải mở cả hai đèn mới tắt. Dấu này nói gì?',
        'In another battery model, opening either switch alone leaves the lamp lit; you must open both to turn it off. What does this tell?'),
      opts: [
        q('A. Hai công tắc thường đang nối tiếp nhau trên cùng một sợi dây', 'A. Two ordinary switches are wired in series on one wire'),
        q('B. Hai công tắc thường đang mắc song song thành hai nhánh rẽ', 'B. Two ordinary switches are wired in parallel on two branches'),
        q('C. Viên pin quá mạnh nên một công tắc mở không chặn nổi dòng điện', 'C. The battery is too strong for one open switch to stop current')
      ],
      why: q('Hai công tắc mắc song song tạo hai nhánh riêng: đóng nhánh nào cũng có đường kín, nên muốn tắt phải mở cả hai.',
        'Two switches in parallel create two separate paths: closing either completes the loop, so both must open to turn the lamp off.')
    },
    {
      id: 'd5', game: 'clue', kind: 'badBulb', answer: 1,
      tag: q('thay bóng mới thì sáng', 'new bulb makes it light'),
      resTag: q('B. bóng đèn cũ đã hỏng', 'B. the old bulb failed'),
      ask: q('Trong mô hình cầu thang dùng pin, gạt công tắc nào đèn cũng không sáng. Không động vào dây, chỉ thay bóng đèn mới thì đèn bật tắt ngon lành. Dấu này nói gì?',
        'In a battery stair model, neither switch lights the lamp. Without touching any wire, fitting a new bulb makes it toggle normally. What does this tell?'),
      opts: [
        q('A. Cả hai sợi dây nối giữa hai công tắc đều đã bị đứt từ trước', 'A. Both connecting wires between the two switches had broken earlier'),
        q('B. Bóng đèn cũ đã hỏng, còn pin, dây và hai công tắc vẫn bình thường', 'B. The old bulb was faulty while the cell, wires and switches were fine'),
        q('C. Hai công tắc cầu thang vừa tự đổi chỗ dây nối cho nhau bên trong', 'C. The two stair switches had swapped their internal wires by themselves')
      ],
      why: q('Chỉ đổi bóng đèn mà mạch hoạt động lại bình thường chứng tỏ pin, dây nối và hai công tắc đều tốt; lỗi nằm ở bóng cũ.',
        'Changing only the bulb restored normal toggling, showing that the cell, wires and switches were fine and the old bulb was broken.')
    },
    {
      id: 'd6', game: 'clue', kind: 'oneOfFour', answer: 2,
      tag: q('chỉ sáng một cách gạt', 'lights in just one state'),
      resTag: q('C. một dây nối bị đứt', 'C. one wire is broken'),
      ask: q('Thử đủ bốn cách gạt hai công tắc của mô hình cầu thang dùng pin, con thấy đèn chỉ sáng ở đúng một cách gạt, ba cách kia đều tắt. Dấu này nói gì?',
        'Testing all four switch positions of a battery stair model, the lamp lights in just one of the four and stays off in the other three. What does this tell?'),
      opts: [
        q('A. Pin đã hết sạch điện nên không đủ sức làm sáng ở ba cách kia', 'A. The battery is completely flat and cannot light the other three'),
        q('B. Đèn cầu thang vốn luôn chỉ sáng ở đúng một trong bốn cách gạt', 'B. A stair lamp is always meant to light in just one of four ways'),
        q('C. Một trong hai sợi dây nối giữa hai công tắc đã bị đứt', 'C. One of the two wires linking the two switches has broken')
      ],
      why: q('Mạch cầu thang lành sáng ở hai trên bốn thế gạt. Chỉ còn một thế sáng chứng tỏ một dây nối đã đứt, còn một dây nguyên.',
        'A healthy stair circuit lights in two of four states. Lighting in only one shows one connecting wire broke while the other stayed intact.')
    }
  ];

  var GAMES = [
    {
      id: 'flip', task: 'p8sw-t1',
      name: q('Gạt xong, đèn thế nào?', 'After flipping, what happens to the lamp?'),
      rule: q('Mỗi ca vẽ mô hình mạch cầu thang chạy pin ở thế ban đầu rồi nêu một việc làm. Con đoán sau khi làm, đèn tắt thành sáng, không đổi hay sáng thành tắt.',
        'Each case shows a battery stair circuit at the start plus one action. Guess if the lamp turns on, stays the same or turns off.'),
      cases: FLIP
    },
    {
      id: 'clue', task: 'p8sw-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Nhìn dấu hiệu trên mô hình mạch dùng pin, con chọn ý A, B hay C đúng nhất.',
        'Look at the clue in the battery circuit model and pick the best choice A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function miniStair(x0, y0, crossed, lit) {
    var col = lit ? LIVE : WIRE, w = lit ? 3.2 : 2.2;
    var yTop = y0 + 12, y1 = y0 + 36, y2 = y0 + 54, yMid = y0 + 45;
    var s = path('M' + r1(x0 + 16) + ',' + r1(yMid) + ' H' + r1(x0) + ' V' + r1(yTop) + ' H' + r1(x0 + 230) + ' V' + r1(yMid) + ' H' + r1(x0 + 214),
      col, w, ' stroke-linejoin="round"');
    if (!crossed) {
      s += path('M' + r1(x0 + 50) + ',' + r1(y1) + ' H' + r1(x0 + 180), lit ? LIVE : WIRE_OFF, lit ? 3.2 : 2);
      s += path('M' + r1(x0 + 50) + ',' + r1(y2) + ' H' + r1(x0 + 180), WIRE_OFF, 2);
    } else {
      s += path('M' + r1(x0 + 50) + ',' + r1(y1) + ' H' + r1(x0 + 96) + ' L' + r1(x0 + 134) + ',' + r1(y2) + ' H' + r1(x0 + 180), WIRE_OFF, 2);
      s += path('M' + r1(x0 + 50) + ',' + r1(y2) + ' H' + r1(x0 + 96) + ' L' + r1(x0 + 134) + ',' + r1(y1) + ' H' + r1(x0 + 180), WIRE_OFF, 2);
    }
    /* Both levers pointing UP to pin 1 */
    s += path('M' + r1(x0 + 16) + ',' + r1(yMid) + ' L' + r1(x0 + 50) + ',' + r1(y1), lit ? LIVE : INK, 3.2, ' stroke-linecap="round"');
    s += path('M' + r1(x0 + 214) + ',' + r1(yMid) + ' L' + r1(x0 + 180) + ',' + r1(y1), lit ? LIVE : INK, 3.2, ' stroke-linecap="round"');
    s += dot(x0 + 16, yMid, 3, INK) + dot(x0 + 50, y1, 3, INK) + dot(x0 + 50, y2, 3, '#ffffff', INK);
    s += dot(x0 + 214, yMid, 3, INK) + dot(x0 + 180, y1, 3, INK) + dot(x0 + 180, y2, 3, '#ffffff', INK);
    s += battery(x0 + 70, yTop, lit);
    s += bulb(x0 + 164, yTop, 10, lit);
    return s;
  }

  function flipBadge(ans) {
    /* Pure vector badge inside x=338..388, y=24..72 */
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var bg = ans === 0 ? '#dcfce7' : ans === 1 ? '#dbeafe' : '#fee2e2';
    var s = rect(338, 24, 50, 48, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += bulb(363, 48, 10, true);
    else if (ans === 1) s += path('M351,43 H375 M351,53 H375', BLUE, 4, ' stroke-linecap="round"');
    else s += bulb(363, 48, 10, false);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'flip') {
      var dPos = done ? c.down1 : c.down0;
      var uPos = done ? c.up1 : c.up0;
      s += stairCircuit({
        down: dPos, up: uPos, topY: 46, midY: 130, dy: 26, leftX: 32, rightX: 328,
        paintCover: done && c.flip === 'paint',
        flipArrow: !done && c.flip !== 'paint' ? c.flip : null,
        showLabels: true
      });
      if (!done && c.flip === 'paint') {
        /* Small pink paint swatch icon on the right */
        s += rect(344, 112, 38, 36, SW_ALT, '#db2777', 2.5, 8);
        s += KL.svg.arrow(342, 130, 326, 130, '#db2777', 4);
      }
      if (!done) {
        s += KL.svg.t(363, 60, '?', '?', { size: 34, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += '<g class="found" data-ans="' + c.answer + '">' + flipBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, FLIP_OPTS[c.answer].vi, FLIP_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue (drawings stay cleanly inside x = 18..294, y = 24..188) */
    if (c.kind === 'crossedUp') {
      s += miniStair(38, 28, false, true);
      s += path('M28,104 H284', GREY, 2);
      s += miniStair(38, 116, true, false);
    } else if (c.kind === 'threePins') {
      s += rect(74, 42, 152, 128, SW_BG, LINE, 3, 14);
      s += rect(88, 56, 124, 100, '#f8fafc', GREY, 1.8, 8);
      /* 3 brass terminals: 1 common left, 2 outputs right */
      var pins = [[116, 106], [184, 80], [184, 132]];
      pins.forEach(function (p) {
        s += dot(p[0], p[1], 13, '#fef3c7', BRASS, ' stroke-width="2.5" class="pin"');
        s += path('M' + (p[0] - 7) + ',' + p[1] + ' H' + (p[0] + 7), '#92400e', 2.4);
      });
      s += path('M38,106 H103 M197,80 H262 M197,132 H262', WIRE, 3.2);
    } else if (c.kind === 'seriesOnly') {
      s += path('M46,56 H266 V158 H46 Z', WIRE, 3, ' stroke-linejoin="round"');
      s += battery(104, 56, false);
      s += bulb(210, 56, 14, false);
      /* Top-right or bottom two series switches: one open, one closed */
      s += simpleSwitch(76, 130, 158, true, false);
      s += simpleSwitch(178, 232, 158, false, false);
    } else if (c.kind === 'parallelOff') {
      /* Battery + lamp on top, two parallel switch branches below (upper branch closed -> live!) */
      s += path('M42,52 H270 V116 H42 Z', LIVE, 4, ' stroke-linejoin="round"');
      s += path('M72,116 V164 H240 V116', WIRE_OFF, 2.6, ' stroke-linejoin="round"');
      s += battery(104, 52, true);
      s += bulb(208, 52, 14, true);
      s += simpleSwitch(124, 186, 116, true, true);
      s += simpleSwitch(124, 186, 164, false, false);
    } else if (c.kind === 'badBulb') {
      /* Left: dark bulb with broken filament; arrow; right: bright new bulb */
      s += dot(84, 108, 28, SOFT, WIRE, ' stroke-width="2.5"');
      s += path('M68,120 L78,102 M90,102 L100,120', RED, 2.8, ' stroke-linecap="round"');
      s += rect(74, 136, 20, 12, '#94a3b8', INK, 1.8, 2);
      s += KL.svg.arrow(126, 108, 174, 108, BLUE, 5);
      s += bulb(224, 108, 26, true);
      s += rect(214, 134, 20, 12, '#94a3b8', INK, 1.8, 2);
    } else {
      /* oneOfFour: 2x2 grid of 4 test tiles — only top-left (1,1) lights up */
      var tiles = [
        { x: 26, y: 30, d: 1, u: 1, lit: true },
        { x: 162, y: 30, d: 1, u: 2, lit: false },
        { x: 26, y: 112, d: 2, u: 1, lit: false },
        { x: 162, y: 112, d: 2, u: 2, lit: false }
      ];
      tiles.forEach(function (t) {
        s += rect(t.x, t.y, 124, 72, '#ffffff', t.lit ? AMBER : GREY, 2, 8);
        var yTop = t.y + 20, yBot = t.y + 52, yMid = t.y + 36;
        s += path('M' + (t.x + 36) + ',' + yTop + ' H' + (t.x + 88), t.lit ? LIVE : WIRE_OFF, t.lit ? 3 : 2);
        if (done) {
          s += path('M' + (t.x + 36) + ',' + yBot + ' H' + (t.x + 56) + ' M' + (t.x + 68) + ',' + yBot + ' H' + (t.x + 88), RED, 2.2);
        } else {
          s += path('M' + (t.x + 36) + ',' + yBot + ' H' + (t.x + 88), WIRE_OFF, 2);
        }
        s += path('M' + (t.x + 14) + ',' + yMid + ' L' + (t.x + 36) + ',' + (t.d === 1 ? yTop : yBot), INK, 2.8, ' stroke-linecap="round"');
        s += path('M' + (t.x + 110) + ',' + yMid + ' L' + (t.x + 88) + ',' + (t.u === 1 ? yTop : yBot), INK, 2.8, ' stroke-linecap="round"');
        s += bulb(t.x + 62, yMid, 9, t.lit);
      });
    }

    if (!done) {
      s += KL.svg.t(346, 114, '?', '?', { size: 36, weight: 800, fill: RED });
      s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
    } else {
      var letter = 'ABC'[c.answer];
      s += '<g class="found" data-ans="' + c.answer + '">' +
        rect(308, 66, 74, 66, '#dcfce7', '#16a34a', 3, 12) +
        KL.svg.t(345, 108, letter, letter, { size: 30, weight: 800, fill: GREEN }) +
        '</g>';
      s += KL.svg.t(200, 218, c.resTag.vi, c.resTag.en, { size: 22, weight: 800, fill: GREEN });
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-stair-switch-w', '.p8sw .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8sw .wk-seg{flex-wrap:wrap}.p8sw .wk-seg button{min-height:46px;min-width:48px}.p8sw .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8sw'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 256, {
      alt: q('Hình mô hình mạch cầu thang dùng pin cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Battery stair-switch model picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
      var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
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
      if (st.shown[g]) { st.shown[g].late = true; return; }
      var right = i === c.answer;
      st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
      if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
    }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id]
        ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why)
        : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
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

  mount.model = {
    marks: marks, FLIP: FLIP, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, poly: poly, dot: dot,
      battery: battery, bulb: bulb, simpleSwitch: simpleSwitch, stairCircuit: stairCircuit
    }
  };
  KL.registerWidget('p8-stair-switch/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

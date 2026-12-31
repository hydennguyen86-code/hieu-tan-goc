/* Widget for p8-hand-pump: (1) change one thing on a working assumed hand pump and predict what
 * happens to the water output, (2) read a clue from a hand pump and pick A, B or C.
 * Every guess comes before its result; only the first guess of each case counts.
 * Game 1 answer sequence: [0, 2, 2, 1, 1, 0]. Game 2 answer sequence: [2, 0, 0, 1, 1, 2]. NEED = 4.
 * Pure SVG string drawing helpers are exposed on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|lít|L|nhịp|phút|giây|Pa|kPa|N|kg)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|litres|litre|L|strokes|stroke|min|s|Pa|kPa|N|kg)(?![a-z])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', STEEL = '#64748b', BODY = '#e2e8f0',
    WATER = '#bae6fd', WATER_D = '#38bdf8', SURF = '#0284c7', BLUE = '#1d4ed8',
    RED = '#dc2626', GREEN = '#15803d', ORANGE = '#ea580c', LEATHER = '#92400e',
    GROUND = '#d6d3d1', SOIL = '#a8a29e', SOFT = '#f1f5f9', PURPLE = '#7c3aed';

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
  function valveFlap(cx, y, open, role) {
    var xL = cx - 9, xR = cx + 9;
    var d = open
      ? 'M' + r1(xL) + ',' + r1(y) + ' L' + r1(cx + 5) + ',' + r1(y - 11)
      : 'M' + r1(xL) + ',' + r1(y) + ' H' + r1(xR);
    var col = open ? GREEN : RED;
    var s = path(d, col, 3.6, ' stroke-linecap="round" class="valve-' + role + '" data-state="' + (open ? 'open' : 'closed') + '"');
    s += dot(xL, y, 2.6, INK);
    return s;
  }

  /** Cutaway hand pump centred at cx.
   *  Enforces physically valid valve states from stroke unless explicitly overridden:
   *  up -> top closed, bottom open; down -> top open, bottom closed; rest -> both closed.
   *  opts: { cx, stroke: 'up'|'down'|'rest', barrelTop, barrelBot, groundY, waterY, wellBot,
   *          wellW, filled, spoutFlow: 0|1|2, drySeal, pipeCrack, jamBotOpen, hideValves,
   *          paintBlue, handleLen, handleArrow: 'up'|'down'|'fast'|'half'|'full'|null,
   *          waterArrows: bool, airArrows: bool, bubbles: bool, bucket: 'plastic'|'metal'|null } */
  function pumpCutaway(opts) {
    opts = opts || {};
    var cx = opts.cx != null ? opts.cx : 168;
    var stroke = opts.stroke || 'rest';
    var bTop = opts.barrelTop != null ? opts.barrelTop : 74;
    var bBot = opts.barrelBot != null ? opts.barrelBot : 136;
    var gY = opts.groundY != null ? opts.groundY : 154;
    var wY = opts.waterY != null ? opts.waterY : 176;
    var wBot = opts.wellBot != null ? opts.wellBot : 194;
    var wellW = opts.wellW != null ? opts.wellW : 136;
    var bw = 50, bx = cx - bw / 2;
    var filled = opts.filled !== false;

    var topOpen = stroke === 'down';
    var botOpen = stroke === 'up';
    if (opts.jamBotOpen) botOpen = true;
    var topState = opts.hideValves ? 'hidden' : (topOpen ? 'open' : 'closed');
    var botState = opts.hideValves ? 'hidden' : (botOpen ? 'open' : 'closed');

    var pY = stroke === 'up' ? bTop + 18 : stroke === 'down' ? bTop + 32 : bTop + 25;
    var pivX = cx + 34, pivY = bTop - 8;
    var hLen = opts.handleLen != null ? opts.handleLen : 74;
    var gripX = pivX + hLen;
    var gripY = stroke === 'up' ? pivY + 18 : stroke === 'down' ? pivY - 14 : pivY;
    var rodTopY = r1(pivY - (gripY - pivY) * (34 / hLen));

    var wallCol = opts.paintBlue ? '#3b82f6' : STEEL;
    var bodyFill = opts.paintBlue ? '#dbeafe' : '#ffffff';
    var s = '<g class="pump-cut" data-stroke="' + stroke + '" data-top-valve="' + topState + '" data-bot-valve="' + botState + '">';

    /* Ground and underground well water */
    s += rect(cx - wellW / 2, gY, wellW, wBot - gY, GROUND, null, 0, 4);
    s += rect(cx - wellW / 2 + 8, wY, wellW - 16, wBot - wY - 2, WATER, null, 0, 2);
    s += path('M' + r1(cx - wellW / 2) + ',' + r1(gY) + ' H' + r1(cx + wellW / 2), SOIL, 3);
    s += path('M' + r1(cx - wellW / 2 + 8) + ',' + r1(wY) + ' H' + r1(cx + wellW / 2 - 8), SURF, 2.5);

    /* Suction pipe into well */
    var pipeFill = filled ? WATER : '#ffffff';
    s += rect(cx - 7, bBot - 1, 14, wBot - bBot - 4, pipeFill, wallCol, 2, 0);
    if (opts.pipeCrack) {
      var crackY = r1((bBot + gY) / 2);
      s += path('M' + r1(cx + 7) + ',' + r1(crackY - 4) + ' L' + r1(cx + 2) + ',' + r1(crackY) + ' L' + r1(cx + 7) + ',' + r1(crackY + 4), RED, 2.6);
      s += KL.svg.arrow(cx + 28, crackY, cx + 11, crackY, RED, 3.2);
    }

    /* Barrel interior water */
    s += rect(bx, bTop, bw, bBot - bTop, bodyFill, wallCol, 2.6, 4);
    if (filled) {
      s += rect(bx + 2, bTop + 10, bw - 4, bBot - bTop - 11, WATER, null, 0, 0);
    }
    /* Spout on left side of barrel */
    var spoutY = bTop + 10;
    s += poly(
      r1(bx) + ',' + r1(spoutY) + ' ' + r1(bx - 28) + ',' + r1(spoutY + 6) + ' ' +
      r1(bx - 26) + ',' + r1(spoutY + 15) + ' ' + r1(bx) + ',' + r1(spoutY + 11),
      filled ? WATER : '#ffffff', wallCol, 2.2
    );

    /* Optional bucket under spout */
    if (opts.bucket) {
      var bFill = opts.bucket === 'metal' ? '#cbd5e1' : '#fde68a';
      var bStroke = opts.bucket === 'metal' ? LINE : ORANGE;
      s += poly(
        r1(bx - 42) + ',' + r1(gY - 26) + ' ' + r1(bx - 16) + ',' + r1(gY - 26) + ' ' +
        r1(bx - 20) + ',' + r1(gY) + ' ' + r1(bx - 38) + ',' + r1(gY),
        bFill, bStroke, 2.2
      );
    }

    /* Spout flow stream (0 = none, 1 = normal, 2 = strong, -1 = weak trickle) */
    if (opts.spoutFlow) {
      var fw = opts.spoutFlow === 2 ? 7 : opts.spoutFlow === -1 ? 2.4 : 4.6;
      var flowEndY = opts.bucket ? gY - 24 : gY - 4;
      s += path('M' + r1(bx - 27) + ',' + r1(spoutY + 11) + ' Q' + r1(bx - 35) + ',' + r1(spoutY + 24) + ' ' + r1(bx - 30) + ',' + r1(flowEndY),
        WATER_D, fw, ' stroke-linecap="round" class="spout-flow" data-flow="' + opts.spoutFlow + '"');
      if (opts.bubbles) {
        s += dot(bx - 32, spoutY + 22, 2.6, '#ffffff', BLUE) +
          dot(bx - 29, spoutY + 34, 2.8, '#ffffff', BLUE) +
          dot(bx - 32, spoutY + 46, 2.4, '#ffffff', BLUE);
      }
    }

    /* Barrel base flange with opening for bottom valve */
    s += path('M' + r1(bx + 2) + ',' + r1(bBot) + ' H' + r1(cx - 7) + ' M' + r1(cx + 7) + ',' + r1(bBot) + ' H' + r1(bx + bw - 2), wallCol, 3.2);

    /* Piston body + leather seal */
    var sealGap = opts.drySeal ? 4 : 0;
    s += rect(bx + 3 + sealGap, pY, bw - 6 - 2 * sealGap, 9, '#94a3b8', LINE, 1.8, 2);
    s += rect(bx + 2 + sealGap, pY, 5, 9, LEATHER, null, 0, 1);
    s += rect(bx + bw - 7 - sealGap, pY, 5, 9, LEATHER, null, 0, 1);
    /* Passage through piston centre */
    s += rect(cx - 6, pY - 0.5, 12, 10, filled ? WATER : '#ffffff', null, 0, 0);

    if (opts.drySeal) {
      /* Red air-leak arrows slipping down around dry seal */
      s += path('M' + r1(bx + 4) + ',' + r1(pY - 8) + ' V' + r1(pY + 14), RED, 2.2, ' stroke-dasharray="3 2"');
      s += path('M' + r1(bx + bw - 4) + ',' + r1(pY - 8) + ' V' + r1(pY + 14), RED, 2.2, ' stroke-dasharray="3 2"');
    }

    /* Valves (or hidden boxes for c2) */
    if (opts.hideValves) {
      s += rect(cx - 15, pY - 14, 30, 18, SOFT, '#64748b', 1.8, 4, ' stroke-dasharray="4 3"');
      s += rect(cx - 15, bBot - 14, 30, 18, SOFT, '#64748b', 1.8, 4, ' stroke-dasharray="4 3"');
    } else {
      s += valveFlap(cx, pY - 1, topOpen, 'top');
      s += valveFlap(cx, bBot - 2, botOpen, 'bot');
      if (opts.jamBotOpen) {
        s += dot(cx + 3, bBot - 4, 3.2, ORANGE, INK);
      }
    }

    /* Piston rod, pivot support, and lever handle */
    s += path('M' + r1(cx) + ',' + r1(pY) + ' V' + r1(rodTopY), LINE, 3.2, ' stroke-linecap="round"');
    s += path('M' + r1(bx + bw) + ',' + r1(bTop + 6) + ' L' + r1(pivX) + ',' + r1(pivY), wallCol, 3.2, ' stroke-linecap="round"');
    s += path('M' + r1(cx) + ',' + r1(rodTopY) + ' L' + r1(gripX) + ',' + r1(gripY), INK, 4.5, ' stroke-linecap="round"');
    s += dot(pivX, pivY, 4.5, ORANGE, INK);
    s += dot(cx, rodTopY, 3.2, '#ffffff', INK);
    s += dot(gripX, gripY, 4.5, INK);

    /* Optional upward water arrows (ALWAYS upward!) */
    if (opts.waterArrows) {
      if (stroke === 'up') {
        s += KL.svg.arrow(cx, wBot - 6, cx, bBot + 4, BLUE, 3.4);
        s += KL.svg.arrow(cx - 12, pY - 4, cx - 12, bTop + 14, BLUE, 3.2);
      } else if (stroke === 'down') {
        s += KL.svg.arrow(cx, bBot - 10, cx, pY - 10, BLUE, 3.4);
      }
    }

    /* Optional atmospheric pressure arrows pressing on well water */
    if (opts.airArrows) {
      var aL = cx - wellW / 2 + 24, aR = cx + wellW / 2 - 24;
      s += KL.svg.arrow(aL, wY - 22, aL, wY - 3, PURPLE, 3.4);
      s += KL.svg.arrow(aR, wY - 22, aR, wY - 3, PURPLE, 3.4);
    }

    /* Optional handle motion cue arrows */
    if (opts.handleArrow === 'down') {
      s += KL.svg.arrow(gripX, gripY - 24, gripX, gripY - 6, ORANGE, 4);
    } else if (opts.handleArrow === 'up') {
      s += KL.svg.arrow(gripX, gripY + 24, gripX, gripY + 6, ORANGE, 4);
    } else if (opts.handleArrow === 'fast') {
      s += KL.svg.arrow(gripX - 8, gripY - 20, gripX - 8, gripY + 18, ORANGE, 3.5);
      s += KL.svg.arrow(gripX + 8, gripY + 18, gripX + 8, gripY - 20, ORANGE, 3.5);
    } else if (opts.handleArrow === 'full') {
      s += path('M' + r1(gripX + 10) + ',' + r1(pivY - 22) + ' A36,36 0 0 1 ' + r1(gripX + 10) + ',' + r1(pivY + 24), ORANGE, 3.8, ' stroke-linecap="round"');
      s += KL.svg.arrow(gripX + 10, pivY - 10, gripX + 10, pivY - 24, ORANGE, 3.4);
      s += KL.svg.arrow(gripX + 10, pivY + 10, gripX + 10, pivY + 24, ORANGE, 3.4);
    }

    s += '</g>';
    return s;
  }

  /* ---------- Game 1: What happens to the water? Answer sequence: [0, 2, 2, 1, 1, 0] ---------- */
  var FLOW_OPTS = [
    q('Ra nhiều nước hơn mỗi phút', 'More water per minute'),
    q('Gần như không đổi', 'Almost unchanged'),
    q('Ra ít đi hoặc không lên', 'Less water or none')
  ];
  var FLOW = [
    {
      id: 'f1', game: 'flow', kind: 'faster', answer: 0, opts: FLOW_OPTS,
      tag: q('lắc nhiều nhịp hơn', 'more strokes per min'),
      ask: q('Chiếc bơm tay giả sử đang lên nước đều. Con lắc nhiều nhịp hơn mỗi phút, vẫn ấn hết tầm tay. Lượng nước ra mỗi phút thế nào?',
        'An assumed hand pump is running steadily. You pump more strokes per minute, still using full strokes. How does water per minute change?'),
      why: q('Mỗi nhịp vẫn đưa lên lượng nước như cũ, mà số nhịp mỗi phút tăng nên tổng nước ra nhiều hơn.',
        'Each full stroke brings up the same water, so doing more strokes per minute gives more water overall.')
    },
    {
      id: 'f2', game: 'flow', kind: 'crack', answer: 2, opts: FLOW_OPTS,
      tag: q('ống trên đất nứt khe', 'pipe cracks above ground'),
      ask: q('Bơm đang lên nước đều thì đoạn ống nối phía trên mặt đất bị nứt một khe hở. Lượng nước ra mỗi phút thay đổi thế nào?',
        'While the pump runs steadily, a crack opens in the pipe above ground. How does the water output change?'),
      why: q('Không khí bên ngoài chui qua khe nứt vào ống, làm áp suất trong ống khó giảm nên nước lên ít đi hoặc ngừng.',
        'Outside air slips through the crack into the pipe, preventing low pressure so water drops off or stops.')
    },
    {
      id: 'f3', game: 'flow', kind: 'drySeason', answer: 2, opts: FLOW_OPTS,
      tag: q('mặt nước tụt 5 m → 11 m', 'water drops 5 m → 11 m'),
      ask: q('Vào mùa khô, mặt nước ngầm dưới giếng tụt từ sâu 5 m xuống sâu 11 m, bơm vẫn đặt trên mặt đất. Nước ra thế nào?',
        'In the dry season groundwater drops from 5 m down to 11 m while the pump stays on the ground. How does water output change?'),
      why: q('Khí quyển chỉ đỡ nổi cột nước tối đa khoảng 10 m, nên sâu 11 m không khí không đẩy nước lên tới bơm được nữa.',
        'The atmosphere can support at most about 10 m of water, so at 11 m deep air can no longer push water up to the pump.')
    },
    {
      id: 'f4', game: 'flow', kind: 'paint', answer: 1, opts: FLOW_OPTS,
      tag: q('sơn thân bơm màu xanh', 'paint barrel blue'),
      ask: q('Người lớn sơn phủ màu xanh lên mặt ngoài vỏ gang của thân bơm, không sửa gì bên trong. Lượng nước ra mỗi phút thế nào?',
        'An adult paints the outside of the pump barrel blue without changing anything inside. How does water per minute change?'),
      why: q('Lớp sơn bên ngoài không đổi độ kín, van hay áp suất bên trong thân bơm nên lượng nước gần như không đổi.',
        'Paint on the outside does not change the seals, valves or internal pressure, so output stays almost unchanged.')
    },
    {
      id: 'f5', game: 'flow', kind: 'bucket', answer: 1, opts: FLOW_OPTS,
      tag: q('đổi xô nhựa sang nhôm', 'plastic to metal bucket'),
      ask: q('Đang hứng nước bằng xô nhựa, con đổi sang chiếc xô nhôm cùng cỡ đặt dưới vòi, cách bơm giữ nguyên. Nước ra mỗi phút thế nào?',
        'You swap the plastic bucket under the spout for a same-size aluminium bucket, pumping the same way. How does water output change?'),
      why: q('Chiếc xô đặt ngoài vòi không ảnh hưởng tới piston, van hay áp suất trong ống nên nước chảy ra vẫn như cũ.',
        'The bucket outside the spout has no effect on the piston, valves or pipe pressure, so flow stays the same.')
    },
    {
      id: 'f6', game: 'flow', kind: 'fullStroke', answer: 0, opts: FLOW_OPTS,
      tag: q('đổi sang lắc hết tầm', 'switch to full strokes'),
      ask: q('Đang lắc nửa tầm tay, con đổi sang lắc hết tầm tay nhưng giữ nguyên số nhịp mỗi phút. Lượng nước ra mỗi phút thế nào?',
        'You switch from half strokes to full strokes while keeping the same strokes per minute. How does water per minute change?'),
      why: q('Lắc hết tầm giúp piston đi quãng đường dài hơn ở mỗi nhịp, nên mỗi nhịp nâng thêm được nhiều nước hơn.',
        'Full strokes move the piston farther each cycle, so every stroke lifts more water out of the barrel.')
    }
  ];

  /* ---------- Game 2: What does this clue tell? Answer sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var CLUE = [
    {
      id: 'd1', game: 'clue', kind: 'hiss', answer: 2,
      tag: q('tay nhẹ, nghe tiếng xì', 'light handle, hissing'),
      resTag: q('C. khí lọt quanh vòng da', 'C. air leaks past seal'),
      ask: q('Lắc tay bơm thấy nhẹ bẫng và nghe rõ tiếng xì ngay ở miệng bơm, không thấy nước lên. Dấu này nói gì?',
        'Pumping feels completely light with a clear hissing sound at the pump mouth and no water rises. What does this tell?'),
      opts: [
        q('A. Ống giếng đã đầy nước sẵn nên tay bơm không phải nâng gì', 'A. The pipe is already full of water so the handle lifts nothing'),
        q('B. Nước dưới giếng đang ấm lên và thổi hơi mạnh qua miệng bơm', 'B. Well water below is warming up and blowing steam out the top'),
        q('C. Không khí đang lọt qua khe quanh vòng da bị khô', 'C. Air is slipping past gaps around a dry worn seal')
      ],
      why: q('Khi vòng da khô co lại, không khí từ trên lọt qua khe xuống dưới piston tạo tiếng xì nên áp suất không giảm được.',
        'When the seal dries and shrinks, air slips down past it with a hiss, so pressure below cannot drop.')
    },
    {
      id: 'd2', game: 'clue', kind: 'upSpout', answer: 0,
      tag: q('lên thì ra, xuống ngừng', 'out going up, pauses'),
      resTag: q('A. nâng nước ở nhịp lên', 'A. lifted on upstroke'),
      ask: q('Quan sát vòi bơm tay: mỗi lúc piston đi lên thì nước trào ra vòi, còn lúc piston đi xuống thì nước gần như không ra. Dấu này nói gì?',
        'Watching the spout: water surges out whenever the piston moves up, and nearly stops as the piston moves down. What does this tell?'),
      opts: [
        q('A. Phần nước phía trên được nâng ra vòi trong nhịp piston đi lên', 'A. Water above is lifted out the spout on the upward piston stroke'),
        q('B. Bơm chỉ đẩy nước ra vòi ở nhịp đi xuống rồi nghỉ ở nhịp lên', 'B. The pump pushes water out on the downstroke and rests going up'),
        q('C. Vòi bơm bị tắc dở nên nước phải dồn lại từng đợt mới qua', 'C. The spout is half clogged so water piles up before getting out')
      ],
      why: q('Ở bơm hút đơn giản, piston nâng phần nước nằm phía trên nó ra khỏi vòi ngay trong nhịp đi lên.',
        'In a simple suction pump, the piston lifts the water above it out through the spout during the upstroke.')
    },
    {
      id: 'd3', game: 'clue', kind: 'holdsWater', answer: 0,
      tag: q('ngừng tay, nước vẫn yên', 'rests, water stays put'),
      resTag: q('A. nắp đáy khép kín tốt', 'A. foot flap seals tight'),
      ask: q('Bơm vừa lên nước xong, con buông tay cầm đứng yên một lát mà mực nước trong thân bơm vẫn giữ nguyên không tụt. Dấu này nói gì?',
        'Right after pumping, you let go for a while and the water level inside the barrel stays put without dropping. What does this tell?'),
      opts: [
        q('A. Nắp chắn ở chân thân bơm đang khép kín, giữ nước ở lại', 'A. The bottom flap at the pump foot shuts tight, holding water'),
        q('B. Nước bám dính chặt vào thành bơm nên tự treo lơ lửng mãi', 'B. Water sticks tightly to the barrel wall and hangs by itself'),
        q('C. Gió dưới lòng đất đang thổi ngược từ đáy giếng đỡ nước lên', 'C. Underground wind blows up from the well floor to support it')
      ],
      why: q('Nắp một chiều ở chân thân bơm khép kín khi ngừng bơm giúp chặn cột nước không chảy ngược xuống giếng.',
        'The one-way flap at the pump foot shuts tight at rest, stopping the water column from falling back down.')
    },
    {
      id: 'd4', game: 'clue', kind: 'heavyHandle', answer: 1,
      tag: q('có nước, tay bơm nặng hơn', 'full pump feels heavier'),
      resTag: q('B. đang nâng cột nước', 'B. lifting water column'),
      ask: q('Khi thân bơm đã đầy nước, ấn tay cầm xuống thấy nặng tay hơn hẳn lúc bơm còn trống không. Dấu này nói gì?',
        'When the barrel is full of water, pushing the handle down feels much heavier than when empty. What does this tell?'),
      opts: [
        q('A. Chốt quay của tay bơm bị kẹt cứng ngay khi có nước vào ống', 'A. The handle pivot jams tightly as soon as water enters the pipe'),
        q('B. Piston đang phải nâng cả phần cột nước nặng nằm phía trên nó', 'B. The piston is now lifting the heavy water column above it'),
        q('C. Khí quyển xung quanh bỗng ép mạnh gấp đôi lúc bơm còn trống', 'C. Outside air suddenly presses twice as hard as when empty')
      ],
      why: q('Khi bơm đầy nước, ấn tay cầm xuống là đang nhấc piston cùng sức nặng của phần nước phía trên nên nặng tay hơn.',
        'Once full, pushing the handle down lifts both the piston and the weight of the water above it, so it feels heavier.')
    },
    {
      id: 'd5', game: 'clue', kind: 'mountain', answer: 1,
      tag: q('lên núi, chỉ hút giếng nông', 'mountain: shallower wells'),
      resTag: q('B. khí trên cao ép yếu hơn', 'B. thinner air presses less'),
      ask: q('Mang cùng chiếc bơm tay đó lên vùng núi cao, thợ thấy nó chỉ dùng được với giếng nông hơn so với ở đồng bằng. Dấu này nói gì?',
        'Taking the same hand pump to high mountains, workers find it works only on shallower wells than on the plains. What does this tell?'),
      opts: [
        q('A. Nước giếng trên núi đặc và nặng hơn nhiều nước ở đồng bằng', 'A. Mountain well water is much denser and heavier than lowland water'),
        q('B. Không khí trên cao ép yếu hơn nên đỡ được cột nước thấp hơn', 'B. Air higher up presses less, so it supports a shorter water column'),
        q('C. Trời lạnh trên núi làm vòng da nở quá to khiến piston khó chạy', 'C. Cold mountain air swells the leather seal too much for motion')
      ],
      why: q('Càng lên cao áp suất khí quyển càng nhỏ, nên lực ép của không khí chỉ đẩy nổi cột nước thấp hơn so với gần mực nước biển.',
        'Atmospheric pressure decreases with altitude, so outside air can only push up a shorter water column than near sea level.')
    },
    {
      id: 'd6', game: 'clue', kind: 'bubbles', answer: 2,
      tag: q('nước ra lẫn nhiều bọt khí', 'stream full of air bubbles'),
      resTag: q('C. ống hút có chỗ lọt khí', 'C. suction pipe leaks air'),
      ask: q('Một giếng bơm tay bơm ra dòng nước yếu và liên tục lẫn rất nhiều bọt khí nhỏ. Dấu này nói gì?',
        'A hand pump delivers a weak stream that keeps carrying lots of tiny air bubbles. What does this tell?'),
      opts: [
        q('A. Mặt nước ngầm dâng quá cao làm nước trào vội vào trong ống', 'A. Groundwater rose too high and rushed too quickly into the pipe'),
        q('B. Lắc tay bơm quá đều tay khiến nước tự tách ra nhiều bọt mới', 'B. Steady pumping makes the water split into fresh air bubbles'),
        q('C. Ống hút nối xuống giếng bị hở nên không khí bên ngoài lọt vào', 'C. The suction pipe has a leak letting outside air slip inside')
      ],
      why: q('Khi áp suất trong ống hút thấp hơn khí quyển, chỗ hở trên ống sẽ để không khí lọt vào trộn thành bọt khí theo nước lên vòi.',
        'Since pressure inside the suction pipe is below atmospheric, any leak draws outside air in as bubbles mixed with the water.')
    }
  ];

  var GAMES = [
    {
      id: 'flow', task: 'p8hp-t1',
      name: q('Làm thế thì nước ra sao?', 'What happens to the water?'),
      rule: q('Mỗi ca nêu một thay đổi trên chiếc bơm tay giả sử đang lên nước đều. Con đoán lượng nước ra mỗi phút tăng, gần như không đổi hay giảm.',
        'Each case changes one thing on a steady assumed hand pump. Guess whether water per minute rises, stays about the same, or drops.'),
      cases: FLOW
    },
    {
      id: 'clue', task: 'p8hp-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell?'),
      rule: q('Đọc dấu hiệu trên chiếc bơm tay giả sử rồi chọn ý A, B hay C đúng nhất.',
        'Read the clue on the assumed hand pump and choose the best option A, B or C.'),
      cases: CLUE
    }
  ];

  var NEED = 4;

  function flowBadge(ans) {
    var col = ans === 0 ? GREEN : ans === 1 ? BLUE : RED;
    var bg = ans === 0 ? '#dcfce7' : ans === 1 ? '#dbeafe' : '#fee2e2';
    var s = rect(334, 24, 54, 50, bg, col, 2.5, 10, ' class="badge" data-ans="' + ans + '"');
    if (ans === 0) s += KL.svg.arrow(361, 64, 361, 34, GREEN, 4.5);
    else if (ans === 1) s += path('M347,44 H375 M347,54 H375', BLUE, 4, ' stroke-linecap="round"');
    else s += KL.svg.arrow(361, 34, 361, 64, RED, 4.5);
    return s;
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'flow') {
      if (c.kind === 'faster') {
        s += pumpCutaway({ cx: 158, stroke: done ? 'up' : 'rest', spoutFlow: done ? 2 : 0, handleArrow: 'fast', waterArrows: done });
      } else if (c.kind === 'crack') {
        s += pumpCutaway({ cx: 158, stroke: done ? 'up' : 'rest', pipeCrack: true, filled: !done, spoutFlow: done ? -1 : 0 });
      } else if (c.kind === 'drySeason') {
        var wY = done ? 186 : 168;
        s += pumpCutaway({ cx: 158, stroke: done ? 'up' : 'rest', waterY: wY, filled: !done, spoutFlow: 0 });
        if (!done) {
          s += KL.svg.arrow(248, 158, 248, 188, RED, 4);
        }
      } else if (c.kind === 'paint') {
        s += pumpCutaway({ cx: 158, stroke: done ? 'up' : 'rest', paintBlue: true, spoutFlow: done ? 1 : 0, waterArrows: done });
        if (!done) {
          s += rect(74, 96, 26, 24, '#3b82f6', BLUE, 2, 5);
          s += KL.svg.arrow(102, 108, 128, 108, BLUE, 3.6);
        }
      } else if (c.kind === 'bucket') {
        s += pumpCutaway({ cx: 164, stroke: done ? 'up' : 'rest', bucket: 'metal', spoutFlow: done ? 1 : 0, waterArrows: done });
      } else {
        s += pumpCutaway({ cx: 158, stroke: done ? 'up' : 'rest', spoutFlow: done ? 2 : 0, handleArrow: 'full', waterArrows: done });
      }

      if (!done) {
        s += KL.svg.t(360, 62, '?', '?', { size: 34, weight: 800, fill: RED });
        s += KL.svg.t(200, 218, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: BLUE });
      } else {
        var resCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
        s += '<g class="found" data-ans="' + c.answer + '">' + flowBadge(c.answer) + '</g>';
        s += KL.svg.t(200, 218, FLOW_OPTS[c.answer].vi, FLOW_OPTS[c.answer].en, { size: 22, weight: 800, fill: resCol });
      }
      return s;
    }

    /* Game 2: clue (drawings stay cleanly inside x = 16..296, y = 20..194) */
    if (c.kind === 'hiss') {
      s += pumpCutaway({ cx: 156, stroke: 'up', filled: false, drySeal: true, spoutFlow: 0, handleLen: 64 });
    } else if (c.kind === 'upSpout') {
      s += pumpCutaway({ cx: 156, stroke: 'up', filled: true, spoutFlow: 1, waterArrows: true, handleArrow: 'down', handleLen: 64 });
    } else if (c.kind === 'holdsWater') {
      s += pumpCutaway({ cx: 156, stroke: 'rest', filled: true, spoutFlow: 0, handleLen: 64 });
    } else if (c.kind === 'heavyHandle') {
      s += pumpCutaway({ cx: 156, stroke: 'up', filled: true, spoutFlow: 1, handleArrow: 'down', handleLen: 64 });
      s += rect(248, 92, 34, 24, '#fef3c7', ORANGE, 2, 5);
      s += KL.svg.arrow(265, 118, 265, 144, RED, 4);
    } else if (c.kind === 'mountain') {
      /* Mountain silhouette with pump on high peak */
      s += poly('22,190 116,58 214,190', '#cbd5e1', LINE, 2);
      s += poly('132,190 210,88 290,190', '#e2e8f0', LINE, 2);
      s += rect(104, 34, 24, 26, '#ffffff', STEEL, 2, 3);
      s += path('M128,44 L152,38', INK, 3.2, ' stroke-linecap="round"');
      s += path('M116,60 V104', STEEL, 4);
      s += KL.svg.arrow(64, 52, 64, 72, PURPLE, 3);
      s += KL.svg.arrow(260, 128, 260, 168, PURPLE, 4.5);
    } else {
      s += pumpCutaway({ cx: 156, stroke: 'up', filled: true, pipeCrack: true, spoutFlow: -1, bubbles: true, handleLen: 64 });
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
    KL.ui.addStyle('p8-hand-pump-w', '.p8hp .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8hp .wk-seg{flex-wrap:wrap}.p8hp .wk-seg button{min-height:46px;min-width:48px}.p8hp .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8hp'), redraw = [];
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
      alt: q('Hình mô hình bơm tay cho câu đang chọn. Kết quả chỉ hiện sau khi con đoán.',
        'Hand-pump picture for the chosen case. The result shows only after the guess.')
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
    marks: marks, FLOW: FLOW, CLUE: CLUE, GAMES: GAMES, NEED: NEED,
    draw: {
      r1: r1, path: path, rect: rect, poly: poly, dot: dot,
      valveFlap: valveFlap, pumpCutaway: pumpCutaway
    }
  };
  KL.registerWidget('p8-hand-pump/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

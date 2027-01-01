/* Widget for p8-fridge-light: (1) predicting whether a made-up change to a baseline fridge
 * (powered, good bulb, door closed, light off) leaves the light off, lit while open then off
 * when shut, or stuck on even when shut; (2) sorting clues into A. Door switch, B. Wire,
 * or C. Lamp. Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw for lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (J|kJ|lm|cm|phút|giây|giờ|lần|lượt|câu|nút|bóng|tủ|cánh)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (J|kJ|lm|cm|min|minutes?|s|sec|seconds?|h|hours?|times?|trials?|cases?|switches?|bulbs?|fridges?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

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

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    NAVY = '#1e3a8a', SURF = '#0284c7', LIQ_PALE = '#e0f2fe',
    GREEN = '#16a34a', RED = '#dc2626', ORANGE = '#f97316', YELLOW = '#facc15', AMBER = '#d97706';

  function r1(n) { return Math.round(n * 10) / 10; }
  function path(d, stroke, w, more) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + w + '"' + (more || '') + '/>';
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 2) + '"' : '') + (extra || '') + '/>';
  }
  function dot(x, y, r, fill, stroke) {
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.6"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '" stroke-linejoin="round"' : '') +
      (extra || '') + '/>';
  }
  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8),
      '#15803d', 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) +
      ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /** Lamp circle: yellow with rays when lit, grey when off. */
  function lampIcon(cx, cy, r, lit) {
    var s = dot(cx, cy, r, lit ? YELLOW : '#cbd5e1', lit ? AMBER : SLATE);
    if (lit) {
      var a = [0, 45, 90, 135, 180, 225, 270, 315];
      a.forEach(function (deg) {
        var rad = (deg * Math.PI) / 180;
        var x1 = cx + Math.cos(rad) * (r + 3), y1 = cy + Math.sin(rad) * (r + 3);
        var x2 = cx + Math.cos(rad) * (r + 8), y2 = cy + Math.sin(rad) * (r + 8);
        s += path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), AMBER, 2.2, ' stroke-linecap="round"');
      });
    }
    return s;
  }

  /** Upright white fridge with grey border, side door (open or closed), orange door button on frame,
   * shelves, and optional yellow/grey interior lamp. */
  function fridgeBox(x, y, w, h, opts) {
    opts = opts || {};
    var open = !!opts.open;
    var lit = !!opts.lit;
    var btnOut = typeof opts.btnOut === 'boolean' ? opts.btnOut : open;
    var s = '';
    /* Main white cabinet */
    s += rect(x, y, w, h, '#ffffff', SLATE, 2.4, 7);
    if (open) {
      /* Interior cavity */
      s += rect(x + 6, y + 6, w - 12, h - 12, lit ? '#fefce8' : '#f1f5f9', '#cbd5e1', 1.4, 4);
      /* Two shelves */
      s += path('M' + r1(x + 8) + ',' + r1(y + h * 0.48) + ' H' + r1(x + w - 8), '#94a3b8', 2);
      s += path('M' + r1(x + 8) + ',' + r1(y + h * 0.74) + ' H' + r1(x + w - 8), '#94a3b8', 2);
      /* Interior lamp */
      if (!opts.hideLamp) s += lampIcon(x + w * 0.5, y + 22, 8, lit);
      /* Open door swinging to the right */
      var dw = Math.max(18, w * 0.34);
      s += poly(
        r1(x + w) + ',' + r1(y + 2) + ' ' +
        r1(x + w + dw) + ',' + r1(y - 6) + ' ' +
        r1(x + w + dw) + ',' + r1(y + h + 6) + ' ' +
        r1(x + w) + ',' + r1(y + h - 2),
        '#f8fafc', SLATE, 2.2
      );
    } else {
      /* Closed door with divider and handle */
      s += path('M' + r1(x + 2) + ',' + r1(y + h * 0.32) + ' H' + r1(x + w - 2), '#cbd5e1', 2);
      s += rect(x + w - 11, y + h * 0.38, 4, h * 0.24, SLATE, null, 0, 2);
      if (opts.sticker) {
        s += rect(x + 16, y + h * 0.46, 22, 18, '#fde047', AMBER, 1.4, 3);
      }
      if (opts.dial) {
        s += dot(x + w * 0.5, y + h * 0.16, 9, LIQ_PALE, BLUE) +
          path('M' + r1(x + w * 0.5) + ',' + r1(y + h * 0.16) + ' L' + r1(x + w * 0.5 + 6) + ',' + r1(y + h * 0.16 - 4), BLUE, 2.2);
      }
    }
    /* Orange door button on frame edge */
    var by = y + h * 0.26;
    if (btnOut) {
      s += rect(x + w - 3, by, 11, 10, ORANGE, '#9a3412', 1.6, 2);
    } else {
      s += rect(x + w - 7, by, 6, 10, ORANGE, '#9a3412', 1.6, 2);
    }
    /* Optional light slit along edge */
    if (opts.slit) {
      s += path('M' + r1(x + w + 1) + ',' + r1(y + 10) + ' V' + r1(y + h - 10), YELLOW, 3.5);
    }
    return s;
  }

  /** Simple switch contact diagram with dark-blue wires and orange spring button. */
  function switchDiag(x, y, w, h, pressed) {
    var s = rect(x, y, w, h, '#ffffff', SLATE, 2, 8);
    var mid = y + h * 0.56;
    /* Left & right dark-blue wires */
    s += path('M' + r1(x + 8) + ',' + r1(mid) + ' H' + r1(x + w * 0.36), NAVY, 3.5);
    s += path('M' + r1(x + w * 0.64) + ',' + r1(mid) + ' H' + r1(x + w - 8), NAVY, 3.5);
    /* Two metal contacts */
    s += dot(x + w * 0.36, mid, 4, NAVY);
    s += dot(x + w * 0.64, mid, 4, NAVY);
    /* Movable bridge & orange button */
    if (pressed) {
      /* Pushed in: contacts separated (open) */
      s += path('M' + r1(x + w * 0.34) + ',' + r1(mid + 16) + ' H' + r1(x + w * 0.66), ORANGE, 4, ' stroke-linecap="round"');
      s += rect(x + w * 0.44, y + 6, w * 0.12, 16, ORANGE, '#9a3412', 1.6, 2);
    } else {
      /* Spring pushes out: bridge touches both contacts (closed) */
      s += path('M' + r1(x + w * 0.34) + ',' + r1(mid) + ' H' + r1(x + w * 0.66), ORANGE, 4, ' stroke-linecap="round"');
      s += rect(x + w * 0.44, y - 6, w * 0.12, 20, ORANGE, '#9a3412', 1.6, 2);
    }
    return s;
  }

  /** Left-side picture for Game 1 (before guess only — shows action, NOT lamp result). */
  function lightCasePic(kind) {
    if (kind === 'open') {
      return fridgeBox(42, 34, 78, 122, { open: true, lit: false, hideLamp: true, btnOut: true });
    }
    if (kind === 'dial') {
      return fridgeBox(56, 34, 84, 122, { open: false, dial: true, btnOut: false });
    }
    if (kind === 'sticker') {
      return fridgeBox(56, 34, 84, 122, { open: false, sticker: true, btnOut: false });
    }
    if (kind === 'noPress') {
      return fridgeBox(52, 34, 84, 122, { open: false, btnOut: true });
    }
    if (kind === 'stuckMetal') {
      return switchDiag(32, 46, 136, 98, false);
    }
    /* fastOpen */
    return fridgeBox(36, 34, 76, 122, { open: true, lit: false, hideLamp: true, btnOut: true }) +
      path('M146,72 H174 M152,96 H180', SURF, 3, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: What happens to the fridge light? Answer places: [1, 0, 0, 2, 2, 1] ---------- */
  var LIGHT_OPTS = [
    q('Vẫn tắt', 'Stays off'),
    q('Sáng, đóng lại thì tắt', 'Lights, off when shut'),
    q('Sáng hoài dù cửa đóng', 'Stays on even shut')
  ];
  var LIGHT_SHORT = [
    q('Vẫn tắt', 'Stays off'),
    q('Sáng rồi tắt', 'On then off'),
    q('Sáng hoài', 'Stays on')
  ];
  function lCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'light', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: LIGHT_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var LIGHT_CASES = [
    lCase('f1', 'open', 'Mở lấy nước', 'Open door', 1,
      q('Giả sử con mở cửa tủ mẫu ra lấy chai nước rồi đóng cửa lại. Đèn trong tủ ra sao?',
        'Suppose you open the model fridge to grab a water bottle, then close it. What happens to the light?'),
      q('Cửa mở thì lò xo đẩy nút nhô ra làm mạch kín nên đèn sáng; đóng cửa lại đè nút làm mạch hở, đèn tắt.',
        'Opening lets the spring push the switch out to close the circuit; shutting presses it in so the circuit opens.')),
    lCase('f2', 'dial', 'Chỉnh lạnh', 'Set colder', 0,
      q('Giả sử người lớn vặn nút chỉnh lạnh bên ngoài để tủ lạnh hơn, cửa vẫn đóng kín. Đèn trong tủ ra sao?',
        'Suppose an adult turns the outer dial to make the fridge colder while the door stays shut. What happens to the light?'),
      q('Cửa vẫn đóng đè nút lún vô nên mạch đèn vẫn hở; đèn vẫn tắt.',
        'The closed door still presses the switch in, keeping the light circuit open, so the light stays off.')),
    lCase('f3', 'sticker', 'Dán hình', 'Add sticker', 0,
      q('Giả sử con dán thêm một tấm hình lên mặt ngoài cánh cửa đang đóng kín. Đèn trong tủ ra sao?',
        'Suppose you stick a picture on the outside of the closed door. What happens to the light?'),
      q('Dán hình bên ngoài không làm nút cửa nhô ra nên mạch đèn vẫn hở; đèn vẫn tắt.',
        'A sticker outside does not release the door switch, so the circuit stays open and the light stays off.')),
    lCase('f4', 'noPress', 'Nút nhô ra', 'Switch out', 2,
      q('Giả sử lò xo giữ nút nhô ra và cánh cửa đóng lại nhưng không đè tới nút. Đèn trong tủ ra sao?',
        'Suppose the spring holds the switch out and the closed door fails to press it. What happens to the light?'),
      q('Nút không bị đè lún nên mạch vẫn kín; đèn sáng hoài dù cửa đã đóng.',
        'Because the switch stays out, the circuit stays closed and the light stays on even with the door shut.')),
    lCase('f5', 'stuckMetal', 'Miếng dính', 'Stuck on', 2,
      q('Giả sử hai miếng kim loại bên trong nút dính chặt vô nhau không tách ra được. Đèn trong tủ ra sao?',
        'Suppose the two metal contacts inside the switch stick together and cannot separate. What happens to the light?'),
      q('Hai miếng kim loại dính chặt nên mạch luôn kín; đèn sáng hoài dù cửa đóng.',
        'Stuck contacts keep the circuit closed all the time, so the light stays on even when the door shuts.')),
    lCase('f6', 'fastOpen', 'Mở nhanh', 'Open fast', 1,
      q('Giả sử con mở cửa tủ mẫu thật nhanh rồi lát sau đóng kín lại. Đèn trong tủ ra sao?',
        'Suppose you pull the model fridge door open very fast and later shut it tightly. What happens to the light?'),
      q('Mở nhanh hay chậm thì nút vẫn nhô ra làm mạch kín cho đèn sáng; đóng kín lại thì mạch hở, đèn tắt.',
        'Fast or slow, opening releases the switch to close the circuit; shutting presses it back in to open the circuit.'))
  ];

  /* ---------- Game 2: Which part is this? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var PART_OPTS = [
    q('A. Nút cửa', 'A. Door switch'),
    q('B. Dây dẫn', 'B. Wire'),
    q('C. Đèn', 'C. Lamp')
  ];
  var PART_ROWS = [
    ['A', 'Nút cửa', 'Door switch'],
    ['B', 'Dây dẫn', 'Wire'],
    ['C', 'Đèn', 'Lamp']
  ];
  function pCase(id, badgeVi, badgeEn, answer, ask, why) {
    return {
      id: id, game: 'part', badge: q(badgeVi, badgeEn),
      keys: [0, 1, 2], opts: PART_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var PART_CASES = [
    pCase('p1', 'bị cửa đè lún vô', 'pushed in by door', 0,
      q('Bộ phận nào “bị cánh cửa đè lún vô” khi ta đóng cửa tủ lạnh?',
        'Which part is “pushed in by the door” when you close the fridge?'),
      q('Nút cửa ở mép khung bị cánh cửa đè lún vô để làm hở mạch.',
        'The door switch on the frame is pushed in by the door to open the circuit.')),
    pCase('p2', 'điện → ánh sáng', 'electricity → light', 2,
      q('Bộ phận nào “biến điện năng thành ánh sáng” bên trong tủ lạnh?',
        'Which part “turns electrical energy into light” inside the fridge?'),
      q('Bóng đèn nhờ tác dụng phát sáng của dòng điện mà chiếu sáng bên trong tủ.',
        'The lamp uses the light effect of electric current to brighten the inside of the fridge.')),
    pCase('p3', 'ấm lên và sáng', 'warms and glows', 2,
      q('Bộ phận nào “hơi ấm lên khi có dòng điện chạy qua lâu, và phát sáng”?',
        'Which part “warms up slightly during long current flow and gives off light”?'),
      q('Bóng đèn vừa có tác dụng phát sáng vừa toả ra một phần nhiệt lượng.',
        'The lamp both gives off light and releases some heat when current runs through it.')),
    pCase('p4', 'lõi kim loại, vỏ nhựa', 'metal core, plastic', 1,
      q('Bộ phận nào “có lõi kim loại, vỏ nhựa bọc ngoài”?',
        'Which part “has a metal core wrapped in a plastic cover”?'),
      q('Dây dẫn có lõi kim loại để dẫn dòng điện và lớp vỏ nhựa cách điện bên ngoài.',
        'A wire has a metal core to carry current and an insulating plastic coat outside.')),
    pCase('p5', 'nối các bộ phận', 'links the parts', 1,
      q('Bộ phận nào “nối các bộ phận của mạch lại với nhau”?',
        'Which part “connects the parts of the circuit together”?'),
      q('Dây dẫn nối nguồn điện, nút cửa và bóng đèn thành một mạch điện.',
        'Wires connect the power source, door switch, and lamp into one circuit.')),
    pCase('p6', 'có lò xo đẩy nhô ra', 'spring pushes out', 0,
      q('Bộ phận nào “có lò xo đẩy cho nhô ra” khi ta mở cánh cửa tủ?',
        'Which part “has a spring that pushes it out” when the door opens?'),
      q('Nút cửa có lò xo đẩy nhô ra khi cánh cửa rời đi, giúp hai miếng kim loại chạm nhau.',
        'The door switch has a spring that pushes it out as the door opens, bringing its contacts together.'))
  ];

  var GAMES = [
    {
      id: 'light', task: 'p8ld-t1',
      name: q('Đèn trong tủ ra sao?', 'What happens to the fridge light?'),
      rule: q('Tủ mẫu giả sử: có điện, bóng tốt, cửa đang đóng kín, đèn tắt. Mỗi ca đổi đúng một thứ; đoán đèn ra sao.',
        'Made-up model fridge: powered, good bulb, door shut, light off. Each case changes one thing; predict the light.'),
      cases: LIGHT_CASES
    },
    {
      id: 'part', task: 'p8ld-t2',
      name: q('Bộ phận nào đây?', 'Which part is this?'),
      rule: q('Đọc mô tả một bộ phận trong mạch đèn tủ lạnh rồi chọn: A. Nút cửa, B. Dây dẫn, hay C. Đèn.',
        'Read each clue about the fridge light circuit and pick: A. Door switch, B. Wire, or C. Lamp.'),
      cases: PART_CASES
    }
  ];

  var NEED = 4;

  function drawLight(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += lightCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'off' : c.answer === 1 ? 'toggle' : 'always-on';
      s += '<g class="found" data-state="' + st + '">';
      if (c.answer === 0) {
        s += lampIcon(300, 92, 26, false);
      } else if (c.answer === 1) {
        s += lampIcon(266, 92, 20, true) + lampIcon(334, 92, 20, false);
      } else {
        s += lampIcon(300, 92, 26, true);
      }
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Đèn ra sao?', 'Light state?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = LIGHT_SHORT[c.answer];
      var rCol = c.answer === 0 ? SLATE : c.answer === 1 ? '#15803d' : ORANGE;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawPart(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    s += rect(14, 8, 372, 56, '#ffffff', SURF, 2.2, 10) +
      KL.svg.t(200, 32, c.badge.vi, c.badge.en, { size: 22, weight: 800, fill: BLUE });
    if (done) {
      s += '<rect class="best" x="12" y="' + (74 + 66 * c.answer) + '" width="376" height="60" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    PART_ROWS.forEach(function (row, i) {
      var yc = 104 + 66 * i;
      var col = done && i === c.answer ? '#15803d' : INK;
      s += rect(22, yc - 20, 40, 40, LIQ_PALE, SLATE, 1.8, 8) +
        KL.svg.t(42, yc + 8, row[0], row[0], { size: 22, weight: 800, fill: INK }) +
        KL.svg.t(208, yc - 4, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + PART_ROWS.map(function (_, i) {
        var yc = 104 + 66 * i;
        return i === c.answer ? checkMark(364, yc) : crossMark(364, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'light' ? drawLight(c, done) : drawPart(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-fridge-light-w', '.p8ld .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8ld .wk-seg{flex-wrap:wrap}.p8ld .wk-seg button{min-height:46px;min-width:48px}.p8ld .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8ld'), redraw = [];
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

    var pic = KL.svg.create(400, 280, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: now().opts[i] };
      },
      function (i) {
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
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      var c = now();
      pic.setAttribute('viewBox', c.game === 'light' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, LIGHT_CASES: LIGHT_CASES, PART_CASES: PART_CASES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, poly: poly,
      lampIcon: lampIcon, fridgeBox: fridgeBox, switchDiag: switchDiag,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('p8-fridge-light/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

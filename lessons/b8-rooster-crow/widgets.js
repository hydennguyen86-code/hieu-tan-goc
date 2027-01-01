/* Widget for b8-rooster-crow: (1) whether a supposed sample flock of roosters (normally
 * crowing first at 4 AM, already settled into the change for weeks) crows earlier than 4 AM,
 * about the same, or later than 4 AM after one change: season with earlier sunrise, season
 * with later sunrise, coop light turning on 1 hour later for weeks, changing feeder colour,
 * changing the notebook used to record times, coop light turning on 1 hour earlier for weeks;
 * (2) reading six real-world clues about rooster crowing (perching high and stretching neck,
 * subordinate staying quiet until the top rooster crows, crowing at noon when a strange car
 * enters the yard, mainly roosters crowing while hens cluck, two roosters in neighbouring
 * yards crowing back and forth, wild junglefowl crowing before dawn too).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|phút|ngày|tuần|hồi|con|nhà|m|câu|lần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (AM|PM|h|min|days?|weeks?|crows?|birds?|roosters?|houses?|m|cases?|times?|hours?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  /* ---------- pure SVG drawing helpers ---------- */
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    NIGHT = '#1e3a5f', DAY = '#bae6fd', SUN = '#facc15', MOON = '#fef08a',
    ROOSTER = '#9a3412', COMB = '#dc2626', TAIL = '#1e293b',
    HEN = '#ca8a04', HEN_COMB = '#ef4444', CLOCK = '#f97316',
    ARC = '#64748b', WOOD = '#92400e', GRASS = '#22c55e',
    GREEN = '#15803d', BLUE = '#1d4ed8', RED = '#dc2626', AMBER = '#d97706';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, deg) {
    var tr = deg ? ' transform="rotate(' + r1(deg) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + tr + '/>';
  }
  function poly(pts, fill, stroke, sw) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '" stroke-linejoin="round"' : '') + '/>';
  }

  /** Night sky background with dark-blue fill and yellow crescent moon. */
  function nightSky(x, y, w, h, mx, my, mr) {
    var r = mr || 10, cx = mx || (x + w - 24), cy = my || (y + 22);
    return rect(x, y, w, h, NIGHT, null, 0, 8) +
      dot(cx, cy, r, MOON) +
      dot(cx + r * 0.45, cy - r * 0.25, r * 0.85, NIGHT);
  }

  /** Day sky background with light-blue fill and yellow sun with rays. */
  function daySky(x, y, w, h, sx, sy, sr) {
    var r = sr || 11, cx = sx || (x + w - 26), cy = sy || (y + 24);
    var rays = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      rays += path('M' + r1(cx + Math.cos(a) * (r + 3)) + ',' + r1(cy + Math.sin(a) * (r + 3)) +
        ' L' + r1(cx + Math.cos(a) * (r + 7)) + ',' + r1(cy + Math.sin(a) * (r + 7)), AMBER, 1.8, ' stroke-linecap="round"');
    }
    return rect(x, y, w, h, DAY, null, 0, 8) + rays + dot(cx, cy, r, SUN, AMBER);
  }

  /** Three grey crowing arcs emitted from (x, y) toward dir (+1 right, -1 left). */
  function crowArcs(x, y, s, dir) {
    var k = s || 1, d = dir || 1, out = '';
    [8, 15, 22].forEach(function (rad) {
      var rx = x + d * rad * k;
      out += path(
        'M' + r1(rx - d * 3 * k) + ',' + r1(y - rad * 0.48 * k) +
        ' Q' + r1(rx + d * 4 * k) + ',' + r1(y) +
        ' ' + r1(rx - d * 3 * k) + ',' + r1(y + rad * 0.48 * k),
        ARC, r1(2 * k), ' stroke-linecap="round"'
      );
    });
    return out;
  }

  /** Small orange internal body clock circle (ONLY for teaching SVGs, never question SVGs). */
  function bodyClock(cx, cy, r) {
    var k = r || 7;
    return dot(cx, cy, k, CLOCK, '#ffffff') +
      path('M' + r1(cx) + ',' + r1(cy) + ' V' + r1(cy - k * 0.55) +
        ' M' + r1(cx) + ',' + r1(cy) + ' L' + r1(cx + k * 0.45) + ',' + r1(cy + k * 0.2),
        '#ffffff', 1.6, ' stroke-linecap="round"');
  }

  /** Rooster: brown-red body, red comb, curved blue-black tail.
   *  opts: { flip, crowing, clock, stretched } */
  function rooster(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var out = '';
    /* Legs */
    out += path(
      'M' + r1(cx - dir * 3 * k) + ',' + r1(cy + 8 * k) + ' L' + r1(cx - dir * 4 * k) + ',' + r1(cy + 19 * k) +
      ' M' + r1(cx + dir * 4 * k) + ',' + r1(cy + 8 * k) + ' L' + r1(cx + dir * 5 * k) + ',' + r1(cy + 19 * k),
      AMBER, r1(2 * k), ' stroke-linecap="round"'
    );
    /* Curved blue-black tail plumes */
    out += path(
      'M' + r1(cx - dir * 11 * k) + ',' + r1(cy - 2 * k) +
      ' Q' + r1(cx - dir * 24 * k) + ',' + r1(cy - 18 * k) + ' ' + r1(cx - dir * 26 * k) + ',' + r1(cy - 2 * k) +
      ' M' + r1(cx - dir * 12 * k) + ',' + r1(cy + 1 * k) +
      ' Q' + r1(cx - dir * 27 * k) + ',' + r1(cy - 10 * k) + ' ' + r1(cx - dir * 23 * k) + ',' + r1(cy + 7 * k),
      TAIL, r1(4.2 * k), ' stroke-linecap="round"'
    );
    /* Brown-red body */
    out += oval(cx, cy, 13 * k, 9 * k, ROOSTER, LINE, -8 * dir);
    /* Wing */
    out += oval(cx - dir * 2 * k, cy + 1 * k, 7.5 * k, 4.5 * k, '#7c2d12', LINE, -6 * dir);
    /* Neck & Head */
    var ny = o.stretched ? cy - 16 * k : cy - 11 * k;
    var hx = cx + dir * (o.stretched ? 10 : 11) * k;
    out += path('M' + r1(cx + dir * 8 * k) + ',' + r1(cy - 3 * k) + ' L' + r1(hx) + ',' + r1(ny),
      ROOSTER, r1(6.5 * k), ' stroke-linecap="round"');
    out += dot(hx, ny, 5.2 * k, ROOSTER, LINE);
    /* Red comb on top of head */
    out += dot(hx - dir * 2 * k, ny - 6 * k, 2.4 * k, COMB) +
      dot(hx + dir * 0.5 * k, ny - 7 * k, 2.6 * k, COMB) +
      dot(hx + dir * 3 * k, ny - 5.5 * k, 2.1 * k, COMB);
    /* Red wattle */
    out += dot(hx + dir * 3.5 * k, ny + 4.5 * k, 2.2 * k, COMB);
    /* Beak */
    out += poly(
      r1(hx + dir * 4.5 * k) + ',' + r1(ny - 1.5 * k) + ' ' +
      r1(hx + dir * 10.5 * k) + ',' + r1(ny + (o.crowing ? -2 : 0.8) * k) + ' ' +
      r1(hx + dir * 4.5 * k) + ',' + r1(ny + 2.5 * k),
      SUN, LINE, r1(0.9 * k)
    );
    /* Eye */
    out += dot(hx + dir * 1.8 * k, ny - 0.8 * k, 1.2 * k, '#ffffff');
    /* Optional orange body clock (teaching SVGs only) */
    if (o.clock) out += bodyClock(cx + dir * 1 * k, cy, 6.2 * k);
    /* Optional 3 grey crowing arcs */
    if (o.crowing) out += crowArcs(hx + dir * 11 * k, ny - 1 * k, k * 0.9, dir);
    return out;
  }

  /** Hen: yellow-brown body, small comb, short tail. */
  function hen(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1, out = '';
    out += path(
      'M' + r1(cx - dir * 2 * k) + ',' + r1(cy + 7 * k) + ' L' + r1(cx - dir * 3 * k) + ',' + r1(cy + 16 * k) +
      ' M' + r1(cx + dir * 3 * k) + ',' + r1(cy + 7 * k) + ' L' + r1(cx + dir * 4 * k) + ',' + r1(cy + 16 * k),
      AMBER, r1(1.8 * k), ' stroke-linecap="round"'
    );
    out += poly(
      r1(cx - dir * 9 * k) + ',' + r1(cy) + ' ' +
      r1(cx - dir * 16 * k) + ',' + r1(cy - 6 * k) + ' ' +
      r1(cx - dir * 14 * k) + ',' + r1(cy + 4 * k),
      '#a16207', LINE, r1(1.1 * k)
    );
    out += oval(cx, cy, 11 * k, 7.8 * k, HEN, LINE);
    var hx = cx + dir * 9.5 * k, hy = cy - 7.5 * k;
    out += dot(hx, hy, 4.4 * k, HEN, LINE);
    out += dot(hx + dir * 0.5 * k, hy - 4.8 * k, 1.8 * k, HEN_COMB);
    out += poly(
      r1(hx + dir * 3.8 * k) + ',' + r1(hy - 1.2 * k) + ' ' +
      r1(hx + dir * 8.5 * k) + ',' + r1(hy + 0.6 * k) + ' ' +
      r1(hx + dir * 3.8 * k) + ',' + r1(hy + 2 * k),
      SUN, LINE, r1(0.8 * k)
    );
    out += dot(hx + dir * 1.4 * k, hy - 0.6 * k, 1.1 * k, INK);
    return out;
  }

  /** Simple clock dial showing hour h (0..12). */
  function clockFace(cx, cy, r, hour, accent) {
    var rad = r || 20, col = accent || INK;
    var ang = (hour % 12) * Math.PI / 6 - Math.PI / 2;
    return dot(cx, cy, rad, '#ffffff', col) +
      path('M' + r1(cx) + ',' + r1(cy) + ' L' + r1(cx) + ',' + r1(cy - rad * 0.68), col, 2.2, ' stroke-linecap="round"') +
      path('M' + r1(cx) + ',' + r1(cy) + ' L' + r1(cx + Math.cos(ang) * rad * 0.5) + ',' + r1(cy + Math.sin(ang) * rad * 0.5),
        col, 2.8, ' stroke-linecap="round"') +
      dot(cx, cy, 2.2, col);
  }

  function lampBulb(cx, cy, s, on) {
    var k = s || 1;
    return path('M' + r1(cx) + ',' + r1(cy - 18 * k) + ' V' + r1(cy - 8 * k), LINE, 2) +
      dot(cx, cy, 8 * k, on ? SUN : '#e2e8f0', LINE) +
      (on ? path('M' + r1(cx - 12 * k) + ',' + r1(cy + 10 * k) + ' L' + r1(cx - 16 * k) + ',' + r1(cy + 16 * k) +
        ' M' + r1(cx) + ',' + r1(cy + 12 * k) + ' V' + r1(cy + 19 * k) +
        ' M' + r1(cx + 12 * k) + ',' + r1(cy + 10 * k) + ' L' + r1(cx + 16 * k) + ',' + r1(cy + 16 * k), AMBER, 1.8, ' stroke-linecap="round"') : '');
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Crowing earlier or later? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var TIME_OPTS = [
    q('Sớm hơn 4 giờ', 'Earlier than 4 AM'),
    q('Gần như vẫn thế', 'About the same'),
    q('Trễ hơn 4 giờ', 'Later than 4 AM')
  ];
  function tCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'time', kind: kind, tag: tag, keys: [0, 1, 2], opts: TIME_OPTS, answer: answer, ask: ask, why: why };
  }
  var TIME_CASES = [
    tCase('t1', 'sunEarly', q('mặt trời mọc sớm hơn', 'sunrise earlier'), 0,
      q('Giả sử đàn gà mẫu gáy lúc 4 giờ sáng. Sang mùa mặt trời mọc sớm hơn và đàn gà đã quen mấy tuần rồi, tiếng gáy đầu tiên đổi ra sao?',
        'Suppose a sample flock crows at 4 AM. In a season with earlier sunrise after weeks to settle, how does the first crow shift?'),
      q('Gà đã quen với nắng lên sớm hơn nên giả sử nó gáy sớm hơn 4 giờ sáng.',
        'Settled into earlier sunrise, it is assumed to crow earlier than 4 AM.')),
    tCase('t2', 'sunLate', q('mặt trời mọc trễ hơn', 'sunrise later'), 2,
      q('Giả sử đàn gà mẫu gáy lúc 4 giờ sáng. Sang mùa mặt trời mọc trễ hơn và đàn gà đã quen mấy tuần rồi, tiếng gáy đầu tiên đổi ra sao?',
        'Suppose a sample flock crows at 4 AM. In a season with later sunrise after weeks to settle, how does the first crow shift?'),
      q('Gà đã quen với nắng lên trễ hơn nên giả sử nó gáy trễ hơn 4 giờ sáng.',
        'Settled into later sunrise, it is assumed to crow later than 4 AM.')),
    tCase('t3', 'lampLate', q('đèn chuồng bật trễ 1 giờ', 'coop light 1 h later'), 2,
      q('Giả sử đàn gà mẫu gáy lúc 4 giờ sáng. Suốt mấy tuần liền đèn chuồng bật trễ hơn 1 giờ, tiếng gáy đầu tiên đổi ra sao?',
        'Suppose a sample flock crows at 4 AM. For weeks the coop light turns on 1 hour later. How does the first crow shift?'),
      q('Ánh sáng đèn đều đặn suốt mấy tuần kéo nhịp gà lùi lại, nên giả sử nó gáy trễ hơn 4 giờ.',
        'Steady later lighting for weeks shifts its rhythm later, so it is assumed to crow after 4 AM.')),
    tCase('t4', 'feederColor', q('đổi màu máng ăn', 'new feeder colour'), 1,
      q('Giả sử đàn gà mẫu gáy lúc 4 giờ sáng. Người nuôi thay máng ăn màu xanh sang màu vàng, giờ sáng không đổi. Tiếng gáy đầu tiên ra sao?',
        'Suppose a sample flock crows at 4 AM. The keeper swaps a blue feeder for a yellow one while dawn stays the same. How does the first crow shift?'),
      q('Màu máng ăn không đổi giờ sáng nên giả sử tiếng gáy đầu tiên vẫn quanh 4 giờ.',
        'Feeder colour does not shift daylight, so the first crow stays around 4 AM.')),
    tCase('t5', 'notebook', q('đổi cuốn sổ ghi giờ', 'new log notebook'), 1,
      q('Giả sử đàn gà mẫu gáy lúc 4 giờ sáng. Người theo dõi đổi sang cuốn sổ mới để ghi giờ gáy, mọi thứ quanh chuồng giữ nguyên. Giờ gáy ra sao?',
        'Suppose a sample flock crows at 4 AM. The observer switches to a new notebook while everything around the coop stays the same. How does the first crow shift?'),
      q('Đổi cuốn sổ không đụng tới ánh sáng hay nhịp của gà, nên giả sử giờ gáy vẫn quanh 4 giờ.',
        'A new notebook does not touch light or the rooster’s rhythm, so crowing stays around 4 AM.')),
    tCase('t6', 'lampEarly', q('đèn chuồng bật sớm 1 giờ', 'coop light 1 h earlier'), 0,
      q('Giả sử đàn gà mẫu gáy lúc 4 giờ sáng. Suốt mấy tuần liền đèn chuồng bật sớm hơn 1 giờ, tiếng gáy đầu tiên đổi ra sao?',
        'Suppose a sample flock crows at 4 AM. For weeks the coop light turns on 1 hour earlier. How does the first crow shift?'),
      q('Đèn bật sớm đều đặn suốt mấy tuần kéo nhịp gà lên sớm, nên giả sử nó gáy sớm hơn 4 giờ.',
        'Steady earlier lighting for weeks pulls its rhythm earlier, so it is assumed to crow before 4 AM.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [1, 2, 2, 0, 0, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['sunLook', q('nhìn mặt trời', 'look for the sun')],
      ['farSound', q('tiếng đi xa hơn', 'sound carries far')],
      ['coolWind', q('hóng gió mát', 'cool in the breeze')]
    ], 1,
      q('Con gà trống nhảy lên cọc hàng rào cao, vươn thẳng cổ rồi mới cất tiếng gáy. Dấu này nói gì?',
        'A rooster hops onto a tall fence post, stretches its neck high, and crows. What does this clue say?'),
      q('Đứng trên chỗ cao và vươn cổ giúp tiếng gáy vang xa hơn tới các sân quanh đó (Ý B).',
        'Perching high and stretching its neck helps the crow carry farther across nearby yards (Choice B).')),
    cCase('u2', [
      ['stillSleep', q('còn ngủ quên', 'still fast asleep')],
      ['soreThroat', q('đau họng mệt', 'too tired to crow')],
      ['waitTop', q('giữ thứ bậc đàn', 'keeps flock rank')]
    ], 2,
      q('Con gà trống đứng sau đã mở mắt nhưng vẫn im lặng chờ con đầu đàn gáy xong mới cất tiếng. Dấu này nói gì?',
        'A lower-ranked rooster is already awake yet stays quiet until the top rooster crows first. What does this clue say?'),
      q('Trong đàn gà trống có thứ bậc rõ rệt: con đứng sau thường chờ con đầu đàn gáy trước (Ý C).',
        'Roosters in a small group keep a clear rank: lower birds wait for the top rooster to crow first (Choice C).')),
    cCase('u3', [
      ['wrongTime', q('nhầm thành sáng', 'thinks it is dawn')],
      ['askFood', q('đòi thêm thóc', 'asking for grain')],
      ['oddEvent', q('có chuyện lạ', 'reacts to change')]
    ], 2,
      q('Giữa trưa nắng chang chang, có chiếc xe lạ chạy vô sân thì con gà trống gáy vang. Dấu này nói gì?',
        'At bright midday, an unfamiliar car rolls into the yard and the rooster crows loudly. What does this clue say?'),
      q('Tiếng gáy không chỉ có lúc sáng sớm; khi có chuyện lạ vô chỗ của mình gà cũng gáy (Ý C).',
        'Crowing is not only for dawn; an odd event in its space also sets the rooster crowing (Choice C).')),
    cCase('u4', [
      ['maleCrow', q('gáy là con trống', 'roosters do crow')],
      ['henShy', q('mái sợ ồn ào', 'hens fear noise')],
      ['henNoVoice', q('mái không kêu', 'hens stay silent')]
    ], 0,
      q('Trong cả đàn gà sau vườn, hầu như chỉ nghe gà trống gáy vang, còn gà mái chỉ cục tác. Dấu này nói gì?',
        'In the whole backyard flock, almost only roosters crow loudly while hens cluck. What does this clue say?'),
      q('Tiếng gáy là tín hiệu giữ chỗ chủ yếu của con trống, còn gà mái phát ra tiếng gọi khác (Ý A).',
        'Loud crowing is mainly the rooster’s territory call, while hens use other calls like clucking (Choice A).')),
    cCase('u5', [
      ['ownSpot', q('báo chỗ có chủ', 'marks its space')],
      ['callPlay', q('rủ nhau đi ăn', 'invites to eat')],
      ['tellTime', q('nhắc giờ mọc', 'shares the time')]
    ], 0,
      q('Hai con gà trống ở hai sân hàng xóm cứ nghe bên này gáy là bên kia gáy đáp lại ngay. Dấu này nói gì?',
        'Two roosters in neighbouring yards crow back and forth as soon as one hears the other. What does this clue say?'),
      q('Chúng gáy đáp lại để báo cho nhau biết mỗi sân đều đã có chủ (Ý A).',
        'They crow back and forth to signal that each yard already has an owner (Choice A).')),
    cCase('u6', [
      ['copyFarm', q('học từ gà nhà', 'copied farm birds')],
      ['inborn', q('nhịp có sẵn', 'built-in rhythm')],
      ['hearClock', q('nghe tiếng chuông', 'heard a bell')]
    ], 1,
      q('Gà rừng sống sâu trong rừng, không ở gần nhà dân, cũng cất tiếng gáy trước khi trời sáng. Dấu này nói gì?',
        'Wild junglefowl deep in the forest, far from any village, also crow before dawn. What does this clue say?'),
      q('Nhịp gáy trước lúc sáng có sẵn trong loài gà, không phải do học theo người hay đồng hồ (Ý B).',
        'The pre-dawn crowing rhythm is built into the species, not learned from people or clocks (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'time', task: 'b8ki-t1',
      name: q('Gáy sớm hơn hay trễ hơn?', 'Crowing earlier or later?'),
      rule: q('Mỗi câu giả sử đổi một thứ so với đàn gà mẫu gáy lúc 4 giờ sáng, và đàn gà đã quen mấy tuần rồi. Con đoán giờ gáy đầu tiên đổi ra sao.',
        'Each case changes one thing from a supposed flock crowing at 4 AM after weeks to settle. Guess how the first crow shifts.'),
      cases: TIME_CASES
    },
    {
      id: 'clue', task: 'b8ki-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu quanh đàn gà rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue around roosters, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawTimeEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    var s = rect(18, 18, 164, 144, '#f8fafc', LINE, 2, 10);
    if (kind === 'sunEarly' || kind === 'sunLate') {
      s += daySky(22, 22, 156, 98, kind === 'sunEarly' ? 66 : 134, 62, 14) +
        rect(22, 118, 156, 40, '#dcfce7', null, 0, 4) +
        rooster(78, 128, 0.72, {}) +
        KL.svg.arrow(kind === 'sunEarly' ? 128 : 72, 46, kind === 'sunEarly' ? 88 : 112, 46, AMBER, 3.8);
    } else if (kind === 'lampLate' || kind === 'lampEarly') {
      s += nightSky(22, 22, 156, 100, 44, 44, 8) +
        rect(22, 120, 156, 38, '#fef3c7', null, 0, 4) +
        lampBulb(100, 50, 1, true) +
        rooster(68, 126, 0.7, {}) +
        clockFace(142, 92, 18, kind === 'lampEarly' ? 3 : 5, AMBER);
    } else if (kind === 'feederColor') {
      s += nightSky(22, 22, 156, 98, 150, 44, 8) +
        rect(22, 118, 156, 40, '#dcfce7', null, 0, 4) +
        rooster(66, 126, 0.72, {}) +
        rect(112, 132, 22, 12, BLUE, LINE, 1.4, 3) +
        KL.svg.arrow(136, 138, 148, 138, LINE, 2.2) +
        rect(150, 132, 22, 12, SUN, LINE, 1.4, 3);
    } else if (kind === 'notebook') {
      s += nightSky(22, 22, 156, 98, 150, 44, 8) +
        rect(22, 118, 156, 40, '#dcfce7', null, 0, 4) +
        rooster(66, 126, 0.72, {}) +
        rect(118, 102, 24, 32, '#ffffff', LINE, 1.6, 3) +
        path('M123,112 H137 M123,120 H137', SLATE, 1.8) +
        rect(148, 102, 24, 32, '#fef08a', LINE, 1.6, 3) +
        path('M153,112 H167 M153,120 H167', SLATE, 1.8);
    }
    return s;
  }

  function drawTimeResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 0 ? '#eff6ff' : ans === 2 ? '#fffbeb' : '#ffffff';
    var bd = ans === 0 ? BLUE : ans === 2 ? AMBER : LINE;
    var hr = ans === 0 ? 3 : ans === 2 ? 5 : 4;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      clockFace(282, 74, 28, hr, bd) +
      rooster(276, 132, 0.65, { crowing: true });
    if (ans === 0) {
      s += KL.svg.arrow(364, 74, 328, 74, BLUE, 4.5);
    } else if (ans === 2) {
      s += KL.svg.arrow(328, 74, 364, 74, AMBER, 4.5);
    } else {
      s += path('M330,66 H364 M330,82 H364', LINE, 4.2, ' stroke-linecap="round"');
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'sunLook') {
      s += dot(cx + 10, cy - 10, 6, SUN, AMBER) + rooster(cx - 6, cy + 6, 0.45, {});
    } else if (kind === 'farSound') {
      s += rect(cx - 12, cy + 8, 14, 10, WOOD, LINE, 1, 2) + rooster(cx - 6, cy + 1, 0.42, { stretched: true, crowing: true });
    } else if (kind === 'coolWind') {
      s += path('M' + (cx - 16) + ',' + (cy - 6) + ' H' + (cx + 12) + ' M' + (cx - 12) + ',' + (cy + 4) + ' H' + (cx + 16), '#0284c7', 2.2, ' stroke-linecap="round"');
    } else if (kind === 'stillSleep') {
      s += rooster(cx, cy + 6, 0.45, {}) + path('M' + (cx + 6) + ',' + (cy - 12) + ' H' + (cx + 14) + ' L' + (cx + 6) + ',' + (cy - 4) + ' H' + (cx + 14), SLATE, 1.6);
    } else if (kind === 'soreThroat') {
      s += rooster(cx - 2, cy + 5, 0.45, {}) + crossMark(cx + 12, cy - 8, 4.5);
    } else if (kind === 'waitTop') {
      s += rooster(cx - 10, cy + 4, 0.44, { crowing: true }) + rooster(cx + 10, cy + 6, 0.36, {});
    } else if (kind === 'wrongTime') {
      s += clockFace(cx, cy, 13, 12, LINE);
    } else if (kind === 'askFood') {
      s += rect(cx - 12, cy + 4, 24, 10, AMBER, LINE, 1.2, 3) + dot(cx - 4, cy + 1, 2, SUN) + dot(cx + 3, cy + 1, 2, SUN);
    } else if (kind === 'oddEvent') {
      s += rect(cx - 18, cy + 2, 22, 11, '#64748b', LINE, 1.1, 3) + dot(cx - 13, cy + 14, 3, INK) + dot(cx - 1, cy + 14, 3, INK) +
        rooster(cx + 10, cy + 4, 0.36, { flip: true, crowing: true });
    } else if (kind === 'maleCrow') {
      s += rooster(cx - 8, cy + 5, 0.4, { crowing: true }) + hen(cx + 11, cy + 7, 0.38, true);
    } else if (kind === 'henShy') {
      s += hen(cx, cy + 6, 0.45, false) + crossMark(cx + 12, cy - 10, 4);
    } else if (kind === 'henNoVoice') {
      s += hen(cx, cy + 6, 0.45, false) + path('M' + (cx + 8) + ',' + (cy - 2) + ' H' + (cx + 16), SLATE, 2);
    } else if (kind === 'ownSpot') {
      s += rooster(cx - 11, cy + 5, 0.36, { crowing: true }) + rooster(cx + 11, cy + 5, 0.36, { flip: true, crowing: true });
    } else if (kind === 'callPlay') {
      s += rooster(cx - 8, cy + 5, 0.38, {}) + rect(cx + 4, cy + 6, 14, 8, SUN, LINE, 1, 2);
    } else if (kind === 'tellTime') {
      s += clockFace(cx - 6, cy, 10, 5, LINE) + dot(cx + 12, cy - 8, 5, SUN, AMBER);
    } else if (kind === 'copyFarm') {
      s += rect(cx - 16, cy, 16, 14, '#fef3c7', LINE, 1.2, 2) + rooster(cx + 8, cy + 5, 0.38, {});
    } else if (kind === 'inborn') {
      s += rect(cx - 20, cy - 18, 40, 36, NIGHT, null, 0, 4) + dot(cx + 11, cy - 9, 4, MOON) +
        rooster(cx - 4, cy + 4, 0.4, { crowing: true });
    } else if (kind === 'hearClock') {
      s += clockFace(cx - 8, cy, 10, 4, AMBER) + crowArcs(cx + 4, cy, 0.45, 1);
    }
    return s;
  }

  function clueRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      clueIcon(row[0], 72, yc) +
      KL.svg.t(229, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'time') {
      s += drawTimeEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, BLUE, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawTimeResult(c.answer);
      }
      s += KL.svg.t(200, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
      return s;
    }
    if (done) {
      s += '<rect class="best" x="6" y="' + (5 + 82 * c.answer) + '" width="388" height="82" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      s += clueRow(46 + 82 * i, row, 'ABC'[i], i === c.answer, done);
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 46 + 82 * i;
        return i === c.answer ? checkMark(370, yc) : crossMark(370, yc, 7);
      }).join('') + '</g>';
    }
    return s;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('b8-rooster-crow-w', '.b8ki .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8ki .wk-seg{flex-wrap:wrap}.b8ki .wk-seg button{min-height:46px;min-width:48px}.b8ki .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8ki'), redraw = [];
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
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = draw(now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, TIME_CASES: TIME_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      nightSky: nightSky, daySky: daySky, crowArcs: crowArcs, bodyClock: bodyClock,
      rooster: rooster, hen: hen, clockFace: clockFace, lampBulb: lampBulb,
      checkMark: checkMark, crossMark: crossMark,
      INK: INK, LINE: LINE, SLATE: SLATE, NIGHT: NIGHT, DAY: DAY, SUN: SUN,
      MOON: MOON, ROOSTER: ROOSTER, COMB: COMB, TAIL: TAIL, HEN: HEN,
      CLOCK: CLOCK, ARC: ARC, WOOD: WOOD, GRASS: GRASS, GREEN: GREEN,
      BLUE: BLUE, RED: RED, AMBER: AMBER
    }
  };
  KL.registerWidget('b8-rooster-crow/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

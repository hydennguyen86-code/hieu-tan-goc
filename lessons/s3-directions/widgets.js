/* [Claude] s3-directions widgets (grade 3, Tự nhiên và Xã hội 3, Bài 26 "Xác định các phương").
 * "yard": a little crossroads seen from above (north at the top, like every map): Trường học to the north,
 * Công viên to the east (the morning Sun rises behind it), Chợ to the south, Thư viện to the west. A child stands
 * in the middle with arms out (right hand ORANGE, left hand BLUE). Buttons turn the child a quarter turn; the readout
 * says what is in front, behind, at the right hand and at the left hand. Under the map a compass: a button turns the
 * case (its letters B Đ N T turn with it) while the red end of the needle keeps pointing north.
 * Tasks (ticked by the widget): "sunrise" right hand towards the sunrise (east); "north" tap the building in the north;
 * "west" turn the compass case at least once, then tap the building in the west.
 * Pure model: KL.widgets['s3-directions/yard'].model (tests/s3-directions.test.js). The drawing kit (model.draw) is
 * shared with lesson.js so the child, the Sun and the compass look the same in the game and in the lesson.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg, T = S.t;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', ORANGE = '#f97316', BLUE = '#2563eb', GREEN = '#15803d';
  var SKIN = '#f5c9a0', HAIR = '#3f2a1d', SHIRT = '#facc15';

  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------------------------------------------------------------- pure model */
  var DIRS = ['N', 'E', 'S', 'W'];
  var ANGLE = { N: 0, E: 90, S: 180, W: 270 };          // degrees clockwise from north (north = up on the map)
  var DIR = { N: q('bắc', 'north'), E: q('đông', 'east'), S: q('nam', 'south'), W: q('tây', 'west') };
  var PLACES = [
    { id: 'school', dir: 'N', name: q('Trường học', 'School'), fill: '#fde68a', stroke: '#a16207' },
    { id: 'park', dir: 'E', name: q('Công viên', 'Park'), fill: '#bbf7d0', stroke: '#15803d' },
    { id: 'market', dir: 'S', name: q('Chợ', 'Market'), fill: '#fecaca', stroke: '#b91c1c' },
    { id: 'library', dir: 'W', name: q('Thư viện', 'Library'), fill: '#bfdbfe', stroke: '#1d4ed8' }
  ];
  var START = 180;   // the child starts facing south (the market): the right hand points west, not to the sunrise
  var TASKS = ['sunrise', 'north', 'west'];

  function norm(deg) { return ((deg % 360) + 360) % 360; }
  function dirAt(deg) { return DIRS[Math.round(norm(deg) / 90) % 4]; }
  function place(id) { for (var i = 0; i < PLACES.length; i++) if (PLACES[i].id === id) return PLACES[i]; return null; }
  function placeAt(dir) { for (var i = 0; i < PLACES.length; i++) if (PLACES[i].dir === dir) return PLACES[i]; return null; }

  var model = {
    DIRS: DIRS, ANGLE: ANGLE, DIR: DIR, PLACES: PLACES, START: START, TASKS: TASKS,
    norm: norm, dirAt: dirAt, place: place, placeAt: placeAt,
    /** Heading after a quarter turn: step +1 = turn right (clockwise), -1 = turn left. */
    turn: function (heading, step) { return norm(heading + 90 * step); },
    /** What is in front, behind, at the right hand and at the left hand of a child facing `heading`. */
    body: function (heading) {
      return { front: dirAt(heading), right: dirAt(heading + 90), back: dirAt(heading + 180), left: dirAt(heading + 270) };
    },
    /** Morning rule of the textbook: the right hand points to where the Sun rises (east). */
    sunriseOk: function (heading) { return dirAt(heading + 90) === 'E'; },
    /** The compass case turns 45° per press; the letters on the case turn with it. */
    turnCase: function (caseAngle) { return norm(caseAngle + 45); },
    /** Where the dial letter for `dir` sits (degrees clockwise from map north) when the case is turned by caseAngle. */
    letterAngle: function (dir, caseAngle) { return norm(ANGLE[dir] + caseAngle); },
    /** Where the red end of the needle points on the map: always north, whatever the case does. */
    needle: function (caseAngle) { return 0; },   // eslint-disable-line no-unused-vars
    dirOf: function (id) { var p = place(id); return p ? p.dir : null; },
    check: function (target, id) { var p = place(id); return !!p && p.dir === target; },
    /** Feedback for tapping building `id` when asked for `target` (N or W). */
    feedback: function (target, id) {
      var p = place(id);
      if (!p) return null;
      if (p.dir === target) {
        return target === 'N'
          ? q('Đúng rồi. Trường học ở phía bắc, cũng là phía trên sơ đồ.', 'Exactly. The school is in the north, which is also the top of the map.')
          : q('Đúng rồi. Dù xoay vỏ la bàn, đầu kim đỏ vẫn chỉ bắc. Thư viện ở phía tây.', 'Right. However you turn the case, the red end still points north. The library is in the west.');
      }
      var where = q(p.name.vi + ' ở phía ' + DIR[p.dir].vi + '. ', 'The ' + p.name.en.toLowerCase() + ' is in the ' + DIR[p.dir].en + '. ');
      var tip = target === 'N'
        ? q('Tay phải chỉ đông thì trước mặt là bắc, ở phía trên sơ đồ.', 'With the right hand pointing east, north is in front: the top of the map.')
        : q('Đầu kim đỏ chỉ bắc, phía trên. Phía tây ở bên trái sơ đồ.', 'The red end points north, at the top. West is on the left of the map.');
      return q(where.vi + tip.vi, where.en + tip.en);
    }
  };

  /* ---------------------------------------------------------------- drawing kit (strings) */
  function f1(n) { return +n.toFixed(1); }
  /** Point at distance r from (cx, cy) in direction deg (clockwise from up). */
  function pt(cx, cy, deg, r) { var a = deg * Math.PI / 180; return { x: f1(cx + r * Math.sin(a)), y: f1(cy - r * Math.cos(a)) }; }
  function line(a, b, color, w, dash) {
    return '<path d="M' + a.x + ',' + a.y + ' L' + b.x + ',' + b.y + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" fill="none"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function sun(cx, cy, r, color) {
    var s = '', i;
    for (i = 0; i < 8; i++) s += line(pt(cx, cy, i * 45, r + 5), pt(cx, cy, i * 45, r + 14), color || '#f59e0b', 4);
    return s + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fde047" stroke="' + (color || '#f59e0b') + '" stroke-width="3"/>';
  }
  /** Half a Sun on the horizon line y (sunrise or sunset). */
  function halfSun(cx, y, r, color) {
    var s = '', i, c = color || '#f59e0b';
    for (i = -2; i <= 2; i++) s += line(pt(cx, y, i * 36, r + 6), pt(cx, y, i * 36, r + 16), c, 4);
    return s + '<path d="M' + (cx - r) + ',' + y + ' A' + r + ',' + r + ' 0 0 1 ' + (cx + r) + ',' + y + ' Z" fill="' + (color ? '#fdba74' : '#fde047') + '" stroke="' + c + '" stroke-width="3"/>';
  }
  /** A child seen FROM ABOVE at (cx, cy), facing `heading`; right hand orange, left hand blue; green arrow = front. */
  function kidTop(cx, cy, heading, s, noArrow) {
    s = s || 1;
    var out = '';
    [[90, ORANGE, '#9a3412'], [270, BLUE, '#1e3a8a']].forEach(function (a) {
      var from = pt(cx, cy, heading + a[0], 24 * s), to = pt(cx, cy, heading + a[0], 60 * s);
      out += line(from, to, SKIN, 11 * s) + '<circle cx="' + to.x + '" cy="' + to.y + '" r="' + f1(11 * s) + '" fill="' + a[1] + '" stroke="' + a[2] + '" stroke-width="2.5"/>';
    });
    out += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + f1(30 * s) + '" ry="' + f1(15 * s) + '" fill="' + SHIRT + '" stroke="#a16207" stroke-width="2.5" transform="rotate(' + heading + ' ' + cx + ' ' + cy + ')"/>';
    var face = pt(cx, cy, heading, 9 * s);
    out += '<circle cx="' + cx + '" cy="' + cy + '" r="' + f1(17 * s) + '" fill="' + HAIR + '"/>' +
      '<ellipse cx="' + face.x + '" cy="' + face.y + '" rx="' + f1(10 * s) + '" ry="' + f1(6 * s) + '" fill="' + SKIN + '" transform="rotate(' + heading + ' ' + face.x + ' ' + face.y + ')"/>';
    if (!noArrow) {
      var a0 = pt(cx, cy, heading, 24 * s), a1 = pt(cx, cy, heading, 58 * s);
      out += S.arrow(a0.x, a0.y, a1.x, a1.y, GREEN, 4);
    }
    return out;
  }
  /** A child seen FROM BEHIND, feet at (cx, by), arms out: the right hand (orange) is on the right of the picture. */
  function kidBack(cx, by, s, opts) {
    s = s || 1; opts = opts || {};
    function X(d) { return f1(cx + d * s); }
    function Y(d) { return f1(by - d * s); }
    var arms = opts.down
      ? '<path d="M' + X(-22) + ',' + Y(96) + ' L' + X(-34) + ',' + Y(52) + ' M' + X(22) + ',' + Y(96) + ' L' + X(34) + ',' + Y(52) + '" stroke="' + SKIN + '" stroke-width="' + f1(11 * s) + '" stroke-linecap="round"/>' +
        '<circle cx="' + X(-34) + '" cy="' + Y(50) + '" r="' + f1(8 * s) + '" fill="' + SKIN + '"/><circle cx="' + X(34) + '" cy="' + Y(50) + '" r="' + f1(8 * s) + '" fill="' + SKIN + '"/>'
      : '<path d="M' + X(-22) + ',' + Y(92) + ' H' + X(-66) + ' M' + X(22) + ',' + Y(92) + ' H' + X(66) + '" stroke="' + SKIN + '" stroke-width="' + f1(11 * s) + '" stroke-linecap="round"/>' +
        '<circle cx="' + X(-70) + '" cy="' + Y(92) + '" r="' + f1(10 * s) + '" fill="' + BLUE + '" stroke="#1e3a8a" stroke-width="2.5"/>' +
        '<circle cx="' + X(70) + '" cy="' + Y(92) + '" r="' + f1(10 * s) + '" fill="' + ORANGE + '" stroke="#9a3412" stroke-width="2.5"/>';
    return '<path d="M' + X(-12) + ',' + Y(46) + ' V' + Y(4) + ' M' + X(12) + ',' + Y(46) + ' V' + Y(4) + '" stroke="#1e40af" stroke-width="' + f1(13 * s) + '" stroke-linecap="round"/>' +
      arms +
      '<rect x="' + X(-24) + '" y="' + Y(102) + '" width="' + f1(48 * s) + '" height="' + f1(58 * s) + '" rx="' + f1(12 * s) + '" fill="' + SHIRT + '" stroke="#a16207" stroke-width="2.5"/>' +
      '<circle cx="' + X(0) + '" cy="' + Y(122) + '" r="' + f1(20 * s) + '" fill="' + HAIR + '"/>' +
      (opts.pack ? '<rect x="' + X(-16) + '" y="' + Y(96) + '" width="' + f1(32 * s) + '" height="' + f1(40 * s) + '" rx="' + f1(8 * s) + '" fill="#0f766e" stroke="#134e4a" stroke-width="2"/>' : '');
  }
  /** Compass at (cx, cy), radius r. caseAngle turns the case and its letters; the needle always points up (north).
   *  letters: true = dial letters B Đ N T (class vi) / N E S W (class en) at the same spots (widget only: its CSS hides
   *  the English letters in VI+EN mode so they never overlap). */
  function compass(cx, cy, r, caseAngle, letters) {
    caseAngle = caseAngle || 0;
    var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#cbd5e1" stroke="#475569" stroke-width="5"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + f1(r * 0.88) + '" fill="#fff" stroke="#94a3b8" stroke-width="2"/>', i;
    for (i = 0; i < 8; i++) {
      var deg = caseAngle + i * 45, long = i % 2 === 0;
      s += line(pt(cx, cy, deg, r * (long ? 0.66 : 0.74)), pt(cx, cy, deg, r * 0.86), long ? '#475569' : '#94a3b8', long ? 3 : 2);
    }
    var mark = pt(cx, cy, caseAngle, r * 0.95);   // a small notch on the case at its "B" mark, so a turn shows
    s += '<circle cx="' + mark.x + '" cy="' + mark.y + '" r="' + f1(r * 0.06) + '" fill="' + RED + '"/>';
    var tip = pt(cx, cy, 0, r * (letters ? 0.46 : 0.82)), tail = pt(cx, cy, 180, r * (letters ? 0.46 : 0.82)), w = r * 0.12;
    s += '<path data-role="needle-red" d="M' + f1(cx - w) + ',' + cy + ' L' + tip.x + ',' + tip.y + ' L' + f1(cx + w) + ',' + cy + ' Z" fill="' + RED + '" stroke="#7f1d1d" stroke-width="2"/>' +
      '<path d="M' + f1(cx - w) + ',' + cy + ' L' + tail.x + ',' + tail.y + ' L' + f1(cx + w) + ',' + cy + ' Z" fill="#94a3b8" stroke="#475569" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + f1(r * 0.07) + '" fill="#334155"/>';
    /* Dial letters last and outside the needle, so the needle never hides B or N. */
    if (letters) {
      var VI = { N: 'B', E: 'Đ', S: 'N', W: 'T' };
      DIRS.forEach(function (d) {
        var p = pt(cx, cy, model.letterAngle(d, caseAngle), r * 0.62), a = ' x="' + p.x + '" y="' + f1(p.y + 9) + '" text-anchor="middle" font-size="26" font-weight="900" fill="' + (d === 'N' ? RED : INK) + '"';
        s += '<g class="bi-svg" data-letter="' + d + '"><text class="vi"' + a + '>' + VI[d] + '</text><text class="en"' + a + '>' + d + '</text></g>';
      });
    }
    return s;
  }
  /** North arrow: red arrow pointing up from (x, y0) to (x, y1) with "B" / "N". */
  function northArrow(x, y0, y1, labelX, labelY) {
    return S.arrow(x, y0, x, y1, RED, 5) + T(labelX, labelY, 'B', 'N', { size: 26, weight: 900, fill: RED });
  }
  function building(p, x, y, w, h, extra) {
    return '<g data-place="' + p.id + '"' + (extra || '') + '><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + p.fill + '" stroke="' + p.stroke + '" stroke-width="3"/>' +
      T(x + w / 2, y + 27, p.name.vi, p.name.en, { size: 22, weight: 800, fill: INK }) + '</g>';
  }

  var BOX = { N: [135, 8, 130, 60], E: [276, 190, 120, 60], S: [135, 352, 130, 60], W: [4, 190, 120, 60] };
  var C = { x: 200, y: 220 }, EDGE = { N: 148, E: 72, S: 128, W: 72 };
  /** The whole map of the widget (viewBox 400 × 420). opts: { heading, picked, interactive } */
  function yardSvg(opts) {
    opts = opts || {};
    var heading = opts.heading == null ? START : opts.heading, s = '';
    s += '<rect x="178" y="68" width="44" height="284" fill="#e2e8f0"/><rect x="124" y="198" width="152" height="44" fill="#e2e8f0"/>';
    s += northArrow(52, 150, 40, 92, 80);
    s += sun(334, 100, 17) + T(330, 150, 'Mặt Trời mọc', 'Sunrise', { size: 22, weight: 700, fill: '#b45309' });
    var b = model.body(heading), rh = pt(C.x, C.y, heading + 90, 72), rEnd = pt(C.x, C.y, heading + 90, EDGE[b.right]);
    if (EDGE[b.right] > 76) s += line(rh, rEnd, ORANGE, 4, '8 7');
    PLACES.forEach(function (p) {
      var r = BOX[p.dir], pick = opts.picked === p.id;
      s += building(p, r[0], r[1], r[2], r[3], opts.interactive ? ' role="button" tabindex="0" aria-label="' + S.esc(p.name.vi + ' / ' + p.name.en) + '" style="cursor:pointer"' : '');
      if (pick) s += '<rect x="' + (r[0] - 3) + '" y="' + (r[1] - 3) + '" width="' + (r[2] + 6) + '" height="' + (r[3] + 6) + '" rx="14" fill="none" stroke="' + INK + '" stroke-width="4" stroke-dasharray="8 5" pointer-events="none"/>';
    });
    s += kidTop(C.x, C.y, heading, 1);
    return '<svg viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="420" rx="16" fill="#f0fdf4"/>' + s + '</svg>';
  }
  function compassSvg(caseAngle) {
    return '<svg viewBox="0 0 400 230" xmlns="http://www.w3.org/2000/svg" class="s3d-compass"><rect width="400" height="230" rx="16" fill="#f8fafc"/>' +
      compass(200, 115, 104, caseAngle, true) + '</svg>';
  }

  model.draw = { pt: pt, line: line, sun: sun, halfSun: halfSun, kidTop: kidTop, kidBack: kidBack, compass: compass, northArrow: northArrow,
    building: building, yardSvg: yardSvg, compassSvg: compassSvg,
    C: { INK: INK, MUTED: MUTED, RED: RED, ORANGE: ORANGE, BLUE: BLUE, GREEN: GREEN, SKIN: SKIN, HAIR: HAIR, SHIRT: SHIRT } };

  /* ---------------------------------------------------------------- widget */
  function yard(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { heading: START, caseAngle: 0, caseTurned: false, picked: null, done: {} };
    KL.ui.addStyle('s3-directions', '.s3d-lab .wk-btn{min-height:48px;font-size:1rem}.s3d-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.s3d-fig{max-width:440px;margin:.5rem auto 0}.s3d-fig svg{display:block;width:100%;height:auto}' +
      '.s3d-fig [data-place]:focus{outline:none}.s3d-fig [data-place]:focus rect{stroke-width:6}' +
      'html[data-lang="both"] .s3d-compass text.en{display:none}' +
      '.s3d-body{display:grid;grid-template-columns:1fr 1fr;gap:.4rem;margin-top:.5rem}.s3d-body .wk-value{font-size:.95rem}' +
      '.s3d-dot{display:inline-block;width:.8em;height:.8em;border-radius:50%;margin-right:.3em;vertical-align:-.05em}');
    var wrap = h('div.s3d-lab');
    host.appendChild(wrap);

    function btn(role, label, onclick) { return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: onclick }, bi(label)); }
    function fig(alt) { return h('div.s3d-fig', { role: 'group', 'aria-label': KL.i18n.plain(alt) }); }

    var mapFig = fig({ vi: 'Sơ đồ ngã tư nhìn từ trên xuống, phía bắc ở trên', en: 'A crossroads seen from above, north at the top' });
    var bodyBox = h('div.s3d-body', { 'data-role': 'body', 'aria-live': 'polite' });
    var ask = h('div.wk-msg', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var compFig = fig({ vi: 'La bàn: đầu kim màu đỏ chỉ phía bắc', en: 'Compass: the red end of the needle points north' });

    wrap.appendChild(h('div.s3d-row', null, [
      btn('turn-left', { vi: '↺ Xoay trái', en: '↺ Turn left' }, function () { turn(-1); }),
      btn('turn-right', { vi: 'Xoay phải ↻', en: 'Turn right ↻' }, function () { turn(1); })
    ]));
    wrap.appendChild(mapFig);
    wrap.appendChild(bodyBox);
    wrap.appendChild(ask);
    wrap.appendChild(msg);
    wrap.appendChild(h('div.s3d-row', null, [btn('case', { vi: 'Xoay vỏ la bàn', en: 'Turn the compass case' }, turnCase)]));
    wrap.appendChild(compFig);

    function say(b) { KL.ui.clear(msg).appendChild(bi(b)); }
    function done(id) { st.done[id] = true; ctx.done(id); }

    function turn(step) {
      st.heading = model.turn(st.heading, step);
      if (model.sunriseOk(st.heading)) {
        done('sunrise');
        say(q('Đúng rồi. Tay phải là đông, tay trái là tây, trước mặt là bắc, sau lưng là nam.', 'Right. Your right hand is east, left is west, in front is north, behind is south.'));
      } else {
        say(q('Mặt Trời mọc ở phía Công viên. Con xoay tiếp để tay phải (màu cam) chỉ về phía đó.', 'The Sun rises behind the park. Keep turning until the right hand (orange) points there.'));
      }
      draw();
    }
    function turnCase() {
      st.caseAngle = model.turnCase(st.caseAngle);
      st.caseTurned = true;
      say(q('Vỏ la bàn xoay, các chữ trên vỏ xoay theo. Đầu kim đỏ vẫn chỉ phía bắc.', 'The case turns and its letters turn too. The red end of the needle still points north.'));
      draw();
    }
    function target() { return !st.done.north ? 'N' : !st.done.west ? 'W' : null; }
    function tapPlace(id) {
      var p = model.place(id), t = target();
      st.picked = id;
      if (p.dir === 'N') { done('north'); say(model.feedback('N', id)); }
      else if (p.dir === 'W' && st.caseTurned) { done('west'); say(model.feedback('W', id)); }
      else if (p.dir === 'W' && t === 'W') say(q('Thư viện ở phía tây. Con bấm “Xoay vỏ la bàn” trước, rồi chạm lại nhé.', 'The library is in the west. Press “Turn the compass case” first, then tap it again.'));
      else if (t) say(model.feedback(t, id));
      else say(q(p.name.vi + ' ở phía ' + DIR[p.dir].vi + '.', 'The ' + p.name.en.toLowerCase() + ' is in the ' + DIR[p.dir].en + '.'));
      draw();
    }

    function draw() {
      mapFig.innerHTML = yardSvg({ heading: st.heading, picked: st.picked, interactive: true });
      var svg = mapFig.firstChild;
      svg.setAttribute('class', 'kl-svg');
      Array.prototype.forEach.call(svg.querySelectorAll('[data-place]'), function (g) {
        var id = g.getAttribute('data-place');
        g.addEventListener('click', function () { tapPlace(id); });
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tapPlace(id); } });
      });
      compFig.innerHTML = compassSvg(st.caseAngle);
      compFig.firstChild.setAttribute('class', 'kl-svg s3d-compass');
      compFig.firstChild.setAttribute('aria-hidden', 'true');

      var b = model.body(st.heading);
      function row(label, dir, dot) {
        var p = placeAt(dir);
        var cell = h('div.wk-value', { 'data-side': label.key });
        if (dot) cell.appendChild(h('span.s3d-dot', { style: 'background:' + dot, 'aria-hidden': 'true' }));
        cell.appendChild(bi({ vi: label.vi + ': ' + DIR[dir].vi + ' (' + p.name.vi + ')', en: label.en + ': ' + DIR[dir].en + ' (' + p.name.en + ')' }, 'span'));
        return cell;
      }
      KL.ui.clear(bodyBox);
      bodyBox.appendChild(row({ key: 'front', vi: 'Trước mặt', en: 'In front' }, b.front, GREEN));
      bodyBox.appendChild(row({ key: 'back', vi: 'Sau lưng', en: 'Behind' }, b.back));
      bodyBox.appendChild(row({ key: 'right', vi: 'Tay phải', en: 'Right hand' }, b.right, ORANGE));
      bodyBox.appendChild(row({ key: 'left', vi: 'Tay trái', en: 'Left hand' }, b.left, BLUE));

      var t = target();
      KL.ui.clear(ask).appendChild(bi(!st.done.sunrise ? { vi: 'Buổi sáng, con xoay bạn nhỏ để tay phải (màu cam) chỉ phía Mặt Trời mọc.', en: 'Morning: turn the child so the right hand (orange) points to the sunrise.' }
        : t === 'N' ? { vi: 'Đố con: chạm vào ngôi nhà ở phía bắc.', en: 'Quiz: tap the building in the north.' }
        : t === 'W' ? { vi: 'Đố con: xoay vỏ la bàn, rồi chạm vào ngôi nhà ở phía tây.', en: 'Quiz: turn the compass case, then tap the building in the west.' }
        : { vi: 'Giỏi lắm! Con chạm vào một ngôi nhà bất kì để xem nó ở phía nào.', en: 'Well done! Tap any building to hear which direction it is in.' }));
    }
    say(q('Bạn nhỏ đứng giữa ngã tư. Mũi tên xanh chỉ phía trước mặt bạn.', 'The child stands at the crossroads. The green arrow shows where the child is facing.'));
    draw();
    return { destroy: function () {} };
  }
  yard.model = model;

  KL.registerWidget('s3-directions/yard', yard);
})(typeof window !== 'undefined' ? window : globalThis);

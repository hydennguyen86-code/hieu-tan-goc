/* [Opus] b7-responses widgets: "hộp kích thích" (stimulus box) + sorting innate / learned behaviour.
 *
 * "b7-responses/stimulus-box"
 *   Mode 1 (grow): a young plant in a cut-away pot. The child places the light (left / top / right / off), the water
 *   (left / even / right) and a stake (none / left / right), then presses "one day passes" (day 0..5).
 *     - the shoot bends TOWARD a side light (phototropism); light from the top or none: it grows straight
 *       (in the dark it grows tall, thin and pale);
 *     - the main root bends TOWARD the water placed on one side (hydrotropism); even watering: straight down;
 *     - from day 2 a tendril grows out; if a stake is there it reaches it and coils round it from day 3
 *       (thigmotropism); with no stake it curls in the air.
 *   Days and angles are an illustrative model (qualitative, right direction), not measurements.
 *   Mode 2 (sort): picture cards of animal / human behaviour, sorted into innate or learned.
 *
 * Pure model (no DOM) for tests: KL.widgets['b7-responses/stimulus-box'].model
 *   grow(state) -> { shoot, root, tendril, pale }, shootAngle(state, day), rootAngle(state, day), stemLength(state, day),
 *   rootLength(day), tendril(state, day), describe(state, day), tropism(stimulus), classifyBehaviour(id), check(id, answer)
 * The drawing kit (SVG strings) is model.draw, reused by lesson.js so the pictures and the widget match.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#64748b', GREEN = '#15803d', LEAFC = '#4ade80', STEM = '#4d7c0f', SOIL = '#7c4a1d', WET = '#3f2410',
    ROOTC = '#fef3c7', ROOTLINE = '#d6b25e', BLUE = '#2563eb', WATER = '#93c5fd', WOOD = '#a16207', SUN = '#fbbf24', SUNLINE = '#f59e0b',
    PALE = '#fde047', PALELINE = '#a16207', PALESTEM = '#d9d36a';

  /* ------------------------------------------------------------------ pure model */
  var DAYS = 5, MAX_SHOOT = 35, MAX_ROOT = 30;
  var LIGHTS = ['left', 'top', 'right', 'none'], WATERS = ['left', 'even', 'right'], SUPPORTS = ['none', 'left', 'right'];
  function pick(v, list, def) { return list.indexOf(v) >= 0 ? v : def; }
  function norm(st) {
    st = st || {};
    return { light: pick(st.light, LIGHTS, 'top'), water: pick(st.water, WATERS, 'even'), support: pick(st.support, SUPPORTS, 'none') };
  }
  function side(v) { return v === 'left' ? -1 : v === 'right' ? 1 : 0; }
  function clampDay(day) { day = +day || 0; return Math.max(0, Math.min(DAYS, Math.round(day))); }

  var TROPISM = {
    light: { vi: 'tính hướng sáng', en: 'phototropism' },
    water: { vi: 'tính hướng nước', en: 'hydrotropism' },
    support: { vi: 'tính hướng tiếp xúc', en: 'thigmotropism' }
  };

  var BEHAVIOURS = [
    { id: 'chick-peck', kind: 'innate',
      label: { vi: 'Gà con vừa nở đã biết mổ hạt', en: 'A newly hatched chick pecks at grains' },
      why: { vi: 'Chưa ai dạy mà gà con nào vừa nở cũng biết mổ. Đó là tập tính sinh ra đã có.', en: 'Nobody taught it, yet every newly hatched chick pecks. It was born with this behaviour.' } },
    { id: 'spider-web', kind: 'innate',
      label: { vi: 'Nhện chăng tơ thành lưới', en: 'A spider spins a web' },
      why: { vi: 'Nhện con không học của nhện mẹ mà vẫn tự chăng được lưới đúng kiểu của loài.', en: 'A young spider never learns from its mother, yet it spins the web its species always spins.' } },
    { id: 'turtle-sea', kind: 'innate',
      label: { vi: 'Rùa biển con vừa nở bò thẳng ra biển', en: 'Baby sea turtles crawl straight to the sea after hatching' },
      why: { vi: 'Rùa con chưa từng thấy biển mà vẫn bò ra biển ngay. Tập tính này có sẵn từ lúc nở.', en: 'The babies have never seen the sea, yet they head for it at once. They hatch with this behaviour.' } },
    { id: 'bee-comb', kind: 'innate',
      label: { vi: 'Ong mật xây tổ có các ô sáu cạnh', en: 'Honeybees build combs of six-sided cells' },
      why: { vi: 'Ong nào cũng xây ô sáu cạnh giống nhau, không cần học. Đó là tập tính đặc trưng cho loài.', en: 'Every honeybee builds the same six-sided cells without learning. The behaviour belongs to the species.' } },
    { id: 'dog-sit', kind: 'learned',
      label: { vi: 'Chó nghe lệnh "Ngồi!" thì ngồi xuống', en: 'A dog sits when it hears "Sit!"' },
      why: { vi: 'Chó phải học nhiều lần, làm đúng thì có thưởng. Chó chưa học thì không biết.', en: 'The dog was taught many times and rewarded when it got it right. An untrained dog does not do it.' } },
    { id: 'fish-clap', kind: 'learned',
      label: { vi: 'Cá bơi lại khi nghe tiếng vỗ tay', en: 'Fish swim over when they hear clapping' },
      why: { vi: 'Người nuôi vừa vỗ tay vừa cho ăn nhiều lần, nên cá dần nhớ cứ có tiếng vỗ tay là có thức ăn.', en: 'The keeper clapped at every feeding, so the fish slowly learned: clapping means food.' } },
    { id: 'parrot-talk', kind: 'learned',
      label: { vi: 'Vẹt nói được "Xin chào"', en: 'A parrot says "Hello"' },
      why: { vi: 'Vẹt chỉ nói được những từ nghe đi nghe lại nhiều lần. Vẹt hoang không nói tiếng người.', en: 'A parrot only says words it has heard again and again. Wild parrots do not speak human words.' } },
    { id: 'red-light', kind: 'learned',
      label: { vi: 'Bạn nhỏ dừng xe khi gặp đèn đỏ', en: 'A child stops the bike at a red light' },
      why: { vi: 'Không ai sinh ra đã biết luật giao thông. Thói quen dừng ở đèn đỏ hình thành nhờ học và lặp lại.', en: 'Nobody is born knowing traffic rules. Stopping at red lights is a habit built by learning and repeating.' } }
  ];
  function behaviour(id) { return BEHAVIOURS.filter(function (b) { return b.id === id; })[0] || null; }

  var model = {
    DAYS: DAYS, MAX_SHOOT: MAX_SHOOT, MAX_ROOT: MAX_ROOT, LIGHTS: LIGHTS, WATERS: WATERS, SUPPORTS: SUPPORTS, BEHAVIOURS: BEHAVIOURS,
    norm: norm,
    /** Which way each part grows. shoot: 'left'|'up'|'right'; root: 'left'|'down'|'right'; tendril: 'left'|'right'|'free'. */
    grow: function (st) {
      st = norm(st);
      return {
        shoot: st.light === 'left' || st.light === 'right' ? st.light : 'up',
        root: st.water === 'left' || st.water === 'right' ? st.water : 'down',
        tendril: st.support === 'none' ? 'free' : st.support,
        pale: st.light === 'none'
      };
    },
    /** Tip direction of the shoot, degrees from vertical (negative = left). Grows with the days, up to MAX_SHOOT. */
    shootAngle: function (st, day) { st = norm(st); return side(st.light) * MAX_SHOOT * clampDay(day) / DAYS; },
    /** Direction of the main root tip, degrees from straight down (negative = left). */
    rootAngle: function (st, day) { st = norm(st); return side(st.water) * MAX_ROOT * clampDay(day) / DAYS; },
    /** Stem length in px of the picture; in the dark the stem grows longer and thinner. */
    stemLength: function (st, day) { st = norm(st); return 36 + clampDay(day) * (st.light === 'none' ? 18 : 14); },
    rootLength: function (day) { return 22 + clampDay(day) * 11; },
    /** 'none' (day 0-1), 'free' (no stake), 'reaching' (day 2, stake there), 'wrapped' (day 3+, stake there). */
    tendril: function (st, day) {
      st = norm(st); day = clampDay(day);
      if (day < 2) return 'none';
      if (st.support === 'none') return 'free';
      return day >= 3 ? 'wrapped' : 'reaching';
    },
    tropism: function (stimulus) { return TROPISM[stimulus] || null; },
    /** What the child sees after `day` days, as one bilingual message. */
    describe: function (st, day) {
      st = norm(st); day = clampDay(day);
      if (day === 0) return { vi: 'Ở ngày 0, cây non vừa mọc thẳng. Con đặt đèn, nước, cọc rồi bấm "Cho 1 ngày trôi qua".', en: 'Day 0: the young plant is straight. Place the light, water and stake, then press "One day passes".' };
      var vi = [], en = [];
      if (st.light === 'none') { vi.push('Trong tối, cây mọc vống lên, thân mảnh, lá vàng nhạt.'); en.push('In the dark the plant grows tall and thin, with pale yellow leaves.'); }
      else if (st.light === 'top') { vi.push('Ánh sáng chiếu từ trên xuống nên ngọn mọc thẳng lên.'); en.push('The light comes from above, so the shoot grows straight up.'); }
      else {
        var l = st.light === 'left' ? { vi: 'bên trái', en: 'left' } : { vi: 'bên phải', en: 'right' };
        vi.push('Ngọn cong dần về phía ánh sáng ' + l.vi + ' (tính hướng sáng).'); en.push('The shoot bends toward the light on the ' + l.en + ' (phototropism).');
      }
      if (st.water === 'even') { vi.push('Đất ẩm đều nên rễ mọc thẳng xuống.'); en.push('The soil is evenly damp, so the root grows straight down.'); }
      else {
        var w = st.water === 'left' ? { vi: 'bên trái', en: 'left' } : { vi: 'bên phải', en: 'right' };
        vi.push('Rễ mọc dài về phía có nước ' + w.vi + ' (tính hướng nước).'); en.push('The root grows toward the water on the ' + w.en + ' (hydrotropism).');
      }
      var t = model.tendril(st, day);
      if (t === 'free') { vi.push('Tua cuốn vươn ra nhưng không có gì để bám.'); en.push('A tendril reaches out but finds nothing to hold.'); }
      if (t === 'reaching') { vi.push('Tua cuốn đang vươn về phía cọc.'); en.push('A tendril is reaching toward the stake.'); }
      if (t === 'wrapped') { vi.push('Tua cuốn chạm cọc và quấn quanh cọc (tính hướng tiếp xúc).'); en.push('The tendril touched the stake and coiled round it (thigmotropism).'); }
      return { vi: 'Ngày ' + day + ': ' + vi.join(' '), en: 'Day ' + day + ': ' + en.join(' ') };
    },
    behaviour: behaviour,
    /** 'innate' | 'learned' | null */
    classifyBehaviour: function (id) { var b = behaviour(id); return b ? b.kind : null; },
    check: function (id, answer) {
      var b = behaviour(id);
      if (!b) return { ok: false, text: { vi: 'Không có thẻ này.', en: 'No such card.' } };
      var ok = b.kind === answer;
      var name = b.kind === 'innate' ? { vi: 'bẩm sinh', en: 'innate' } : { vi: 'học được', en: 'learned' };
      return { ok: ok, text: ok
        ? { vi: 'Đúng, đây là tập tính ' + name.vi + '. ' + b.why.vi, en: 'Right, this is ' + name.en + ' behaviour. ' + b.why.en }
        : { vi: 'Chưa đúng. ' + b.why.vi + ' Vậy đây là tập tính ' + name.vi + '.', en: 'Not quite. ' + b.why.en + ' So this is ' + name.en + ' behaviour.' } };
    }
  };

  /* ------------------------------------------------------------------ drawing kit (SVG strings) */
  function n(v) { return (Math.round(v * 10) / 10).toString(); }
  /** point at distance r from (x,y), direction deg measured from straight UP, clockwise (+ = right) */
  function up(x, y, r, deg) { var a = deg * Math.PI / 180; return { x: x + r * Math.sin(a), y: y - r * Math.cos(a) }; }
  /** same, measured from straight DOWN (+ = right) */
  function down(x, y, r, deg) { var a = deg * Math.PI / 180; return { x: x + r * Math.sin(a), y: y + r * Math.cos(a) }; }
  function quad(p0, p1, p2, t) {
    var u = 1 - t;
    return { x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x, y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
      dx: 2 * u * (p1.x - p0.x) + 2 * t * (p2.x - p1.x), dy: 2 * u * (p1.y - p0.y) + 2 * t * (p2.y - p1.y) };
  }
  function arrow(x1, y1, x2, y2, color, w) {
    var a = Math.atan2(y2 - y1, x2 - x1), L = 13;
    return '<path d="M' + n(x1) + ',' + n(y1) + ' L' + n(x2) + ',' + n(y2) + ' M' + n(x2 - L * Math.cos(a - 0.5)) + ',' + n(y2 - L * Math.sin(a - 0.5)) + ' L' + n(x2) + ',' + n(y2) +
      ' L' + n(x2 - L * Math.cos(a + 0.5)) + ',' + n(y2 - L * Math.sin(a + 0.5)) + '" fill="none" stroke="' + (color || MUTED) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /** a leaf with its base at (x,y), pointing at deg (from up, clockwise) */
  function leaf(x, y, deg, s, pale) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') rotate(' + n(deg) + ') scale(' + s + ')"><path d="M0,0 C-12,-9 -14,-28 0,-40 C14,-28 12,-9 0,0 Z" fill="' + (pale ? PALE : LEAFC) +
      '" stroke="' + (pale ? PALELINE : GREEN) + '" stroke-width="' + n(2.5 / s) + '" stroke-linejoin="round"/><path d="M0,-3 L0,-32" stroke="' + (pale ? PALELINE : GREEN) + '" stroke-width="' + n(1.5 / s) + '"/></g>';
  }
  function sun(x, y, r) {
    var s = '';
    for (var i = 0; i < 10; i++) {
      var a = i * Math.PI / 5;
      s += '<line x1="' + n(x + Math.cos(a) * (r + 5)) + '" y1="' + n(y + Math.sin(a) * (r + 5)) + '" x2="' + n(x + Math.cos(a) * (r + 13)) + '" y2="' + n(y + Math.sin(a) * (r + 13)) + '" stroke="' + SUNLINE + '" stroke-width="3.5" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + SUN + '" stroke="' + SUNLINE + '" stroke-width="3"/>';
  }
  /** light rays: arrows from a source toward a point */
  function rays(list) { return list.map(function (p) { return arrow(p[0], p[1], p[2], p[3], '#f59e0b', 4); }).join(''); }
  /** cut-away pot: soil surface at y, top half-width w; returns pot back + soil (draw roots after it) */
  function pot(cx, y, w, h, wet) {
    var b = w - 18;
    var s = '<path d="M' + (cx - w) + ',' + (y - 4) + ' L' + (cx + w) + ',' + (y - 4) + ' L' + (cx + b) + ',' + (y + h) + ' L' + (cx - b) + ',' + (y + h) + ' Z" fill="' + SOIL + '" stroke="#57534e" stroke-width="3" stroke-linejoin="round"/>';
    if (wet === 'left' || wet === 'right') {
      var sd = side(wet), ix = cx + sd * w * 0.12;   // damp soil next to the jar, kept inside the pot wall
      s += '<path d="M' + n(ix) + ',' + (y + 1) + ' L' + n(cx + sd * (w - 4)) + ',' + (y + 1) + ' L' + n(cx + sd * (b - 3)) + ',' + (y + h - 2) + ' L' + n(cx + sd * w * 0.2) + ',' + (y + h - 2) +
        ' Q' + n(cx - sd * w * 0.08) + ',' + n(y + h * 0.5) + ' ' + n(ix) + ',' + (y + 1) + ' Z" fill="' + WET + '" opacity="0.75"/>';
    } else if (wet === 'even') {
      s += '<path d="M' + (cx - w + 3) + ',' + y + ' L' + (cx + w - 3) + ',' + y + ' L' + (cx + b - 2) + ',' + (y + h - 3) + ' L' + (cx - b + 2) + ',' + (y + h - 3) + ' Z" fill="' + WET + '" opacity="0.35"/>';
    }
    return s;
  }
  function potRim(cx, y, w) {
    return '<rect x="' + (cx - w - 8) + '" y="' + (y - 12) + '" width="' + (2 * w + 16) + '" height="12" rx="4" fill="#c2410c" stroke="#7c2d12" stroke-width="2.5"/>';
  }
  /** small water jar with tiny holes, buried on one side of the pot (like the textbook set-up) */
  function jar(x, y, facing) {
    var s = '<rect x="' + (x - 13) + '" y="' + (y - 18) + '" width="26" height="58" rx="5" fill="#e0f2fe" stroke="' + BLUE + '" stroke-width="2.5"/>' +
      '<rect x="' + (x - 10) + '" y="' + (y - 4) + '" width="20" height="41" rx="3" fill="' + WATER + '"/>';
    [8, 20, 32].forEach(function (dy) { s += '<circle cx="' + (x + facing * 13) + '" cy="' + (y + dy) + '" r="2.2" fill="' + BLUE + '"/>'; });
    [[10, 12], [20, 26], [14, 38]].forEach(function (d) {
      s += '<path d="M' + (x + facing * (13 + d[0])) + ',' + (y + d[1] - 5) + ' q3,5 0,7 q-3,-2 0,-7 Z" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="1.2"/>';
    });
    return s;
  }
  function drops(xs, y) {
    return xs.map(function (x) { return '<path d="M' + x + ',' + (y - 16) + ' q6,9 0,13 q-6,-4 0,-13 Z" fill="' + WATER + '" stroke="' + BLUE + '" stroke-width="2"/>'; }).join('');
  }
  function stake(x, top, bottom) {
    return '<rect x="' + (x - 4) + '" y="' + top + '" width="8" height="' + (bottom - top) + '" rx="3" fill="' + WOOD + '" stroke="#713f12" stroke-width="1.5"/>';
  }
  /** coils of a tendril round a vertical stick at x, from y going up */
  function coils(x, y, k) {
    var s = '';
    for (var i = 0; i < k; i++) {
      var cy = y - i * 7;
      s += '<path d="M' + (x - 8) + ',' + cy + ' A8,3.4 0 0 0 ' + (x + 8) + ',' + cy + '" fill="none" stroke="' + GREEN + '" stroke-width="2.6"/>' +
        '<path d="M' + (x + 8) + ',' + cy + ' A8,3.4 0 0 0 ' + (x - 8) + ',' + (cy - 7) + '" fill="none" stroke="' + GREEN + '" stroke-width="2.6" stroke-dasharray="3 3"/>';
    }
    return s;
  }
  /** a loose spiral curl ending a free tendril, starting at (x,y), curling toward dir (+1 right / -1 left) */
  function curl(x, y, dir) {
    var pts = [], cx = x + dir * 9, cy = y - 2;
    for (var i = 0; i <= 26; i++) {
      var a = Math.PI + i * 0.42, r = 9 - i * 0.26;
      pts.push(n(cx + dir * r * Math.cos(a)) + ',' + n(cy + r * Math.sin(a)));
    }
    return '<path d="M' + pts.join(' L') + '" fill="none" stroke="' + GREEN + '" stroke-width="2.6" stroke-linecap="round"/>';
  }

  /**
   * The young plant. o = { x, y (soil level), len, angle, rootLen, rootAngle, pale, leafScale,
   *   tendril: 'none'|'free'|'reaching'|'wrapped', tendrilSide: -1|1, stakeX }
   * Returns { stem, roots } markup so the caller can draw roots inside the pot and the stem above it.
   */
  function plant(o) {
    var x = o.x, y = o.y, L = o.len, ls = o.leafScale || 0.85, pale = !!o.pale;
    var p0 = { x: x, y: y }, p1 = { x: x, y: y - L * 0.5 }, p2 = up(p1.x, p1.y, L * 0.5, o.angle || 0);
    var stemCol = pale ? PALESTEM : STEM, sw = pale ? 4 : 6;
    var stem = '<path d="M' + n(p0.x) + ',' + n(p0.y) + ' Q' + n(p1.x) + ',' + n(p1.y) + ' ' + n(p2.x) + ',' + n(p2.y) + '" fill="none" stroke="' + stemCol + '" stroke-width="' + sw + '" stroke-linecap="round"/>';
    // tendril (drawn before leaves)
    var tq = quad(p0, p1, p2, 0.58), dir = o.tendrilSide || 1, td = o.tendril || 'none';
    if (td === 'free') {
      var e = { x: tq.x + dir * 30, y: tq.y - 14 };
      stem += '<path d="M' + n(tq.x) + ',' + n(tq.y) + ' Q' + n(tq.x + dir * 16) + ',' + n(tq.y + 2) + ' ' + n(e.x) + ',' + n(e.y) + '" fill="none" stroke="' + GREEN + '" stroke-width="2.6" stroke-linecap="round"/>' + curl(e.x, e.y, dir);
    } else if (td === 'reaching' || td === 'wrapped') {
      var sx = o.stakeX, ty = tq.y - 10;
      var endX = td === 'wrapped' ? sx - dir * 8 : sx - dir * 16;
      stem += '<path d="M' + n(tq.x) + ',' + n(tq.y) + ' Q' + n((tq.x + endX) / 2) + ',' + n(tq.y + 6) + ' ' + n(endX) + ',' + n(ty) + '" fill="none" stroke="' + GREEN + '" stroke-width="2.6" stroke-linecap="round"/>';
      stem += td === 'wrapped' ? coils(sx, ty, 4) : curl(endX, ty, dir);
    }
    // leaves: a pair at the tip, and a pair half-way once the stem is long enough
    var tipDeg = Math.atan2(p2.x - p1.x, p1.y - p2.y) * 180 / Math.PI;
    if (L >= 70) {
      var m = quad(p0, p1, p2, 0.5), md = Math.atan2(m.dx, -m.dy) * 180 / Math.PI;
      stem += leaf(m.x, m.y, md - 70, ls * 0.85, pale) + leaf(m.x, m.y, md + 70, ls * 0.85, pale);
    }
    stem += leaf(p2.x, p2.y, tipDeg - 42, ls, pale) + leaf(p2.x, p2.y, tipDeg + 42, ls, pale);
    // roots
    var RL = o.rootLen || 40, ra = o.rootAngle || 0;
    var r0 = { x: x, y: y + 2 }, r1 = { x: x, y: y + 2 + RL * 0.5 }, r2 = down(r1.x, r1.y, RL * 0.5, ra);
    var roots = '';
    var rs = ra > 0 ? 1 : ra < 0 ? -1 : 0;
    [0.35, 0.7].forEach(function (t) {
      var q = quad(r0, r1, r2, t), d = Math.atan2(q.dx, q.dy) * 180 / Math.PI;   // direction from straight down
      [-1, 1].forEach(function (sd) {
        var len = (rs === 0 ? 16 : sd === rs ? 24 : 10) * (0.6 + RL / 110);
        var e = down(q.x, q.y, len, d + sd * 58);
        roots += '<path d="M' + n(q.x) + ',' + n(q.y) + ' L' + n(e.x) + ',' + n(e.y) + '" stroke="' + ROOTLINE + '" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M' + n(q.x) + ',' + n(q.y) + ' L' + n(e.x) + ',' + n(e.y) + '" stroke="' + ROOTC + '" stroke-width="2.6" stroke-linecap="round"/>';
      });
    });
    var rp = 'M' + n(r0.x) + ',' + n(r0.y) + ' Q' + n(r1.x) + ',' + n(r1.y) + ' ' + n(r2.x) + ',' + n(r2.y);
    roots += '<path d="' + rp + '" fill="none" stroke="' + ROOTLINE + '" stroke-width="7" stroke-linecap="round"/><path d="' + rp + '" fill="none" stroke="' + ROOTC + '" stroke-width="4" stroke-linecap="round"/>';
    return { stem: stem, roots: roots, tip: p2, rootTip: r2 };
  }

  /**
   * The whole stimulus box at (dx, dy), 400 x 300 units: background, light, pot, water, stake, plant.
   * opts.noBg: skip the background; opts.noLight: skip the light source; opts.noTendril: a plant without tendrils (a bean).
   */
  function scene(st, day, opts) {
    st = norm(st); opts = opts || {};
    var CX = 200, Y = 192, W = 104, H = 92;
    var g = model.grow(st), dark = g.pale;
    var s = '';
    if (!opts.noBg) s += '<rect x="0" y="0" width="400" height="300" rx="14" fill="' + (dark ? '#334155' : '#f8fafc') + '"/>';
    if (!opts.noLight) {
      if (st.light === 'left') s += sun(34, 46, 17) + rays([[62, 58, 128, 86], [58, 94, 126, 110], [62, 130, 120, 134]]);
      if (st.light === 'right') s += sun(366, 46, 17) + rays([[338, 58, 272, 86], [342, 94, 274, 110], [338, 130, 280, 134]]);
      if (st.light === 'top') s += sun(200, 22, 12) + rays([[150, 14, 150, 48], [250, 14, 250, 48]]);
    }
    var stakeX = CX + side(st.support) * 50;
    var p = plant({ x: CX, y: Y, len: model.stemLength(st, day), angle: model.shootAngle(st, day), rootLen: model.rootLength(day), rootAngle: model.rootAngle(st, day),
      pale: dark, tendril: opts.noTendril ? 'none' : model.tendril(st, day), tendrilSide: st.support === 'none' ? (st.light === 'right' ? -1 : 1) : side(st.support), stakeX: stakeX });
    s += pot(CX, Y, W, H, st.water) + p.roots;
    if (st.water === 'left' || st.water === 'right') s += jar(CX + side(st.water) * 76, Y, -side(st.water));
    if (st.support !== 'none') s += stake(stakeX, 44, Y + 12);
    s += potRim(CX, Y, W) + p.stem;
    if (st.water === 'even') s += drops(st.support === 'right' ? [138, 228] : st.support === 'left' ? [172, 262] : [138, 262], Y - 18);
    return s;
  }

  /* --------- behaviour card pictures (400 x 200 each) --------- */
  function chick(x, y, s, peck) {
    // body + head; peck = head lowered to the ground in front (right)
    var hx = peck ? x + 34 : x + 22, hy = peck ? y + 14 : y - 26;
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ') translate(' + (-x) + ' ' + (-y) + ')">' +
      '<path d="M' + (x - 8) + ',' + (y + 28) + ' L' + (x - 8) + ',' + (y + 42) + ' M' + (x + 8) + ',' + (y + 28) + ' L' + (x + 8) + ',' + (y + 42) + '" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>' +
      '<ellipse cx="' + x + '" cy="' + (y + 6) + '" rx="30" ry="25" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>' +
      '<path d="M' + (x - 14) + ',' + (y + 2) + ' q10,12 22,2" fill="none" stroke="#ca8a04" stroke-width="2.5"/>' +
      '<circle cx="' + hx + '" cy="' + hy + '" r="16" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>' +
      '<circle cx="' + (hx + 5) + '" cy="' + (hy - 4) + '" r="2.8" fill="' + INK + '"/>' +
      (peck ? '<path d="M' + (hx + 11) + ',' + (hy + 6) + ' L' + (hx + 18) + ',' + (hy + 22) + ' L' + (hx + 4) + ',' + (hy + 14) + ' Z" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>'
        : '<path d="M' + (hx + 14) + ',' + (hy - 2) + ' L' + (hx + 27) + ',' + (hy + 2) + ' L' + (hx + 14) + ',' + (hy + 6) + ' Z" fill="#f97316" stroke="#c2410c" stroke-width="1.5"/>') +
      '</g>';
  }
  function grains(list) { return list.map(function (g) { return '<ellipse cx="' + g[0] + '" cy="' + g[1] + '" rx="5" ry="3.2" fill="#d97706" stroke="#92400e" stroke-width="1.2" transform="rotate(' + (g[2] || 0) + ' ' + g[0] + ' ' + g[1] + ')"/>'; }).join(''); }
  function shell(x, y) {
    return '<path d="M' + (x - 26) + ',' + y + ' Q' + (x - 26) + ',' + (y + 30) + ' ' + x + ',' + (y + 30) + ' Q' + (x + 26) + ',' + (y + 30) + ' ' + (x + 26) + ',' + y +
      ' L' + (x + 17) + ',' + (y - 9) + ' L' + (x + 9) + ',' + (y + 2) + ' L' + x + ',' + (y - 10) + ' L' + (x - 9) + ',' + (y + 2) + ' L' + (x - 17) + ',' + (y - 9) + ' Z" fill="#fffbeb" stroke="#a8a29e" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function web(cx, cy, R) {
    var s = '', k, i;
    for (k = 0; k < 8; k++) { var p = up(cx, cy, R, k * 45); s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + n(p.x) + '" y2="' + n(p.y) + '" stroke="#94a3b8" stroke-width="1.8"/>'; }
    for (i = 1; i <= 4; i++) {
      var pts = [];
      for (k = 0; k <= 8; k++) { var q = up(cx, cy, R * i / 4.4, k * 45); pts.push(n(q.x) + ',' + n(q.y)); }
      s += '<path d="M' + pts.join(' L') + '" fill="none" stroke="#94a3b8" stroke-width="1.8"/>';
    }
    return s;
  }
  function spider(x, y) {
    var s = '';
    [-1, 1].forEach(function (d) {
      [[-26, -14], [-30, 0], [-28, 14], [-22, 26]].forEach(function (l, i) {
        s += '<path d="M' + x + ',' + (y + 4) + ' L' + (x + d * (l[0] / -2)) + ',' + (y + l[1] - 6) + ' L' + (x + d * -l[0]) + ',' + (y + l[1]) + '" fill="none" stroke="' + INK + '" stroke-width="2.4" stroke-linejoin="round"/>';
        void i;
      });
    });
    return s + '<circle cx="' + x + '" cy="' + (y - 6) + '" r="8" fill="' + INK + '"/><ellipse cx="' + x + '" cy="' + (y + 10) + '" rx="11" ry="13" fill="#334155"/>';
  }
  function turtle(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' +
      '<ellipse cx="-14" cy="-14" rx="9" ry="5" fill="#4d7c0f" transform="rotate(-35 -14 -14)"/><ellipse cx="-14" cy="14" rx="9" ry="5" fill="#4d7c0f" transform="rotate(35 -14 14)"/>' +
      '<ellipse cx="12" cy="-17" rx="12" ry="5" fill="#4d7c0f" transform="rotate(30 12 -17)"/><ellipse cx="12" cy="17" rx="12" ry="5" fill="#4d7c0f" transform="rotate(-30 12 17)"/>' +
      '<circle cx="28" cy="0" r="8" fill="#65a30d" stroke="#365314" stroke-width="2"/>' +
      '<ellipse cx="0" cy="0" rx="22" ry="17" fill="#84cc16" stroke="#365314" stroke-width="2.5"/>' +
      '<path d="M-10,-8 L0,-12 L10,-8 L10,8 L0,12 L-10,8 Z" fill="none" stroke="#365314" stroke-width="1.8"/></g>';
  }
  function hexes(cx, cy, r) {
    var s = '', pos = [[0, 0]];
    for (var k = 0; k < 6; k++) { var a = (k * 60 + 30) * Math.PI / 180; pos.push([Math.cos(a) * r * Math.sqrt(3), Math.sin(a) * r * Math.sqrt(3)]); }
    pos.forEach(function (p) {
      var pts = [];
      for (var i = 0; i < 6; i++) { var b = (i * 60) * Math.PI / 180; pts.push(n(cx + p[0] + r * Math.cos(b)) + ',' + n(cy + p[1] + r * Math.sin(b))); }
      s += '<path d="M' + pts.join(' L') + ' Z" fill="#fcd34d" stroke="#b45309" stroke-width="3"/>';
    });
    return s;
  }
  function bee(x, y) {
    return '<ellipse cx="' + (x - 4) + '" cy="' + (y - 16) + '" rx="10" ry="15" fill="#e0f2fe" stroke="#64748b" stroke-width="1.8" transform="rotate(-25 ' + (x - 4) + ' ' + (y - 16) + ')"/>' +
      '<ellipse cx="' + (x + 8) + '" cy="' + (y - 15) + '" rx="9" ry="14" fill="#e0f2fe" stroke="#64748b" stroke-width="1.8" transform="rotate(20 ' + (x + 8) + ' ' + (y - 15) + ')"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="20" ry="12" fill="#facc15" stroke="' + INK + '" stroke-width="2.5"/>' +
      '<path d="M' + (x - 6) + ',' + (y - 11) + ' L' + (x - 6) + ',' + (y + 11) + ' M' + (x + 4) + ',' + (y - 12) + ' L' + (x + 4) + ',' + (y + 12) + '" stroke="' + INK + '" stroke-width="4"/>' +
      '<circle cx="' + (x + 22) + '" cy="' + (y - 2) + '" r="7" fill="' + INK + '"/>';
  }
  function dog(x, y) {
    // a dog sitting, facing left, (x,y) = ground under it
    return '<path d="M' + (x + 30) + ',' + (y - 14) + ' q22,-6 20,-30" fill="none" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>' +
      '<ellipse cx="' + (x + 12) + '" cy="' + (y - 34) + '" rx="28" ry="34" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' +
      '<rect x="' + (x - 12) + '" y="' + (y - 40) + '" width="12" height="40" rx="6" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' +
      '<ellipse cx="' + (x + 22) + '" cy="' + (y - 6) + '" rx="20" ry="8" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' +
      '<circle cx="' + (x - 6) + '" cy="' + (y - 80) + '" r="22" fill="#f59e0b" stroke="#92400e" stroke-width="3"/>' +
      '<ellipse cx="' + (x - 26) + '" cy="' + (y - 74) + '" rx="12" ry="9" fill="#fbbf24" stroke="#92400e" stroke-width="2.5"/>' +
      '<circle cx="' + (x - 36) + '" cy="' + (y - 76) + '" r="4" fill="' + INK + '"/><circle cx="' + (x - 12) + '" cy="' + (y - 86) + '" r="3" fill="' + INK + '"/>' +
      '<path d="M' + (x + 4) + ',' + (y - 98) + ' q16,4 12,30 q-12,-6 -14,-26 Z" fill="#b45309" stroke="#78350f" stroke-width="2"/>';
  }
  function bubble(x, y, w, h, tailX, tailY) {
    return '<path d="M' + (x + 12) + ',' + y + ' L' + (x + w - 12) + ',' + y + ' Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + 12) + ' L' + (x + w) + ',' + (y + h - 12) + ' Q' + (x + w) + ',' + (y + h) + ' ' + (x + w - 12) + ',' + (y + h) +
      ' L' + (x + w * 0.82) + ',' + (y + h) + ' L' + tailX + ',' + tailY + ' L' + (x + w * 0.62) + ',' + (y + h) + ' L' + (x + 12) + ',' + (y + h) + ' Q' + x + ',' + (y + h) + ' ' + x + ',' + (y + h - 12) + ' L' + x + ',' + (y + 12) + ' Q' + x + ',' + y + ' ' + (x + 12) + ',' + y + ' Z" fill="#fff" stroke="' + MUTED + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  function fish(x, y, dir, color) {
    var d = dir || 1;
    return '<path d="M' + (x - d * 18) + ',' + y + ' L' + (x - d * 32) + ',' + (y - 10) + ' L' + (x - d * 32) + ',' + (y + 10) + ' Z" fill="' + (color || '#fb923c') + '" stroke="#c2410c" stroke-width="2"/>' +
      '<ellipse cx="' + x + '" cy="' + y + '" rx="20" ry="11" fill="' + (color || '#fb923c') + '" stroke="#c2410c" stroke-width="2.5"/><circle cx="' + (x + d * 10) + '" cy="' + (y - 3) + '" r="2.5" fill="' + INK + '"/>';
  }
  function hands(x, y) {
    return '<rect x="' + (x - 22) + '" y="' + (y - 26) + '" width="22" height="40" rx="11" fill="#fcd9b6" stroke="#b45309" stroke-width="2.5" transform="rotate(-18 ' + (x - 11) + ' ' + (y - 6) + ')"/>' +
      '<rect x="' + (x + 2) + '" y="' + (y - 26) + '" width="22" height="40" rx="11" fill="#fcd9b6" stroke="#b45309" stroke-width="2.5" transform="rotate(18 ' + (x + 13) + ' ' + (y - 6) + ')"/>' +
      '<path d="M' + (x - 30) + ',' + (y - 40) + ' l-8,-8 M' + x + ',' + (y - 44) + ' l0,-11 M' + (x + 30) + ',' + (y - 40) + ' l8,-8" stroke="#f59e0b" stroke-width="3.5" stroke-linecap="round"/>';
  }
  function parrot(x, y) {
    return '<path d="M' + (x + 4) + ',' + (y + 30) + ' L' + (x + 22) + ',' + (y + 80) + ' L' + (x + 34) + ',' + (y + 76) + ' Z" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>' +
      '<ellipse cx="' + x + '" cy="' + (y + 12) + '" rx="22" ry="32" fill="#22c55e" stroke="#15803d" stroke-width="3"/>' +
      '<path d="M' + (x + 6) + ',' + (y - 4) + ' q16,18 6,42 q-14,-14 -6,-42 Z" fill="#16a34a" stroke="#15803d" stroke-width="2"/>' +
      '<circle cx="' + (x - 2) + '" cy="' + (y - 28) + '" r="18" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>' +
      '<path d="M' + (x - 18) + ',' + (y - 32) + ' q-14,2 -12,16 q6,-6 12,-6 Z" fill="#fef3c7" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="' + (x - 6) + '" cy="' + (y - 33) + '" r="3" fill="' + INK + '"/>';
  }
  function trafficLight(x, y) {
    return '<rect x="' + (x - 4) + '" y="' + (y + 60) + '" width="8" height="80" fill="#475569"/>' +
      '<rect x="' + (x - 20) + '" y="' + y + '" width="40" height="80" rx="8" fill="' + INK + '"/>' +
      '<circle cx="' + x + '" cy="' + (y + 16) + '" r="10" fill="#ef4444"/><circle cx="' + x + '" cy="' + (y + 16) + '" r="15" fill="none" stroke="#fca5a5" stroke-width="3"/>' +
      '<circle cx="' + x + '" cy="' + (y + 40) + '" r="10" fill="#57534e"/><circle cx="' + x + '" cy="' + (y + 64) + '" r="10" fill="#3f3f46"/>';
  }
  function bike(x, y) {
    return '<circle cx="' + (x - 34) + '" cy="' + y + '" r="20" fill="none" stroke="' + INK + '" stroke-width="4"/><circle cx="' + (x + 34) + '" cy="' + y + '" r="20" fill="none" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M' + (x - 34) + ',' + y + ' L' + (x - 8) + ',' + (y - 30) + ' L' + (x + 22) + ',' + (y - 30) + ' L' + (x + 34) + ',' + y + ' M' + (x - 8) + ',' + (y - 30) + ' L' + x + ',' + y + ' L' + (x + 22) + ',' + (y - 30) +
      ' M' + (x + 22) + ',' + (y - 30) + ' L' + (x + 18) + ',' + (y - 44) + ' L' + (x + 30) + ',' + (y - 46) + ' M' + (x - 12) + ',' + (y - 36) + ' L' + (x - 2) + ',' + (y - 36) + '" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function speech(x, y, w, vi, en, tailX, tailY) {
    var a = ' x="' + (x + w / 2) + '" text-anchor="middle" fill="' + INK + '" font-weight="800"';   // English at least 18 units high (KL.svg.t would draw it at 16)
    return bubble(x, y, w, 60, tailX, tailY) + '<g class="bi-svg"><text class="vi"' + a + ' y="' + (y + 25) + '" font-size="21">' + vi + '</text><text class="en"' + a + ' y="' + (y + 50) + '" font-size="18">' + en + '</text></g>';
  }

  var ICON = {
    'chick-peck': function () {
      return '<path d="M20,186 L380,186" stroke="#a8a29e" stroke-width="3"/>' + '<g transform="translate(-60 -89) scale(1.6)">' + shell(96, 142) + '</g>' +
        chick(196, 110, 1.75, true) + grains([[290, 182, 10], [306, 176, -20], [322, 183, 30], [338, 177, -10]]);
    },
    'spider-web': function () { return web(200, 100, 86) + '<line x1="200" y1="4" x2="200" y2="14" stroke="#94a3b8" stroke-width="1.8"/>' + spider(232, 78); },
    'turtle-sea': function () {
      return '<rect x="0" y="0" width="230" height="200" rx="14" fill="#fde68a"/><path d="M230,0 L400,0 L400,200 L230,200 Z" fill="#7dd3fc"/>' +
        '<path d="M250,50 q15,-10 30,0 t30,0 t30,0 t30,0 M250,110 q15,-10 30,0 t30,0 t30,0 t30,0 M250,165 q15,-10 30,0 t30,0 t30,0 t30,0" fill="none" stroke="#0284c7" stroke-width="3"/>' +
        turtle(80, 70, 1.1) + turtle(120, 140, 1.1) + arrow(118, 70, 210, 70, '#0369a1', 4) + arrow(158, 140, 220, 140, '#0369a1', 4);
    },
    'bee-comb': function () { return hexes(170, 104, 30) + bee(300, 70); },
    'dog-sit': function (noBubble) {
      return '<path d="M20,186 L380,186" stroke="#a8a29e" stroke-width="3"/>' + dog(250, 184) +
        '<circle cx="96" cy="112" r="16" fill="#fcd9b6" stroke="#b45309" stroke-width="2.5"/><path d="M96,128 L96,158 M96,158 L84,186 M96,158 L108,186 M96,138 L130,140 M96,138 L80,156" stroke="#334155" stroke-width="7" stroke-linecap="round"/>' +
        '<rect x="128" y="132" width="14" height="10" rx="3" fill="#a16207"/>' + (noBubble ? '' : speech(30, 24, 120, 'Ngồi!', 'Sit!', 100, 96));
    },
    'fish-clap': function () {
      return '<ellipse cx="240" cy="132" rx="150" ry="58" fill="#7dd3fc" stroke="#0284c7" stroke-width="3"/>' + hands(60, 82) +
        fish(160, 116, -1) + fish(246, 154, -1, '#facc15') + fish(300, 104, -1) +
        [[160, 116], [246, 154], [300, 104]].map(function (f) { return '<path d="M' + (f[0] + 38) + ',' + (f[1] - 6) + ' l14,0 M' + (f[0] + 40) + ',' + (f[1] + 6) + ' l14,0" stroke="#0369a1" stroke-width="3" stroke-linecap="round"/>'; }).join('');
    },
    'parrot-talk': function () {
      return parrot(270, 100) + '<path d="M190,150 L350,150" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M262,140 L262,150 M276,140 L276,150" stroke="#ea580c" stroke-width="4" stroke-linecap="round"/>' + speech(80, 16, 150, 'Xin chào!', 'Hello!', 244, 90);
    },
    'red-light': function () {
      return '<path d="M20,178 L380,178" stroke="#a8a29e" stroke-width="3"/>' +
        trafficLight(300, 30) + bike(140, 156);
    }
  };
  function icon(id, dx, dy, s) {
    return '<g transform="translate(' + (dx || 0) + ' ' + (dy || 0) + ') scale(' + (s || 1) + ')">' + ICON[id]() + '</g>';
  }

  model.draw = { up: up, down: down, quad: quad, arrow: arrow, leaf: leaf, sun: sun, rays: rays, pot: pot, potRim: potRim, jar: jar, drops: drops, stake: stake,
    coils: coils, curl: curl, plant: plant, scene: scene, chick: chick, grains: grains, shell: shell, web: web, spider: spider, turtle: turtle, hexes: hexes, bee: bee,
    dog: dog, bubble: bubble, fish: fish, hands: hands, parrot: parrot, trafficLight: trafficLight, bike: bike, icon: icon, ICON: ICON };

  /* ------------------------------------------------------------------ the widget */
  function box(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var props = ctx.props || {};
    var st = { mode: props.mode === 'sort' ? 'sort' : 'grow', cfg: { light: 'left', water: 'even', support: 'none' }, day: 0, idx: 0, solved: {} };
    KL.ui.addStyle('b7-responses', '.b7r .wk-btn{min-height:48px}.b7r-acts{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}.b7r-pane[hidden]{display:none}' +
      '.b7r-big{flex:1 1 9rem;font-weight:800}');
    var wrap = h('div.b7r');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var bx = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(bx);
        options.forEach(function (o) {
          bx.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), bx]);
    }
    function say(node, text) { KL.ui.clear(node).appendChild(bi(text)); }

    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò chơi', en: 'Choose a game' }, [
      { value: 'grow', label: { vi: 'Hộp kích thích', en: 'Stimulus box' } },
      { value: 'sort', label: { vi: 'Phân loại tập tính', en: 'Sort the behaviours' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; show(); }, 'mode')]));

    /* ---------- GROW ---------- */
    var growPane = h('div.b7r-pane', { 'data-role': 'grow' });
    var gSvg = S.create(400, 300, { alt: { vi: 'Chậu cây non cắt dọc, thấy cả thân, lá và rễ, cùng nguồn sáng, nguồn nước và cọc', en: 'A cut-away pot with a young plant, showing stem, leaves and roots, with a light, water and a stake' } });
    var gG = el('g');
    gSvg.appendChild(gG);
    var dayVal = h('div.wk-value', { 'data-role': 'day' });
    var gMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    function reset() { st.day = 0; render(); }
    var dir3 = function (mid) { return [{ value: 'left', label: { vi: 'Bên trái', en: 'Left' } }, mid, { value: 'right', label: { vi: 'Bên phải', en: 'Right' } }]; };
    growPane.appendChild(gSvg);
    growPane.appendChild(h('div.b7r-acts', null, [
      h('button.wk-btn.b7r-big', { type: 'button', 'data-role': 'day-next', onclick: function () { if (st.day < DAYS) { st.day++; render(); check(); } } }, bi({ vi: 'Cho 1 ngày trôi qua', en: 'One day passes' })),
      h('button.wk-btn', { type: 'button', 'data-role': 'reset', onclick: reset }, bi({ vi: 'Trồng lại', en: 'Plant again' }))
    ]));
    growPane.appendChild(h('div.wk-readout', null, [dayVal]));
    growPane.appendChild(gMsg);
    growPane.appendChild(h('div.wk-controls', null, [
      seg({ vi: 'Ánh sáng', en: 'Light' }, [{ value: 'left', label: { vi: 'Bên trái', en: 'Left' } }, { value: 'top', label: { vi: 'Trên đầu', en: 'Above' } },
        { value: 'right', label: { vi: 'Bên phải', en: 'Right' } }, { value: 'none', label: { vi: 'Tắt đèn', en: 'Off' } }],
        function () { return st.cfg.light; }, function (v) { st.cfg.light = v; reset(); }, 'light'),
      seg({ vi: 'Nước', en: 'Water' }, dir3({ value: 'even', label: { vi: 'Tưới đều', en: 'Everywhere' } }),
        function () { return st.cfg.water; }, function (v) { st.cfg.water = v; reset(); }, 'water'),
      seg({ vi: 'Cọc cho cây bám', en: 'Stake to climb' }, [{ value: 'none', label: { vi: 'Không có', en: 'None' } }, { value: 'left', label: { vi: 'Bên trái', en: 'Left' } }, { value: 'right', label: { vi: 'Bên phải', en: 'Right' } }],
        function () { return st.cfg.support; }, function (v) { st.cfg.support = v; reset(); }, 'support')
    ]));
    wrap.appendChild(growPane);

    function render() {
      gG.innerHTML = scene(st.cfg, st.day);
      say(dayVal, { vi: 'Ngày ' + st.day + '/' + DAYS, en: 'Day ' + st.day + '/' + DAYS });
      say(gMsg, model.describe(st.cfg, st.day));
    }
    function check() {
      if (st.day < 3) return;
      if (st.cfg.light === 'left' || st.cfg.light === 'right') ctx.done('light');
      if (st.cfg.water === 'left' || st.cfg.water === 'right') ctx.done('water');
      if (model.tendril(st.cfg, st.day) === 'wrapped') ctx.done('support');
    }

    /* ---------- SORT ---------- */
    var sortPane = h('div.b7r-pane', { 'data-role': 'sort' });
    var sSvg = S.create(400, 200, { alt: { vi: 'Hình một tập tính của động vật hoặc của người', en: 'A picture of an animal or human behaviour' } });
    var sG = el('g');
    sSvg.appendChild(el('rect', { x: 0, y: 0, width: 400, height: 200, rx: 14, fill: '#f8fafc' }));
    sSvg.appendChild(sG);
    var cardLabel = h('div.wk-value', { 'data-role': 'card' });
    var sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'sort-msg' });
    var score = h('div.wk-readout', { 'data-role': 'score' });
    sortPane.appendChild(sSvg);
    sortPane.appendChild(cardLabel);
    sortPane.appendChild(h('div.b7r-acts', null, [
      h('button.wk-btn.b7r-big', { type: 'button', 'data-role': 'innate', onclick: function () { answer('innate'); } }, bi({ vi: 'Bẩm sinh', en: 'Innate' })),
      h('button.wk-btn.b7r-big', { type: 'button', 'data-role': 'learned', onclick: function () { answer('learned'); } }, bi({ vi: 'Học được', en: 'Learned' }))
    ]));
    sortPane.appendChild(sMsg);
    sortPane.appendChild(h('div.b7r-acts', null, [h('button.wk-btn', { type: 'button', 'data-role': 'next', onclick: function () { next(); } }, bi({ vi: 'Thẻ tiếp theo', en: 'Next card' }))]));
    sortPane.appendChild(score);
    wrap.appendChild(sortPane);

    function solvedCount() { return Object.keys(st.solved).length; }
    function drawCard() {
      var b = BEHAVIOURS[st.idx];
      sG.innerHTML = ICON[b.id]();
      sSvg.setAttribute('aria-label', KL.i18n.plain(b.label));
      say(cardLabel, b.label);
      say(score, { vi: 'Đã xếp đúng: ' + solvedCount() + '/' + BEHAVIOURS.length + ' thẻ', en: 'Sorted correctly: ' + solvedCount() + '/' + BEHAVIOURS.length + ' cards' });
    }
    function answer(kind) {
      var b = BEHAVIOURS[st.idx], r = model.check(b.id, kind);
      say(sMsg, r.text);
      if (r.ok) {
        st.solved[b.id] = true;
        if (solvedCount() === BEHAVIOURS.length) ctx.done('sort');
      }
      drawCard();
    }
    function next() {
      for (var k = 1; k <= BEHAVIOURS.length; k++) {
        var j = (st.idx + k) % BEHAVIOURS.length;
        if (!st.solved[BEHAVIOURS[j].id] || solvedCount() === BEHAVIOURS.length) { st.idx = j; break; }
      }
      say(sMsg, solvedCount() === BEHAVIOURS.length
        ? { vi: 'Con đã xếp đúng cả ' + BEHAVIOURS.length + ' thẻ.', en: 'You have sorted all ' + BEHAVIOURS.length + ' cards.' }
        : { vi: 'Con vật sinh ra đã biết làm việc này, hay phải học mới biết?', en: 'Was the animal born able to do this, or did it have to learn?' });
      drawCard();
    }

    function show() { growPane.hidden = st.mode !== 'grow'; sortPane.hidden = st.mode !== 'sort'; }
    render();
    say(sMsg, { vi: 'Con vật sinh ra đã biết làm việc này, hay phải học mới biết?', en: 'Was the animal born able to do this, or did it have to learn?' });
    drawCard();
    show();
    return { destroy: function () {} };
  }
  box.model = model;

  KL.registerWidget('b7-responses/stimulus-box', box);
})(typeof window !== 'undefined' ? window : globalThis);

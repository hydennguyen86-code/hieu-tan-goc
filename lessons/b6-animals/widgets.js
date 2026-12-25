/* b6-animals/sort-animal — which clue does the animal show, and which group is it in? The name comes after the answer.
 * Pure model (no DOM): groupOf(id) returns { id, vertebrate, group: { vi, en } }, or null; sampleOf(id) returns a sample of the game, or null.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function q(vi, en) { return { vi: vi, en: en }; }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A label: Vietnamese 23, English 18 under it; the same text in both languages is written once. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var at = '" text-anchor="' + (o.anchor || 'middle') + '" font-size="';
    if (!en || en === vi) return '<text x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + 25) + at + '18" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text></g>';
  }
  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, rx, ry, fill, stroke, w) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  /* A path written around (0, 0), moved to (x, y), k times as large; f = -1 mirrors it. */
  function sh(d, x, y, k, f) { return d.replace(/(-?[\d.]+) (-?[\d.]+)/g, function (_, a, b) { return r1(x + a * k * (f || 1)) + ' ' + r1(y + b * k); }); }
  /* A leaf from (x, y), a = angle in degrees (0 = right, 90 = up). */
  function leaf(x, y, len, w, a, fill, stroke) {
    var c = Math.cos(a * Math.PI / 180), s = -Math.sin(a * Math.PI / 180);
    function p(u, v) { return r1(x + u * c - v * s) + ' ' + r1(y + u * s + v * c); }
    return blob('M ' + p(0, 0) + ' Q ' + p(len * 0.45, -w) + ' ' + p(len, 0) + ' Q ' + p(len * 0.45, w) + ' ' + p(0, 0) + ' Z', fill || '#4ade80', stroke || GREEN, 1.5);
  }
  var VES = '#0284c7', WOODY = '#92400e';
  var SHELL = '#b45309', PINK = '#f472b6', PALE = '#fdba74';
  function eye(x, y, r) { return dot(x, y, r, '#ffffff', INK, 1.5) + dot(x, y, r * 0.45, INK); }
  function shellSpiral(x, y, k, col) { return dot(x, y, 23 * k, col || '#d97706', INK, 2.5) + curve(sh('M 21 6 Q 14 18 0 16 Q -15 12 -14 -2 Q -10 -14 2 -12 Q 12 -8 9 2 Q 4 9 -3 4 Q -6 -2 0 -3', x, y, k), INK, 2.5); }
  function snail(x, y, k) { return blob(sh('M 40 26 Q 10 30 -34 26 Q -46 18 -42 -2 Q -34 -10 -28 0 Q -26 10 -12 10 L 24 12 Q 34 16 40 26 Z', x, y, k), PALE, SHELL, 2) + curve(sh('M -38 -4 L -46 -22 M -33 -5 L -32 -24', x, y, k), SHELL, 2.5) + dot(x - 46 * k, y - 23 * k, 2.8 * k, INK) + dot(x - 32 * k, y - 25 * k, 2.8 * k, INK) + shellSpiral(x + 4 * k, y - 6 * k, k); }
  /* Jointed legs: each is a path with one bend. */
  function legs(list, x, y, k, col, w) { return list.map(function (d) { return curve(sh(d, x, y, k), col, w).replace('<path', '<path class="leg"'); }).join(''); }
  function crab(x, y, k) {
    var L = ['M -26 2 L -44 -4 L -52 14', 'M -27 7 L -46 6 L -50 24', 'M -25 12 L -42 18 L -42 33', 'M -20 16 L -32 28 L -28 39'], R = L.map(function (d) { return d.replace(/(-?\d+) (-?\d+)/g, function (_, a, b) { return -a + ' ' + b; }); });
    return legs(L.concat(R), x, y, k, '#9a3412', 4 * k + 0.5) + [1, -1].map(function (f) { return curve(sh('M 22 -6 L 40 -16 L 38 -26', x, y, k, f), '#9a3412', 5 * k) + blob(sh('M 36 -24 Q 24 -36 34 -50 L 38 -38 L 46 -50 Q 54 -34 42 -24 Z', x, y, k, f), '#fb923c', '#9a3412', 2) + curve(sh('M 8 -14 L 9 -24', x, y, k, f), '#9a3412', 2.5) + dot(x + f * 9 * k, y - 26 * k, 3.4 * k, INK); }).join('') + oval(x, y + 2 * k, 31 * k, 19 * k, '#fb923c', '#9a3412', 2.5) + curve(sh('M -10 6 Q 0 12 10 6', x, y, k), '#9a3412', 2);
  }
  /* A lizard (dry = true) or a newt, seen from above, head to the left. */
  function lizard(x, y, k, dry) {
    var c = dry ? ['#d6b370', '#78350f'] : ['#57534e', '#1c1917'], s = curve(sh('M 26 0 Q 48 -12 64 2 Q 76 12 88 2', x, y, k), c[1], 10 * k) + curve(sh('M 26 0 Q 48 -12 64 2 Q 76 12 88 2', x, y, k), c[0], 6.5 * k);
    s += [[-16, -1], [-16, 1], [18, -1], [18, 1]].map(function (p) { var f = p[1], a = p[0], toes = dry ? 'M ' + (a - 12) + ' ' + f * 28 + ' L ' + (a - 20) + ' ' + f * 27 + ' M ' + (a - 12) + ' ' + f * 28 + ' L ' + (a - 17) + ' ' + f * 35 + ' M ' + (a - 12) + ' ' + f * 28 + ' L ' + (a - 9) + ' ' + f * 36 : ''; return curve(sh('M ' + a + ' ' + f * 9 + ' L ' + (a + 4) + ' ' + f * 20 + ' L ' + (a - 12) + ' ' + f * 28, x, y, k), c[1], 5 * k) + (dry ? curve(sh(toes, x, y, k), c[1], 2) : dot(x + (a - 12) * k, y + f * 28 * k, 4.5 * k, c[0], c[1], 1.5)); }).join('');
    s += oval(x, y, 32 * k, 13 * k, c[0], c[1], 2.5) + blob(sh('M -26 -9 Q -46 -14 -52 0 Q -46 14 -26 9 Z', x, y, k), c[0], c[1], 2.5) + dot(x - 41 * k, y - 7 * k, 2.6 * k, INK) + dot(x - 41 * k, y + 7 * k, 2.6 * k, INK);
    if (dry) s += curve(sh([[-14, -5], [-4, -5], [6, -5], [16, -5], [-19, 1], [-9, 1], [1, 1], [11, 1], [-14, 7], [-4, 7], [6, 7], [16, 7]].map(function (p) { return 'M ' + (p[0] - 4) + ' ' + p[1] + ' L ' + p[0] + ' ' + (p[1] - 4) + ' L ' + (p[0] + 4) + ' ' + p[1]; }).join(' '), x, y, k), c[1], 1.6);
    return s;
  }
  function seahorse(x, y) {
    var d = sh('M -8 -44 Q 22 -34 8 -6 Q -4 14 0 28', x, y, 1), tail = sh('M 0 26 Q 6 50 -8 58 Q -24 62 -24 48 Q -20 38 -12 46', x, y, 1);
    return leaf(x + 12, y - 4, 26, 15, 20, '#fde68a', RUST) + curve(tail, RUST, 11) + curve(d, RUST, 19) + curve(d, '#fbbf24', 14) + curve(tail, '#fbbf24', 6.5) + curve(sh('M 8 -30 L 21 -34 M 5 -18 L 20 -18 M 1 -6 L 14 -4 M -5 8 L 9 10 M -7 21 L 8 20', x, y, 1), RUST, 2) + blob(sh('M 2 -56 Q -16 -64 -22 -48 L -46 -42 L -46 -36 L -20 -36 Q -4 -30 4 -44 Z', x, y, 1), '#fbbf24', RUST, 2.5) + curve(sh('M -12 -58 L -14 -68 M -6 -59 L -4 -68', x, y, 1), RUST, 3) + eye(x - 13, y - 49, 4.5);
  }
  function penguin(x, y) { return oval(x - 14, y + 56, 13, 5, '#f59e0b', RUST) + oval(x + 14, y + 56, 13, 5, '#f59e0b', RUST) + blob(sh('M -26 -8 Q -50 14 -40 36 Q -28 24 -24 14 Z M 26 -8 Q 50 14 40 36 Q 28 24 24 14 Z', x, y, 1), INK, '#0f172a', 2) + oval(x, y + 14, 32, 42, INK, '#0f172a') + oval(x, y + 20, 22, 34, '#ffffff') + dot(x, y - 38, 20, INK) + oval(x - 8, y - 36, 7, 9, '#ffffff') + oval(x + 8, y - 36, 7, 9, '#ffffff') + dot(x - 7, y - 37, 3, INK) + dot(x + 7, y - 37, 3, INK) + blob(sh('M -7 -31 L 7 -31 L 0 -21 Z', x, y, 1), '#f59e0b', RUST, 1.5); }
  function platypus(x, y) { return blob(sh('M 40 -6 Q 78 -20 84 4 Q 78 24 40 14 Z', x, y, 1), '#6b3f1d', INK, 2.5) + [[-24, 24], [28, 24]].map(function (p) { return blob(sh('M -6 -8 L 6 -8 L 14 8 L 5 5 L 0 10 L -5 5 L -14 8 Z', x + p[0], y + p[1], 1), '#f59e0b', RUST, 2); }).join('') + oval(x + 4, y, 48, 24, '#92603a', INK, 2.5) + dot(x - 42, y - 6, 20, '#92603a', INK, 2.5) + box(x - 40, y - 18, 20, 32, '#92603a') + blob(sh('M -56 -4 Q -88 -10 -90 4 Q -88 16 -54 8 Z', x, y, 1), '#475569', INK, 2.5) + eye(x - 46, y - 13, 4) + dot(x - 80, y - 1, 1.8, INK); }
  /* What the zoom circle shows. */
  function zoomGills(x, y) { return blob(sh('M -30 -26 Q 24 -34 30 0 Q 24 34 -30 26 Q -14 0 -30 -26 Z', x, y, 1), '#fde68a', RUST, 2.5) + [0, 1, 2, 3].map(function (i) { return curve(sh('M ' + (-13 + i * 9) + ' ' + (-20 + i * 2) + ' Q ' + (0 + i * 9) + ' 0 ' + (-13 + i * 9) + ' ' + (20 - i * 2), x, y, 1), '#dc2626', 5); }).join(''); }
  function zoomFeathers(x, y) { return [[-17, -18], [3, -20], [-24, 2], [-4, 0], [16, -4], [-12, 20], [8, 20]].map(function (p) { return leaf(x + p[0] - 4, y + p[1] - 10, 32, 10, 285, '#64748b', INK) + curve('M ' + (x + p[0] - 4) + ' ' + (y + p[1] - 10) + ' l 7 26', '#e2e8f0', 1.5); }).join(''); }
  function zoomLeg(x, y) { return curve(sh('M -30 20 L -10 -20 L 18 -8 L 30 24', x, y, 1), '#9a3412', 15) + curve(sh('M -30 20 L -10 -20 L 18 -8 L 30 24', x, y, 1), '#fb923c', 10) + [[-10, -20], [18, -8]].map(function (p) { return dot(x + p[0], y + p[1], 8, '#fed7aa', '#9a3412', 2.5); }).join(''); }
  function zoomFur(x, y) { var d = '', i, j; for (i = 0; i < 5; i++) for (j = 0; j < 7; j++) { var a = x - 30 + j * 9 + (i % 2) * 4, b = y - 26 + i * 12; if (Math.hypot(a - x + 2, b - y + 5) < 35) d += 'M ' + a + ' ' + b + ' Q ' + (a - 1) + ' ' + (b + 7) + ' ' + (a - 6) + ' ' + (b + 12) + ' '; } return curve(d, '#6b3f1d', 3); }
  function zoomShell(x, y) { return blob(sh('M -28 26 Q -24 18 0 20 Q 26 20 30 26 Z', x, y, 1), PALE, SHELL, 2) + shellSpiral(x, y - 4, 1.15); }
  function zoomSkin(x, y) { return dot(x, y, 41, '#78716c') + [[-18, -14, 8], [12, -20, 6], [20, 8, 9], [-8, 14, 7], [-26, 10, 5]].map(function (p) { return blob(sh('M 0 -1.5 Q 1 0 0 1 Q -1 0 0 -1.5 Z', x + p[0], y + p[1], p[2]), '#bae6fd', VES, 1.5); }).join(''); }
  /* Clues seen in the pictures. */
  var FEATURES = {
    gills: { vi: 'Thở bằng mang, có vây', en: 'Breathes with gills, has fins' },
    feathers: { vi: 'Có lông vũ', en: 'Has feathers' },
    joints: { vi: 'Chân có nhiều đốt nối nhau', en: 'Legs made of joined parts' },
    fur: { vi: 'Có lông mao', en: 'Has fur' },
    shell: { vi: 'Thân mềm, rút vào trong vỏ', en: 'Soft body that pulls into a shell' },
    wetSkin: { vi: 'Da trần và ẩm', en: 'Bare, moist skin' },
    dryScales: { vi: 'Có vảy khô', en: 'Has dry scales' }
  };
  var GROUPS = {
    fish: { vi: 'Cá', en: 'Fish' }, amphibian: { vi: 'Lưỡng cư', en: 'Amphibians' }, reptile: { vi: 'Bò sát', en: 'Reptiles' },
    bird: { vi: 'Chim', en: 'Birds' }, mammal: { vi: 'Thú', en: 'Mammals' },
    cnidarian: { vi: 'Ruột khoang', en: 'Cnidarians' }, annelid: { vi: 'Giun đốt', en: 'Annelids' },
    mollusc: { vi: 'Thân mềm', en: 'Molluscs' }, arthropod: { vi: 'Chân khớp', en: 'Arthropods' }
  };
  var BACKBONE = ['fish', 'amphibian', 'reptile', 'bird', 'mammal'];
  var SAMPLES = {
    penguin: { group: 'bird', tempt: ['fish', 'mammal'], feature: 'feathers', others: ['fur', 'gills'], start: 1, name: { vi: 'Chim cánh cụt', en: 'Penguin' }, draw: function () { return penguin(120, 86); }, zoom: zoomFeathers, part: { vi: 'Da phóng to', en: 'Skin, enlarged' },
      note: { vi: 'Nó bơi giỏi và không bay, nhưng vẫn có lông vũ và mỏ.', en: 'It swims well and cannot fly, yet it has feathers and a beak.' } },
    crab: { group: 'arthropod', tempt: ['mollusc', 'reptile'], feature: 'joints', others: ['shell', 'dryScales'], start: 0, name: { vi: 'Cua đồng', en: 'Field crab' }, draw: function () { return crab(122, 92, 1.35); }, zoom: zoomLeg, part: { vi: 'Một chân', en: 'One leg' },
      note: { vi: 'Nó không có xương sống, vỏ cứng nằm bên ngoài.', en: 'It has no backbone; its hard cover is on the outside.' } },
    seahorse: { group: 'fish', tempt: ['reptile', 'arthropod'], feature: 'gills', others: ['joints', 'dryScales'], start: 2, name: { vi: 'Cá ngựa', en: 'Seahorse' }, draw: function () { return seahorse(124, 82); }, zoom: zoomGills, part: { vi: 'Mang', en: 'Gills' },
      note: { vi: 'Nó bơi đứng người, nhưng vẫn có xương sống và chiếc vây nhỏ trên lưng.', en: 'It swims upright, yet it has a backbone and a small fin on its back.' } },
    platypus: { group: 'mammal', tempt: ['bird', 'reptile'], feature: 'fur', others: ['feathers', 'dryScales'], start: 0, name: { vi: 'Thú mỏ vịt', en: 'Platypus' }, draw: function () { return platypus(118, 84); }, zoom: zoomFur, part: { vi: 'Da phóng to', en: 'Skin, enlarged' },
      note: { vi: 'Nó có mỏ và đẻ trứng, nhưng con non vẫn bú sữa mẹ.', en: 'It has a bill and lays eggs, yet its young drink milk.' } },
    snail: { group: 'mollusc', tempt: ['annelid', 'arthropod'], feature: 'shell', others: ['joints', 'dryScales'], start: 1, name: { vi: 'Ốc sên', en: 'Snail' }, draw: function () { return snail(124, 90, 1.5); }, zoom: zoomShell, part: { vi: 'Khi bị chạm', en: 'When touched' },
      note: { vi: 'Nó bò bằng phần thịt mềm dưới bụng, không có chân.', en: 'It creeps on the soft part under its body and has no legs.' } },
    newt: { group: 'amphibian', tempt: ['fish', 'reptile'], feature: 'wetSkin', others: ['gills', 'dryScales'], start: 2, name: { vi: 'Cá cóc Tam Đảo', en: 'Tam Dao newt' }, draw: function () { return lizard(100, 86, 1.02, false); }, zoom: zoomSkin, part: { vi: 'Da phóng to', en: 'Skin, enlarged' },
      note: { vi: 'Tên có chữ cá, nhưng nó có bốn chân và không có vảy.', en: 'Its Vietnamese name says “fish”, but it has four legs and no scales.' } }
  };
  var ORDER = Object.keys(SAMPLES);
  /* Other animals of the lesson. */
  var MORE = { jellyfish: 'cnidarian', earthworm: 'annelid', octopus: 'mollusc', shrimp: 'arthropod', frog: 'amphibian', crocodile: 'reptile', whale: 'mammal', bat: 'mammal' };
  function own(o, id) { return Object.prototype.hasOwnProperty.call(o, id); }
  function sampleOf(id) { return own(SAMPLES, id) ? SAMPLES[id] : null; }
  function groupOf(id) {
    var g = own(SAMPLES, id) ? SAMPLES[id].group : own(MORE, id) ? MORE[id] : null;
    return g && { id: id, vertebrate: BACKBONE.indexOf(g) >= 0, group: GROUPS[g] };
  }

  /* First predictions only. rec[key]: 'right', 'missed' (closed) or nothing (open).
   * A right answer on an open case opens the missed ones again. When everything left has been missed, all of it opens
   * again, except the case just seen (if there is another one), so a pupil is never stuck. */
  function createTrack(keys) {
    var rec = {};
    return {
      state: function (k) { return rec[k] || 'open'; },
      answer: function (k, ok) {
        if (rec[k]) return 'closed';
        rec[k] = ok ? 'right' : 'missed';
        var left = keys.filter(function (x) { return rec[x] !== 'right'; });
        if (ok) { left.forEach(function (x) { delete rec[x]; }); return 'right'; }
        if (!left.every(function (x) { return rec[x]; })) return 'missed';
        left.forEach(function (x) { if (x !== k || left.length === 1) delete rec[x]; });
        return 'reopened';
      }
    };
  }
  /* Place of the right button among n: never where the last press was, nor where a steady rhythm (0, 1, 2 ... or 2, 1, 0 ...) goes next. */
  function spot(hist, n, start) {
    if (!hist.length) return start % n;
    var last = hist[hist.length - 1], step = hist.length > 1 ? last - hist[hist.length - 2] : 0, next = ((last + step) % n + n) % n, free = [];
    for (var i = 0; i < n; i++) if (i !== last && i !== next) free.push(i);
    return free[start % free.length];
  }
  function lineUp(keys, right, at) { var rest = keys.filter(function (k) { return k !== right; }); rest.splice(at, 0, right); return rest; }
  function renderSvg(key, revealed) {
    var s = SAMPLES[key], n = ORDER.indexOf(key) + 1;
    return svgWrap(240, box(8, 6, 384, 176, '#ffffff', '#94a3b8', 10) + s.draw() + dot(302, 66, 46, '#f0f9ff', LINE, 3) + s.zoom(302, 66) + T(302, 138, s.part.vi, s.part.en) +
      (revealed ? T(200, 206, s.name.vi, s.name.en, { fill: GREEN }) : T(200, 206, 'Con vật ' + n, 'Animal ' + n)));
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-an-sort',
      '.b6an-wrap{display:flex;flex-direction:column;gap:.55rem}.b6an-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.b6an-wrap .wk-seg button{min-height:44px;min-width:44px}.b6an-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var track = createTrack(ORDER), right = 0, cur = ORDER[0], shown = false, feat = null, guess = null;
    var svgHost = h('div.b6an-svg', { 'data-role': 'picture' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var pickRow = h('div.wk-seg'), pickBtns = {}, marks = {};
    function say(vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); }

    ORDER.forEach(function (k, i) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      pickBtns[k] = h('button', { type: 'button', 'data-role': 'pick-' + k, onclick: function () { select(k); } }, [bi({ vi: 'Con vật ' + (i + 1), en: 'Animal ' + (i + 1) }), marks[k]]);
      pickRow.appendChild(pickBtns[k]);
    });
    /* A row of answers that changes its order for every sample. */
    function answers(words, role, press) {
      var row = h('div.wk-seg'), btns = {}, hist = [], order = [];
      Object.keys(words).forEach(function (w) { btns[w] = h('button', { type: 'button', 'data-role': role + w, onclick: function () { hist.push(order.indexOf(w)); press(w); } }, bi(words[w])); });
      return {
        row: row,
        arrange: function (list, right, start) { order = lineUp(list, right, spot(hist, list.length, start)); ui.clear(row); order.forEach(function (w) { row.appendChild(btns[w]); }); },
        mark: function (w) { order.forEach(function (x) { btns[x].setAttribute('aria-pressed', String(x === w)); }); }
      };
    }
    var feats = answers(FEATURES, 'trait-', function (f) {
      if (closed()) return again();
      feat = f; draw();
      say('Con đã chọn dấu hiệu. Giờ con chọn nhóm.', 'You chose a clue. Now choose the group.');
    });
    var groups = answers(GROUPS, 'guess-', function (g) {
      if (closed()) return again();
      if (!feat) return say('Con chọn dấu hiệu nhìn thấy trong hình trước đã.', 'First choose the clue you see in the picture.');
      check(g);
    });
    function closed() { return shown || track.state(cur) !== 'open'; }
    function again() { shown = true; draw(); say('Kết quả của con này đã hiện nên lần này không tính. Con chọn con khác nhé.', 'This result has already been shown, so this does not count. Pick another animal.'); }
    function draw() {
      svgHost.innerHTML = renderSvg(cur, shown);
      ORDER.forEach(function (k) {
        pickBtns[k].setAttribute('aria-pressed', String(k === cur));
        marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : '';
      });
      feats.mark(feat); groups.mark(guess);
    }
    function select(k) {
      var s = SAMPLES[k]; cur = k; feat = guess = null; shown = track.state(k) !== 'open';
      feats.arrange([s.feature].concat(s.others), s.feature, s.start); groups.arrange([s.group].concat(s.tempt), s.group, s.start + 1); draw();
      if (track.state(k) === 'missed') say('Kết quả này con đã xem rồi. Con làm đúng một con vật mới trước, rồi nó mở lại.', 'You have seen this result. Get a new animal right first; then this one opens again.');
      else if (shown) say('Con vật này con đã làm đúng rồi. Con thử con khác nhé.', 'You already got this one right. Try another animal.');
      else say('Con nhìn kĩ hình và phần phóng to rồi chọn dấu hiệu.', 'Look closely at the picture and the zoomed part, then choose the clue.');
    }
    function check(g) {
      var s = SAMPLES[cur], out = track.answer(cur, feat === s.feature && g === s.group), end;
      guess = g; shown = true;
      if (out === 'right') {
        right++;
        if (right >= 2) ctx.done('try-two');
        if (right >= 4) ctx.done('try-four');
        say('Đúng ngay lần đầu! Đây là ' + low(s.name.vi) + ', thuộc nhóm ' + GROUPS[s.group].vi + '. ' + s.note.vi + ' Con đã đúng ' + right + ' con.',
          'Right the first time! Name: ' + s.name.en + '. Group: ' + low(GROUPS[s.group].en) + '. ' + s.note.en + ' Right so far: ' + right + '.');
      } else {
        end = out === 'missed' ? [' Con làm đúng một con vật mới, rồi con này mở lại.', ' Get a new animal right, then this one opens again.'] : [' Những con chưa đúng đã mở lại, con chọn một con nhé.', ' The animals you missed are open again; pick one.'];
        say('Chưa khớp. Đây là ' + low(s.name.vi) + ', thuộc nhóm ' + GROUPS[s.group].vi + '. ' + s.note.vi + end[0], 'Not a match. Name: ' + s.name.en + '. Group: ' + low(GROUPS[s.group].en) + '. ' + s.note.en + end[1]);
      }
      draw();
    }
    function low(t) { return t.charAt(0).toLowerCase() + t.slice(1); }

    host.appendChild(h('div.b6an-wrap', null, [
      h('div.wk-label', null, bi({ vi: 'Bước 1. Chọn một con vật:', en: 'Step 1. Pick an animal:' })), pickRow, svgHost,
      h('div.wk-label', null, bi({ vi: 'Bước 2. Con thấy dấu hiệu nào trong hình?', en: 'Step 2. Which clue do you see?' })), feats.row,
      h('div.wk-label', null, bi({ vi: 'Bước 3. Con vật này thuộc nhóm nào?', en: 'Step 3. Which group is it in?' })), groups.row, msg,
      h('div.wk-seg', null, h('button', { type: 'button', 'data-role': 'reset', onclick: function () {
        shown = false; feat = guess = null; draw();
        say('Đây là hình lúc đầu. Kết quả con đã xem vẫn được ghi nhớ.', 'This is the first picture. The results you have seen are still remembered.');
      } }, bi({ vi: 'Xem lại hình lúc đầu', en: 'See the first picture again' })))]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { groupOf: groupOf, sampleOf: sampleOf, SAMPLES: SAMPLES, ORDER: ORDER, FEATURES: FEATURES, GROUPS: GROUPS, renderSvg: renderSvg, createTrack: createTrack, spot: spot };
  KL.registerWidget('b6-animals/sort-animal', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Widget for b8-leaf-crab: (1) whether more, about the same, or fewer fallen leaves stay in a
 * supposed mangrove plot after one change (adding farmed crabs, catching nearly all crabs on
 * mating nights, strong spring-tide current, repainting forest sign, changing guard-post hours,
 * placing a loose mesh fence along the creek edge), (2) reading six real-world clues in mangrove
 * mudflats (nibbled leaves inside burrow, fresh mud pellets around burrow mouth, yellow leaves
 * eaten more than green ones, crabs crowding trunks on high-tide nights, female carrying tiny
 * egg cluster under belly, white fungal threads on leaf bits in mud).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|kg|ha|câu|tuần|tháng|con|lá)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|kg|ha|cases?|weeks?|months?|crabs?|leaves|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', NIGHT = '#1e293b', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', CANOPY = '#166534', LEAF_GREEN = '#22c55e', LEAF_YELLOW = '#eab308',
    LEAF_BROWN = '#b45309', BARK = '#78350f', MUD = '#92400e', MUD_DARK = '#5c2d0c',
    CRAB_SHELL = '#5b3a29', CRAB_CLAW = '#b45309', CRAB_STRIPE = '#f5e6d3',
    RED = '#dc2626', AMBER = '#d97706', YELLOW = '#fde047', TEAL = '#0d9488', PURPLE = '#7c3aed';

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

  /** Oval mangrove leaf with central midrib. */
  function mangroveLeaf(cx, cy, deg, s, fill) {
    var k = s || 1, f = fill || LEAF_YELLOW;
    var rad = (deg || 0) * Math.PI / 180;
    var dx = 8.5 * k * Math.cos(rad), dy = 8.5 * k * Math.sin(rad);
    return oval(cx, cy, 10.5 * k, 5.2 * k, f, LINE, deg) +
      path('M' + r1(cx - dx) + ',' + r1(cy - dy) + ' L' + r1(cx + dx) + ',' + r1(cy + dy), BARK, r1(1.1 * k), ' stroke-linecap="round"');
  }

  /** Ba khia mangrove crab: square-ish shell with THREE ridges, TWO claws, EIGHT legs.
   *  opts: { eggs, holdingLeaf } */
  function baKhia(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, out = '';
    /* Eight walking legs (four per side) */
    var ys = [-6, -2, 2, 6];
    ys.forEach(function (dy, idx) {
      var bend = (idx - 1.5) * 3.5;
      out += path(
        'M' + r1(cx - 10 * k) + ',' + r1(cy + dy * k) +
        ' L' + r1(cx - 16 * k) + ',' + r1(cy + (dy + bend * 0.5) * k) +
        ' L' + r1(cx - 20 * k) + ',' + r1(cy + (dy + bend + 2) * k) +
        ' M' + r1(cx + 10 * k) + ',' + r1(cy + dy * k) +
        ' L' + r1(cx + 16 * k) + ',' + r1(cy + (dy + bend * 0.5) * k) +
        ' L' + r1(cx + 20 * k) + ',' + r1(cy + (dy + bend + 2) * k),
        CRAB_SHELL, r1(2 * k), ' stroke-linecap="round" stroke-linejoin="round"'
      );
    });
    /* Two front claws (chelipeds) */
    out += path(
      'M' + r1(cx - 8 * k) + ',' + r1(cy - 8 * k) + ' Q' + r1(cx - 16 * k) + ',' + r1(cy - 14 * k) + ' ' + r1(cx - 10 * k) + ',' + r1(cy - 19 * k) +
      ' M' + r1(cx + 8 * k) + ',' + r1(cy - 8 * k) + ' Q' + r1(cx + 16 * k) + ',' + r1(cy - 14 * k) + ' ' + r1(cx + 10 * k) + ',' + r1(cy - 19 * k),
      CRAB_CLAW, r1(3.4 * k), ' stroke-linecap="round"'
    ) +
      dot(cx - 9.5 * k, cy - 18.5 * k, 3.6 * k, CRAB_CLAW, LINE) +
      dot(cx + 9.5 * k, cy - 18.5 * k, 3.6 * k, CRAB_CLAW, LINE);
    /* Square-ish carapace */
    out += rect(cx - 11 * k, cy - 9 * k, 22 * k, 18 * k, CRAB_SHELL, LINE, r1(1.5 * k), r1(4 * k));
    /* Three signature ridges on the back */
    out += path(
      'M' + r1(cx - 7 * k) + ',' + r1(cy - 4 * k) + ' H' + r1(cx + 7 * k) +
      ' M' + r1(cx - 7.5 * k) + ',' + r1(cy) + ' H' + r1(cx + 7.5 * k) +
      ' M' + r1(cx - 6.5 * k) + ',' + r1(cy + 4 * k) + ' H' + r1(cx + 6.5 * k),
      CRAB_STRIPE, r1(1.6 * k), ' stroke-linecap="round"'
    );
    /* Two eyes at front corners */
    out += dot(cx - 6.5 * k, cy - 10.5 * k, 1.8 * k, INK) + dot(cx + 6.5 * k, cy - 10.5 * k, 1.8 * k, INK);
    if (o.holdingLeaf) {
      out += mangroveLeaf(cx + 14 * k, cy - 22 * k, -22, 0.72 * k, LEAF_YELLOW);
    }
    if (o.eggs) {
      var pts = [[-5, 11], [-1.5, 12], [2, 12], [5, 11], [-3, 14.5], [0.5, 15], [3.5, 14]];
      pts.forEach(function (p) { out += dot(cx + p[0] * k, cy + p[1] * k, 2.2 * k, '#f97316', BARK); });
    }
    return out;
  }

  /** Mangrove tree with curved stilt roots and leafy canopy. opts: { crabsOnTrunk, stunted, yellowLeaf } */
  function mangroveTree(cx, baseY, h, opts) {
    var o = opts || {}, k = h / 96, out = '';
    /* Arching stilt roots down into mud */
    out += path(
      'M' + r1(cx) + ',' + r1(baseY - 26 * k) + ' Q' + r1(cx - 18 * k) + ',' + r1(baseY - 18 * k) + ' ' + r1(cx - 24 * k) + ',' + r1(baseY) +
      ' M' + r1(cx) + ',' + r1(baseY - 22 * k) + ' Q' + r1(cx - 9 * k) + ',' + r1(baseY - 14 * k) + ' ' + r1(cx - 12 * k) + ',' + r1(baseY) +
      ' M' + r1(cx) + ',' + r1(baseY - 22 * k) + ' Q' + r1(cx + 9 * k) + ',' + r1(baseY - 14 * k) + ' ' + r1(cx + 12 * k) + ',' + r1(baseY) +
      ' M' + r1(cx) + ',' + r1(baseY - 26 * k) + ' Q' + r1(cx + 18 * k) + ',' + r1(baseY - 18 * k) + ' ' + r1(cx + 24 * k) + ',' + r1(baseY),
      BARK, r1(3.2 * k), ' stroke-linecap="round"'
    );
    /* Trunk and branches */
    out += path(
      'M' + r1(cx) + ',' + r1(baseY - 10 * k) + ' V' + r1(baseY - 56 * k) +
      ' M' + r1(cx) + ',' + r1(baseY - 46 * k) + ' L' + r1(cx - 20 * k) + ',' + r1(baseY - 66 * k) +
      ' M' + r1(cx) + ',' + r1(baseY - 48 * k) + ' L' + r1(cx + 20 * k) + ',' + r1(baseY - 64 * k),
      BARK, r1(6.2 * k), ' stroke-linecap="round"'
    );
    var leafFill = o.stunted ? '#84cc16' : CANOPY;
    var topFill = o.stunted ? '#a3e635' : GREEN;
    var rad = o.stunted ? 14 * k : 20 * k;
    out += dot(cx - 19 * k, baseY - 66 * k, rad, leafFill, LINE) +
      dot(cx + 19 * k, baseY - 64 * k, rad, leafFill, LINE) +
      dot(cx, baseY - 76 * k, rad * 1.08, topFill, LINE);
    if (o.crabsOnTrunk) {
      out += baKhia(cx - 10 * k, baseY - 28 * k, 0.36 * k) +
        baKhia(cx + 9 * k, baseY - 34 * k, 0.36 * k) +
        baKhia(cx, baseY - 46 * k, 0.36 * k);
    }
    return out;
  }

  /** Cross-section of a mud burrow tube cut down into the mud bank.
   *  opts: { leaves, crab, pellets, airArrows } */
  function burrowTube(cx, mudY, depth, s, opts) {
    var k = s || 1, o = opts || {}, d = depth || 48, out = '';
    /* Dark U/J-shaped burrow shaft in mud */
    out += path(
      'M' + r1(cx) + ',' + r1(mudY - 2) +
      ' Q' + r1(cx - 4 * k) + ',' + r1(mudY + d * 0.5) + ' ' + r1(cx + 10 * k) + ',' + r1(mudY + d * 0.78) +
      ' Q' + r1(cx + 18 * k) + ',' + r1(mudY + d) + ' ' + r1(cx + 26 * k) + ',' + r1(mudY + d * 0.86),
      MUD_DARK, r1(18 * k), ' stroke-linecap="round"'
    ) +
      path(
        'M' + r1(cx) + ',' + r1(mudY - 2) +
        ' Q' + r1(cx - 4 * k) + ',' + r1(mudY + d * 0.5) + ' ' + r1(cx + 10 * k) + ',' + r1(mudY + d * 0.78) +
        ' Q' + r1(cx + 18 * k) + ',' + r1(mudY + d) + ' ' + r1(cx + 26 * k) + ',' + r1(mudY + d * 0.86),
        '#f5e6d3', r1(12 * k), ' stroke-linecap="round"'
      );
    if (o.pellets) {
      out += dot(cx - 14 * k, mudY - 3 * k, 3.2 * k, MUD_DARK, LINE) +
        dot(cx - 9 * k, mudY - 6 * k, 2.8 * k, MUD, LINE) +
        dot(cx + 13 * k, mudY - 3 * k, 3.2 * k, MUD_DARK, LINE) +
        dot(cx + 18 * k, mudY - 5 * k, 2.6 * k, MUD, LINE);
    }
    if (o.leaves) {
      out += mangroveLeaf(cx + 14 * k, mudY + d * 0.82, 18, 0.55 * k, LEAF_YELLOW) +
        mangroveLeaf(cx + 25 * k, mudY + d * 0.84, -14, 0.52 * k, LEAF_BROWN);
    }
    if (o.crab) {
      out += baKhia(cx + 20 * k, mudY + d * 0.76, 0.42 * k);
    }
    if (o.airArrows) {
      out += KL.svg.arrow(cx, mudY - 20 * k, cx, mudY + 8 * k, SURF, 3.2) +
        dot(cx + 2 * k, mudY + d * 0.42, 2.6 * k, '#38bdf8', BLUE) +
        dot(cx + 10 * k, mudY + d * 0.65, 2.6 * k, '#38bdf8', BLUE);
    }
    return out;
  }

  function tideWaves(x, y, w, count) {
    var n = count || 2, out = '';
    for (var i = 0; i < n; i++) {
      var yy = y + i * 11;
      out += path(
        'M' + r1(x) + ',' + r1(yy) +
        ' Q' + r1(x + w * 0.25) + ',' + r1(yy - 5) + ' ' + r1(x + w * 0.5) + ',' + r1(yy) +
        ' Q' + r1(x + w * 0.75) + ',' + r1(yy + 5) + ' ' + r1(x + w) + ',' + r1(yy),
        SURF, 2.6, ' stroke-linecap="round"'
      );
    }
    return out;
  }

  function sunDisc(cx, cy, r, opts) {
    var o = opts || {}, s = dot(cx, cy, r, YELLOW, AMBER);
    if (o.rays) {
      for (var i = 0; i < 8; i++) {
        var a = i * Math.PI / 4;
        s += path(
          'M' + r1(cx + (r + 3) * Math.cos(a)) + ',' + r1(cy + (r + 3) * Math.sin(a)) +
          ' L' + r1(cx + (r + 8) * Math.cos(a)) + ',' + r1(cy + (r + 8) * Math.sin(a)),
          AMBER, 2, ' stroke-linecap="round"'
        );
      }
    }
    return s;
  }

  function moonDisc(cx, cy, r) {
    return dot(cx, cy, r, '#fef08a', AMBER) + dot(cx + r * 0.42, cy - r * 0.22, r * 0.78, NIGHT);
  }

  function microbeCluster(cx, cy, s) {
    var k = s || 1;
    return oval(cx - 10 * k, cy - 4 * k, 5 * k, 2.6 * k, PURPLE, LINE, -20) +
      oval(cx + 8 * k, cy + 5 * k, 5 * k, 2.6 * k, TEAL, LINE, 25) +
      dot(cx + 2 * k, cy - 8 * k, 3.2 * k, PURPLE, LINE) +
      path(
        'M' + r1(cx - 12 * k) + ',' + r1(cy + 6 * k) + ' Q' + r1(cx) + ',' + r1(cy + 1 * k) + ' ' + r1(cx + 12 * k) + ',' + r1(cy - 3 * k) +
        ' M' + r1(cx - 6 * k) + ',' + r1(cy + 11 * k) + ' Q' + r1(cx + 4 * k) + ',' + r1(cy + 6 * k) + ' ' + r1(cx + 14 * k) + ',' + r1(cy + 10 * k),
        '#ffffff', r1(2 * k), ' stroke-linecap="round"'
      );
  }

  function fishIcon(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    return oval(cx, cy, 14 * k, 7.5 * k, SURF, LINE) +
      '<polygon points="' + r1(cx - dir * 12 * k) + ',' + r1(cy) + ' ' +
      r1(cx - dir * 22 * k) + ',' + r1(cy - 7 * k) + ' ' +
      r1(cx - dir * 22 * k) + ',' + r1(cy + 7 * k) + '" fill="' + BLUE + '" stroke="' + LINE + '" stroke-width="1.3"/>' +
      dot(cx + dir * 7 * k, cy - 2 * k, 1.8 * k, '#ffffff');
  }

  function birdIcon(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    return oval(cx, cy, 11 * k, 7 * k, '#ffffff', LINE, -10 * dir) +
      dot(cx + dir * 10 * k, cy - 6 * k, 5 * k, '#ffffff', LINE) +
      '<polygon points="' + r1(cx - dir * 9 * k) + ',' + r1(cy + 1 * k) + ' ' +
      r1(cx - dir * 19 * k) + ',' + r1(cy - 3 * k) + ' ' +
      r1(cx - dir * 17 * k) + ',' + r1(cy + 5 * k) + '" fill="#cbd5e1" stroke="' + LINE + '" stroke-width="1.2"/>' +
      '<polygon points="' + r1(cx + dir * 14 * k) + ',' + r1(cy - 7 * k) + ' ' +
      r1(cx + dir * 21 * k) + ',' + r1(cy - 5 * k) + ' ' +
      r1(cx + dir * 14 * k) + ',' + r1(cy - 3 * k) + '" fill="' + AMBER + '" stroke="' + LINE + '" stroke-width="1"/>' +
      dot(cx + dir * 11 * k, cy - 7 * k, 1.3 * k, INK);
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Do more or fewer leaves stay in the forest? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var LEAF_OPTS = [
    q('Lá ở lại nhiều hơn', 'More leaves stay'),
    q('Gần như không đổi', 'About the same'),
    q('Lá ở lại ít hơn', 'Fewer leaves stay')
  ];
  function lCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'leaves', kind: kind, tag: tag, keys: [0, 1, 2], opts: LEAF_OPTS, answer: answer, ask: ask, why: why };
  }
  var LEAF_CASES = [
    lCase('l1', 'moreCrabs', q('thả thêm ba khía nuôi', 'release farmed crabs'), 0,
      q('Giả sử khoảnh rừng đước đang ít ba khía, lá rụng để yên và triều lên xuống bình thường. Người ta thả thêm nhiều ba khía đã nuôi vào rừng. Lượng lá giữ lại trong rừng sẽ ra sao?',
        'Suppose a mangrove plot has few ba khia, leaves are left alone and tides are normal. People release many farmed ba khia into it. What happens to the leaves kept in the forest?'),
      q('Thêm nhiều ba khía thì càng nhiều lá rụng được kéo xuống hang trước khi nước triều kịp đẩy ra ngoài.',
        'With more ba khia crabs, more fallen leaves get dragged into burrows before the tide pushes them away.')),
    lCase('l2', 'catchAll', q('bắt gần hết đêm hội', 'catch almost all crabs'), 2,
      q('Giả sử khoảnh rừng đước đang có ba khía vừa phải, lá rụng để yên và triều bình thường. Vào đêm hội, người ta bắt đi gần hết ba khía. Lượng lá giữ lại trong rừng sẽ ra sao?',
        'Suppose a mangrove plot has moderate ba khia, leaves left alone and normal tides. On mating nights, people catch almost all the crabs. What happens to the leaves kept in the forest?'),
      q('Còn quá ít ba khía kéo lá xuống hang nên phần lớn lá nằm lộ trên mặt bùn và dễ trôi ra sông, ra biển.',
        'Too few crabs remain to pull leaves into burrows, so most leaves lie loose on mud and drift away.')),
    lCase('l3', 'strongTide', q('triều cường chảy mạnh', 'strong spring-tide flow'), 2,
      q('Giả sử khoảnh rừng đước có ba khía vừa phải và lá rụng để yên. Gặp mấy ngày triều cường, dòng nước chảy qua bãi bùn mạnh hơn hẳn bình thường. Lượng lá giữ lại trong rừng sẽ ra sao?',
        'Suppose a mangrove plot has moderate ba khia and leaves left alone. During spring tides, water flows across the mud much faster than usual. What happens to the leaves kept in the forest?'),
      q('Dòng nước chảy mạnh hơn hẳn đẩy nhiều lá nằm trên mặt bùn trôi ra rạch trước khi cua kịp gắp vào hang.',
        'A much stronger tidal current sweeps more loose leaves out into creeks before crabs can grab them.')),
    lCase('l4', 'paintSign', q('sơn lại biển tên rừng', 'repaint forest sign'), 1,
      q('Giả sử khoảnh rừng đước có ba khía vừa phải, lá rụng để yên và triều bình thường. Ban quản lí sơn lại tấm biển tên khu rừng đặt bên đường, không đụng bãi bùn. Lượng lá giữ lại sẽ ra sao?',
        'Suppose a mangrove plot has moderate ba khia, leaves left alone and normal tides. Rangers repaint the roadside forest name sign without touching the mudflat. What happens to the leaves kept?'),
      q('Sơn lại tấm biển bên đường không đổi số ba khía, lượng lá hay sức nước triều, nên lá ở lại gần như cũ.',
        'Repainting a roadside sign changes neither crab numbers, fallen leaves nor tides, so leaf retention stays about the same.')),
    lCase('l5', 'guardHours', q('đổi giờ mở trạm gác', 'change guard hours'), 1,
      q('Giả sử khoảnh rừng đước có ba khía vừa phải, lá rụng để yên và triều bình thường. Trạm gác rừng đổi giờ mở cổng đón khách vào buổi sáng. Lượng lá giữ lại trong rừng sẽ ra sao?',
        'Suppose a mangrove plot has moderate ba khia, leaves left alone and normal tides. The ranger station shifts its morning visitor opening hour. What happens to the leaves kept in the forest?'),
      q('Đổi giờ mở cổng trạm gác không tác động tới dòng nước triều hay việc kéo lá của ba khía, nên lá ở lại như cũ.',
        'Shifting gate hours does not change tidal flow or crab leaf-burying, so leaf retention stays about the same.')),
    lCase('l6', 'meshFence', q('cắm rào lưới mép rạch', 'mesh fence at creek'), 0,
      q('Giả sử khoảnh rừng đước có ba khía vừa phải, lá rụng để yên và triều bình thường. Người ta cắm hàng rào lưới thưa ở mép rạch để chặn lá trôi ra ngoài. Lượng lá giữ lại trong rừng sẽ ra sao?',
        'Suppose a mangrove plot has moderate ba khia, leaves left alone and normal tides. People place a loose mesh fence along the creek edge to catch drifting leaves. What happens to the leaves kept?'),
      q('Hàng rào lưới thưa cho nước qua nhưng giữ lại nhiều lá rụng thay vì để dòng triều cuốn hết ra rạch.',
        'The loose mesh lets water pass while catching drifting leaves instead of letting the tide sweep them out.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['tideIn', q('triều cuốn vào', 'tide washed in')],
      ['rootLeaf', q('rễ mọc thành lá', 'roots grew leaves')],
      ['storeLeaf', q('kéo lá để dành', 'stored in burrow')]
    ], 2,
      q('Cắt ngang một hang bùn thấy bên trong có mấy chiếc lá đước bị cắn dở. Dấu này nói gì?',
        'Cutting across a mud burrow reveals several half-eaten mangrove leaves inside. What does this clue say?'),
      q('Ba khía kéo lá đước vào hang để ăn hoặc để dành, chứ dòng nước không cắn dở lá (Ý C).',
        'Ba khia drag mangrove leaves into burrows to eat or store, whereas tides do not nibble leaves (Choice C).')),
    cCase('u2', [
      ['activeDig', q('cua vừa đào ở', 'crab just dug in')],
      ['emptyOld', q('hang bỏ lâu rồi', 'old empty burrow')],
      ['wavePile', q('sóng đắp viên bùn', 'waves piled mud')]
    ], 0,
      q('Lúc nước ròng, quanh miệng một hang bùn có nhiều viên bùn ướt mới đùn lên. Dấu này nói gì?',
        'At low tide, fresh wet mud pellets lie piled around a burrow opening. What does this clue say?'),
      q('Viên bùn mới đùn lên quanh miệng cho thấy hang đang có ba khía ở và vừa đào sửa lại (Ý A).',
        'Freshly pushed mud pellets around the rim show a crab lives inside and has just been digging (Choice A).')),
    cCase('u3', [
      ['oldSoft', q('chọn lá già mềm', 'prefers old leaves')],
      ['greenSalt', q('lá xanh mặn hơn', 'green is saltier')],
      ['likeYellow', q('chỉ mê màu vàng', 'likes yellow only')]
    ], 0,
      q('Đặt lá đước vàng cạnh lá đước xanh trên bãi bùn, thấy lá vàng bị gặm nhiều hơn hẳn. Dấu này nói gì?',
        'When yellow and green mangrove leaves sit side by side on mud, yellow leaves get eaten far more. What does this clue say?'),
      q('Ba khía ăn lá đước vàng nhiều hơn lá xanh vì lá già mềm và dễ ăn hơn (Ý A).',
        'Ba khia choose yellow mangrove leaves over green ones because older leaves are softer and easier to eat (Choice A).')),
    cCase('u4', [
      ['hideFish', q('tránh cá dưới bùn', 'hiding from fish')],
      ['matingUp', q('mùa hội ghép đôi', 'mating climb')],
      ['eatBark', q('lên ăn vỏ đước', 'eating tree bark')]
    ], 1,
      q('Vào đêm nước lớn mùa mưa, thấy ba khía kéo lên bám dày đặc quanh gốc đước. Dấu này nói gì?',
        'On a high-tide night in the rainy season, crowds of ba khia climb up and pack mangrove tree trunks. What does this clue say?'),
      q('Đó là mùa hội, lúc nước lớn ba khía kéo lên gốc cây đông nghịt để ghép đôi (Ý B).',
        'It is the mating season, when crabs climb tree trunks in crowds on high-tide nights to mate (Choice B).')),
    cCase('u5', [
      ['mudBelly', q('bùn bám đầy bụng', 'mud on her belly')],
      ['eggCarry', q('ôm trứng, thả lại', 'eggs: release her')],
      ['fullLeaf', q('bụng đầy lá mắm', 'full of leaves')]
    ], 1,
      q('Nhìn dưới bụng một con ba khía cái thấy có chùm trứng nhỏ li ti bám chặt. Dấu này nói gì?',
        'Under the belly of a female ba khia sits a tight cluster of tiny eggs. What does this clue say?'),
      q('Con cái đang ôm trứng dưới bụng, nên thả lại để giữ lứa con cho mùa sau (Ý B).',
        'The female is carrying eggs under her belly, so returning her protects the next brood (Choice B).')),
    cCase('u6', [
      ['saltBits', q('muối đóng cặn', 'salt crust on bits')],
      ['crabSilk', q('cua nhả tơ bọc lá', 'crab spun silk')],
      ['fungiWork', q('nấm phân giải vụn', 'fungi break bits')]
    ], 2,
      q('Trên các vụn lá ẩm trong bùn gần hang ba khía có nhiều sợi trắng mịn bám quanh. Dấu này nói gì?',
        'Fine white threads grow over damp leaf bits in the mud near crab burrows. What does this clue say?'),
      q('Sợi nấm trắng đang phân giải vụn lá ba khía để lại, góp phần trả muối khoáng về bùn (Ý C).',
        'White fungal threads are breaking down the leaf bits crabs left behind, helping return mineral salts to mud (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'leaves', task: 'b8bk-t1',
      name: q('Lá ở lại rừng nhiều hơn hay ít hơn?', 'Do more or fewer leaves stay?'),
      rule: q('Mỗi câu giả sử đổi một việc ở khoảnh rừng đước có ba khía vừa phải, lá để yên và triều bình thường. Con đoán phần lá giữ lại trong rừng.',
        'Each case changes one thing in a supposed mangrove plot with moderate crabs, untouched leaves and normal tides. Guess how much leaf stays.'),
      cases: LEAF_CASES
    },
    {
      id: 'clue', task: 'b8bk-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế ở bãi bùn rừng ngập mặn rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue from a mangrove mudflat, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawLeafEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the action, never the outcome */
    var isNight = kind === 'catchAll';
    var s = rect(18, 18, 164, 144, isNight ? NIGHT : SKY, LINE, 2, 10) +
      rect(20, 122, 160, 38, MUD, null, 0, 6) +
      path('M20,122 H180', MUD_DARK, 1.8);
    if (kind === 'moreCrabs') {
      s += mangroveTree(66, 126, 86) +
        /* Open basket releasing farmed crabs onto mud */
        rect(118, 66, 44, 24, '#fef3c7', BARK, 2, 5) +
        KL.svg.arrow(140, 94, 140, 114, GREEN, 3.5) +
        baKhia(118, 134, 0.52) + baKhia(146, 142, 0.52) + baKhia(164, 130, 0.48);
    } else if (kind === 'catchAll') {
      s += moonDisc(44, 42, 10) +
        mangroveTree(86, 126, 88, { crabsOnTrunk: true }) +
        /* Hand net + flashlight beam catching crabs at night */
        path('M138,68 L166,46', AMBER, 3.2, ' stroke-linecap="round"') +
        oval(128, 76, 14, 9, '#e2e8f0', LINE, -25) +
        dot(148, 138, 8, '#fef08a', AMBER);
    } else if (kind === 'strongTide') {
      s += mangroveTree(62, 126, 84) +
        rect(20, 108, 160, 16, WATER, null, 0, 2) +
        tideWaves(28, 114, 144, 1) +
        KL.svg.arrow(30, 94, 96, 94, BLUE, 4.5) +
        KL.svg.arrow(98, 94, 168, 94, BLUE, 4.5) +
        mangroveLeaf(114, 116, 12, 0.72, LEAF_YELLOW);
    } else if (kind === 'paintSign') {
      s += mangroveTree(62, 126, 84) +
        path('M140,126 V88', BARK, 3.2) +
        rect(114, 64, 52, 26, YELLOW, AMBER, 2, 4) +
        path('M122,77 H158', BLUE, 2.8, ' stroke-linecap="round"') +
        /* Paint bucket beside post */
        rect(154, 106, 16, 16, '#ffffff', LINE, 1.5, 3);
    } else if (kind === 'guardHours') {
      s += mangroveTree(56, 126, 80) +
        /* Small ranger hut and clock */
        rect(108, 84, 56, 38, '#fef3c7', LINE, 1.8, 3) +
        '<polygon points="102,84 136,64 170,84" fill="' + RED + '" stroke="' + LINE + '" stroke-width="1.8"/>' +
        dot(136, 44, 13, '#ffffff', LINE) +
        path('M136,44 V36 M136,44 L143,47', BLUE, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'meshFence') {
      s += mangroveTree(58, 126, 84) +
        /* Creek edge water and loose mesh fence stakes */
        rect(116, 114, 64, 46, WATER, null, 0, 4) +
        path('M116,84 V148 M136,84 V148 M156,84 V148 M116,96 H156 M116,112 H156 M116,128 H156', SLATE, 2.4) +
        mangroveLeaf(98, 134, -15, 0.72, LEAF_YELLOW);
    }
    return s;
  }

  function drawLeafResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + rect(224, 18, 158, 144, '#ffffff', LINE, 2, 10) +
      rect(226, 106, 154, 54, MUD, null, 0, 6) +
      path('M226,106 H380', MUD_DARK, 1.8);
    if (ans === 0) {
      s += burrowTube(266, 106, 44, 0.9, { leaves: true, crab: false }) +
        mangroveLeaf(250, 98, -14, 0.72, LEAF_YELLOW) +
        mangroveLeaf(288, 99, 16, 0.72, LEAF_YELLOW) +
        mangroveLeaf(316, 98, -10, 0.72, LEAF_BROWN) +
        mangroveLeaf(334, 102, 20, 0.68, LEAF_YELLOW) +
        KL.svg.arrow(356, 86, 356, 34, GREEN, 5);
    } else if (ans === 1) {
      s += burrowTube(266, 106, 44, 0.9, { leaves: true }) +
        mangroveLeaf(296, 98, 12, 0.72, LEAF_YELLOW) +
        path('M336,56 H366 M336,70 H366', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += burrowTube(266, 106, 44, 0.9, { leaves: false }) +
        tideWaves(290, 92, 62, 1) +
        mangroveLeaf(322, 86, 22, 0.65, LEAF_YELLOW) +
        KL.svg.arrow(356, 34, 356, 86, RED, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'tideIn') {
      s += tideWaves(cx - 18, cy - 4, 36, 2) + KL.svg.arrow(cx - 12, cy - 12, cx + 14, cy - 12, SURF, 2.5);
    } else if (kind === 'rootLeaf') {
      s += path('M' + cx + ',' + (cy - 14) + ' Q' + (cx - 10) + ',' + cy + ' ' + (cx - 14) + ',' + (cy + 14) +
        ' M' + cx + ',' + (cy - 14) + ' Q' + (cx + 10) + ',' + cy + ' ' + (cx + 14) + ',' + (cy + 14), BARK, 2.6) +
        mangroveLeaf(cx, cy + 4, 0, 0.65, LEAF_GREEN);
    } else if (kind === 'storeLeaf') {
      s += rect(cx - 20, cy - 4, 40, 22, MUD, null, 0, 3) +
        burrowTube(cx - 8, cy - 4, 18, 0.45, { leaves: true });
    } else if (kind === 'activeDig') {
      s += rect(cx - 20, cy + 2, 40, 16, MUD, null, 0, 3) +
        dot(cx - 10, cy, 2.6, MUD_DARK, LINE) + dot(cx + 10, cy, 2.6, MUD_DARK, LINE) +
        baKhia(cx, cy - 6, 0.42);
    } else if (kind === 'emptyOld') {
      s += rect(cx - 20, cy + 2, 40, 16, MUD, null, 0, 3) +
        oval(cx, cy + 2, 10, 4, MUD_DARK, LINE) + crossMark(cx + 12, cy - 10, 5);
    } else if (kind === 'wavePile') {
      s += tideWaves(cx - 18, cy - 6, 36, 1) +
        '<polygon points="' + (cx - 14) + ',' + (cy + 16) + ' ' + cx + ',' + (cy + 2) + ' ' + (cx + 14) + ',' + (cy + 16) + '" fill="' + MUD + '" stroke="' + LINE + '" stroke-width="1.2"/>';
    } else if (kind === 'oldSoft') {
      s += mangroveLeaf(cx - 4, cy + 2, -15, 0.85, LEAF_YELLOW) + baKhia(cx + 10, cy - 6, 0.36);
    } else if (kind === 'greenSalt') {
      s += mangroveLeaf(cx, cy + 4, -10, 0.85, LEAF_GREEN) +
        dot(cx - 5, cy - 8, 2.5, '#ffffff', SLATE) + dot(cx + 4, cy - 10, 2.5, '#ffffff', SLATE);
    } else if (kind === 'likeYellow') {
      s += dot(cx, cy, 11, YELLOW, AMBER);
    } else if (kind === 'hideFish') {
      s += fishIcon(cx - 2, cy + 4, 0.72, false);
    } else if (kind === 'matingUp') {
      s += path('M' + cx + ',' + (cy + 16) + ' V' + (cy - 14), BARK, 6, ' stroke-linecap="round"') +
        baKhia(cx - 9, cy - 4, 0.34) + baKhia(cx + 9, cy + 4, 0.34);
    } else if (kind === 'eatBark') {
      s += path('M' + (cx - 14) + ',' + (cy + 8) + ' L' + (cx + 14) + ',' + (cy - 8), BARK, 8, ' stroke-linecap="round"') +
        crossMark(cx, cy, 5);
    } else if (kind === 'mudBelly') {
      s += dot(cx - 6, cy + 4, 4, MUD, LINE) + dot(cx + 2, cy + 2, 5, MUD_DARK, LINE) + dot(cx + 9, cy + 6, 3.5, MUD, LINE);
    } else if (kind === 'eggCarry') {
      s += baKhia(cx, cy - 4, 0.56, { eggs: true });
    } else if (kind === 'fullLeaf') {
      s += mangroveLeaf(cx - 6, cy, -20, 0.7, LEAF_GREEN) + mangroveLeaf(cx + 6, cy + 4, 20, 0.7, LEAF_YELLOW);
    } else if (kind === 'saltBits') {
      s += rect(cx - 12, cy - 6, 10, 10, '#ffffff', SLATE, 1.4, 1) +
        rect(cx + 2, cy - 2, 10, 10, '#ffffff', SLATE, 1.4, 1);
    } else if (kind === 'crabSilk') {
      s += baKhia(cx - 6, cy, 0.42) +
        path('M' + (cx + 4) + ',' + (cy - 8) + ' Q' + (cx + 16) + ',' + cy + ' ' + (cx + 6) + ',' + (cy + 10), SLATE, 2);
    } else if (kind === 'fungiWork') {
      s += rect(cx - 20, cy - 18, 40, 36, MUD, null, 0, 4) +
        mangroveLeaf(cx - 5, cy + 4, 15, 0.55, LEAF_BROWN) +
        microbeCluster(cx + 2, cy - 2, 0.78);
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
    if (c.game === 'leaves') {
      s += drawLeafEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawLeafResult(c.answer);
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
    KL.ui.addStyle('b8-leaf-crab-w', '.b8bk .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8bk .wk-seg{flex-wrap:wrap}.b8bk .wk-seg button{min-height:46px;min-width:48px}.b8bk .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8bk'), redraw = [];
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
    marks: marks, LEAF_CASES: LEAF_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval,
      mangroveLeaf: mangroveLeaf, baKhia: baKhia, mangroveTree: mangroveTree,
      burrowTube: burrowTube, tideWaves: tideWaves, sunDisc: sunDisc, moonDisc: moonDisc,
      microbeCluster: microbeCluster, fishIcon: fishIcon, birdIcon: birdIcon,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-leaf-crab/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

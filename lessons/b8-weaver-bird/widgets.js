/* Widget for b8-weaver-bird: (1) whether a supposed baya weaver nest becomes easier to lose,
 * stays about the same, or becomes safer after one change from a sample nest (3 m high on a
 * smooth branch tip over dry ground, woven with medium strips): lowering to 1 m, moving to a
 * thorny tree, hanging over a deep pond, placing a small name sign at the trunk, repainting a
 * far garden fence, weaving with thick coarse loose strips; (2) reading six real-world clues
 * around baya weaver colonies (alarm call scattering the flock, half-built cap nest with male
 * flapping wings, stripped sugarcane leaf edges, nests clustered on the leeward side, fallen
 * nest still tied to a snapped twig after a storm, dry yellow empty nests beside fresh green
 * ones).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|km|câu|tổ|con|trứng|bầy|cây|viên|năm|mùa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|km|cases?|nests?|chicks?|birds?|eggs?|colonies|trees?|years?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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
    SKY = '#e0f2fe', WATER = '#bae6fd', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', CANOPY = '#166534', LEAF = '#22c55e', LIME = '#84cc16',
    BARK = '#78350f', DIRT = '#d6b38c', DIRT_DARK = '#92400e',
    STRAW = '#eab308', STRAW_DARK = '#a16207', DRY = '#fde047',
    RED = '#dc2626', AMBER = '#d97706', YELLOW = '#facc15', SNAKE = '#4d7c0f', RAT = '#64748b';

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

  /** Hanging baya weaver nest attached at (tx, ty).
   *  Sock-like shape: slim stalk on top, bulging egg chamber in middle, narrow downward tube on one side.
   *  opts: { half, dry, green, coarse, eggs, tubeLeft } */
  function weaverNest(tx, ty, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.tubeLeft ? -1 : 1;
    var bodyFill = o.green ? '#a3e635' : o.dry ? DRY : STRAW;
    var weaveCol = o.green ? GREEN : o.dry ? AMBER : STRAW_DARK;
    var out = '';
    /* Attachment wrap & slim stalk */
    out += path('M' + r1(tx) + ',' + r1(ty) + ' V' + r1(ty + 13 * k), weaveCol, r1((o.coarse ? 3.4 : 2.6) * k), ' stroke-linecap="round"');
    if (o.half) {
      /* Half-built cap shape (like an upside-down cap with chin strap) */
      out += '<path d="M' + r1(tx - 13 * k) + ',' + r1(ty + 25 * k) +
        ' Q' + r1(tx - 13 * k) + ',' + r1(ty + 11 * k) + ' ' + r1(tx) + ',' + r1(ty + 11 * k) +
        ' Q' + r1(tx + 13 * k) + ',' + r1(ty + 11 * k) + ' ' + r1(tx + 13 * k) + ',' + r1(ty + 25 * k) +
        ' Z" fill="' + bodyFill + '" stroke="' + LINE + '" stroke-width="' + r1(1.4 * k) + '"/>';
      /* Chin-strap perch loop underneath */
      out += path('M' + r1(tx - 11 * k) + ',' + r1(ty + 25 * k) + ' Q' + r1(tx) + ',' + r1(ty + 33 * k) + ' ' + r1(tx + 11 * k) + ',' + r1(ty + 25 * k),
        weaveCol, r1(2 * k), ' stroke-linecap="round"');
      out += path('M' + r1(tx - 9 * k) + ',' + r1(ty + 18 * k) + ' H' + r1(tx + 9 * k), weaveCol, r1(1.2 * k));
      return out;
    }
    /* Complete sock-shaped nest: bulging egg chamber + narrow downward entrance tube */
    var bx = tx - dir * 3 * k, by = ty + 25 * k;
    var tubeX = tx + dir * 8.5 * k;
    /* Downward entrance tube behind/beside bulge */
    out += rect(tubeX - 4.5 * k, ty + 24 * k, 9 * k, 24 * k, bodyFill, LINE, r1(1.3 * k), r1(3 * k));
    /* Dark opening at very bottom of tube (pointing DOWN) */
    out += oval(tubeX, ty + 48 * k, 4.2 * k, 2.2 * k, INK);
    /* Bulging egg chamber */
    out += oval(bx, by, 12.5 * k, 13.5 * k, bodyFill, LINE);
    /* Weave texture lines */
    var sw = o.coarse ? 2.4 * k : 1.1 * k;
    out += path(
      'M' + r1(bx - 9 * k) + ',' + r1(by - 5 * k) + ' Q' + r1(bx) + ',' + r1(by - 2 * k) + ' ' + r1(bx + 9 * k) + ',' + r1(by - 5 * k) +
      ' M' + r1(bx - 10 * k) + ',' + r1(by + 2 * k) + ' Q' + r1(bx) + ',' + r1(by + 5 * k) + ' ' + r1(bx + 10 * k) + ',' + r1(by + 2 * k) +
      ' M' + r1(tubeX - 3.5 * k) + ',' + r1(ty + 34 * k) + ' H' + r1(tubeX + 3.5 * k) +
      ' M' + r1(tubeX - 3.5 * k) + ',' + r1(ty + 41 * k) + ' H' + r1(tubeX + 3.5 * k),
      weaveCol, r1(sw), ' stroke-linecap="round"'
    );
    if (o.coarse) {
      /* Visible loose gaps on coarse nest */
      out += dot(bx - 3 * k, by - 1 * k, 2.2 * k, SKY) + dot(bx + 4 * k, by + 5 * k, 2.2 * k, SKY);
    }
    if (o.eggs) {
      out += oval(bx, by + 2 * k, 7.5 * k, 6.5 * k, '#fef9c3', weaveCol) +
        oval(bx - 2.6 * k, by + 3 * k, 2.2 * k, 3 * k, '#ffffff', SLATE) +
        oval(bx + 2.4 * k, by + 3 * k, 2.2 * k, 3 * k, '#ffffff', SLATE);
    }
    return out;
  }

  /** Sparrow-sized baya weaver bird with short thick conical beak; male has yellow crown.
   *  opts: { male, flip, flapping, calling } */
  function weaverBird(cx, cy, s, opts) {
    var k = s || 1, o = opts || {}, dir = o.flip ? -1 : 1;
    var bodyCol = o.male ? '#b45309' : '#a8a29e';
    var wingCol = o.male ? '#78350f' : '#78716c';
    var out = '';
    /* Tail */
    out += poly(
      r1(cx - dir * 8 * k) + ',' + r1(cy + 1 * k) + ' ' +
      r1(cx - dir * 18 * k) + ',' + r1(cy - 3 * k) + ' ' +
      r1(cx - dir * 16 * k) + ',' + r1(cy + 5 * k),
      wingCol, LINE, r1(1.1 * k)
    );
    /* Body */
    out += oval(cx, cy, 10.5 * k, 6.8 * k, bodyCol, LINE, -8 * dir);
    /* Wing (raised if flapping) */
    if (o.flapping) {
      out += path(
        'M' + r1(cx - dir * 2 * k) + ',' + r1(cy - 3 * k) + ' Q' + r1(cx - dir * 10 * k) + ',' + r1(cy - 18 * k) + ' ' + r1(cx - dir * 16 * k) + ',' + r1(cy - 11 * k) +
        ' M' + r1(cx + dir * 2 * k) + ',' + r1(cy - 4 * k) + ' Q' + r1(cx + dir * 6 * k) + ',' + r1(cy - 17 * k) + ' ' + r1(cx + dir * 12 * k) + ',' + r1(cy - 11 * k),
        wingCol, r1(2.6 * k), ' stroke-linecap="round"'
      );
    } else {
      out += oval(cx - dir * 1.5 * k, cy + 0.5 * k, 6.5 * k, 3.6 * k, wingCol, LINE, -6 * dir);
    }
    /* Head */
    var hx = cx + dir * 9.5 * k, hy = cy - 5.5 * k;
    out += dot(hx, hy, 5.2 * k, o.male ? '#451a03' : '#a8a29e', LINE);
    /* Male breeding yellow crown */
    if (o.male) {
      out += '<path d="M' + r1(hx - 4.5 * k) + ',' + r1(hy - 1.5 * k) +
        ' Q' + r1(hx) + ',' + r1(hy - 8 * k) + ' ' + r1(hx + 4.5 * k) + ',' + r1(hy - 1.5 * k) +
        ' Z" fill="' + YELLOW + '" stroke="' + LINE + '" stroke-width="' + r1(0.9 * k) + '"/>';
    }
    /* Short thick conical beak */
    out += poly(
      r1(hx + dir * 4.2 * k) + ',' + r1(hy - 2.2 * k) + ' ' +
      r1(hx + dir * 10.5 * k) + ',' + r1(hy + 0.4 * k) + ' ' +
      r1(hx + dir * 4.2 * k) + ',' + r1(hy + 2.6 * k),
      '#334155', LINE, r1(0.9 * k)
    );
    /* Eye */
    out += dot(hx + dir * 1.5 * k, hy - 0.6 * k, 1.2 * k, '#ffffff');
    /* Calling sound waves */
    if (o.calling) {
      out += path(
        'M' + r1(hx + dir * 13 * k) + ',' + r1(hy - 4 * k) + ' Q' + r1(hx + dir * 16 * k) + ',' + r1(hy) + ' ' + r1(hx + dir * 13 * k) + ',' + r1(hy + 4 * k) +
        ' M' + r1(hx + dir * 17 * k) + ',' + r1(hy - 6 * k) + ' Q' + r1(hx + dir * 21 * k) + ',' + r1(hy) + ' ' + r1(hx + dir * 17 * k) + ',' + r1(hy + 6 * k),
        RED, r1(1.8 * k), ' stroke-linecap="round"'
      );
    }
    return out;
  }

  /** Branch with optional sharp thorns along it. */
  function branchLine(x1, y1, x2, y2, w, thorny) {
    var out = path('M' + r1(x1) + ',' + r1(y1) + ' L' + r1(x2) + ',' + r1(y2), BARK, w || 3, ' stroke-linecap="round"');
    if (thorny) {
      var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
      var nx = -dy / len, ny = dx / len;
      var steps = Math.max(3, Math.floor(len / 14));
      for (var i = 1; i < steps; i++) {
        var u = i / steps, px = x1 + dx * u, py = y1 + dy * u, side = i % 2 ? 1 : -1;
        out += poly(
          r1(px - dx / len * 2.2) + ',' + r1(py - dy / len * 2.2) + ' ' +
          r1(px + nx * 6.5 * side) + ',' + r1(py + ny * 6.5 * side) + ' ' +
          r1(px + dx / len * 2.2) + ',' + r1(py + dy / len * 2.2),
          '#fef3c7', BARK, 1
        );
      }
    }
    return out;
  }

  /** Tree with trunk, canopy, leaning branch tip, optional thorns on trunk and branches.
   *  opts: { thorny, leanRight, thinTip } */
  function nestTree(cx, baseY, h, opts) {
    var o = opts || {}, k = h / 100, dir = o.leanRight === false ? -1 : 1, out = '';
    var topY = baseY - 62 * k;
    /* Trunk */
    out += path('M' + r1(cx) + ',' + r1(baseY) + ' L' + r1(cx) + ',' + r1(topY), BARK, r1(7.5 * k), ' stroke-linecap="round"');
    /* Thorns on trunk if thorny */
    if (o.thorny) {
      [0.22, 0.42, 0.62, 0.8].forEach(function (u, i) {
        var py = baseY - u * 56 * k, side = i % 2 ? 1 : -1;
        out += poly(
          r1(cx + side * 3 * k) + ',' + r1(py - 2.5 * k) + ' ' +
          r1(cx + side * 11 * k) + ',' + r1(py) + ' ' +
          r1(cx + side * 3 * k) + ',' + r1(py + 2.5 * k),
          '#fef3c7', BARK, 1
        );
      });
    }
    /* Canopy */
    out += dot(cx - 16 * k, topY - 4 * k, 18 * k, CANOPY, LINE) +
      dot(cx + 16 * k, topY - 6 * k, 18 * k, CANOPY, LINE) +
      dot(cx, topY - 16 * k, 20 * k, GREEN, LINE);
    /* Outer leaning branch */
    var bx1 = cx + dir * 4 * k, by1 = topY + 6 * k;
    var bx2 = cx + dir * 48 * k, by2 = topY + 2 * k;
    out += branchLine(bx1, by1, bx2, by2, r1((o.thinTip ? 2.2 : 3.2) * k), !!o.thorny);
    return out;
  }

  function pondWater(x, y, w, h) {
    return rect(x, y, w, h, WATER, null, 0, 4) +
      path('M' + r1(x) + ',' + r1(y) + ' H' + r1(x + w), SURF, 2.4) +
      path('M' + r1(x + 12) + ',' + r1(y + h * 0.45) + ' Q' + r1(x + w * 0.35) + ',' + r1(y + h * 0.32) + ' ' + r1(x + w * 0.65) + ',' + r1(y + h * 0.45),
        SURF, 1.8, ' stroke-linecap="round"');
  }

  function snakeIcon(x, y, s) {
    var k = s || 1;
    return path(
      'M' + r1(x) + ',' + r1(y + 18 * k) +
      ' Q' + r1(x - 10 * k) + ',' + r1(y + 10 * k) + ' ' + r1(x) + ',' + r1(y + 2 * k) +
      ' Q' + r1(x + 10 * k) + ',' + r1(y - 6 * k) + ' ' + r1(x + 2 * k) + ',' + r1(y - 14 * k),
      SNAKE, r1(4.2 * k), ' stroke-linecap="round"'
    ) +
      oval(x + 3 * k, y - 16 * k, 4.5 * k, 3.2 * k, SNAKE, LINE, -20) +
      dot(x + 4.5 * k, y - 16.5 * k, 1.1 * k, '#ffffff') +
      path('M' + r1(x + 7 * k) + ',' + r1(y - 17 * k) + ' L' + r1(x + 11 * k) + ',' + r1(y - 19 * k), RED, r1(1.1 * k));
  }

  function ratIcon(cx, cy, s, flip) {
    var k = s || 1, dir = flip ? -1 : 1;
    return path(
      'M' + r1(cx - dir * 10 * k) + ',' + r1(cy + 2 * k) +
      ' Q' + r1(cx - dir * 20 * k) + ',' + r1(cy + 6 * k) + ' ' + r1(cx - dir * 23 * k) + ',' + r1(cy - 3 * k),
      '#f472b6', r1(1.8 * k), ' stroke-linecap="round"'
    ) +
      oval(cx, cy, 11 * k, 6.5 * k, RAT, LINE) +
      dot(cx + dir * 7 * k, cy - 5.5 * k, 3.4 * k, '#cbd5e1', LINE) +
      oval(cx + dir * 11 * k, cy - 1 * k, 5.5 * k, 4 * k, RAT, LINE) +
      dot(cx + dir * 13 * k, cy - 2 * k, 1.2 * k, INK) +
      dot(cx + dir * 16.5 * k, cy - 0.5 * k, 1.4 * k, '#f472b6');
  }

  function windGust(x, y, w, count) {
    var n = count || 2, out = '';
    for (var i = 0; i < n; i++) {
      var yy = y + i * 13;
      out += path(
        'M' + r1(x) + ',' + r1(yy) + ' H' + r1(x + w - 8) +
        ' Q' + r1(x + w) + ',' + r1(yy) + ' ' + r1(x + w) + ',' + r1(yy - 5) +
        ' Q' + r1(x + w) + ',' + r1(yy - 9) + ' ' + r1(x + w - 6) + ',' + r1(yy - 8),
        SURF, 2.4, ' stroke-linecap="round"'
      );
    }
    return out;
  }

  function riceField(x, y, w, h) {
    var out = rect(x, y, w, h, '#dcfce7', null, 0, 4);
    var n = Math.max(4, Math.floor(w / 14));
    for (var i = 0; i < n; i++) {
      var bx = x + 7 + i * (w - 14) / (n - 1);
      out += path('M' + r1(bx) + ',' + r1(y + h) + ' Q' + r1(bx + 3) + ',' + r1(y + h * 0.4) + ' ' + r1(bx + 7) + ',' + r1(y + 4),
        GREEN, 1.8, ' stroke-linecap="round"') +
        dot(bx + 7, y + 4, 2, STRAW);
    }
    return out;
  }

  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Safer or easier to lose? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var NEST_OPTS = [
    q('Tổ dễ hỏng hơn', 'Easier to lose'),
    q('Gần như không đổi', 'About the same'),
    q('Tổ an toàn hơn', 'Safer nest')
  ];
  function sCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'safety', kind: kind, tag: tag, keys: [0, 1, 2], opts: NEST_OPTS, answer: answer, ask: ask, why: why };
  }
  var SAFETY_CASES = [
    sCase('s1', 'lowHeight', q('treo thấp còn 1 m', 'hung low at 1 m'), 0,
      q('Giả sử tổ mẫu đang treo cao 3 m ở đầu cành cây không gai, dưới là đất khô, sợi vừa. Nếu chim treo thấp xuống chỉ còn 1 m thì tổ ra sao?',
        'Suppose the sample nest hangs 3 m high on a smooth tree over dry ground with medium strips. If hung lower at just 1 m, how does the nest fare?'),
      q('Treo thấp còn 1 m khiến rắn và chuột dễ leo tới phá trứng hơn nhiều nên tổ dễ hỏng hơn.',
        'Hanging at just 1 m lets snakes and rats climb up far more easily, so the nest is easier to lose.')),
    sCase('s2', 'thornyTree', q('đổi sang cây nhiều gai', 'moved to thorny tree'), 2,
      q('Giả sử tổ vẫn treo cao 3 m trên đất khô bằng sợi vừa, nhưng đổi sang một cây có thân và cành đầy gai nhọn. Tổ sẽ ra sao?',
        'Suppose it still hangs 3 m high over dry ground with medium strips, but on a tree full of sharp thorns. How does the nest fare?'),
      q('Thân và cành đầy gai nhọn cản rắn bò lên tiếp cận tổ nên tổ an toàn hơn.',
        'Sharp thorns on the trunk and branches hinder snakes climbing up, so the nest is safer.')),
    sCase('s3', 'overPond', q('treo trên mặt ao sâu', 'hung over deep pond'), 2,
      q('Giả sử tổ vẫn treo cao 3 m ở đầu cành cây không gai bằng sợi vừa, nhưng cành vươn ra ngay trên mặt ao sâu. Tổ sẽ ra sao?',
        'Suppose it still hangs 3 m high on a smooth branch tip with medium strips, now stretching over a deep pond. How does the nest fare?'),
      q('Mặt nước sâu bên dưới chặn lối tiếp cận từ mặt đất nên kẻ leo trèo khó tới hơn, tổ an toàn hơn.',
        'Deep water below cuts off ground approach so climbers struggle to reach it, making the nest safer.')),
    sCase('s4', 'nameSign', q('cắm biển tên ở gốc', 'small sign at trunk'), 1,
      q('Giả sử tổ mẫu treo cao 3 m ở cây không gai, dưới đất khô, sợi vừa. Người ta cắm một biển tên cây nhỏ sát gốc rồi đi ngay. Tổ sẽ ra sao?',
        'Suppose the sample nest hangs 3 m high on a smooth tree over dry ground with medium strips. Someone places a small tree-name sign at the trunk and leaves. How does it fare?'),
      q('Biển tên nhỏ ở gốc không chặn được kẻ ăn trứng hay đổi sức gió, nên độ an toàn gần như không đổi.',
        'A small sign at the base neither stops egg-eaters nor alters wind, so safety stays about the same.')),
    sCase('s5', 'paintFence', q('sơn hàng rào cuối vườn', 'repaint far fence'), 1,
      q('Giả sử tổ mẫu treo cao 3 m ở cây không gai, dưới đất khô, sợi vừa. Người ta sơn lại màu hàng rào ở tận cuối vườn, cách xa cây. Tổ sẽ ra sao?',
        'Suppose the sample nest hangs 3 m high on a smooth tree over dry ground with medium strips. Someone repaints a fence far away at the end of the yard. How does it fare?'),
      q('Sơn hàng rào ở xa không làm đổi độ cao, gai hay kẻ thù quanh tổ, nên độ an toàn gần như không đổi.',
        'Repainting a distant fence changes neither height, thorns nor predators, so safety stays about the same.')),
    sCase('s6', 'coarseFibres', q('đan sợi to, thô, thưa', 'thick, loose strips'), 0,
      q('Giả sử tổ vẫn treo cao 3 m ở cây không gai, dưới đất khô, nhưng chim đan bằng sợi lá to, thô và thưa. Tổ sẽ ra sao?',
        'Suppose it still hangs 3 m high on a smooth tree over dry ground, but is woven from thick, coarse, loose strips. How does the nest fare?'),
      q('Sợi to, thô và thưa làm thành tổ kém bền và dễ bung rách khi gặp gió hoặc kẻ thù, nên tổ dễ hỏng hơn.',
        'Thick, coarse, loose strips make a weaker wall that tears more easily in wind or attacks, so it is easier to lose.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['playFly', q('bầy rủ đi chơi', 'flock goes to play')],
      ['fightSpace', q('tranh chỗ bỏ đi', 'fought for space')],
      ['flockWarn', q('cùng canh báo', 'guard and warn')]
    ], 2,
      q('Một con dồng dộc lớn đột ngột kêu gấp, lập tức cả bầy cùng bay vụt khỏi cây. Dấu này nói gì?',
        'One adult baya weaver calls urgently, and at once the whole flock bursts off the tree. What does this clue say?'),
      q('Sống theo bầy giúp nhiều con cùng canh chừng; một con thấy nguy liền kêu báo cho cả bầy tránh (Ý C).',
        'Living in a colony lets many eyes watch out; one bird spots danger and warns the whole flock (Choice C).')),
    cCase('u2', [
      ['inviteMate', q('mời chim mái xem', 'inviting a female')],
      ['maleHome', q('tổ của chim trống', 'male’s own nest')],
      ['windTorn', q('gió thổi rách tổ', 'torn by the wind')]
    ], 0,
      q('Một chiếc tổ mới đan tới nửa chừng như chiếc mũ úp, chim trống đậu đó vẫy cánh. Dấu này nói gì?',
        'A nest is half-woven like an upside-down cap while a male perches there flapping his wings. What does this clue say?'),
      q('Chim trống đan tổ tới nửa chừng rồi vẫy cánh kêu mời chim mái tới xem; mái ưng mới đan tiếp (Ý A).',
        'The male weaves halfway and flaps to invite a female to inspect it; he finishes only if she approves (Choice A).')),
    cCase('u3', [
      ['takeStrips', q('lấy sợi đan tổ', 'strips for nests')],
      ['eatLeaf', q('ăn lá mía tươi', 'eating cane leaf')],
      ['sunDry', q('nắng làm rách lá', 'sun split leaves')]
    ], 0,
      q('Cạnh bờ ao có bầy dồng dộc, nhiều lá mía bị tước mất từng sợi dài ở mép. Dấu này nói gì?',
        'Beside a pond with baya weavers, many sugarcane leaves have long strips torn off their edges. What does this clue say?'),
      q('Chim trống dùng mỏ tước lá mía, lá lúa, lá dừa hay cỏ thành sợi dài để đan tổ (Ý A).',
        'Male weavers tear sugarcane, rice, coconut leaves or grass into long strips to weave nests (Choice A).')),
    cCase('u4', [
      ['likeDark', q('chim thích tối', 'prefers the dark')],
      ['leeSide', q('tránh gió mạnh', 'avoid strong wind')],
      ['nearRoad', q('hướng ra đường', 'facing the road')]
    ], 1,
      q('Quan sát một cây lớn có nhiều tổ dồng dộc, thấy hầu hết tổ nằm ở phía cây khuất gió. Dấu này nói gì?',
        'On a tall tree holding many weaver nests, almost all hang on the side sheltered from wind. What does this clue say?'),
      q('Gió mạnh dễ làm lắc và hỏng tổ, nên bầy chim thường treo tổ dồn về phía cây khuất gió (Ý B).',
        'Strong wind shakes and damages nests, so colonies tend to cluster nests on the sheltered side (Choice B).')),
    cCase('u5', [
      ['birdCut', q('chim cắn đứt cành', 'bird bit off twig')],
      ['twigSnap', q('cành gãy vì gió', 'twig broke in wind')],
      ['doneDrop', q('hết mùa tổ rụng', 'fell after season')]
    ], 1,
      q('Sáng sau một cơn giông lớn, dưới gốc cây có tổ dồng dộc rơi còn dính khúc cành gãy. Dấu này nói gì?',
        'The morning after a storm, a fallen weaver nest lies below the tree still attached to a snapped twig. What does this clue say?'),
      q('Đầu cành quá mảnh tuy cản kẻ leo trèo nhưng không chịu nổi gió giật mạnh nên bị gãy rơi cả tổ (Ý B).',
        'A twig too thin keeps climbers away yet snaps in strong gusts, dropping the whole nest (Choice B).')),
    cCase('u6', [
      ['yellowFor', q('tổ vàng cho con', 'yellow for chicks')],
      ['leftTree', q('bầy đã bỏ cây', 'flock left tree')],
      ['newEach', q('mùa mới đan mới', 'new nest each year')]
    ], 2,
      q('Đầu mùa mưa, trên cùng một cây có tổ cũ khô vàng bỏ trống bên cạnh những tổ xanh mới đan. Dấu này nói gì?',
        'Early in the rainy season, old dry yellow empty nests hang beside fresh green newly woven ones. What does this clue say?'),
      q('Hết mùa sinh sản chim bỏ lại tổ cũ; sang mùa sau chúng dùng lá tươi đan tổ mới (Ý C).',
        'After breeding, weavers leave old nests empty and weave fresh ones from green strips next season (Choice C).'))
  ];

  var GAMES = [
    {
      id: 'safety', task: 'b8dd-t1',
      name: q('Tổ dễ hỏng hơn hay an toàn hơn?', 'Safer or easier to lose?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với tổ mẫu (treo cao 3 m ở cây không gai, dưới đất khô, sợi vừa). Con đoán độ an toàn đổi ra sao.',
        'Each case changes one feature from a supposed sample nest (3 m high on a smooth tree over dry ground, medium strips). Guess how nest safety changes.'),
      cases: SAFETY_CASES
    },
    {
      id: 'clue', task: 'b8dd-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế quanh bầy chim dồng dộc rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue around baya weaver colonies, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawSafetyEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NEVER the outcome */
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10);
    if (kind === 'overPond') {
      s += rect(20, 124, 56, 36, DIRT, null, 0, 4) +
        pondWater(74, 124, 106, 36) +
        nestTree(54, 126, 86, { thorny: false, leanRight: true }) +
        weaverNest(96, 75, 0.72);
    } else {
      s += rect(20, 126, 160, 34, DIRT, null, 0, 6) +
        path('M20,126 H180', DIRT_DARK, 1.8);
      if (kind === 'lowHeight') {
        s += nestTree(54, 128, 88, { thorny: false, leanRight: true }) +
          branchLine(58, 100, 102, 100, 2.5, false) +
          weaverNest(98, 100, 0.56) +
          KL.svg.arrow(132, 62, 132, 104, BLUE, 3.8);
      } else if (kind === 'thornyTree') {
        s += nestTree(66, 128, 88, { thorny: true, leanRight: true }) +
          weaverNest(108, 76, 0.72);
      } else if (kind === 'nameSign') {
        s += nestTree(56, 128, 86, { thorny: false, leanRight: true }) +
          weaverNest(98, 76, 0.68) +
          path('M138,128 V104', BARK, 3) +
          rect(120, 88, 36, 18, '#fef3c7', LINE, 1.6, 3) +
          path('M126,97 H150', SLATE, 2.2);
      } else if (kind === 'paintFence') {
        s += nestTree(52, 128, 82, { thorny: false, leanRight: true }) +
          weaverNest(92, 79, 0.62) +
          path('M124,126 V98 M140,126 V98 M156,126 V98 M170,126 V98 M120,108 H174 M120,118 H174', AMBER, 2.6) +
          rect(144, 72, 16, 14, '#38bdf8', LINE, 1.4, 2);
      } else if (kind === 'coarseFibres') {
        s += branchLine(36, 46, 160, 46, 3.2, false) +
          weaverNest(100, 46, 1.45, { coarse: true });
      }
    }
    return s;
  }

  function drawSafetyResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var bg = ans === 2 ? '#f0fdf4' : ans === 0 ? '#fef2f2' : '#ffffff';
    var bd = ans === 2 ? GREEN : ans === 0 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      branchLine(240, 44, 324, 44, 3, ans === 2);
    if (ans === 2) {
      s += weaverNest(288, 44, 1.15, { eggs: true }) +
        KL.svg.arrow(354, 118, 354, 58, GREEN, 5) +
        checkMark(354, 142);
    } else if (ans === 1) {
      s += weaverNest(288, 44, 1.15) +
        path('M334,82 H368 M334,98 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += weaverNest(286, 56, 1.05, { coarse: true }) +
        KL.svg.arrow(354, 58, 354, 118, RED, 5) +
        crossMark(354, 142, 8);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'playFly') {
      s += weaverBird(cx - 6, cy + 4, 0.52, { male: true }) + weaverBird(cx + 8, cy - 6, 0.45, { flip: true });
    } else if (kind === 'fightSpace') {
      s += weaverBird(cx - 8, cy + 2, 0.48, { male: true }) + weaverBird(cx + 8, cy + 2, 0.48, { flip: true, male: true }) +
        crossMark(cx, cy - 11, 4.5);
    } else if (kind === 'flockWarn') {
      s += weaverBird(cx - 6, cy + 4, 0.56, { male: true, calling: true }) +
        weaverBird(cx + 9, cy - 10, 0.4, { flapping: true });
    } else if (kind === 'inviteMate') {
      s += branchLine(cx - 18, cy - 14, cx + 18, cy - 14, 2, false) +
        weaverNest(cx - 4, cy - 14, 0.52, { half: true }) +
        weaverBird(cx + 10, cy + 8, 0.44, { male: true, flip: true, flapping: true });
    } else if (kind === 'maleHome') {
      s += branchLine(cx - 18, cy - 16, cx + 18, cy - 16, 2, false) +
        weaverNest(cx, cy - 16, 0.52, { half: true }) + checkMark(cx + 12, cy + 10);
    } else if (kind === 'windTorn') {
      s += windGust(cx - 18, cy - 6, 30, 2) + crossMark(cx + 10, cy + 10, 5);
    } else if (kind === 'takeStrips') {
      s += path('M' + (cx - 14) + ',' + (cy + 14) + ' Q' + (cx - 4) + ',' + (cy - 6) + ' ' + (cx + 14) + ',' + (cy - 14), GREEN, 5, ' stroke-linecap="round"') +
        path('M' + (cx - 2) + ',' + (cy + 2) + ' Q' + (cx + 8) + ',' + (cy + 4) + ' ' + (cx + 16) + ',' + (cy + 12), LIME, 2.2);
    } else if (kind === 'eatLeaf') {
      s += path('M' + (cx - 16) + ',' + (cy + 10) + ' Q' + cx + ',' + (cy - 12) + ' ' + (cx + 16) + ',' + (cy + 2), GREEN, 6, ' stroke-linecap="round"') +
        dot(cx + 4, cy - 2, 4, '#f8fafc');
    } else if (kind === 'sunDry') {
      s += dot(cx - 8, cy - 8, 7, YELLOW, AMBER) +
        path('M' + (cx - 2) + ',' + (cy + 12) + ' L' + (cx + 16) + ',' + (cy + 2), AMBER, 3.5);
    } else if (kind === 'likeDark') {
      s += rect(cx - 16, cy - 14, 32, 28, '#1e293b', LINE, 1.2, 4) + dot(cx - 6, cy - 4, 4, YELLOW);
    } else if (kind === 'leeSide') {
      s += windGust(cx - 20, cy - 4, 22, 2) +
        path('M' + (cx + 6) + ',' + (cy + 16) + ' V' + (cy - 14), BARK, 4) +
        weaverNest(cx + 14, cy - 10, 0.36);
    } else if (kind === 'nearRoad') {
      s += rect(cx - 18, cy + 4, 36, 12, '#94a3b8', LINE, 1, 2) +
        path('M' + (cx - 12) + ',' + (cy + 10) + ' H' + (cx + 12), '#ffffff', 1.8, ' stroke-dasharray="4 3"');
    } else if (kind === 'birdCut') {
      s += branchLine(cx - 18, cy - 4, cx + 14, cy - 4, 2.6, false) +
        weaverBird(cx - 2, cy + 8, 0.48, { male: true });
    } else if (kind === 'twigSnap') {
      s += path('M' + (cx - 18) + ',' + (cy - 10) + ' L' + (cx - 2) + ',' + (cy - 10) + ' M' + (cx + 3) + ',' + (cy - 4) + ' L' + (cx + 16) + ',' + (cy + 4), BARK, 2.8) +
        windGust(cx - 18, cy + 8, 22, 1) + weaverNest(cx + 10, cy + 1, 0.34);
    } else if (kind === 'doneDrop') {
      s += weaverNest(cx, cy - 12, 0.44, { dry: true }) + KL.svg.arrow(cx + 14, cy - 10, cx + 14, cy + 12, SLATE, 2.5);
    } else if (kind === 'yellowFor') {
      s += branchLine(cx - 16, cy - 16, cx + 16, cy - 16, 2, false) +
        weaverNest(cx, cy - 16, 0.5, { dry: true, eggs: true });
    } else if (kind === 'leftTree') {
      s += path('M' + cx + ',' + (cy + 16) + ' V' + (cy - 6), BARK, 4) +
        dot(cx, cy - 8, 9, GREEN, LINE) + crossMark(cx + 12, cy - 10, 4.5);
    } else if (kind === 'newEach') {
      s += branchLine(cx - 18, cy - 16, cx + 18, cy - 16, 2, false) +
        weaverNest(cx - 9, cy - 16, 0.44, { dry: true }) +
        weaverNest(cx + 9, cy - 16, 0.44, { green: true });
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
    if (c.game === 'safety') {
      s += drawSafetyEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawSafetyResult(c.answer);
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
    KL.ui.addStyle('b8-weaver-bird-w', '.b8dd .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8dd .wk-seg{flex-wrap:wrap}.b8dd .wk-seg button{min-height:46px;min-width:48px}.b8dd .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8dd'), redraw = [];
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
    marks: marks, SAFETY_CASES: SAFETY_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval, poly: poly,
      weaverNest: weaverNest, weaverBird: weaverBird, branchLine: branchLine,
      nestTree: nestTree, pondWater: pondWater, snakeIcon: snakeIcon,
      ratIcon: ratIcon, windGust: windGust, riceField: riceField,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-weaver-bird/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

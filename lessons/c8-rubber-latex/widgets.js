/* Widget for c8-rubber-latex: (1) whether a made-up change to a fresh untreated bucket of
 * rubber latex sitting in the shade keeps it liquid longer, leaves it nearly unchanged, or
 * makes it set faster; (2) what six observations around rubber latex setting, stirring,
 * ammonia neutralisation, sheet drying, and acidic wastewater tell you (Option A, B, or C).
 * Every guess comes before its result; only the first guess of each case counts.
 * All cases in Game 1 are made-up models (giả sử); Game 2 presents latex observations.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|giây|phút|giờ|ngày|tuần|tháng|năm|lần|thùng|tấm|cốc|thìa)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (m³|m²|cm|m|g|kg|%|°C|seconds?|minutes?|hours?|days?|weeks?|months?|years?|times?|tanks?|buckets?|sheets?|cups?|spoons?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b', BLUE = '#1d4ed8',
    SURF = '#0284c7', MIST = '#e0f2fe', WATER = '#bae6fd', GREEN = '#15803d',
    RED = '#dc2626', AMBER = '#d97706', ORANGE = '#ea580c', YELLOW = '#fde047',
    LATEX = '#fffbeb', LATEX_STROKE = '#d97706', BARK = '#78350f', BARK_LIGHT = '#a16207',
    SHEET = '#fef3c7', PURPLE = '#9333ea', CURD = '#f8fafc', CRUST = '#fde68a';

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
    return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.5"' : '') + '/>';
  }
  function ellipse(cx, cy, rx, ry, fill, stroke, sw) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + '/>';
  }
  function poly(pts, fill, stroke, sw, extra) {
    return '<polygon points="' + pts + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '" stroke-linejoin="round"' : '') +
      (extra || '') + '/>';
  }

  /** Cup or bucket holding rubber latex: state = 'liquid' (flat milky), 'lumpy', or 'clump' (white block in clear water). */
  function cupLatex(cx, baseY, w, h, opts) {
    opts = opts || {};
    var lx = cx - w / 2, rx = cx + w / 2, ty = baseY - h;
    var bl = lx + w * 0.12, br = rx - w * 0.12;
    var state = opts.state || 'liquid';
    var liqY = ty + h * 0.28;
    var s = '';
    if (opts.handle) {
      s += path('M' + r1(lx + 4) + ',' + r1(ty + 4) + ' Q' + r1(cx) + ',' + r1(ty - h * 0.42) + ' ' + r1(rx - 4) + ',' + r1(ty + 4), SLATE, 2.6, ' stroke-linecap="round"');
    }
    /* Bucket/cup shell */
    s += poly(r1(lx) + ',' + r1(ty) + ' ' + r1(rx) + ',' + r1(ty) + ' ' + r1(br) + ',' + r1(baseY) + ' ' + r1(bl) + ',' + r1(baseY), '#ffffff', LINE, 2.2);
    /* Interior contents */
    var il = lx + w * 0.05, ir = rx - w * 0.05;
    if (state === 'clump') {
      /* Clear watery liquid + cohesive white rubber block separated out */
      s += poly(r1(il) + ',' + r1(liqY) + ' ' + r1(ir) + ',' + r1(liqY) + ' ' + r1(br - 2) + ',' + r1(baseY - 2) + ' ' + r1(bl + 2) + ',' + r1(baseY - 2), MIST, null, 0);
      s += path('M' + r1(il) + ',' + r1(liqY) + ' H' + r1(ir), SURF, 1.8);
      s += rect(cx - w * 0.3, liqY + h * 0.08, w * 0.6, h * 0.48, CURD, SLATE, 1.8, 8);
      s += path('M' + r1(cx - w * 0.18) + ',' + r1(liqY + h * 0.26) + ' L' + r1(cx + w * 0.12) + ',' + r1(liqY + h * 0.22) +
        ' M' + r1(cx - w * 0.14) + ',' + r1(liqY + h * 0.4) + ' L' + r1(cx + w * 0.18) + ',' + r1(liqY + h * 0.38), '#94a3b8', 1.4, ' stroke-linecap="round"');
    } else if (state === 'lumpy') {
      /* Milky latex with forming lumps */
      s += poly(r1(il) + ',' + r1(liqY) + ' ' + r1(ir) + ',' + r1(liqY) + ' ' + r1(br - 2) + ',' + r1(baseY - 2) + ' ' + r1(bl + 2) + ',' + r1(baseY - 2), LATEX, null, 0);
      s += path('M' + r1(il) + ',' + r1(liqY) + ' H' + r1(ir), LATEX_STROKE, 1.8);
      s += dot(cx - w * 0.16, liqY + h * 0.24, Math.max(4, w * 0.09), CURD, SLATE) +
        dot(cx + w * 0.14, liqY + h * 0.32, Math.max(4.5, w * 0.1), CURD, SLATE) +
        dot(cx - w * 0.02, liqY + h * 0.46, Math.max(4, w * 0.08), CURD, SLATE);
    } else {
      /* Smooth flat milky liquid */
      s += poly(r1(il) + ',' + r1(liqY) + ' ' + r1(ir) + ',' + r1(liqY) + ' ' + r1(br - 2) + ',' + r1(baseY - 2) + ' ' + r1(bl + 2) + ',' + r1(baseY - 2), LATEX, null, 0);
      s += path('M' + r1(il) + ',' + r1(liqY) + ' H' + r1(ir), LATEX_STROKE, 2);
    }
    if (opts.dirty) {
      /* Crust of old coagulated latex on inner walls */
      s += ellipse(lx + w * 0.14, ty + h * 0.22, w * 0.09, h * 0.12, CRUST, AMBER, 1.4) +
        ellipse(rx - w * 0.14, ty + h * 0.26, w * 0.08, h * 0.11, CRUST, AMBER, 1.4);
    }
    if (opts.lid) {
      s += rect(lx - 4, ty - 8, w + 8, 9, '#94a3b8', LINE, 2, 3);
    }
    return s;
  }

  /** Rubber tree trunk with diagonal tapping cut and latex cup. */
  function treeTap(cx, baseY, w, h) {
    var lx = cx - w / 2, ty = baseY - h;
    var s = rect(lx, ty, w, h, BARK_LIGHT, BARK, 2.2, 6);
    /* Diagonal tapping groove */
    s += path('M' + r1(lx + 4) + ',' + r1(ty + h * 0.3) + ' L' + r1(lx + w - 6) + ',' + r1(ty + h * 0.52), LATEX, 4.5, ' stroke-linecap="round"') +
      path('M' + r1(lx + w - 6) + ',' + r1(ty + h * 0.52) + ' V' + r1(ty + h * 0.66), LATEX, 3, ' stroke-linecap="round"');
    /* Spout + hanging cup */
    s += dot(lx + w - 6, ty + h * 0.66, 2.8, LATEX, LATEX_STROKE);
    s += cupLatex(lx + w + 2, baseY - 2, Math.max(24, w * 0.56), Math.max(22, h * 0.28), { state: 'liquid' });
    return s;
  }

  /** Dropper/bottle dripping a coloured chemical drop downward. */
  function dropper(cx, topY, color) {
    var col = color || BLUE;
    return rect(cx - 8, topY, 16, 12, SLATE, LINE, 1.6, 4) +
      poly(r1(cx - 6) + ',' + r1(topY + 12) + ' ' + r1(cx + 6) + ',' + r1(topY + 12) + ' ' + r1(cx + 2.5) + ',' + r1(topY + 34) + ' ' + r1(cx - 2.5) + ',' + r1(topY + 34), '#ffffff', LINE, 1.8) +
      dot(cx, topY + 44, 4.5, col, LINE);
  }

  /** Microscopic zoom circle showing rubber particles repelling ('repel') or clumped in a mesh ('network'). */
  function particles(cx, cy, r, mode) {
    var bg = mode === 'network' ? MIST : LATEX;
    var s = dot(cx, cy, r, bg, LINE);
    var p = mode === 'network'
      ? [[-0.22, -0.18], [0.16, -0.22], [-0.04, 0.04], [0.24, 0.14], [-0.22, 0.24]]
      : [[-0.44, -0.34], [0.42, -0.32], [0, 0.02], [-0.42, 0.36], [0.44, 0.34]];
    if (mode === 'network') {
      /* Connecting mesh bonds */
      var links = [[0, 1], [0, 2], [1, 2], [2, 3], [2, 4], [0, 4], [1, 3]];
      links.forEach(function (pair) {
        var a = p[pair[0]], b = p[pair[1]];
        s += path('M' + r1(cx + a[0] * r) + ',' + r1(cy + a[1] * r) + ' L' + r1(cx + b[0] * r) + ',' + r1(cy + b[1] * r), SLATE, 2.4);
      });
    }
    var pr = Math.max(6, r * 0.19);
    p.forEach(function (pt) {
      var px = cx + pt[0] * r, py = cy + pt[1] * r;
      s += dot(px, py, pr, '#ffffff', mode === 'network' ? SLATE : BLUE);
      if (mode === 'repel') {
        /* Minus mark drawn as stroke (no tiny <text>) */
        s += path('M' + r1(px - pr * 0.48) + ',' + r1(py) + ' H' + r1(px + pr * 0.48), BLUE, 2.2, ' stroke-linecap="round"');
      }
    });
    if (mode === 'repel') {
      /* Small outward repulsion dashes between centre and outer particles */
      s += path('M' + r1(cx - r * 0.24) + ',' + r1(cy - r * 0.18) + ' L' + r1(cx - r * 0.14) + ',' + r1(cy - r * 0.1) +
        ' M' + r1(cx + r * 0.24) + ',' + r1(cy - r * 0.18) + ' L' + r1(cx + r * 0.14) + ',' + r1(cy - r * 0.1), ORANGE, 2, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Rubber sheet (thick wet opaque-core vs thin dried translucent-amber). */
  function rubberSheet(x, y, w, h, opts) {
    opts = opts || {};
    var fill = opts.dry ? '#fde68a' : '#fef9c3';
    var s = rect(x, y, w, h, fill, AMBER, 2, 5);
    if (opts.wetCore) {
      s += rect(x + w * 0.18, y + h * 0.22, w * 0.64, h * 0.56, '#ffffff', SLATE, 1.4, 3);
    }
    if (opts.ribs) {
      s += path('M' + r1(x + 8) + ',' + r1(y + h * 0.35) + ' H' + r1(x + w - 8) +
        ' M' + r1(x + 8) + ',' + r1(y + h * 0.65) + ' H' + r1(x + w - 8), '#d97706', 1.4, ' stroke-linecap="round"');
    }
    return s;
  }

  /** Purple litmus paper strip dipped in liquid, bottom turning tipColor. */
  function litmus(x, y, w, h, tipColor) {
    return rect(x, y, w, h * 0.55, '#c084fc', PURPLE, 1.6, 2) +
      rect(x, y + h * 0.55, w, h * 0.45, tipColor || RED, LINE, 1.6, 2);
  }

  function checkMark(x, y) {
    return path('M' + (x - 9) + ',' + y + ' L' + (x - 2) + ',' + (y + 8) + ' L' + (x + 10) + ',' + (y - 8), GREEN, 4.5, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 8;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 4, ' stroke-linecap="round"');
  }

  /* Left-side scene for Game 1 (strictly inside x in [18..184], y in [18..164]): shows ONLY the action before the result */
  function latexCasePic(kind) {
    if (kind === 'addAmmonia') {
      return dropper(100, 22, BLUE) + cupLatex(100, 152, 88, 68, { state: 'liquid', handle: true });
    }
    if (kind === 'stirAcid') {
      return dropper(76, 22, RED) +
        path('M136,28 L108,118', SLATE, 3.6, ' stroke-linecap="round"') +
        cupLatex(100, 152, 88, 68, { state: 'liquid' });
    }
    if (kind === 'dirtyBucket') {
      return cupLatex(100, 152, 92, 74, { state: 'liquid', dirty: true, handle: true });
    }
    if (kind === 'swapTag') {
      return cupLatex(96, 152, 86, 68, { state: 'liquid', handle: true }) +
        path('M124,62 L152,78', ORANGE, 2.6, ' stroke-linecap="round"') +
        rect(144, 76, 30, 22, '#fef08a', AMBER, 2, 4);
    }
    if (kind === 'paintNum') {
      return cupLatex(90, 152, 86, 68, { state: 'liquid', handle: true }) +
        path('M140,86 L168,58', BARK_LIGHT, 4, ' stroke-linecap="round"') +
        rect(130, 82, 16, 16, '#60a5fa', BLUE, 1.8, 3);
    }
    /* coolWater */
    return rect(28, 96, 144, 58, WATER, SURF, 2.4, 8) +
      path('M32,106 Q66,100 100,106 Q134,112 168,106', SURF, 2.2, ' stroke-linecap="round"') +
      cupLatex(100, 144, 78, 66, { state: 'liquid', handle: true });
  }

  /* Every miniIcon stays strictly inside x in [48, 76] and y in [yc - 14, yc + 14] (cx = 62) */
  function miniIcon(cx, cy, kind) {
    if (kind === 'drysun') {
      return dot(cx, cy, 7, YELLOW, ORANGE) +
        path('M' + cx + ',' + (cy - 12) + ' V' + (cy - 9) + ' M' + cx + ',' + (cy + 9) + ' V' + (cy + 12) +
          ' M' + (cx - 12) + ',' + cy + ' H' + (cx - 9) + ' M' + (cx + 9) + ',' + cy + ' H' + (cx + 12), ORANGE, 2, ' stroke-linecap="round"');
    }
    if (kind === 'coldair') {
      return path('M' + (cx - 9) + ',' + cy + ' H' + (cx + 9) + ' M' + cx + ',' + (cy - 9) + ' V' + (cy + 9) +
        ' M' + (cx - 6) + ',' + (cy - 6) + ' L' + (cx + 6) + ',' + (cy + 6) + ' M' + (cx + 6) + ',' + (cy - 6) + ' L' + (cx - 6) + ',' + (cy + 6), SURF, 2, ' stroke-linecap="round"');
    }
    if (kind === 'bacacid') {
      return dot(cx - 5, cy - 3, 4.5, '#fca5a5', RED) + dot(cx + 5, cy + 4, 4.5, '#fca5a5', RED) + dot(cx + 5, cy - 6, 3.5, RED);
    }
    if (kind === 'allclump') {
      return rect(cx - 11, cy - 8, 22, 16, MIST, SURF, 1.6, 3) + rect(cx - 7, cy - 4, 14, 9, '#ffffff', SLATE, 1.4, 3);
    }
    if (kind === 'dissolve') {
      return rect(cx - 10, cy - 9, 20, 18, WATER, SURF, 1.6, 3) + dot(cx - 3, cy, 2, BLUE) + dot(cx + 4, cy + 3, 2, BLUE);
    }
    if (kind === 'milkfade') {
      return path('M' + (cx - 7) + ',' + (cy + 8) + ' Q' + (cx - 10) + ',' + cy + ' ' + (cx - 4) + ',' + (cy - 8), SLATE, 2.2, ' stroke-linecap="round"') +
        path('M' + (cx + 5) + ',' + (cy + 8) + ' Q' + (cx + 2) + ',' + cy + ' ' + (cx + 8) + ',' + (cy - 8), SLATE, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'nostir') {
      return rect(cx - 11, cy - 8, 22, 16, LATEX, LINE, 1.6, 3) + rect(cx - 10, cy - 7, 8, 14, '#fca5a5', RED, 1.2, 2);
    }
    if (kind === 'badtank') {
      return rect(cx - 11, cy - 8, 22, 16, '#e2e8f0', SLATE, 1.6, 3) + dot(cx - 5, cy, 4, WATER, SURF);
    }
    if (kind === 'oldlatex') {
      return rect(cx - 10, cy - 8, 20, 16, CRUST, AMBER, 1.6, 3);
    }
    if (kind === 'badacid') {
      return dot(cx, cy, 8, '#fee2e2', RED) + crossMark(cx, cy, 5);
    }
    if (kind === 'basekill') {
      return dot(cx - 6, cy, 5.5, '#bfdbfe', BLUE) + dot(cx + 6, cy, 5.5, '#fecaca', RED);
    }
    if (kind === 'wateradd') {
      return dot(cx - 5, cy + 3, 4.5, WATER, SURF) + dot(cx + 5, cy - 3, 4.5, WATER, SURF);
    }
    if (kind === 'burnt') {
      return rect(cx - 11, cy - 7, 22, 14, '#334155', INK, 1.6, 3);
    }
    if (kind === 'wetcore') {
      return rect(cx - 11, cy - 7, 22, 14, '#fde68a', AMBER, 1.6, 3) + rect(cx - 6, cy - 3, 12, 6, '#ffffff', SLATE, 1.2, 2);
    }
    if (kind === 'acidleft') {
      return rect(cx - 11, cy - 7, 22, 14, SHEET, AMBER, 1.6, 3) + dot(cx + 7, cy, 3, RED);
    }
    if (kind === 'cleanwat') {
      return rect(cx - 10, cy - 8, 20, 16, MIST, SURF, 1.6, 3) + path('M' + (cx - 4) + ',' + cy + ' L' + (cx - 1) + ',' + (cy + 3) + ' L' + (cx + 5) + ',' + (cy - 4), GREEN, 2.2, ' stroke-linecap="round"');
    }
    if (kind === 'basewat') {
      return litmus(cx - 5, cy - 11, 10, 22, BLUE);
    }
    /* acidwat */
    return litmus(cx - 5, cy - 11, 10, 22, RED);
  }

  /* ---------- Game 1: What happens to the latex? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var LATEX_OPTS = [
    q('Giữ lỏng được lâu hơn', 'Stays liquid longer'),
    q('Gần như không đổi', 'Nearly unchanged'),
    q('Đông nhanh hơn', 'Sets faster')
  ];
  var LATEX_SHORT = [
    q('Lỏng lâu hơn', 'Liquid longer'),
    q('Không đổi', 'Unchanged'),
    q('Đông nhanh', 'Sets faster')
  ];
  function lCase(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'latex', kind: kind, tag: q(tagVi, tagEn),
      keys: [0, 1, 2], opts: LATEX_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var LATEX_CASES = [
    lCase('m1', 'addAmmonia', 'Thêm ammonia', 'Add ammonia', 0,
      q('Giả sử thợ cho chút dung dịch ammonia vào thùng ngay từ đầu, mọi thứ khác giữ nguyên. Mủ sẽ ra sao?',
        'Suppose workers put a little ammonia solution in the bucket right at the start, keeping everything else equal. What happens to the latex?'),
      q('Chút ammonia pha từ đầu giúp mủ giữ trạng thái lỏng lâu hơn so với thùng để không.',
        'A little ammonia added from the start keeps the latex liquid longer than an untreated bucket.')),
    lCase('m2', 'stirAcid', 'Khuấy acid', 'Stir dilute acid', 2,
      q('Giả sử thợ khuấy đều chút acid loãng vào thùng mủ tươi, mọi thứ khác giữ nguyên. Mủ sẽ ra sao?',
        'Suppose workers stir a little dilute acid evenly into the fresh latex bucket, keeping everything else equal. What happens to the latex?'),
      q('Khuấy thêm acid loãng làm mủ kết lại thành khối nhanh hơn hẳn so với để tự nhiên.',
        'Stirring in dilute acid makes the latex set into a block far faster than leaving it alone.')),
    lCase('m3', 'dirtyBucket', 'Thùng mủ cũ', 'Old curd bucket', 2,
      q('Giả sử đổ mủ tươi vào thùng còn dính mủ đông chua của hôm qua, mọi thứ khác giữ nguyên. Mủ sẽ ra sao?',
        'Suppose fresh latex is poured into a bucket still coated with sour clumps from yesterday, keeping everything else equal. What happens to the latex?'),
      q('Lớp mủ chua cũ trên thành thùng còn acid và nhiều vi khuẩn, làm mẻ mủ mới đông nhanh hơn.',
        'Sour old residue on the wall brings acid and microbes that make the fresh batch set much faster.')),
    lCase('m4', 'swapTag', 'Đổi dây nhãn', 'Swap tag cord', 1,
      q('Giả sử thợ thay sợi dây buộc thẻ nhãn mới ở quai bên ngoài thùng, mọi thứ khác giữ nguyên. Mủ sẽ ra sao?',
        'Suppose workers replace the cord tying the label tag on the outside handle, keeping everything else equal. What happens to the latex?'),
      q('Sợi dây buộc ngoài quai không chạm vào phần mủ bên trong nên tốc độ đông của mủ gần như không đổi.',
        'A cord tied on the outside handle never touches the latex inside, so setting time stays nearly unchanged.')),
    lCase('m5', 'paintNum', 'Sơn số ngoài', 'Paint outside', 1,
      q('Giả sử thợ sơn lại con số thứ tự ở mặt ngoài vỏ thùng cho rõ hơn, mọi thứ khác giữ nguyên. Mủ sẽ ra sao?',
        'Suppose workers repaint the batch number on the outside wall of the bucket, keeping everything else equal. What happens to the latex?'),
      q('Lớp sơn ở mặt ngoài vỏ thùng không tiếp xúc với mủ nên trạng thái mủ gần như không đổi.',
        'Paint on the outside of the bucket never contacts the latex inside, so the latex stays nearly unchanged.')),
    lCase('m6', 'coolWater', 'Ngâm nước mát', 'Cool water tub', 0,
      q('Giả sử thợ ngâm nửa thân thùng mủ trong bể nước mát suốt buổi, mọi thứ khác giữ nguyên. Mủ sẽ ra sao?',
        'Suppose workers set the bucket halfway in a cool water tub all morning, keeping everything else equal. What happens to the latex?'),
      q('Giữ mát giúp vi sinh vật trong mủ sinh sôi chậm hơn nên mủ giữ lỏng được lâu hơn.',
        'Keeping the bucket cool slows microbe growth inside the latex, so it stays liquid longer.'))
  ];

  /* ---------- Game 2: What does this clue tell you? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function sCase(id, rows, answer, ask, why) {
    return { id: id, game: 'sign', rows: rows, keys: [0, 1, 2], opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var SIGNS = [
    sCase('s1', [
      ['drysun', 'Nước đã khô cạn', 'Water all dried up'],
      ['coldair', 'Trời mát quá mức', 'Air got too chilly'],
      ['bacacid', 'Vi khuẩn sinh acid', 'Bacteria made acid']
    ], 2,
      q('Chén mủ quên trên cây tới chiều có mùi chua và đông cục. Dấu này nói gì?',
        'A cup of latex left on the tree till afternoon smells sour and sets into a lump. What does this clue tell you?'),
      q('Mùi chua và cục mủ cho thấy vi khuẩn trong mủ đã sinh ra acid sau nhiều giờ.',
        'The sour smell and lump show that bacteria inside the latex have produced acid over several hours.')),
    sCase('s2', [
      ['allclump', 'Hạt kết vào khối', 'Particles clumped'],
      ['dissolve', 'Cao su tan hết', 'Rubber dissolved'],
      ['milkfade', 'Màu trắng bay đi', 'White dye vanished']
    ], 0,
      q('Khối mủ vừa đông ngâm trong nước gần như trong, không còn trắng sữa. Dấu này nói gì?',
        'A freshly set rubber block sits in nearly clear water instead of milky liquid. What does this clue tell you?'),
      q('Phần nước trở nên trong chứng tỏ các hạt cao su đã kết gần hết vào khối rắn rồi.',
        'The liquid turning nearly clear shows that the rubber particles have almost all joined into the solid block.')),
    sCase('s3', [
      ['nostir', 'Chưa khuấy đủ đều', 'Not stirred evenly'],
      ['badtank', 'Góc bể bị lạnh', 'Tank corner colder'],
      ['oldlatex', 'Mủ nơi đó đặc hơn', 'Thicker latex there']
    ], 0,
      q('Mủ trong bể chỉ đông ở góc vừa rót acid, còn chỗ khác vẫn lỏng. Dấu này nói gì?',
        'Latex in a tank sets only in the corner where acid was poured, while the rest stays liquid. What does this clue tell you?'),
      q('Acid mới tụ lại ở chỗ vừa rót, chưa được khuấy đều ra khắp cả bể mủ.',
        'The acid stayed gathered in one corner because it was not stirred evenly through the whole tank.')),
    sCase('s4', [
      ['badacid', 'Acid đã hết chất', 'Acid lost strength'],
      ['basekill', 'Base khử bớt acid', 'Base neutralises acid'],
      ['wateradd', 'Nước làm mủ loãng', 'Water diluted latex']
    ], 1,
      q('Cho acid loãng vào thùng đã pha ammonia thì pH hạ từ 9 về gần 7 mà mủ còn lỏng. Dấu này nói gì?',
        'Adding dilute acid to an ammonia-treated tank drops pH from 9 to near 7, yet latex stays liquid. What does this clue tell you?'),
      q('Phần acid mới thêm đang gặp dung dịch base ammonia nên bị trung hoà bớt, pH chưa tụt xuống vùng acid.',
        'The added acid is meeting the basic ammonia and getting neutralised, so pH has not dropped into the acid range.')),
    sCase('s5', [
      ['burnt', 'Giữa tấm bị cháy', 'Centre got scorched'],
      ['wetcore', 'Giữa còn lẫn nước', 'Water left inside'],
      ['acidleft', 'Mép thiếu acid', 'Edges lacked acid']
    ], 1,
      q('Tấm cao su dày sấy lâu mà phần giữa vẫn trắng đục, còn mép đã trong. Dấu này nói gì?',
        'A thick rubber sheet dried for a long time stays cloudy white in the centre while its edges look clear. What does this clue tell you?'),
      q('Mép mỏng thoát ẩm nhanh nên trong trước, còn giữa tấm dày vẫn còn lẫn nước chưa bay hết.',
        'Thin edges lose moisture fast and turn clear first, while the thick centre still holds leftover water.')),
    sCase('s6', [
      ['cleanwat', 'Nước đã thật sạch', 'Water is clean now'],
      ['basewat', 'Nước dư chất base', 'Water holds base'],
      ['acidwat', 'Nước thải còn acid', 'Wastewater acidic']
    ], 2,
      q('Nước chảy ra từ máy cán làm mẩu giấy quỳ tím hoá đỏ. Dấu này nói gì?',
        'Water draining from the sheet rollers turns purple litmus paper red. What does this clue tell you?'),
      q('Quỳ tím hoá đỏ báo hiệu nước thải vẫn còn acid, cần được xử lí trước khi xả ra ngoài.',
        'Red litmus signals that the wastewater still contains acid and must be treated before release.'))
  ];

  var GAMES = [
    {
      id: 'latex', task: 'c8cs-t1',
      name: q('Làm thế thì mủ ra sao?', 'What happens to the latex?'),
      rule: q('Mọi ca đều là mô hình giả sử, mỗi ca đổi đúng một thứ so với một thùng mủ tươi không pha gì, để dưới bóng cây, vài giờ nữa sẽ tự đông. Con đoán kết quả.',
        'Every case is a made-up model changing just one thing from a plain fresh latex bucket left in the shade that will set in a few hours. Predict the result.'),
      cases: LATEX_CASES
    },
    {
      id: 'sign', task: 'c8cs-t2',
      name: q('Dấu này nói gì?', 'What does this clue tell you?'),
      rule: q('Đọc từng hiện tượng quanh thùng mủ và xưởng cao su tờ rồi chọn một trong ba ý A, B, C.',
        'Read each observation around rubber buckets and sheet-making workshops, then pick Option A, B, or C.'),
      cases: SIGNS
    }
  ];

  var NEED = 4;

  function drawLatex(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += latexCasePic(c.kind);
    s += path('M200,14 V170', '#cbd5e1', 2);

    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var st = c.answer === 0 ? 'longer' : c.answer === 1 ? 'same' : 'faster';
      var barW = c.answer === 0 ? 140 : c.answer === 1 ? 92 : 42;
      var barCol = c.answer === 0 ? GREEN : c.answer === 1 ? SLATE : RED;
      s += '<g class="found" data-state="' + st + '">';
      if (c.answer === 0) {
        s += cupLatex(300, 108, 84, 62, { state: 'liquid' });
      } else if (c.answer === 1) {
        s += cupLatex(300, 108, 84, 62, { state: 'lumpy' });
      } else {
        s += cupLatex(300, 108, 84, 62, { state: 'clump' });
      }
      s += rect(226, 122, 148, 28, '#ffffff', SLATE, 2, 6) +
        rect(226, 122, barW, 28, barCol, null, 0, 6, ' class="keep-bar"');
      s += '</g>';
    }

    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Mủ sẽ ra sao?', 'What happens?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var res = LATEX_SHORT[c.answer];
      var rCol = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, res.vi, res.en, { size: 22, weight: 800, fill: rCol }) + '</g>';
    }
    return s;
  }

  function drawSign(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(62, yc, row[0]) +
        KL.svg.t(219, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc, 8);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'latex' ? drawLatex(c, done) : drawSign(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('c8-rubber-latex-w', '.c8cs .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8cs .wk-seg{flex-wrap:wrap}.c8cs .wk-seg button{min-height:46px;min-width:48px}.c8cs .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8cs'), redraw = [];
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
      pic.setAttribute('viewBox', c.game === 'latex' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = {
    marks: marks, LATEX_CASES: LATEX_CASES, SIGNS: SIGNS, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, ellipse: ellipse, poly: poly,
      cupLatex: cupLatex, treeTap: treeTap, dropper: dropper, particles: particles,
      rubberSheet: rubberSheet, litmus: litmus, checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('c8-rubber-latex/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

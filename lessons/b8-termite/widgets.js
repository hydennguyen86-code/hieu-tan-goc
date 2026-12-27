/* Widget for b8-termite: (1) how a termite fungus garden fares when one factor changes (more fungus, stays the same,
 * or less fungus), (2) reading nest and ecological clues (fungus comb sample, spore source, sprouting logbook,
 * foraging trail, nest temperature/humidity, decomposer role).
 * Every guess comes before its result; only the first guess of a case counts. All orchard cases and observations
 * are made up (giả sử); biology follows Costa et al. 2019, Wisselink et al. 2020, Schmidt et al. 2022 and 2021 enzyme paper.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km²|km|ha|kg|m|cm|ngày|tháng|năm|giờ|phút|con|triệu)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (km²|km|ha|kg|m|cm|days?|months?|years?|hours?|minutes?|million)(?![a-z²³])/g, '$1\u00a0$2');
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
    SOIL = '#d6b894', DARKSOIL = '#a67c52', CHAMBER = '#7c5332',
    COMB = '#cbd5e1', COMBDARK = '#94a3b8', FUNGUS = '#f8fafc',
    LEAF = '#c27834', DRY = '#a16207', GREEN = '#15803d', LUSH = '#22c55e',
    BLUE = '#1d4ed8', RAIN = '#0284c7', RED = '#dc2626', AMBER = '#d97706',
    MOLD = '#4d7c0f', BODY = '#b45309', HEAD = '#78350f';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.4"' : '') + '/>';
  }
  /** Small stylised termite (abdomen, thorax, head, antennae, 3 leg pairs), facing right if !flip. */
  function termite(x, y, s, flip) {
    var k = s || 1, d = flip ? -1 : 1;
    var ab = '<ellipse cx="' + r1(x - d * 8 * k) + '" cy="' + r1(y) + '" rx="' + r1(7 * k) + '" ry="' + r1(4.2 * k) + '" fill="' + BODY + '" stroke="' + LINE + '" stroke-width="1.2"/>';
    var th = '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(3.8 * k) + '" ry="' + r1(3 * k) + '" fill="' + BODY + '" stroke="' + LINE + '" stroke-width="1.1"/>';
    var hd = dot(x + d * 6 * k, y, r1(3.3 * k), HEAD, LINE);
    var ant = path('M' + r1(x + d * 8.5 * k) + ',' + r1(y - 1.5 * k) + ' L' + r1(x + d * 12.5 * k) + ',' + r1(y - 4.5 * k) +
      ' M' + r1(x + d * 8.5 * k) + ',' + r1(y + 1.5 * k) + ' L' + r1(x + d * 12.5 * k) + ',' + r1(y + 4.5 * k), LINE, r1(1.1 * k), ' stroke-linecap="round"');
    var legs = path('M' + r1(x - d * 3 * k) + ',' + r1(y - 3 * k) + ' L' + r1(x - d * 5 * k) + ',' + r1(y - 7 * k) +
      ' M' + r1(x) + ',' + r1(y - 3 * k) + ' L' + r1(x) + ',' + r1(y - 7 * k) +
      ' M' + r1(x + d * 2.5 * k) + ',' + r1(y - 2.5 * k) + ' L' + r1(x + d * 4.5 * k) + ',' + r1(y - 6.5 * k) +
      ' M' + r1(x - d * 3 * k) + ',' + r1(y + 3 * k) + ' L' + r1(x - d * 5 * k) + ',' + r1(y + 7 * k) +
      ' M' + r1(x) + ',' + r1(y + 3 * k) + ' L' + r1(x) + ',' + r1(y + 7 * k) +
      ' M' + r1(x + d * 2.5 * k) + ',' + r1(y + 2.5 * k) + ' L' + r1(x + d * 4.5 * k) + ',' + r1(y + 6.5 * k), LINE, r1(1.1 * k), ' stroke-linecap="round"');
    return legs + ab + th + hd + ant;
  }
  /** Spongy fungus comb centred at (cx, cy) with pores and tiny white fungal nodules. */
  function comb(cx, cy, rx, ry, moldy) {
    var col = moldy ? '#d9f99d' : COMB;
    var s = '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + col + '" stroke="' + LINE + '" stroke-width="1.8"/>';
    var holes = [[-0.45, -0.25], [0.1, -0.35], [0.48, -0.1], [-0.2, 0.25], [0.3, 0.3]];
    holes.forEach(function (p) {
      s += dot(cx + p[0] * rx, cy + p[1] * ry, Math.max(2.2, ry * 0.16), moldy ? '#84cc16' : COMBDARK);
    });
    if (!moldy) {
      var nods = [[-0.55, 0.1], [-0.15, -0.15], [0.25, -0.2], [0.55, 0.18], [0, 0.42]];
      nods.forEach(function (p) { s += dot(cx + p[0] * rx, cy + p[1] * ry, 2.2, FUNGUS, SLATE); });
    } else {
      s += path('M' + r1(cx - rx * 0.7) + ',' + r1(cy - ry * 0.3) + ' Q' + r1(cx) + ',' + r1(cy - ry * 0.9) + ' ' + r1(cx + rx * 0.7) + ',' + r1(cy - ry * 0.2), MOLD, 3, ' stroke-linecap="round"') +
        path('M' + r1(cx - rx * 0.6) + ',' + r1(cy + ry * 0.3) + ' Q' + r1(cx) + ',' + r1(cy - ry * 0.1) + ' ' + r1(cx + rx * 0.6) + ',' + r1(cy + ry * 0.35), MOLD, 2.8, ' stroke-linecap="round"');
    }
    return s;
  }
  /** Termite mushroom (Termitomyces) rooted at (x, baseY) with slender stipe and pointed grey-white cap. */
  function mushroom(x, baseY, h) {
    var sh = h || 28, topY = baseY - sh;
    return rect(x - 2.6, topY + sh * 0.32, 5.2, sh * 0.68, '#f1f5f9', LINE, 1.4, 2) +
      '<path d="M' + r1(x - sh * 0.42) + ',' + r1(topY + sh * 0.36) +
      ' Q' + r1(x - sh * 0.15) + ',' + r1(topY + 2) + ' ' + r1(x) + ',' + r1(topY) +
      ' Q' + r1(x + sh * 0.15) + ',' + r1(topY + 2) + ' ' + r1(x + sh * 0.42) + ',' + r1(topY + sh * 0.36) +
      ' Z" fill="#e2e8f0" stroke="' + LINE + '" stroke-width="1.6" stroke-linejoin="round"/>';
  }
  /** Small dry leaf icon centred at (x, y). */
  function dryLeaf(x, y, s, col) {
    var k = s || 1, c = col || LEAF;
    return '<path d="M' + r1(x - 10 * k) + ',' + r1(y + 2 * k) +
      ' Q' + r1(x) + ',' + r1(y - 9 * k) + ' ' + r1(x + 10 * k) + ',' + r1(y - 1 * k) +
      ' Q' + r1(x) + ',' + r1(y + 9 * k) + ' ' + r1(x - 10 * k) + ',' + r1(y + 2 * k) +
      ' Z" fill="' + c + '" stroke="' + LINE + '" stroke-width="1.3"/>' +
      path('M' + r1(x - 8 * k) + ',' + r1(y + 1 * k) + ' L' + r1(x + 8 * k) + ',' + r1(y - 1 * k), DRY, r1(1.1 * k));
  }
  /** Shade tree rooted at (x, baseY). */
  function tree(x, baseY, s) {
    var k = s || 1;
    return rect(x - 4 * k, baseY - 18 * k, 8 * k, 18 * k, HEAD, LINE, 1.2, 1) +
      dot(x, baseY - 27 * k, r1(14 * k), GREEN, LINE) +
      dot(x - 9 * k, baseY - 22 * k, r1(9 * k), LUSH) +
      dot(x + 9 * k, baseY - 22 * k, r1(9 * k), LUSH);
  }
  /** Rain cloud with falling drops centred at (cx, cy). */
  function rainCloud(cx, cy) {
    return dot(cx - 10, cy, 8, '#94a3b8') + dot(cx, cy - 4, 10, '#94a3b8') + dot(cx + 10, cy, 8, '#94a3b8') +
      rect(cx - 10, cy, 20, 8, '#94a3b8') +
      path('M' + (cx - 8) + ',' + (cy + 11) + ' L' + (cx - 10) + ',' + (cy + 18) +
        ' M' + cx + ',' + (cy + 11) + ' L' + (cx - 2) + ',' + (cy + 18) +
        ' M' + (cx + 8) + ',' + (cy + 11) + ' L' + (cx + 6) + ',' + (cy + 18), RAIN, 2.2, ' stroke-linecap="round"');
  }
  /** Sun icon with rays at (cx, cy). */
  function sun(cx, cy, r) {
    var rad = r || 8, s = dot(cx, cy, rad, '#f59e0b', AMBER);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += path('M' + r1(cx + (rad + 3) * Math.cos(a)) + ',' + r1(cy + (rad + 3) * Math.sin(a)) +
        ' L' + r1(cx + (rad + 6.5) * Math.cos(a)) + ',' + r1(cy + (rad + 6.5) * Math.sin(a)), AMBER, 1.8, ' stroke-linecap="round"');
    }
    return s;
  }
  /** Underground mound cross-section box at (x, y, w, h) with soil surface at surfY. */
  function soilBox(x, y, w, h, surfY, drySoil) {
    var sy = surfY || (y + 52);
    return rect(x, y, w, h, '#e0f2fe', LINE, 2, 10) +
      rect(x + 2, sy, w - 4, y + h - sy - 2, drySoil ? '#e7d5b8' : SOIL, null, 0, 6) +
      path('M' + (x + 2) + ',' + sy + ' H' + (x + w - 2), DARKSOIL, 2.4);
  }
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: How does the fungus garden fare? Answer places: [0, 2, 2, 1, 1, 0] ---------- */
  var GARDEN_OPTS = [q('Nhiều hơn', 'More fungus'), q('Vẫn thế', 'Stays the same'), q('Ít đi', 'Less fungus')];
  function gCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'garden', kind: kind, tag: tag, keys: [0, 1, 2], opts: GARDEN_OPTS, answer: answer, ask: ask, why: why };
  }
  var GARDEN = [
    gCase('g1', 'trees', q('trồng thêm cây bóng mát', 'plant more shade trees'), 0,
      q('Vườn (giả sử) trồng thêm nhiều cây tán rộng nên mặt đất có thêm nhiều lá mục. Ổ nấm mối trong vườn sẽ ra sao?',
        'An orchard (suppose) adds leafy shade trees so much more leaf litter drops. How does the fungus garden fare?'),
      q('Thêm lá mục và bóng mát giúp đàn mối có nhiều nguyên liệu đắp bánh nấm hơn, nên ổ nấm phát triển nhiều hơn.',
        'More leaf litter and shade give termites more material for fungus combs, so the fungus grows more.')),
    gCase('g2', 'sweep', q('quét sạch hết lá khô', 'sweep away all dry leaves'), 2,
      q('Cả khu vườn (giả sử) bị quét dọn sạch trơ, không còn chút lá hay cành khô nào trên mặt đất. Ổ nấm mối sẽ ra sao?',
        'The whole orchard (suppose) is swept bare with no dry leaves or twigs left on the soil. How does the fungus garden fare?'),
      q('Không còn lá và cành khô để mối gom về đắp bánh nấm mới, nên ổ nấm yếu dần và nấm mọc ít đi.',
        'With no dry leaves or twigs for termites to build fresh combs, the fungus garden weakens and shrinks.')),
    gCase('g3', 'plough', q('cày sâu làm vỡ tổ mối', 'deep plough breaks nest'), 2,
      q('Máy cày (giả sử) cày thật sâu qua bãi đất có tổ mối, làm sập các buồng tổ bên dưới. Ổ nấm mối sẽ ra sao?',
        'A tractor (suppose) ploughs deeply through the nest ground, collapsing the underground chambers. How does the fungus fare?'),
      q('Tổ mối bị vỡ làm bánh nấm mất buồng ấm ẩm và mất đàn mối chăm sóc, nên nấm mọc ít đi hẳn.',
        'Breaking the nest destroys the warm damp chambers and disrupts termite care, so much less fungus grows.')),
    gCase('g4', 'fence', q('sơn hàng rào màu khác', 'repaint the garden fence'), 1,
      q('Chủ vườn (giả sử) sơn lại hàng rào ngoài rìa vườn từ màu trắng sang màu xanh. Ổ nấm mối dưới đất sẽ ra sao?',
        'The owner (suppose) repaints the outer orchard fence from white to green. How does the underground fungus garden fare?'),
      q('Đổi màu sơn hàng rào không làm thay đổi độ ẩm, lá mục hay tổ mối dưới đất, nên ổ nấm vẫn thế.',
        'Repainting the outer fence alters neither moisture, leaf litter nor the nest, so the fungus stays the same.')),
    gCase('g5', 'sign', q('đổi biển tên cổng vườn', 'new sign at garden gate'), 1,
      q('Cổng vườn (giả sử) đổi sang tấm biển gỗ mới ghi chữ lớn hơn, không đụng tới cây hay đất. Ổ nấm mối sẽ ra sao?',
        'The orchard gate (suppose) puts up a larger wooden name sign without touching trees or soil. How does the fungus fare?'),
      q('Thay tấm biển ở cổng không ảnh hưởng gì tới tổ mối, lá khô hay độ ẩm trong vườn, nên ổ nấm vẫn thế.',
        'Changing the gate sign affects neither termites, leaves nor soil moisture, so the fungus garden stays the same.')),
    gCase('g6', 'rain', q('mưa đầu mùa đủ ẩm', 'early rains bring moisture'), 0,
      q('Sau một năm khô hạn (giả sử), năm nay mưa đầu mùa về đều làm đất quanh tổ mối đủ ẩm. Nấm mối sẽ ra sao?',
        'After a dry year (suppose), steady early rains moisten the soil around the nest. How do termite mushrooms fare?'),
      q('Đất quanh tổ đủ ẩm và ấm vào đầu mùa mưa giúp nấm mọc mạnh và đội đất lên nhiều hơn.',
        'Warm moist soil at the start of the rains lets the fungus thrive and push up more mushrooms.'))
  ];

  /* ---------- Game 2: What does this clue say? Answer places: [2, 0, 0, 1, 1, 2] ---------- */
  var SAMPLE_ABC = [q('Mẫu A', 'Sample A'), q('Mẫu B', 'Sample B'), q('Mẫu C', 'Sample C')];
  var SRC_ABC = [q('Nguồn A', 'Source A'), q('Nguồn B', 'Source B'), q('Nguồn C', 'Source C')];
  var LOG_ABC = [q('Sổ A', 'Log A'), q('Sổ B', 'Log B'), q('Sổ C', 'Log C')];
  var TRAIL_ABC = [q('Đường A', 'Trail A'), q('Đường B', 'Trail B'), q('Đường C', 'Trail C')];
  var SPOT_ABC = [q('Nơi A', 'Spot A'), q('Nơi B', 'Spot B'), q('Nơi C', 'Spot C')];
  var GROUP_ABC = [q('Nhóm A', 'Group A'), q('Nhóm B', 'Group B'), q('Nhóm C', 'Group C')];
  function cCase(id, opts, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: opts, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('c1', SAMPLE_ABC, [
      ['loghole', q('gỗ mục có lỗ tròn', 'rotten log, holes')],
      ['claytun', q('đất rắn có hang', 'hard soil tunnels')],
      ['comb', q('xốp xám, hạt nhỏ', 'grey comb, white dots')]
    ], 2,
      q('Ba mẫu lấy dưới đất (giả sử). Mẫu nào là bánh nấm của tổ mối?',
        'Three samples dug from soil (suppose). Which one is a termite fungus comb?'),
      q('Dấu hiệu nhận ra là khối xốp màu xám có nhiều hạt nấm trắng li ti (Mẫu C). Gỗ mục có lỗ hay cục đất có hang không có cấu trúc xốp và hạt nấm này.',
        'The key clue is a spongy grey mass dotted with tiny white fungal nodules (Sample C). Rotten logs and clay tunnels lack that spongy comb.')),
    cCase('c2', SRC_ABC, [
      ['spore', q('bào tử ngoài đất', 'spores on soil')],
      ['seed', q('hạt của cây nấm', 'mushroom seeds')],
      ['root', q('rễ cây trong vườn', 'orchard tree roots')]
    ], 0,
      q('Một tổ mối trồng nấm mới lập (giả sử) lấy giống nấm mối ban đầu từ đâu?',
        'Where does a new fungus-growing termite nest (suppose) get its starter fungus?'),
      q('Nấm sinh sản bằng bào tử chứ không có hạt, cũng không mọc từ rễ cây. Mối thợ của tổ mới nhặt bào tử ngoài đất mang về (Nguồn A).',
        'Fungi reproduce by spores, not seeds or tree roots. Workers from new nests collect spores from outside soil (Source A).')),
    cCase('c3', LOG_ABC, [
      ['rains', q('sau mưa đầu mùa', 'after early rains')],
      ['drought', q('mùa khô đất nứt', 'dry cracked soil')],
      ['flood', q('vườn ngập úng lâu', 'long-flooded ground')]
    ], 0,
      q('Ba cuốn sổ ghi ngày thấy nấm mọc ngoài vườn (giả sử). Sổ nào giống sổ của người hái nấm mối?',
        'Three logbooks record days mushrooms appeared in orchards (suppose). Which matches a termite mushroom harvester?'),
      q('Nấm mối thường mọc vài hôm sau mưa đầu mùa khi đất vừa ấm ẩm (Sổ A); đất khô nứt hay vườn ngập úng lâu ngày đều không hợp.',
        'Termite mushrooms usually emerge days after the first rains when soil turns warm and damp (Log A), not in cracked drought or long floods.')),
    cCase('c4', TRAIL_ABC, [
      ['woodnest', q('ở luôn trong gỗ', 'live inside wood')],
      ['leafcomb', q('tha lá về ổ xốp', 'leaves to comb nest')],
      ['antcrumb', q('kiến tha vụn bánh', 'ants haul crumbs')]
    ], 1,
      q('Quan sát ba đường tha mồi ngoài vườn (giả sử). Đường nào là của mối trồng nấm?',
        'Watch three foraging trails in a garden (suppose). Which trail belongs to fungus-growing termites?'),
      q('Dấu hiệu rõ nhất là mối tha lá khô xuống buồng đất có khối xốp (Đường B); mối ở luôn trong thanh gỗ hay kiến tha vụn bánh đều không tạo bánh nấm.',
        'The clear clue is carrying dry leaves down to a soil chamber with a spongy comb (Trail B), unlike log-dwelling termites or crumb-carrying ants.')),
    cCase('c5', SPOT_ABC, [
      ['surface', q('mặt đất nóng, mát', 'soil: hot then cool')],
      ['chamber', q('buồng tổ đều, ẩm', 'nest: steady & damp')],
      ['branch', q('cành cây khô, gió', 'branch: dry & windy')]
    ], 1,
      q('Đo nhiệt kế và ẩm kế suốt một ngày ở ba nơi (giả sử). Nơi nào hợp nhất với bánh nấm mối?',
        'Thermometer and humidity readings over one day at three spots (suppose). Which suits a fungus comb best?'),
      q('Số đo gần như không đổi và luôn ẩm ở buồng tổ dưới đất (Nơi B) đúng điều kiện bánh nấm cần; mặt đất đổi nhiệt liên tục còn cành cây quá khô gió.',
        'Nearly steady temperature and constant moisture inside the nest chamber (Spot B) match what the comb needs, unlike swinging ground heat or dry windy branches.')),
    cCase('c6', GROUP_ABC, [
      ['rice', q('cây lúa quang hợp', 'rice makes own food')],
      ['cat', q('con mèo bắt chuột', 'cat catches mice')],
      ['worm', q('giun, nấm làm mục', 'worms & fungi decay')]
    ], 2,
      q('Trong vườn (giả sử), mối trồng nấm và nấm mối làm công việc giống nhóm nào nhất?',
        'In a garden (suppose), fungus-growing termites and their fungus do a job most like which group?'),
      q('Giun đất và nấm rơm làm mục lá khô trả chất về đất (Nhóm C), cùng vai trò phân giải với mối trồng nấm và nấm mối; lúa tự tạo thức ăn còn mèo săn chuột.',
        'Earthworms and straw mushrooms decay dry leaves back into soil (Group C), sharing the decomposer role; rice makes its own food and cats hunt mice.'))
  ];

  var GAMES = [
    {
      id: 'garden', task: 'b8tm-t1',
      name: q('Ổ nấm ra sao?', 'How does the fungus garden fare?'),
      rule: q('Mỗi câu đổi đúng một thứ quanh ổ mối (giả sử). Con đoán ổ nấm sẽ nhiều hơn, vẫn thế hay ít đi.',
        'Each case changes just one thing around the nest (suppose). Guess whether the fungus grows more, stays the same or drops.'),
      cases: GARDEN
    },
    {
      id: 'clue', task: 'b8tm-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Xem kĩ từng dấu hiệu và đặc điểm (giả sử), rồi chọn đáp án A, B hoặc C đúng nhất.',
        'Read each clue and trait (suppose), then pick choice A, B or C that fits best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawGardenChange(kind) {
    /* Left panel x=18..182, y=18..162 */
    var s = soilBox(18, 18, 164, 144, 72, kind === 'sweep') +
      '<ellipse cx="100" cy="126" rx="44" ry="22" fill="' + CHAMBER + '" stroke="' + LINE + '" stroke-width="1.6"/>' +
      comb(100, 126, 28, 13, false) +
      termite(66, 136, 0.72, false);
    if (kind === 'trees') {
      s += tree(52, 72, 0.85) + tree(138, 72, 0.85) +
        dryLeaf(76, 70, 0.8) + dryLeaf(100, 68, 0.8) + dryLeaf(118, 71, 0.8);
    } else if (kind === 'sweep') {
      s += path('M124,28 L94,64', BODY, 3.2, ' stroke-linecap="round"') +
        '<polygon points="84,60 104,64 108,71 80,69" fill="#d97706" stroke="' + LINE + '" stroke-width="1.4"/>' +
        crossMark(52, 52, 9);
    } else if (kind === 'plough') {
      s += path('M60,44 L100,118 M92,44 L126,116', RED, 3.6, ' stroke-linecap="round"') +
        path('M64,106 L82,126 M124,104 L112,126', '#fef08a', 2.4, ' stroke-linecap="round"');
    } else if (kind === 'fence') {
      s += rect(34, 42, 8, 30, '#16a34a', LINE, 1.4, 2) +
        rect(56, 42, 8, 30, '#16a34a', LINE, 1.4, 2) +
        rect(78, 42, 8, 30, '#16a34a', LINE, 1.4, 2) +
        rect(30, 52, 60, 6, '#22c55e', LINE, 1.3, 1) +
        dryLeaf(132, 70, 0.85);
    } else if (kind === 'sign') {
      s += path('M64,72 V34', HEAD, 3.2) +
        rect(38, 28, 52, 22, '#fef3c7', LINE, 1.6, 3) +
        path('M46,36 H82 M46,43 H74', LINE, 2, ' stroke-linecap="round"') +
        dryLeaf(136, 70, 0.85);
    } else if (kind === 'rain') {
      s += rainCloud(64, 34) + rainCloud(132, 34) + dryLeaf(100, 70, 0.8);
    }
    return s;
  }

  function drawGardenResult(ans) {
    /* Right panel x=224..382, y=18..162 */
    var s = '<g class="found">' + soilBox(224, 18, 158, 144, 72, ans === 2) +
      '<ellipse cx="303" cy="126" rx="46" ry="23" fill="' + CHAMBER + '" stroke="' + LINE + '" stroke-width="1.6"/>';
    if (ans === 0) {
      s += comb(303, 126, 34, 16, false) +
        mushroom(274, 72, 26) + mushroom(303, 72, 32) + mushroom(332, 72, 24) +
        termite(264, 134, 0.72, false) + termite(340, 134, 0.72, true) +
        checkMark(244, 38);
    } else if (ans === 1) {
      s += comb(303, 126, 26, 13, false) +
        mushroom(292, 72, 24) + mushroom(318, 72, 22) +
        termite(272, 134, 0.7, false) +
        path('M236,34 H254 M236,42 H254', BLUE, 3.5, ' stroke-linecap="round"');
    } else {
      s += comb(303, 128, 15, 8, true) +
        KL.svg.arrow(244, 28, 244, 54, RED, 4);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    /* Fits strictly inside x=[cx-24, cx+24] (48..96) and y=[cy-22, cy+22] */
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'loghole') {
      s += rect(cx - 17, cy - 9, 34, 18, '#b45309', LINE, 1.4, 4) +
        dot(cx - 8, cy - 2, 2.5, HEAD) + dot(cx + 2, cy + 3, 2.5, HEAD) + dot(cx + 10, cy - 3, 2.5, HEAD);
    } else if (kind === 'claytun') {
      s += rect(cx - 18, cy - 12, 36, 24, '#9a6b47', LINE, 1.4, 4) +
        path('M' + (cx - 14) + ',' + (cy + 4) + ' Q' + (cx - 4) + ',' + (cy - 6) + ' ' + (cx + 6) + ',' + (cy + 2) +
          ' L' + (cx + 14) + ',' + (cy - 4), '#451a03', 3.2, ' stroke-linecap="round"');
    } else if (kind === 'comb') {
      s += comb(cx, cy, 17, 11, false);
    } else if (kind === 'spore') {
      s += rect(cx - 20, cy + 8, 40, 10, SOIL, null, 0, 2) +
        dot(cx - 8, cy - 10, 2.2, SLATE) + dot(cx + 2, cy - 12, 2.2, SLATE) + dot(cx + 10, cy - 7, 2.2, SLATE) +
        termite(cx, cy + 4, 0.85, false);
    } else if (kind === 'seed') {
      s += '<ellipse cx="' + cx + '" cy="' + (cy + 6) + '" rx="7" ry="5" fill="#78350f" stroke="' + LINE + '" stroke-width="1.3"/>' +
        path('M' + cx + ',' + (cy + 1) + ' Q' + (cx + 2) + ',' + (cy - 10) + ' ' + (cx + 9) + ',' + (cy - 12), GREEN, 2.5, ' stroke-linecap="round"');
    } else if (kind === 'root') {
      s += path('M' + cx + ',' + (cy - 14) + ' V' + (cy + 1) + ' M' + cx + ',' + (cy + 1) + ' L' + (cx - 13) + ',' + (cy + 14) +
        ' M' + cx + ',' + (cy + 1) + ' L' + (cx + 13) + ',' + (cy + 14) +
        ' M' + cx + ',' + (cy + 4) + ' V' + (cy + 15), HEAD, 2.4, ' stroke-linecap="round"');
    } else if (kind === 'rains') {
      s += rainCloud(cx, cy - 9) + mushroom(cx, cy + 18, 15);
    } else if (kind === 'drought') {
      s += sun(cx, cy - 8, 6) + rect(cx - 20, cy + 6, 40, 12, '#e7d5b8', null, 0, 2) +
        path('M' + (cx - 10) + ',' + (cy + 8) + ' L' + (cx - 4) + ',' + (cy + 16) + ' M' + (cx + 6) + ',' + (cy + 8) + ' L' + (cx + 12) + ',' + (cy + 16), '#78350f', 1.4);
    } else if (kind === 'flood') {
      s += rect(cx - 22, cy - 2, 44, 20, '#38bdf8', null, 0, 4) +
        path('M' + (cx - 18) + ',' + (cy - 2) + ' Q' + (cx - 9) + ',' + (cy - 7) + ' ' + cx + ',' + (cy - 2) +
          ' Q' + (cx + 9) + ',' + (cy + 3) + ' ' + (cx + 18) + ',' + (cy - 2), BLUE, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'woodnest') {
      s += rect(cx - 18, cy - 9, 36, 18, '#b45309', LINE, 1.4, 3) + termite(cx, cy, 0.72, false);
    } else if (kind === 'leafcomb') {
      s += rect(cx - 22, cy, 44, 18, SOIL, null, 0, 3) + comb(cx, cy + 9, 13, 6.5, false) +
        dryLeaf(cx - 9, cy - 10, 0.7) + termite(cx + 8, cy - 9, 0.65, true);
    } else if (kind === 'antcrumb') {
      s += dot(cx - 8, cy + 2, 3, INK) + dot(cx - 2, cy + 2, 2.4, INK) + dot(cx + 3, cy + 2, 2.4, INK) +
        dot(cx + 10, cy + 1, 3.2, '#facc15', AMBER);
    } else if (kind === 'surface') {
      s += sun(cx - 10, cy - 8, 5) + dot(cx + 10, cy - 8, 5, '#94a3b8', LINE) +
        rect(cx - 20, cy + 7, 40, 11, SOIL, null, 0, 2);
    } else if (kind === 'chamber') {
      s += rect(cx - 22, cy - 20, 44, 40, SOIL, null, 0, 4) +
        '<ellipse cx="' + cx + '" cy="' + cy + '" rx="17" ry="12" fill="' + CHAMBER + '" stroke="' + LINE + '" stroke-width="1.3"/>' +
        comb(cx, cy, 11, 6, false);
    } else if (kind === 'branch') {
      s += path('M' + (cx - 18) + ',' + (cy + 10) + ' L' + (cx + 16) + ',' + (cy - 6), HEAD, 3.6, ' stroke-linecap="round"') +
        path('M' + (cx - 14) + ',' + (cy - 10) + ' H' + (cx + 6) + ' M' + (cx - 8) + ',' + (cy - 4) + ' H' + (cx + 12), RAIN, 1.8, ' stroke-linecap="round"');
    } else if (kind === 'rice') {
      s += sun(cx - 11, cy - 10, 4.8) +
        path('M' + (cx - 4) + ',' + (cy + 16) + ' Q' + (cx - 8) + ',' + (cy + 2) + ' ' + (cx - 2) + ',' + (cy - 8) +
          ' M' + (cx + 4) + ',' + (cy + 16) + ' Q' + (cx + 2) + ',' + (cy + 2) + ' ' + (cx + 10) + ',' + (cy - 9) +
          ' M' + (cx + 11) + ',' + (cy + 16) + ' Q' + (cx + 12) + ',' + (cy + 4) + ' ' + (cx + 17) + ',' + (cy - 5), GREEN, 2.2, ' stroke-linecap="round"');
    } else if (kind === 'cat') {
      s += '<polygon points="' + (cx - 15) + ',' + (cy - 6) + ' ' + (cx - 12) + ',' + (cy - 14) + ' ' + (cx - 7) + ',' + (cy - 8) + '" fill="#f59e0b" stroke="' + LINE + '" stroke-width="1.1"/>' +
        '<polygon points="' + (cx - 1) + ',' + (cy - 8) + ' ' + (cx + 3) + ',' + (cy - 14) + ' ' + (cx + 5) + ',' + (cy - 6) + '" fill="#f59e0b" stroke="' + LINE + '" stroke-width="1.1"/>' +
        dot(cx - 5, cy - 2, 8, '#f59e0b', LINE) + dot(cx - 8, cy - 3, 1.3, INK) + dot(cx - 2, cy - 3, 1.3, INK) +
        '<ellipse cx="' + (cx + 12) + '" cy="' + (cy + 8) + '" rx="5.5" ry="3.5" fill="#94a3b8" stroke="' + LINE + '" stroke-width="1.1"/>';
    } else if (kind === 'worm') {
      s += dryLeaf(cx - 9, cy - 9, 0.72) + mushroom(cx + 10, cy + 4, 15) +
        path('M' + (cx - 14) + ',' + (cy + 12) + ' Q' + (cx - 4) + ',' + (cy + 4) + ' ' + (cx + 4) + ',' + (cy + 12) +
          ' Q' + (cx + 10) + ',' + (cy + 17) + ' ' + (cx + 16) + ',' + (cy + 10), '#ec4899', 3.4, ' stroke-linecap="round"');
    }
    return s;
  }

  function clueRow(yc, row, name, isAns, done) {
    return KL.svg.t(24, yc + 8, name, name, { size: 22, weight: 800, fill: INK }) +
      clueIcon(row[0], 72, yc) +
      KL.svg.t(228, yc - 5, row[1].vi, row[1].en, { size: 22, weight: 700, fill: done && isAns ? GREEN : INK });
  }

  function draw(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (c.game === 'garden') {
      s += drawGardenChange(c.kind) + KL.svg.arrow(188, 90, 218, 90, RAIN, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawGardenResult(c.answer);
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
    KL.ui.addStyle('b8-termite-w', '.b8tm .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8tm .wk-seg{flex-wrap:wrap}.b8tm .wk-seg button{min-height:46px;min-width:48px}.b8tm .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8tm'), redraw = [];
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
    marks: marks, GARDEN: GARDEN, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, termite: termite, comb: comb, mushroom: mushroom,
      dryLeaf: dryLeaf, tree: tree, rainCloud: rainCloud, sun: sun, soilBox: soilBox,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-termite/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Widget for b8-giant-water-bug: (1) whether a supposed egg clutch on a plant stem one hand-span
 * above water, in mild warmth with the father wetting it while occasionally bothered by others,
 * hatches more, about the same, or fewer nymphs after one change: father netted away on night 1,
 * keeper removes other females from tank, mesh barrier stops ants climbing stem, red ribbon tied
 * to top of stem as marker, giving the father a name, stem snaps and clutch sinks underwater;
 * (2) reading six real-world clues (two tiny tail tubes touching waterline head-down, empty soft
 * tadpole shell drifting near grass, many giant water bugs under streetlights at dawn, clutch
 * glossy wet on a dry sunny day, every egg cap on the stem cracked open, pond banks newly
 * concreted with no egg clutches left).
 * Every guess comes before its result; only the first guess of each case counts.
 * Pure SVG drawing helpers are exported on mount.model.draw and reused by lesson.js. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cm|m|giờ|phút|ngày|đêm|lần|ổ|trứng|con|năm|câu|giọt|đợt|bậc)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (cm|m|hours?|minutes?|days?|nights?|trips?|clutches?|eggs?|bugs?|years?|cases?|drops?|sprays?)(?![a-z²³])/g, '$1\u00a0$2');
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
  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SKY = '#e0f2fe', NIGHT = '#1e293b', WATER = '#bae6fd', WATER_DK = '#0284c7',
    MUD = '#78350f', STEM = '#15803d', STEM_LT = '#22c55e',
    BUG = '#7c4a1d', BUG_DK = '#451a03', EGG = '#fef3c7', EGG_DK = '#b45309',
    BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626', AMBER = '#d97706';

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
      (stroke ? ' stroke="' + stroke + '" stroke-width="1.2"' : '') + '/>';
  }
  function oval(cx, cy, rx, ry, fill, stroke, deg) {
    var tr = deg ? ' transform="rotate(' + r1(deg) + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.2"' : '') + tr + '/>';
  }

  /** Pond backdrop: day or night (night has NO sun), water surface, muddy bed */
  function pondBox(x, y, w, h, waterY, night) {
    var bedY = y + h - 18;
    var s = rect(x, y, w, h, night ? NIGHT : SKY, LINE, 2, 10) +
      rect(x + 2, waterY, w - 4, bedY - waterY, night ? '#0c4a6e' : WATER, null, 0, 0) +
      path('M' + (x + 2) + ',' + r1(waterY) + ' H' + (x + w - 2), WATER_DK, 2) +
      rect(x + 2, bedY, w - 4, y + h - bedY - 2, MUD, null, 0, 4);
    if (night) {
      s += dot(x + 22, y + 18, 2, '#f8fafc') + dot(x + w - 24, y + 24, 1.8, '#f8fafc') + dot(x + 48, y + 14, 1.5, '#f8fafc');
    }
    return s;
  }

  /** Egg cluster tightly packed around a plant stem (never on the bug's back) */
  function eggCluster(x, y, opts) {
    var o = opts || {};
    var cols = [-5, 0, 5], rows = [-10, -4, 2, 8];
    var fill = o.dry ? '#d6d3d1' : o.hatched ? '#e2e8f0' : EGG;
    var stroke = o.dry ? '#78716c' : EGG_DK;
    var out = '';
    rows.forEach(function (dy) {
      cols.forEach(function (dx) {
        out += oval(x + dx, y + dy, 3.2, 4.4, fill, stroke);
        if (o.hatched) out += path('M' + r1(x + dx - 2) + ',' + r1(y + dy - 3) + ' L' + r1(x + dx + 2) + ',' + r1(y + dy - 5), INK, 1.2);
      });
    });
    if (o.wet) {
      out += dot(x - 7, y - 6, 2.2, '#38bdf8', BLUE) + dot(x + 8, y + 2, 2.2, '#38bdf8', BLUE);
    }
    return out;
  }

  /** Accurate giant water bug (Lethocerus indicus): flat brown leaf-shaped body, large raptorial
   *  front pincer legs, 4 flat swimming legs, piercing beak at head, 2 short tail breathing tubes.
   *  Default orientation: head pointing UP (deg=0); pass deg=180 for head-down breathing at surface. */
  function waterBug(cx, cy, opts) {
    var o = opts || {};
    var sc = o.scale || 1;
    var deg = o.deg || 0;
    var tr = 'translate(' + r1(cx) + ' ' + r1(cy) + ') rotate(' + r1(deg) + ') scale(' + sc + ')';
    var out = '<g transform="' + tr + '">';
    /* Two short tail breathing tubes at +y end */
    out += path('M-2.5,16 L-3.5,24 M2.5,16 L3.5,24', BUG_DK, 2, ' stroke-linecap="round"');
    /* Four flat swimming legs */
    out += path('M-8,-2 L-17,3 L-19,10 M8,-2 L17,3 L19,10', BUG_DK, 2.4, ' stroke-linecap="round" stroke-linejoin="round"') +
      path('M-7,7 L-16,14 L-15,21 M7,7 L16,14 L15,21', BUG_DK, 2.6, ' stroke-linecap="round" stroke-linejoin="round"');
    /* Large curved raptorial front pincer legs at head (-y end) */
    out += path('M-6,-11 Q-16,-18 -9,-24 L-4,-20 M6,-11 Q16,-18 9,-24 L4,-20', BUG_DK, 2.8, ' stroke-linecap="round" stroke-linejoin="round"');
    /* Flat leaf-shaped brown body + wing seam + head & piercing beak */
    out += oval(0, 2, 10, 16, BUG, BUG_DK) +
      path('M0,-8 V15 M-8,4 Q0,8 8,4', BUG_DK, 1.2) +
      oval(0, -14, 5, 4, BUG_DK, INK) +
      path('M0,-18 L0,-23', INK, 1.8, ' stroke-linecap="round"') +
      dot(-3, -15, 1.3, '#fef08a') + dot(3, -15, 1.3, '#fef08a');
    out += '</g>';
    return out;
  }

  /** Plant stem emerging from underwater up into air */
  function plantStem(x, topY, botY, opts) {
    var o = opts || {};
    var out = path('M' + r1(x) + ',' + r1(botY) + ' V' + r1(topY), STEM, 4, ' stroke-linecap="round"');
    if (o.leaves !== false) {
      out += path('M' + r1(x) + ',' + r1(topY + 14) + ' Q' + r1(x - 16) + ',' + r1(topY + 6) + ' ' + r1(x - 20) + ',' + r1(topY + 18), STEM_LT, 3, ' stroke-linecap="round"') +
        path('M' + r1(x) + ',' + r1(topY + 22) + ' Q' + r1(x + 16) + ',' + r1(topY + 12) + ' ' + r1(x + 20) + ',' + r1(topY + 24), STEM_LT, 3, ' stroke-linecap="round"');
    }
    if (o.ribbon) {
      out += path('M' + r1(x - 10) + ',' + r1(topY + 6) + ' L' + r1(x + 10) + ',' + r1(topY + 6) + ' L' + r1(x + 14) + ',' + r1(topY + 14), RED, 3.2, ' stroke-linecap="round"');
    }
    if (o.mesh) {
      out += rect(x - 14, botY - 56, 28, 12, '#cbd5e1', LINE, 1.4, 3);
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

  /* ---------- Game 1: More or fewer eggs hatch? Sequence: [2, 0, 0, 1, 1, 2] ---------- */
  var HATCH_OPTS = [
    q('Nở nhiều hơn', 'More hatch'),
    q('Gần như vẫn thế', 'About the same'),
    q('Nở ít hơn', 'Fewer hatch')
  ];
  function hCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'hatch', kind: kind, tag: tag, keys: [0, 1, 2], opts: HATCH_OPTS, answer: answer, ask: ask, why: why };
  }
  var HATCH_CASES = [
    hCase('h1', 'netFather', q('vợt mất cà cuống bố', 'father netted away'), 2,
      q('Giả sử một ổ trứng cà cuống bám trên cọng cây cao hơn mặt nước một gang, trời ấm vừa, có bố leo lên tưới nhưng thỉnh thoảng bị con khác quấy. Đêm đầu tiên, người ta vợt bắt mất cà cuống bố đi. Ổ trứng nở ra sao?',
        'Suppose a giant water bug egg clutch sits on a plant stem one hand-span above water, in mild warmth, tended by the father while sometimes bothered by others. On night 1, someone nets the father away. How do the eggs hatch?'),
      q('Không còn bố leo lên tưới nước, che nắng và canh giữ nên ổ trứng dễ khô hỏng hoặc bị ăn, số con nở giảm mạnh.',
        'Without the father climbing up to wet, shade and guard them, the eggs dry out or get eaten, so far fewer hatch.')),
    hCase('h2', 'removeFemales', q('tách bớt con cái khác', 'remove other females'), 0,
      q('Giả sử ổ trứng mẫu đang nằm trong bể nuôi có nhiều cà cuống cái khác hay bò tới phá ổ. Chủ bể bắt bớt những con cái khác ra khỏi bể, giữ nguyên cà cuống bố. Ổ trứng nở ra sao?',
        'Suppose the sample clutch sits in a tank where other females often climb up and disturb it. The keeper removes those other females while leaving the father. How do the eggs hatch?'),
      q('Giảm nguy cơ con cái khác phá ổ, cà cuống bố đỡ phải đuổi kẻ phá và tưới đều hơn nên trứng nở nhiều hơn.',
        'With fewer rival females disturbing the clutch, the father can wet and guard it steadily, so more eggs hatch.')),
    hCase('h3', 'meshAnts', q('lưới chặn kiến leo cây', 'mesh stops ants'), 0,
      q('Giả sử ổ trứng mẫu bám trên cọng cây ven bờ, gần đó có đàn kiến hay bò theo thân cây lên phá trứng. Người nuôi đặt lưới chặn kiến ở gốc cây. Ổ trứng nở ra sao?',
        'Suppose the sample clutch sits on a bankside stem where ants often climb up to raid eggs. The keeper fits an ant mesh barrier at the base. How do the eggs hatch?'),
      q('Chặn được kiến bò lên ăn trứng giúp ổ trứng còn nguyên vẹn trong lúc bố tưới nên số con non nở ra nhiều hơn.',
        'Blocking ants from raiding the clutch keeps the eggs intact while the father tends them, so more hatch.')),
    hCase('h4', 'redRibbon', q('buộc dây đỏ ngọn cây', 'red ribbon on tip'), 1,
      q('Giả sử ổ trứng mẫu nằm trên cọng cây cao hơn mặt nước một gang. Người quan sát chỉ buộc nhẹ một sợi dây đỏ nhỏ tít trên ngọn cây làm dấu, không chạm ổ trứng hay bố. Ổ trứng nở ra sao?',
        'Suppose the sample clutch sits on a stem one hand-span above water. An observer only ties a small red ribbon high on the tip as a marker without touching clutch or father. How do the eggs hatch?'),
      q('Sợi dây nhỏ trên ngọn không che gió, không chạm trứng hay cản đường bố leo nên tỉ lệ nở gần như vẫn thế.',
        'A tiny ribbon high on the tip touches neither eggs nor father, so hatching stays about the same.')),
    hCase('h5', 'nameFather', q('đặt tên cho cà cuống bố', 'name the father'), 1,
      q('Giả sử ổ trứng mẫu vẫn được cà cuống bố leo lên tưới đều trong bể yên tĩnh. Bạn nhỏ ngồi ghi sổ và đặt cho cà cuống bố một cái tên thật hay. Ổ trứng nở ra sao?',
        'Suppose the sample clutch is still tended steadily by the father in a quiet tank. A child writes notes and gives the father a nice name. How do the eggs hatch?'),
      q('Đặt tên trong sổ không làm đổi độ ẩm, nhiệt độ hay cách bố chăm trứng nên số trứng nở gần như vẫn thế.',
        'Writing a name in a notebook changes neither moisture, warmth nor care, so hatching stays about the same.')),
    hCase('h6', 'stemSnaps', q('cọng cây gãy chìm nước', 'stem snaps & sinks'), 2,
      q('Giả sử cơn gió mạnh làm gãy cọng cây mẫu, kéo cả ổ trứng cà cuống chìm hẳn xuống dưới mặt nước suốt nhiều ngày. Ổ trứng nở ra sao?',
        'Suppose a strong gust snaps the sample stem, plunging the whole egg clutch completely underwater for days. How do the eggs hatch?'),
      q('Trứng cà cuống cần không khí để hô hấp; chìm hẳn trong nước khiến trứng ngạt không nở được.',
        'Giant water bug eggs need air to breathe; staying submerged suffocates them so far fewer or none hatch.'))
  ];

  /* ---------- Game 2: What does this clue say? Sequence: [1, 2, 2, 0, 0, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['layEggs', q('đang đẻ trứng', 'laying eggs')],
      ['takeAir', q('lấy không khí', 'taking in air')],
      ['sleepDead', q('đã chết nổi lên', 'dead & floating')]
    ], 1,
      q('Quan sát bờ ruộng, thấy một con cà cuống chúc đầu xuống nước, còn hai ống nhỏ ở chóp đuôi vừa chạm mặt nước. Dấu này nói gì?',
        'At a rice-field edge, a giant water bug hangs head-down with two tiny tail tubes touching the water surface. What does this clue say?'),
      q('Cà cuống không có mang mà thở không khí qua hai ống thở ở đuôi đặt sát mặt nước (Ý B).',
        'Giant water bugs have no gills; they breathe air through two tail tubes touching the surface (Choice B).')),
    cCase('u2', [
      ['moltSkin', q('lột xác lớn lên', 'shedding skin')],
      ['plantRot', q('lá cây mục nát', 'rotting leaf')],
      ['suckedPrey', q('bị chích hút', 'pierced & sucked')]
    ], 2,
      q('Gần khóm cỏ nước thấy một vỏ nòng nọc mềm rỗng ruột nổi lờ đờ, không còn phần thịt bên trong. Dấu này nói gì?',
        'Near aquatic grass drifts an empty soft tadpole shell with all inner flesh gone. What does this clue say?'),
      q('Cà cuống dùng chân trước giữ mồi rồi chích vòi hút dịch bên trong, để lại lớp vỏ rỗng (Ý C).',
        'A giant water bug grips prey with its front legs and sucks out the insides, leaving an empty shell (Choice C).')),
    cCase('u3', [
      ['sunbathe', q('lên bờ phơi nắng', 'sunbathing')],
      ['buildNest', q('làm tổ dưới đất', 'nesting on land')],
      ['flyLight', q('bay theo đèn đêm', 'flew to lights')]
    ], 2,
      q('Sáng sớm đi qua đoạn đường cạnh đồng lúa, thấy nhiều con cà cuống nằm lật ngửa dưới chân cột đèn đường. Dấu này nói gì?',
        'At dawn on a road beside rice fields, many giant water bugs lie upside-down under streetlights. What does this clue say?'),
      q('Mùa sinh sản, cà cuống bay xa vào ban đêm và bị ánh đèn sáng thu hút rơi xuống nền đường (Ý C).',
        'In breeding season, giant water bugs fly at night and are drawn to bright streetlights, falling onto the road (Choice C).')),
    cCase('u4', [
      ['wetByDad', q('bố vừa tưới nước', 'father wet it')],
      ['rainFall', q('trời vừa mưa rào', 'just rained')],
      ['dewDrop', q('sương đêm đọng', 'morning dew')]
    ], 0,
      q('Giữa trưa nắng hanh khô không hề có mưa, ổ trứng trên cọng cây ven ao vẫn ướt bóng loáng nước. Dấu này nói gì?',
        'At dry sunny midday with no rain, an egg clutch on a pond stem still glistens wet. What does this clue say?'),
      q('Cà cuống bố vừa lặn xuống lấy nước leo lên tưới ướt ổ trứng để trứng khỏi bị nắng làm khô (Ý A).',
        'The father just climbed up from the water to wet the clutch so the sun would not dry the eggs out (Choice A).')),
    cCase('u5', [
      ['nymphOut', q('con non đã nở', 'nymphs hatched')],
      ['birdPeck', q('chim ăn sạch vỏ', 'birds ate all')],
      ['unlaid', q('trứng chưa đẻ', 'not laid yet')]
    ], 0,
      q('Kiểm tra ổ trứng trên cọng cỏ ven ruộng, thấy nắp tròn trên đầu từng quả trứng đều đã bật mở rỗng bên trong. Dấu này nói gì?',
        'Checking a clutch on a field stem, you see the round cap at the top of every egg has popped open and is empty. What does this clue say?'),
      q('Cà cuống non đã chui khỏi nắp trứng, rơi xuống nước để bắt đầu tự săn mồi (Ý A).',
        'The young nymphs have emerged from the egg caps and dropped into the water to hunt on their own (Choice A).')),
    cCase('u6', [
      ['tooWarm', q('nước quá ấm', 'water too warm')],
      ['noStems', q('mất cọng cây đẻ', 'lost egg stems')],
      ['noLight', q('thiếu đèn sáng', 'too few lights')]
    ], 1,
      q('Một cái ao trước kia có nhiều cà cuống, nay bờ ao vừa được đổ bê tông nhẵn thín và phát sạch cỏ nước nên không còn ổ trứng nào. Dấu này nói gì?',
        'A pond that once held many giant water bugs now has smooth concrete banks cleared of water plants, and no egg clutches remain. What does this clue say?'),
      q('Cà cuống cần cọng cây nhô khỏi mặt nước để đẻ trứng; dọn sạch cỏ và bê tông hóa bờ làm chúng mất chỗ đẻ (Ý B).',
        'Giant water bugs need stems rising above water to lay eggs; clearing plants and concreting banks removes laying sites (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'hatch', task: 'b8cg-t1',
      name: q('Trứng nở được nhiều hơn hay ít hơn?', 'Do more or fewer eggs hatch?'),
      rule: q('Mỗi câu giả sử đổi một chi tiết so với ổ trứng mẫu trên cọng cây cao hơn mặt nước một gang, trời ấm vừa, có bố leo lên tưới nhưng thỉnh thoảng bị con khác quấy.',
        'Each case changes one detail on a supposed clutch on a stem one hand-span above water, in mild warmth, tended by the father while sometimes bothered by others.'),
      cases: HATCH_CASES
    },
    {
      id: 'clue', task: 'b8cg-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu ngoài tự nhiên ở ao, ruộng lúa rồi chọn ý A, B hoặc C đúng nhất.',
        'Read each real-world clue from a pond or rice field, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawHatchEvent(kind) {
    /* Left panel x=18..182, y=18..162: shows ONLY the change, NOT the resulting hatch outcome */
    var night = kind === 'netFather';
    var s = pondBox(18, 18, 164, 144, 108, night);
    if (kind === 'stemSnaps') {
      /* Snapped stem plunging egg clutch underwater */
      s += path('M90,144 L90,118 L124,130', STEM, 4, ' stroke-linecap="round"') +
        eggCluster(118, 128, {});
      return s;
    }
    s += plantStem(100, 32, 144, { ribbon: kind === 'redRibbon', mesh: kind === 'meshAnts' });
    s += eggCluster(100, 74, { wet: true });
    if (kind === 'netFather') {
      /* Net pulling father away */
      s += waterBug(146, 56, { scale: 0.72, deg: 20 }) +
        oval(146, 56, 20, 14, 'none', '#f8fafc') +
        path('M162,48 L178,30', '#cbd5e1', 3);
    } else if (kind === 'removeFemales') {
      s += waterBug(78, 76, { scale: 0.72, deg: 0 }) +
        waterBug(148, 78, { scale: 0.62, deg: 15 }) +
        KL.svg.arrow(132, 54, 166, 54, GREEN, 3.2);
    } else if (kind === 'meshAnts') {
      s += waterBug(78, 76, { scale: 0.72, deg: 0 }) +
        dot(96, 102, 2.5, INK) + dot(104, 100, 2.5, INK);
    } else if (kind === 'nameFather') {
      s += waterBug(78, 76, { scale: 0.72, deg: 0 }) +
        rect(128, 38, 42, 28, '#fef9c3', AMBER, 1.5, 4) +
        path('M136,48 H162 M136,56 H156', LINE, 1.8);
    } else {
      s += waterBug(78, 76, { scale: 0.72, deg: 0 });
    }
    return s;
  }

  function drawHatchResult(ans) {
    /* Right panel x=224..382, y=18..162: shows hatch outcome after guess */
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) +
      rect(226, 108, 154, 52, WATER, null, 0, 4) +
      path('M226,108 H380', WATER_DK, 2);
    if (ans === 0) {
      /* Many healthy nymphs in water + green up arrow */
      s += waterBug(254, 130, { scale: 0.42, deg: 40 }) +
        waterBug(284, 138, { scale: 0.42, deg: -30 }) +
        waterBug(314, 128, { scale: 0.42, deg: 20 }) +
        waterBug(270, 118, { scale: 0.4, deg: -15 }) +
        KL.svg.arrow(356, 94, 356, 42, GREEN, 5);
    } else if (ans === 1) {
      /* Same moderate nymphs + blue equals sign */
      s += waterBug(264, 132, { scale: 0.42, deg: 25 }) +
        waterBug(302, 132, { scale: 0.42, deg: -25 }) +
        path('M340,62 H368 M340,76 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      /* Dry/failed clutch + red down arrow */
      s += plantStem(282, 40, 146, { leaves: false }) +
        eggCluster(282, 78, { dry: true }) +
        KL.svg.arrow(356, 42, 356, 96, RED, 5);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'takeAir') {
      s += path('M' + (cx - 18) + ',' + (cy - 8) + ' H' + (cx + 18), WATER_DK, 2) +
        waterBug(cx, cy + 5, { scale: 0.55, deg: 180 });
    } else if (kind === 'layEggs') {
      s += plantStem(cx, cy - 16, cy + 16, { leaves: false }) + eggCluster(cx, cy, {});
    } else if (kind === 'sleepDead') {
      s += waterBug(cx, cy, { scale: 0.55, deg: 90 });
    } else if (kind === 'suckedPrey') {
      s += oval(cx - 4, cy, 10, 6, '#e2e8f0', LINE) + path('M' + (cx + 6) + ',' + cy + ' Q' + (cx + 14) + ',' + (cy - 4) + ' ' + (cx + 18) + ',' + (cy + 3), LINE, 2);
    } else if (kind === 'moltSkin') {
      s += oval(cx, cy, 10, 6, '#fde68a', AMBER);
    } else if (kind === 'plantRot') {
      s += oval(cx, cy, 12, 5, '#854d0e', INK, -20);
    } else if (kind === 'flyLight') {
      s += rect(cx - 22, cy - 20, 44, 40, NIGHT, null, 0, 4) +
        dot(cx, cy - 8, 6, '#fef08a', AMBER) +
        waterBug(cx, cy + 10, { scale: 0.42, deg: 0 });
    } else if (kind === 'sunbathe') {
      s += dot(cx, cy - 8, 6, '#facc15', AMBER) + path('M' + (cx - 14) + ',' + (cy + 10) + ' H' + (cx + 14), MUD, 3);
    } else if (kind === 'buildNest') {
      s += rect(cx - 14, cy + 2, 28, 12, MUD, null, 0, 2);
    } else if (kind === 'wetByDad') {
      s += plantStem(cx, cy - 16, cy + 16, { leaves: false }) + eggCluster(cx, cy, { wet: true });
    } else if (kind === 'rainFall') {
      s += path('M' + (cx - 8) + ',' + (cy - 10) + ' L' + (cx - 12) + ',' + (cy + 4) + ' M' + (cx + 4) + ',' + (cy - 10) + ' L' + cx + ',' + (cy + 4), BLUE, 2.2);
    } else if (kind === 'dewDrop') {
      s += dot(cx, cy, 6, '#7dd3fc', WATER_DK);
    } else if (kind === 'nymphOut') {
      s += plantStem(cx - 6, cy - 16, cy + 16, { leaves: false }) + eggCluster(cx - 6, cy - 2, { hatched: true }) +
        waterBug(cx + 12, cy + 8, { scale: 0.36, deg: 140 });
    } else if (kind === 'birdPeck') {
      s += path('M' + (cx - 12) + ',' + cy + ' Q' + cx + ',' + (cy - 10) + ' ' + (cx + 12) + ',' + cy, SLATE, 2.5);
    } else if (kind === 'unlaid') {
      s += plantStem(cx, cy - 16, cy + 16, { leaves: false });
    } else if (kind === 'noStems') {
      s += rect(cx - 18, cy + 2, 36, 12, '#94a3b8', LINE, 1.4, 2) + crossMark(cx, cy - 6, 5);
    } else if (kind === 'tooWarm') {
      s += dot(cx, cy, 7, '#fca5a5', RED);
    } else if (kind === 'noLight') {
      s += dot(cx, cy, 6, '#cbd5e1', SLATE);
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
    if (c.game === 'hatch') {
      s += drawHatchEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, WATER_DK, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawHatchResult(c.answer);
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
    KL.ui.addStyle('b8-giant-water-bug-w', '.b8cg .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8cg .wk-seg{flex-wrap:wrap}.b8cg .wk-seg button{min-height:46px;min-width:48px}.b8cg .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8cg'), redraw = [];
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
    marks: marks, HATCH_CASES: HATCH_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED,
    draw: {
      path: path, rect: rect, dot: dot, oval: oval,
      pondBox: pondBox, plantStem: plantStem, eggCluster: eggCluster, waterBug: waterBug,
      checkMark: checkMark, crossMark: crossMark
    }
  };
  KL.registerWidget('b8-giant-water-bug/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* Widget for b8-soldier-fly:
 * Game 1: "Rác vơi nhanh hơn hay chậm hơn?" / "Do scraps shrink faster or slower?"
 *   6 assumed cases around a sample bin (pale larvae, moderately moist scraps, airy, rain-covered, warm).
 *   Choices: 0 = faster, 1 = nearly the same, 2 = slower. Sequence: [2, 0, 0, 1, 1, 2].
 * Game 2: "Dấu này nói gì?" / "What does this clue say?"
 *   6 real-world clues around a black soldier fly bin. Choices A/B/C. Sequence: [1, 2, 2, 0, 0, 1].
 * Every guess comes before its result; only the first guess of each case counts. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|mm|ngày|thùng|con|câu|lần|phần|tuần)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (kg|mm|days?|bins?|larvae|cases?|weeks?|sentences?)(?![a-z²³])/g, '$1\u00a0$2');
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

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    SKY = '#e0f2fe', SURF = '#0284c7', BLUE = '#1d4ed8',
    GREEN = '#15803d', RED = '#dc2626', AMBER = '#f59e0b',
    BROWN = '#78350f', DARK = '#451a03', CREAM = '#fef3c7';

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
  function oval(cx, cy, rx, ry, fill, stroke) {
    return '<ellipse cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) +
      '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.3"' : '') + '/>';
  }
  function larva(x, y, dark, sc) {
    var k = sc || 1, fill = dark ? DARK : CREAM, stroke = dark ? '#1c1917' : '#b45309';
    return oval(x, y, 12 * k, 4.5 * k, fill, stroke) +
      path('M' + r1(x - 5 * k) + ',' + r1(y - 3.5 * k) + ' V' + r1(y + 3.5 * k) +
        ' M' + r1(x) + ',' + r1(y - 4 * k) + ' V' + r1(y + 4 * k) +
        ' M' + r1(x + 5 * k) + ',' + r1(y - 3.5 * k) + ' V' + r1(y + 3.5 * k), stroke, 1.1) +
      dot(x + 11 * k, y, 2 * k, INK);
  }
  function adultFly(x, y, sc) {
    var k = sc || 1;
    return oval(x, y, 16 * k, 4.2 * k, INK, LINE) +
      dot(x + 16 * k, y, 3.4 * k, INK) +
      oval(x - 4 * k, y - 3.8 * k, 13 * k, 3 * k, '#cbd5e1', SLATE) +
      path('M' + r1(x - 6 * k) + ',' + r1(y + 4 * k) + ' L' + r1(x - 10 * k) + ',' + r1(y + 12 * k) +
        ' M' + r1(x + 2 * k) + ',' + r1(y + 4 * k) + ' L' + r1(x) + ',' + r1(y + 12 * k) +
        ' M' + r1(x + 8 * k) + ',' + r1(y + 4 * k) + ' L' + r1(x + 11 * k) + ',' + r1(y + 12 * k), INK, r1(1.8 * k)) +
      dot(x - 10 * k, y + 12 * k, 2 * k, '#ffffff', SLATE) +
      dot(x, y + 12 * k, 2 * k, '#ffffff', SLATE) +
      dot(x + 11 * k, y + 12 * k, 2 * k, '#ffffff', SLATE);
  }
  function binBox(x, y, w, h, wallColor) {
    return rect(x, y, w, h, wallColor || '#f8fafc', LINE, 2, 6) +
      rect(x + 5, y + h - 26, w - 10, 20, '#dcfce7', GREEN, 1.3, 4) +
      path('M' + r1(x + w - 36) + ',' + r1(y + h - 18) + ' L' + r1(x + w) + ',' + r1(y + 18), BROWN, 3);
  }
  function checkMark(x, y) {
    return path('M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7), GREEN, 4.2, ' stroke-linecap="round" stroke-linejoin="round"');
  }
  function crossMark(x, y, r) {
    var d = r || 7;
    return path('M' + (x - d) + ',' + (y - d) + ' L' + (x + d) + ',' + (y + d) + ' M' + (x + d) + ',' + (y - d) + ' L' + (x - d) + ',' + (y + d), RED, 3.8, ' stroke-linecap="round"');
  }

  /* ---------- Game 1: Faster or slower? [2, 0, 0, 1, 1, 2] ---------- */
  var PACE_OPTS = [
    q('Vơi nhanh hơn', 'Shrinks faster'),
    q('Gần như vẫn thế', 'Nearly the same'),
    q('Vơi chậm hơn', 'Shrinks slower')
  ];
  function pCase(id, kind, tag, answer, ask, why) {
    return { id: id, game: 'pace', kind: kind, tag: tag, keys: [0, 1, 2], opts: PACE_OPTS, answer: answer, ask: ask, why: why };
  }
  var PACE_CASES = [
    pCase('p1', 'turnedDark', q('đổi màu nâu đen', 'turned dark brown'), 2,
      q('Giả sử gần hết ấu trùng trong thùng mẫu đã đổi sang màu nâu đen. Rác vơi thế nào?',
        'Suppose almost all larvae in the sample bin have turned dark brown. How do scraps shrink?'),
      q('Khi đổi sang nâu đen, ấu trùng đã ngừng ăn để đi tìm chỗ khô hoá nhộng, nên rác vơi chậm hơn.',
        'Once dark brown, larvae stop eating to seek a dry pupation spot, so scraps shrink slower.')),
    pCase('p2', 'choppedPeels', q('băm nhỏ vỏ rau', 'chopped peels'), 0,
      q('Giả sử người nuôi băm nhỏ vỏ rau quả trước khi đổ vào thùng mẫu. Rác vơi thế nào?',
        'Suppose the keeper chops vegetable peels finely before adding them to the sample bin. How do scraps shrink?'),
      q('Vỏ băm nhỏ có nhiều mặt tiếp xúc và mềm nhanh hơn, giúp ấu trùng trắng ngà ăn nhanh hơn.',
        'Finely chopped peels offer more surface area and soften faster, letting pale larvae eat quicker.')),
    pCase('p3', 'addLarvae', q('thêm lứa trắng ngà', 'add pale larvae'), 0,
      q('Giả sử thả thêm một lứa ấu trùng trắng ngà cùng tuổi vào thùng mẫu. Rác vơi thế nào?',
        'Suppose another batch of pale eating-stage larvae of the same age is added to the sample bin. How do scraps shrink?'),
      q('Thêm nhiều ấu trùng đang tuổi ăn nghĩa là thêm nhiều miệng ăn cùng lúc, nên vỏ rau vơi nhanh hơn.',
        'Adding more feeding-stage larvae means more mouths eating at once, so scraps shrink faster.')),
    pCase('p4', 'paintOutside', q('sơn mặt ngoài thùng', 'paint outside'), 1,
      q('Giả sử người nuôi sơn mặt ngoài thùng mẫu sang màu khác. Rác vơi thế nào?',
        'Suppose the keeper paints the outside of the sample bin a different colour. How do scraps shrink?'),
      q('Màu sơn bên ngoài không đổi đàn ấu trùng, thức ăn hay độ ẩm bên trong nên tốc độ ăn gần như vẫn thế.',
        'Outside paint does not change larvae, scraps or moisture inside, so the eating pace stays nearly the same.')),
    pCase('p5', 'glassJar', q('đổi hũ ngoài bằng kính', 'glass catch jar'), 1,
      q('Giả sử đổi chiếc hũ hứng bên ngoài thùng mẫu từ nhựa sang thuỷ tinh cùng cỡ. Rác vơi thế nào?',
        'Suppose the outside catch jar on the sample bin is swapped from plastic to glass of the same size. How do scraps shrink?'),
      q('Hũ nằm bên ngoài chỉ hứng những con đã ngừng ăn tự bò ra, không ảnh hưởng đàn đang ăn trong thùng.',
        'The outside jar only catches larvae that already stopped eating, so feeding inside stays nearly the same.')),
    pCase('p6', 'coldSpell', q('đợt lạnh làm nguội', 'long cold spell'), 2,
      q('Giả sử gặp đợt lạnh kéo dài làm cả thùng mẫu nguội hẳn đi. Rác vơi thế nào?',
        'Suppose a long cold spell makes the whole sample bin turn chilly. How do scraps shrink?'),
      q('Trời lạnh làm trao đổi chất của ấu trùng chậm lại, chúng hoạt động yếu đi nên rác vơi chậm hơn.',
        'Cold weather slows larval metabolism and movement, so scraps shrink much more slowly.'))
  ];

  /* ---------- Game 2: What does this clue say? [1, 2, 2, 0, 0, 1] ---------- */
  var ABC = [q('Ý A', 'Choice A'), q('Ý B', 'Choice B'), q('Ý C', 'Choice C')];
  function cCase(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', opts: ABC, rows: rows, keys: [0, 1, 2], answer: answer, ask: ask, why: why };
  }
  var CLUES = [
    cCase('u1', [
      ['branDust', q('bột cám rơi vào', 'bran dust fell')],
      ['eggCluster', q('ruồi vừa đẻ trứng', 'fly laid eggs')],
      ['woodMould', q('gỗ mọc nấm mốc', 'mould on wood')]
    ], 1,
      q('Trong khe thanh gỗ khô gần rác có cụm hạt vàng nhạt nhỏ li ti. Dấu này nói gì?',
        'Inside a dry wooden slot near scraps sits a cluster of tiny pale-yellow specks. What does this clue say?'),
      q('Ruồi lính đen cái đẻ cụm 500–900 trứng vàng nhạt vào khe khô ở gần rác (Ý B).',
        'Female black soldier flies lay clusters of 500–900 pale-yellow eggs in dry crevices near scraps (Choice B).')),
    cCase('u2', [
      ['hungryRun', q('đói đi kiếm rác', 'seeking food')],
      ['tooDry', q('rác khô bỏ đi', 'left dry bin')],
      ['selfCrawl', q('ngừng ăn hoá nhộng', 'off to pupate')]
    ], 2,
      q('Máng dốc có vệt bò, hũ khô bên ngoài có nhiều con màu nâu đen. Dấu này nói gì?',
        'The ramp shows crawl tracks and the dry jar holds many dark-brown larvae. What does this clue say?'),
      q('Cuối tuổi ăn, ấu trùng đổi nâu đen, ngừng ăn và tự bò tới chỗ khô để hoá nhộng (Ý C).',
        'At the end of feeding, larvae turn dark brown, stop eating and crawl to a dry spot to pupate (Choice C).')),
    cCase('u3', [
      ['blownSand', q('cát ngoài bay vào', 'sand blew in')],
      ['charPeel', q('vỏ rau cháy than', 'peels charred')],
      ['frassBed', q('bã còn sau khi ăn', 'leftover frass')]
    ], 2,
      q('Đáy thùng còn lớp vụn nâu tơi như bã cà phê, không còn mảnh vỏ rau. Dấu này nói gì?',
        'The bin bottom holds crumbly brown bits like coffee grounds with no peels left. What does this clue say?'),
      q('Sau khi ấu trùng ăn vỏ rau, phần còn lại là bã vụn để vi sinh vật đất phân giải tiếp (Ý C).',
        'After larvae eat scraps, crumbly frass remains for soil microbes to break down further (Choice C).')),
    cCase('u4', [
      ['warmMeta', q('sống, toả nhiệt', 'living, warm')],
      ['nightSun', q('nắng đêm làm nóng', 'night sun heat')],
      ['plasticHot', q('nhựa tự sinh nhiệt', 'plastic heats')]
    ], 0,
      q('Sờ ngoài thùng đang đông ấu trùng thấy ấm hơn không khí xung quanh. Dấu này nói gì?',
        'Touching the outside of a crowded bin feels warmer than the air around it. What does this clue say?'),
      q('Ấu trùng dùng một phần chất hữu cơ để sống và trao đổi chất, toả nhiệt làm thùng ấm lên (Ý A).',
        'Larvae metabolise organic food to stay alive, releasing heat that warms the bin (Choice A).')),
    cCase('u5', [
      ['noFood', q('ruồi lớn không ăn', 'adults skip food')],
      ['fearRice', q('sợ mùi cơm nóng', 'fear hot rice')],
      ['fullBelly', q('vừa ăn no rác', 'full of scraps')]
    ], 0,
      q('Mấy con ruồi đen đậu yên trên lá cây, không đậu vào đĩa cơm gần đó. Dấu này nói gì?',
        'Several black flies rest quietly on a leaf and ignore a nearby plate of rice. What does this clue say?'),
      q('Ruồi lính đen trưởng thành không ăn thức ăn, chỉ uống nước nên không bu mâm cơm (Ý A).',
        'Adult black soldier flies do not eat solid food and only drink water, so they skip meals (Choice A).')),
    cCase('u6', [
      ['antChew', q('kiến khoét vỏ gỗ', 'ants chewed wood')],
      ['flyOut', q('ruồi đã chui ra', 'flies emerged')],
      ['shedSkin', q('lột da để ăn tiếp', 'shed to eat more')]
    ], 1,
      q('Trong hũ khô có nhiều vỏ nhộng màu nâu đã nứt đầu và rỗng ruột. Dấu này nói gì?',
        'Inside the dry jar lie many brown pupal shells split open at the tip and empty. What does this clue say?'),
      q('Sau khi hoá nhộng trong hũ khô, ruồi trưởng thành nứt vỏ chui ra bay đi, để lại vỏ rỗng (Ý B).',
        'After pupating in the dry jar, adult flies split the shells and fly out, leaving empty cases (Choice B).'))
  ];

  var GAMES = [
    {
      id: 'pace', task: 'b8kv-t1',
      name: q('Rác vơi nhanh hơn hay chậm hơn?', 'Do scraps shrink faster or slower?'),
      rule: q('Mỗi câu giả sử đổi đúng một thứ so với thùng mẫu (ấu trùng trắng ngà, rác ẩm vừa, thoáng, che mưa, trời ấm). Con đoán rác vơi thế nào.',
        'Each case changes one thing from a supposed sample bin (pale larvae, moderately moist scraps, airy, rain-covered, warm). Guess how scraps shrink.'),
      cases: PACE_CASES
    },
    {
      id: 'clue', task: 'b8kv-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc kĩ dấu hiệu thực tế quanh thùng nuôi ruồi lính đen rồi chọn ý A, B hoặc C giải thích đúng nhất.',
        'Read each real-world clue around a black soldier fly bin, then pick Choice A, B or C that explains it best.'),
      cases: CLUES
    }
  ];

  var NEED = 4;

  function drawPaceEvent(kind) {
    var s = rect(18, 18, 164, 144, SKY, LINE, 2, 10);
    if (kind === 'turnedDark') {
      s += binBox(32, 42, 134, 102) + larva(62, 128, true, 0.9) + larva(96, 126, true, 0.9) + larva(130, 114, true, 0.9);
    } else if (kind === 'choppedPeels') {
      s += binBox(32, 42, 134, 102) +
        dot(56, 130, 3.2, GREEN) + dot(72, 132, 3.2, AMBER) + dot(88, 128, 3.2, GREEN) +
        dot(104, 132, 3.2, AMBER) + larva(74, 116, false, 0.85) + larva(114, 116, false, 0.85);
    } else if (kind === 'addLarvae') {
      s += binBox(32, 42, 134, 102) +
        larva(56, 128, false, 0.8) + larva(88, 128, false, 0.8) + larva(120, 128, false, 0.8) +
        larva(72, 112, false, 0.8) + larva(104, 112, false, 0.8);
    } else if (kind === 'paintOutside') {
      s += binBox(32, 42, 134, 102, '#dbeafe') + larva(68, 128, false, 0.85) + larva(108, 128, false, 0.85);
    } else if (kind === 'glassJar') {
      s += binBox(28, 42, 106, 102) + larva(62, 128, false, 0.8) + larva(94, 128, false, 0.8) +
        rect(142, 102, 30, 42, '#e0f2fe', SURF, 2, 4);
    } else if (kind === 'coldSpell') {
      s += binBox(32, 42, 134, 102, '#eff6ff') + larva(68, 128, false, 0.85) + larva(108, 128, false, 0.85) +
        path('M64,56 V74 M55,65 H73 M58,59 L70,71 M70,59 L58,71', BLUE, 2) +
        path('M130,56 V74 M121,65 H139 M124,59 L136,71 M136,59 L124,71', BLUE, 2);
    }
    return s;
  }

  function drawPaceResult(ans) {
    var bg = ans === 0 ? '#f0fdf4' : ans === 2 ? '#fef2f2' : '#ffffff';
    var bd = ans === 0 ? GREEN : ans === 2 ? RED : LINE;
    var s = '<g class="found">' + rect(224, 18, 158, 144, bg, bd, 2, 10) + binBox(238, 46, 86, 94);
    if (ans === 0) {
      s += KL.svg.arrow(352, 118, 352, 58, GREEN, 5) + checkMark(352, 142);
    } else if (ans === 1) {
      s += path('M336,84 H368 M336,100 H368', BLUE, 4.5, ' stroke-linecap="round"');
    } else {
      s += KL.svg.arrow(352, 58, 352, 118, RED, 5) + crossMark(352, 142, 8);
    }
    return s + '</g>';
  }

  function clueIcon(kind, cx, cy) {
    var s = rect(cx - 24, cy - 22, 48, 44, '#f8fafc', LINE, 1.5, 6);
    if (kind === 'eggCluster') {
      s += rect(cx - 18, cy - 12, 36, 9, '#fde68a', BROWN, 1.2, 2) +
        rect(cx - 18, cy + 4, 36, 9, '#fde68a', BROWN, 1.2, 2) +
        dot(cx - 4, cy, 2.2, '#facc15', AMBER) + dot(cx + 1, cy, 2.2, '#facc15', AMBER) + dot(cx + 6, cy, 2.2, '#facc15', AMBER);
    } else if (kind === 'branDust') {
      s += dot(cx - 8, cy + 4, 2.5, AMBER) + dot(cx, cy + 8, 2.5, AMBER) + dot(cx + 9, cy + 2, 2.5, AMBER);
    } else if (kind === 'woodMould') {
      s += rect(cx - 16, cy - 6, 32, 12, '#fde68a', BROWN, 1.2, 2) + dot(cx - 4, cy, 4, GREEN) + dot(cx + 6, cy + 2, 3.5, GREEN);
    } else if (kind === 'selfCrawl') {
      s += path('M' + (cx - 18) + ',' + (cy + 14) + ' L' + (cx + 14) + ',' + (cy - 10), BROWN, 2.5) + larva(cx - 2, cy + 1, true, 0.65);
    } else if (kind === 'hungryRun') {
      s += larva(cx - 4, cy, false, 0.7) + KL.svg.arrow(cx - 14, cy + 12, cx + 14, cy + 12, AMBER, 2.5);
    } else if (kind === 'tooDry') {
      s += dot(cx, cy - 6, 6, '#facc15', AMBER) + rect(cx - 14, cy + 6, 28, 8, '#fde68a', BROWN, 1, 2);
    } else if (kind === 'frassBed') {
      s += rect(cx - 18, cy, 36, 14, BROWN, DARK, 1.2, 3) + dot(cx - 6, cy + 6, 2, AMBER) + dot(cx + 6, cy + 8, 2, DARK);
    } else if (kind === 'blownSand') {
      s += path('M' + (cx - 16) + ',' + (cy - 6) + ' H' + (cx + 12), SURF, 2) + dot(cx - 4, cy + 8, 2.5, '#d6d3d1') + dot(cx + 6, cy + 6, 2.5, '#d6d3d1');
    } else if (kind === 'charPeel') {
      s += rect(cx - 14, cy + 2, 28, 10, INK, LINE, 1, 2) + path('M' + cx + ',' + (cy - 2) + ' Q' + (cx + 4) + ',' + (cy - 10) + ' ' + cx + ',' + (cy - 16), RED, 2);
    } else if (kind === 'warmMeta') {
      s += larva(cx - 4, cy + 8, false, 0.7) + path('M' + (cx - 6) + ',' + (cy - 2) + ' Q' + (cx - 2) + ',' + (cy - 10) + ' ' + (cx - 6) + ',' + (cy - 16), RED, 2) +
        path('M' + (cx + 6) + ',' + (cy - 2) + ' Q' + (cx + 10) + ',' + (cy - 10) + ' ' + (cx + 6) + ',' + (cy - 16), AMBER, 2);
    } else if (kind === 'nightSun') {
      s += rect(cx - 16, cy - 14, 32, 28, '#1e293b', LINE, 1, 4) + dot(cx, cy, 6, '#facc15');
    } else if (kind === 'plasticHot') {
      s += rect(cx - 14, cy - 10, 28, 22, '#dbeafe', BLUE, 1.4, 3);
    } else if (kind === 'noFood') {
      s += adultFly(cx - 2, cy - 4, 0.55) + oval(cx + 4, cy + 12, 12, 4, '#ffffff', SLATE);
    } else if (kind === 'fearRice') {
      s += oval(cx, cy + 8, 14, 5, '#fef9c3', AMBER) + crossMark(cx, cy - 8, 5);
    } else if (kind === 'fullBelly') {
      s += rect(cx - 14, cy + 4, 28, 10, '#dcfce7', GREEN, 1, 2) + adultFly(cx - 2, cy - 6, 0.55);
    } else if (kind === 'flyOut') {
      s += oval(cx - 6, cy + 10, 10, 3.5, '#d6d3d1', BROWN) + adultFly(cx + 4, cy - 8, 0.55);
    } else if (kind === 'antChew') {
      s += rect(cx - 14, cy + 4, 28, 8, '#fde68a', BROWN, 1, 2) + dot(cx - 4, cy - 4, 3, INK) + dot(cx + 2, cy - 4, 3, INK);
    } else if (kind === 'shedSkin') {
      s += larva(cx - 4, cy - 4, false, 0.65) + larva(cx + 4, cy + 10, true, 0.65);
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
    if (c.game === 'pace') {
      s += drawPaceEvent(c.kind) + KL.svg.arrow(188, 90, 218, 90, SURF, 5);
      if (!done) {
        s += rect(224, 18, 158, 144, '#f8fafc', SLATE, 2, 10, ' stroke-dasharray="6 4"') +
          KL.svg.t(303, 104, '?', '?', { size: 38, weight: 800, fill: RED });
      } else {
        s += drawPaceResult(c.answer);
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
    KL.ui.addStyle('b8-soldier-fly-w', '.b8kv .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8kv .wk-seg{flex-wrap:wrap}.b8kv .wk-seg button{min-height:46px;min-width:48px}.b8kv .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8kv'), redraw = [];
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
    marks: marks, PACE_CASES: PACE_CASES, CLUES: CLUES, GAMES: GAMES, NEED: NEED
  };
  KL.registerWidget('b8-soldier-fly/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* [Opus] s3-animal-parts - Bộ phận của động vật (lớp 3, Tự nhiên và Xã hội, chủ đề Thực vật và động vật).
 * Picture-first (SPEC §21). Topic as TNXH 3; ideas and simple explanations taken (not copied) from CK-12 Science for
 * Utah SEEd grade 4, 4.1.1 Survival ("Animal Body Structures": limbs and how animals move; structures that help
 * animals survive: beaver fur, porcupine quills, bobcat camouflage) and grade 3 "Physical Traits" (brown mouse).
 * All animal drawings come from the widget's drawing kit (widgets.js, model.draw), so the pictures and the lab match.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  /* bilingual label: English at least 18 px and at least 1.1 x the Vietnamese size below it */
  function T(x, y, vi, en, opts) {
    var size = (opts && opts.size) || 16;
    return KL.svg.t(x, y, vi, en, opts).replace(/(<text class="en"[^>]*) y="[^"]*" font-size="[^"]*"/,
      '$1 y="' + (y + Math.ceil(size * 1.12)) + '" font-size="' + Math.max(18, Math.round(size * 0.8)) + '"');
  }
  var D = KL.widgets['s3-animal-parts/animal-sort'].model.draw;
  var INK = '#1e293b', MUTED = '#64748b', RED = '#dc2626', BLUE = '#1d4ed8', GREEN = '#15803d', AMBER = '#b45309';

  function q(vi, en) { return { vi: vi, en: en }; }
  function searchUrl(s) { return 'https://www.youtube.com/results?search_query=' + encodeURIComponent(s); }
  function pic(inner, h) { h = h || 220; return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="16" fill="#f8fafc"/>' + inner + '</svg>'; }
  function lbl(color, size, anchor) { return { size: size || 22, weight: 800, fill: color || INK, anchor: anchor || 'middle' }; }
  /* leader line from (x1,y1) to a body part at p = [x, y], with a dot on the part */
  function lead(x1, y1, p, color) {
    return '<path d="M' + x1 + ',' + y1 + ' L' + p[0] + ',' + p[1] + '" stroke="' + (color || INK) + '" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5.5" fill="#fff" stroke="' + (color || INK) + '" stroke-width="3"/>';
  }
  function arrow(x1, y1, x2, y2, color, dash) {
    var c = color || MUTED, a = Math.atan2(y2 - y1, x2 - x1), hx = x2 - 14 * Math.cos(a - 0.5), hy = y2 - 14 * Math.sin(a - 0.5), kx = x2 - 14 * Math.cos(a + 0.5), ky = y2 - 14 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' L' + x2 + ',' + y2 + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>' +
      '<path d="M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + c + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  /* curved jump / flight arc from (x1,y1) to (x2,y2) rising to height top */
  function arc(x1, y1, x2, y2, top, color) {
    var mx = (x1 + x2) / 2, a = Math.atan2(y2 - top, x2 - mx), hx = x2 - 14 * Math.cos(a - 0.5), hy = y2 - 14 * Math.sin(a - 0.5), kx = x2 - 14 * Math.cos(a + 0.5), ky = y2 - 14 * Math.sin(a + 0.5);
    return '<path d="M' + x1 + ',' + y1 + ' Q' + mx + ',' + top + ' ' + x2 + ',' + y2 + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-dasharray="9 7" stroke-linecap="round"/>' +
      '<path d="M' + hx.toFixed(1) + ',' + hy.toFixed(1) + ' L' + x2 + ',' + y2 + ' L' + kx.toFixed(1) + ',' + ky.toFixed(1) + '" fill="none" stroke="' + color + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function ground(y, color) { return '<path d="M0,' + y + ' H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z" fill="' + (color || '#bbf7d0') + '"/><line x1="0" y1="' + y + '" x2="400" y2="' + y + '" stroke="#4d7c0f" stroke-width="3"/>'; }
  function water(y) {
    return '<path d="M0,' + y + ' H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z" fill="#bae6fd"/>' +
      '<path d="M0,' + y + ' q25,-8 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0" fill="none" stroke="#0284c7" stroke-width="3"/>';
  }
  function bubbles(x, y) { return '<g fill="none" stroke="#0284c7" stroke-width="2.5"><circle cx="' + x + '" cy="' + y + '" r="5"/><circle cx="' + (x + 8) + '" cy="' + (y - 16) + '" r="4"/><circle cx="' + (x + 2) + '" cy="' + (y - 30) + '" r="3"/></g>'; }
  function dot(x, y, c) { return '<circle cx="' + x + '" cy="' + y + '" r="9" fill="' + c + '" stroke="#fff" stroke-width="3"/>'; }
  function cloud(x, y) { return '<g fill="#fff" stroke="#cbd5e1" stroke-width="2"><ellipse cx="' + x + '" cy="' + y + '" rx="34" ry="14"/><ellipse cx="' + (x - 14) + '" cy="' + (y - 10) + '" rx="16" ry="12"/><ellipse cx="' + (x + 12) + '" cy="' + (y - 12) + '" rx="18" ry="13"/></g><ellipse cx="' + x + '" cy="' + y + '" rx="32" ry="12" fill="#fff"/>'; }
  var at = D.at;

  /* text label with a leader line to a body part. anchor 'end': label left of the part; 'start': label right of it */
  function lab(x, y, vi, en, color, anchor, target) {
    var sx = anchor === 'end' ? x + 8 : anchor === 'start' ? x - 8 : x, sy = anchor === 'middle' ? y + 30 : y - 8;
    return lead(sx, sy, target, color) + T(x, y, vi, en, lbl(color, 22, anchor));
  }
  function rot(p, c, deg) {
    var a = deg * Math.PI / 180, dx = p[0] - c[0], dy = p[1] - c[1];
    return [+(c[0] + dx * Math.cos(a) - dy * Math.sin(a)).toFixed(1), +(c[1] + dx * Math.sin(a) + dy * Math.cos(a)).toFixed(1)];
  }
  function at2(x, y, s, p) { return [+(x + p[0] * s).toFixed(1), +(y + p[1] * s).toFixed(1)]; }

  /* ---------- hook: a snake, and a magnifier with a question mark ---------- */
  var figHook = pic(ground(176, '#fde68a') + D.snake(146, 136, 0.86, { plain: true }) +
    '<circle cx="330" cy="70" r="46" fill="#fff" stroke="#334155" stroke-width="7"/><path d="M363,103 L386,126" stroke="#334155" stroke-width="12" stroke-linecap="round"/>' +
    T(330, 90, '?', '', { size: 56, weight: 800, fill: AMBER }));

  /* ---------- chain 1: head, body, moving parts ---------- */
  var catX = 226, catY = 196, catS = 0.92;
  var picCatParts = pic(ground(196) + D.cat(catX, catY, catS) +
    lab(336, 150, 'đầu', 'head', RED, 'start', at('cat', 'head', catX, catY, catS)) +
    lab(122, 46, 'mình', 'body', BLUE, 'end', at('cat', 'body', catX, catY, catS)) +
    lab(92, 138, 'chân', 'legs', GREEN, 'end', at('cat', 'backLegs', catX, catY, catS)) + lead(100, 130, at('cat', 'legs', catX, catY, catS), GREEN));
  var spX = 190, spY = 200, spS = 1.25;
  var picBirdParts = pic(ground(200) + D.sparrow(spX, spY, spS) +
    lab(300, 44, 'đầu', 'head', RED, 'start', at('sparrow', 'head', spX, spY, spS)) +
    lab(110, 56, 'cánh', 'wing', GREEN, 'end', at('sparrow', 'wing', spX, spY, spS)) +
    lab(300, 110, 'mình', 'body', BLUE, 'start', at('sparrow', 'body', spX, spY, spS)) +
    lab(300, 164, 'chân', 'legs', GREEN, 'start', at('sparrow', 'legs', spX, spY, spS)));
  var fiX = 206, fiY = 104, fiS = 1.05;
  var picFishParts = pic(water(24) + D.fish(fiX, fiY, fiS) +
    lab(336, 186, 'đầu', 'head', RED, 'start', at('fish', 'head', fiX, fiY, fiS)) +
    lab(200, 184, 'mình', 'body', BLUE, 'end', at('fish', 'body', fiX, fiY, fiS)) +
    lab(290, 58, 'vây', 'fin', GREEN, 'start', at('fish', 'fin', fiX, fiY, fiS)) +
    lab(70, 184, 'đuôi', 'tail', GREEN, 'end', at('fish', 'tail', fiX, fiY, fiS)));
  var picThreeParts = (function () {
    var C = [['cat', 72, 132, 0.56, [['head', RED], ['body', BLUE], ['legs', GREEN], ['backLegs', GREEN]]],
      ['fish', 208, 92, 0.6, [['head', RED], ['body', BLUE], ['fin', GREEN], ['tail', GREEN]]],
      ['sparrow', 334, 132, 0.8, [['head', RED], ['body', BLUE], ['wing', GREEN], ['legs', GREEN]]]];
    var s = '';
    C.forEach(function (c) {
      s += (c[0] === 'cat' ? D.cat : c[0] === 'fish' ? D.fish : D.sparrow)(c[1], c[2], c[3]);
      c[4].forEach(function (p) { var a = at(c[0], p[0], c[1], c[2], c[3]); s += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="7" fill="' + p[1] + '" stroke="#fff" stroke-width="2.5"/>'; });
    });
    s += dot(36, 174, RED) + T(52, 182, 'đầu', 'head', lbl(RED, 22, 'start')) +
      dot(136, 174, BLUE) + T(152, 182, 'mình', 'body', lbl(BLUE, 22, 'start')) +
      dot(248, 174, GREEN) + T(264, 182, 'di chuyển', 'moving', lbl(GREEN, 22, 'start'));
    return pic(s);
  })();

  /* ---------- chain 2: body coverings (animal on the left, magnifier on the right) ---------- */
  function coverCard(animals, kind, vi, en, color) {
    return pic(animals + D.closeUp(kind, 300, 136, 56, 22) + T(300, 36, vi, en, lbl(color)));
  }
  var picFur = coverCard(D.cat(118, 196, 0.78), 'fur', 'lông mao', 'fur', AMBER);
  var picFeathers = coverCard(D.hen(112, 200, 0.92), 'feathers', 'lông vũ', 'feathers', BLUE);
  var picScales = coverCard(D.fish(118, 72, 0.62) + D.snake(110, 168, 0.56), 'scales', 'vảy', 'scales', AMBER);
  var picShell = coverCard(D.turtle(112, 116, 0.74) + D.crab(112, 176, 0.42), 'shell', 'mai, vỏ cứng', 'hard shell', '#713f12');
  var picSkin = coverCard(D.frog(112, 104, 0.82), 'skin', 'da trần', 'bare skin', GREEN);

  /* ---------- chain 3: how animals move ---------- */
  var picWalk = pic(ground(190) + D.cat(90, 190, 0.72) + D.dog(312, 190, 0.72) +
    lead(210, 152, at('cat', 'legs', 90, 190, 0.72), GREEN) + lead(210, 152, at('dog', 'backLegs', 312, 190, 0.72), GREEN) + T(210, 116, 'chân', 'legs', lbl(GREEN)));
  var picFly = pic('<rect x="0" y="0" width="400" height="220" rx="16" fill="#e0f2fe"/>' + cloud(70, 176) + cloud(336, 46) +
    arc(30, 150, 120, 128, 96, '#94a3b8') + D.swallow(200, 140, 1.25) +
    lab(320, 112, 'cánh', 'wings', GREEN, 'start', at('swallow', 'wing', 200, 140, 1.25)));
  var swX = 200, swY = 118, swS = 1.0;
  var picSwim = pic(water(24) + bubbles(366, 206) + bubbles(28, 100) + D.fish(swX, swY, swS) +
    lab(290, 62, 'vây', 'fins', GREEN, 'start', at('fish', 'fin', swX, swY, swS)) +
    lab(76, 186, 'đuôi', 'tail', GREEN, 'end', at('fish', 'tail', swX, swY, swS)));
  var picSlither = pic(ground(150, '#fde68a') + D.snake(196, 108, 1.0) +
    arrow(290, 176, 370, 176, MUTED) + T(200, 36, 'không có chân', 'no legs', lbl(RED)) + T(120, 182, 'cả thân', 'whole body', lbl(GREEN)));
  var picFrogJump = (function () {
    var c = [100, 120], s = water(168) + '<ellipse cx="310" cy="166" rx="66" ry="12" fill="#22c55e" stroke="#15803d" stroke-width="3"/>' +
      arc(150, 96, 300, 150, 30, '#94a3b8') + '<g transform="rotate(70 ' + c[0] + ' ' + c[1] + ')">' + D.frog(c[0], c[1], 0.6) + '</g>';
    var web = rot(at('frog', 'web', c[0], c[1], 0.6), c, 70);
    return pic(s + lead(web[0], 68, web, GREEN) + T(26, 36, 'chân có màng', 'webbed feet', lbl(GREEN, 22, 'start')));
  })();
  /* legs, wings, fins side by side */
  var picMoveTrio = pic('<path d="M0,150 H140 V220 H16 Q0,220 0,204 Z" fill="#bbf7d0"/><line x1="0" y1="150" x2="140" y2="150" stroke="#4d7c0f" stroke-width="3"/>' +
    '<rect x="140" y="0" width="120" height="220" fill="#e0f2fe"/><path d="M260,0 H384 Q400,0 400,16 V204 Q400,220 384,220 H260 Z" fill="#bae6fd"/>' +
    '<path d="M260,30 q17,-7 35,0 t35,0 t35,0 t35,0" fill="none" stroke="#0284c7" stroke-width="3"/>' +
    D.cat(72, 146, 0.52) + D.swallow(200, 92, 0.72) + D.fish(334, 88, 0.62) +
    T(70, 184, 'chân', 'legs', lbl(GREEN)) + T(200, 184, 'cánh', 'wings', lbl(GREEN)) + T(330, 184, 'vây', 'fins', lbl(GREEN)));
  var picNoLegs = pic(T(200, 34, 'không có chân', 'no legs', lbl(RED)) + D.fish(92, 112, 0.52) + D.worm(296, 104, 0.62) + D.snake(200, 182, 0.56));

  /* hen and swallow: who flies far? */
  var figHenSwallow = pic('<rect x="0" y="0" width="400" height="244" rx="16" fill="#e0f2fe"/>' +
    '<path d="M0,184 H400 V228 Q400,244 384,244 H16 Q0,244 0,228 Z" fill="#bbf7d0"/><line x1="0" y1="184" x2="400" y2="184" stroke="#4d7c0f" stroke-width="3"/>' +
    D.hen(70, 184, 0.62) + arc(92, 118, 178, 170, 92, AMBER) + T(150, 212, 'bay thấp, ngắn', 'low, short', lbl(AMBER)) +
    arc(136, 64, 226, 70, 26, BLUE) + D.swallow(300, 74, 0.78) + T(306, 140, 'bay cao, xa', 'high, far', lbl(BLUE)), 244);

  /* ---------- chain 4: parts that help animals survive (CK-12 grade 4, 4.1.1) ---------- */
  var picQuills = pic(ground(196) + D.porcupine(176, 196, 1.45, { up: true }) +
    lead(278, 30, at2(176, 196, 1.45, [40, -78]), INK) + T(336, 36, 'lông nhọn', 'sharp quills', lbl(INK)));
  var picTurtleHide = pic(ground(170) + D.turtle(96, 170, 0.68) + arrow(186, 130, 230, 130, MUTED) + D.turtle(312, 170, 0.68, { hide: true }) +
    T(312, 58, 'rụt vào mai', 'pulls into shell', lbl(AMBER)));
  var picMice = pic('<path d="M0,96 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z" fill="#92400e"/>' +
    '<g fill="#78350f"><ellipse cx="60" cy="200" rx="20" ry="6"/><ellipse cx="200" cy="120" rx="14" ry="5"/><ellipse cx="340" cy="204" rx="22" ry="6"/></g>' +
    D.mouse(110, 170, 1.15, '#7c2d12') + D.mouse(300, 170, 1.15, '#d1d5db') +
    '<path d="M176,44 q24,-18 48,0 q-24,18 -48,0 Z" fill="#fff" stroke="' + INK + '" stroke-width="3.5"/><circle cx="200" cy="44" r="7" fill="' + INK + '"/>' +
    T(96, 36, 'khó thấy', 'hard to see', lbl(AMBER)) + T(304, 36, 'dễ thấy', 'easy to see', lbl(RED)));

  /* ---------- practice: count the legs (2 hens + 1 cat = 8 legs) ---------- */
  var figLegs = pic(ground(198) + D.hen(64, 198, 0.66) + D.hen(164, 198, 0.66) + D.cat(300, 198, 0.74));

  /* ---------- summary map: body parts, coverings, ways of moving ---------- */
  var figMap = (function () {
    var s = '<svg viewBox="0 0 400 842" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="842" rx="16" fill="#f8fafc"/>';
    s += T(200, 28, 'CON VẬT', 'ANIMALS', lbl(INK, 24));
    function box(y, h, fill, stroke) { return '<rect x="12" y="' + y + '" width="376" height="' + h + '" rx="16" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3"/>'; }
    /* 1. three parts */
    s += box(66, 196, '#fff', MUTED) + T(200, 96, 'ba phần', 'three parts', lbl(INK));
    var cx = 210, cy = 250, cs = 0.66;
    s += D.cat(cx, cy, cs) +
      lab(336, 150, 'đầu', 'head', RED, 'start', at('cat', 'head', cx, cy, cs)) +
      lab(110, 150, 'mình', 'body', BLUE, 'end', at('cat', 'body', cx, cy, cs)) +
      lab(96, 214, 'chân', 'legs', GREEN, 'end', at('cat', 'backLegs', cx, cy, cs));
    /* 2. coverings */
    s += box(276, 328, '#fffbeb', AMBER) + T(200, 306, 'lớp bao phủ', 'body covering', lbl(AMBER));
    [['fur', 76, 372, 'lông mao', 'fur'], ['feathers', 200, 372, 'lông vũ', 'feathers'], ['scales', 324, 372, 'vảy', 'scales'],
      ['shell', 138, 500, 'mai', 'shell'], ['skin', 262, 500, 'da trần', 'bare skin']].forEach(function (c) {
      s += D.closeUp(c[0], c[1], c[2], 26, 0) + T(c[1], c[2] + 58, c[3], c[4], lbl(INK));
    });
    /* 3. moving */
    s += box(618, 210, '#f0fdf4', GREEN) + T(200, 648, 'di chuyển', 'moving', lbl(GREEN));
    s += D.icon('cat', 69, 726, 0.6) + D.swallow(164, 738, 0.6) + D.fish(252, 726, 0.46) + D.snake(334, 726, 0.3);
    [[69, 'đi, chạy', 'walk, run'], [164, 'bay', 'fly'], [252, 'bơi', 'swim'], [334, 'trườn', 'slither']].forEach(function (m) {
      s += T(m[0], 788, m[1], m[2], lbl(INK));
    });
    return s + '</svg>';
  })();

  /* ---------- Added 12/12/2026 (Tự soạn theo SGK Tự nhiên và Xã hội 3 (Kết nối tri thức), chủ đề Thực vật và động vật; CẦN KIỂM SGK: số bài; words and picture our own) ---------- */
  /* practice, after p-connect: a duck on a pond; what is under the water is drawn faint, with a "?" (no webbed feet shown) */
  var figDuckSwim = pic(
    '<path d="M0,128 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z" fill="#bae6fd"/>' +
    '<g class="duck"><path class="duck-body" d="M150,118 Q140,92 166,96 L236,96 Q262,98 262,120 Q258,140 210,142 L170,142 Q148,138 150,118 Z" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      '<path d="M150,112 L130,100 L148,124 Z" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      '<path d="M178,108 Q200,98 222,110" fill="none" stroke="#94a3b8" stroke-width="3"/>' +
      '<path d="M238,100 Q240,80 248,72" fill="none" stroke="#64748b" stroke-width="16" stroke-linecap="round"/>' +
      '<path d="M238,100 Q240,80 248,72" fill="none" stroke="#ffffff" stroke-width="10" stroke-linecap="round"/>' +
      '<circle class="duck-head" cx="254" cy="64" r="17" fill="#ffffff" stroke="#64748b" stroke-width="3"/>' +
      '<path d="M268,60 L292,64 L268,72 Z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>' +
      '<circle cx="258" cy="60" r="3" fill="' + INK + '"/></g>' +
    '<rect class="under-water" x="0" y="128" width="400" height="20" fill="#bae6fd" fill-opacity="0.55"/>' +
    '<path d="M0,128 q25,-6 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0" fill="none" stroke="#0284c7" stroke-width="3"/>' +
    '<g class="feet-blur" opacity="0.28"><ellipse cx="186" cy="164" rx="12" ry="18" fill="#f97316"/><ellipse cx="222" cy="168" rx="12" ry="18" fill="#f97316"/></g>' +
    '<circle cx="280" cy="176" r="20" fill="#ea580c"/>' + T(280, 185, '?', '?', lbl('#ffffff', 26)) +
    T(110, 40, 'Vịt bơi trên ao', 'Duck on pond', lbl(BLUE)));

  KL.registerLesson({
    id: 's3-animal-parts',
    version: 7,
    minutes: 22,
    summary: q('Rắn không có lông, không có chân. Vậy mình rắn có gì che phủ? Con vật đi lại bằng gì?', 'A snake has no fur and no legs. So what covers its body? How do animals get around?'),

    terms: [
      { vi: 'đầu, mình', en: 'head, body' },
      { vi: 'cơ quan di chuyển', en: 'body parts for moving', note: q('chân, cánh, vây, đuôi giúp con vật đi lại', 'legs, wings, fins, tail: they help an animal get around') },
      { vi: 'lông mao', en: 'fur (hair)', note: q('lông mềm, mảnh như sợi chỉ, ở mèo, chó', 'soft thin hair, on cats and dogs') },
      { vi: 'lông vũ', en: 'feathers', note: q('lông có cuống ở giữa, ở gà, chim', 'each feather has a stiff shaft down the middle, on hens and birds') },
      { vi: 'vảy', en: 'scales', note: q('miếng nhỏ, cứng, xếp lớp như ngói', 'small hard pieces in rows, like roof tiles') },
      { vi: 'mai, vỏ cứng', en: 'hard shell', note: q('tấm cứng che lưng rùa, cua', 'the hard cover on a turtle or crab') },
      { vi: 'da trần', en: 'bare skin', note: q('da không có lông, không có vảy, như da ếch', 'skin with no hair and no scales, like a frog’s') },
      { vi: 'vây', en: 'fin' },
      { vi: 'cánh', en: 'wing' },
      { vi: 'chân có màng', en: 'webbed feet', note: q('giữa các ngón chân có lớp da mỏng nối lại', 'thin skin joins the toes') }
    ],

    videos: [
      { kind: 'video', lang: 'vi', source: 'Lớp Học Trực Quan', verified: '2026-12-16',
        title: { vi: 'Chân, cánh, vây và lông, vảy, vỏ của con vật', en: 'Legs, wings, fins and fur, feathers, scales, shells' },
        url: 'https://www.youtube.com/watch?v=s1oDYsIs8f8' },
      { kind: 'video', lang: 'vi', source: 'THẦY LIÊM', verified: '2026-12-16',
        title: { vi: 'So sánh cơ thể các con vật quen thuộc', en: 'Comparing the bodies of familiar animals' },
        url: 'https://www.youtube.com/watch?v=TYTWBiYpElQ' },
      { kind: 'video', lang: 'vi', source: 'VietJack Tiểu học & THCS', verified: '2026-12-16',
        title: { vi: 'Bộ phận bên ngoài của con vật và việc của từng bộ phận', en: 'Animals\' outside parts and what each one does' },
        url: 'https://www.youtube.com/watch?v=OwLH4IZ9H6w' },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Lông mao, lông vũ, vảy: lớp bao phủ của con vật (tiếng Anh)', 'Fur, feathers and scales: animal body coverings (English)'),
        url: searchUrl('animal body coverings fur feathers scales for kids') },
      { kind: 'search', lang: 'en', source: 'YouTube',
        title: q('Con vật đi, bay, bơi, trườn (tiếng Anh)', 'How animals walk, fly, swim and slither (English)'),
        url: searchUrl('how animals move for kids walk fly swim slither') }
    ],

    steps: {
      /* 1 ---------------------------------------------------------------- */
      hook: {
        scenario: q('Ở vườn thú, chú trông thú cầm một con rắn hiền. Chú cho con sờ nhẹ vào lưng rắn.',
          'At the zoo, a keeper holds a gentle snake. He lets you touch its back softly.'),
        figure: { svg: figHook,
          alt: q('Một con rắn màu xanh nằm trên cát. Bên cạnh là kính lúp có dấu hỏi.', 'A green snake lies on sand. Next to it is a magnifier with a question mark.') },
        prompt: q('Tay con sẽ thấy lưng rắn thế nào?', 'What will the snake’s back feel like?'),
        options: [
          { text: q('Nhớt và ướt, như con giun', 'Slimy and wet, like a worm') },
          { text: q('Khô, có vảy nhỏ xếp lớp', 'Dry, with small scales in rows') },
          { text: q('Mềm, có lông ngắn', 'Soft, with short fur') }
        ],
        answer: 1,
        reveal: q('Lưng rắn khô, không nhớt. Rắn có lớp vảy nhỏ xếp lớp như mái ngói. Con vật nào cũng có lớp bao phủ cơ thể.',
          'A snake’s back is dry, not slimy. It has small scales in rows, like roof tiles. Every animal has a body covering.')
      },

      /* 2 ---------------------------------------------------------------- */
      explore: {
        intro: q('Bấm vào từng con vật để xem phóng to dưới kính lúp. Rồi xếp các con vật vào nhóm theo **lớp bao phủ** hoặc theo **cách di chuyển**.',
          'Tap each animal to see it up close in the magnifier. Then sort the animals into groups: by **body covering**, or by **way of moving**.'),
        widget: 's3-animal-parts/animal-sort',
        tasks: [
          { id: 'look', auto: true, text: q('Bấm ít nhất 4 con vật rồi nhìn kính lúp xem là lông, vảy, mai hay da.', 'Tap at least 4 animals. Look in the magnifier: fur, scales, shell or skin?') },
          { id: 'snake', auto: true, text: q('Bấm con rắn. Mình rắn có gì che phủ?', 'Tap the snake. What covers its body?') },
          { id: 'sort-cover', auto: true, text: q('Xếp đủ 10 con vật theo lớp bao phủ.', 'Sort all 10 animals by body covering.') },
          { id: 'sort-move', auto: true, text: q('Đổi sang “Cách di chuyển” và xếp lại. Con nào không có chân?', 'Switch to “Way of moving” and sort again. Which ones have no legs?') }
        ]
      },

      /* 3 ---------------------------------------------------------------- */
      why: {
        blocks: [
          { type: 'text', text: q('Con vật rất khác nhau. Nhưng cơ thể chúng thường có ba phần giống nhau.',
            'Animals look very different. But their bodies usually have the same three parts.') },
          { type: 'chain', title: q('Cơ thể con vật gồm những phần nào?', 'What parts make up an animal’s body?'), items: [
            { svg: picCatParts, alt: q('Con mèo có nhãn: đầu, mình, bốn chân.', 'A cat labelled: head, body, four legs.'),
              text: q('Mèo có **đầu**, **mình** và bốn **chân**.', 'A cat has a **head**, a **body** and four **legs**.') },
            { svg: picBirdParts, alt: q('Con chim sẻ có nhãn: đầu, mình, cánh, chân.', 'A sparrow labelled: head, body, wing, legs.'),
              text: q('Chim có đầu, mình, hai **cánh** và hai chân.', 'A bird has a head, a body, two **wings** and two legs.') },
            { svg: picFishParts, alt: q('Con cá có nhãn: đầu, mình, vây, đuôi.', 'A fish labelled: head, body, fin, tail.'),
              text: q('Cá có đầu, mình, **vây** và **đuôi**.', 'A fish has a head, a body, **fins** and a **tail**.') },
            { svg: picThreeParts, alt: q('Mèo, cá, chim có chấm đỏ ở đầu, chấm xanh dương ở mình, chấm xanh lá ở chân, vây, cánh.', 'A cat, a fish and a bird with red dots on the head, blue on the body, green on legs, fins and wings.'),
              text: q('Chân, cánh, vây là **cơ quan di chuyển**.', 'Legs, wings and fins are **body parts for moving**.') }
          ] },
          { type: 'check', question: { id: 'c-fish-move', type: 'mcq',
            prompt: q('Cá bơi được nhờ những bộ phận nào?', 'Which parts help a fish swim?'),
            options: [
              { text: q('Vây và đuôi', 'Fins and tail'), correct: true, feedback: q('Đúng. Đuôi quẫy đẩy cá đi, vây giúp cá giữ thăng bằng và rẽ hướng.', 'Yes. The tail swishes to push the fish along; the fins help it balance and turn.') },
              { text: q('Vảy trên mình', 'The scales on its body'), feedback: q('Vảy che chở mình cá, không đẩy cá đi. Cá bơi nhờ vây và đuôi.', 'Scales protect the fish’s body; they do not push it along. It swims with its fins and tail.') },
              { text: q('Mang ở hai bên đầu', 'The gills by its head'), feedback: q('Mang giúp cá thở dưới nước. Cá bơi nhờ vây và đuôi.', 'Gills help a fish breathe under water. It swims with its fins and tail.') }
            ],
            explain: q('Vây và đuôi là cơ quan di chuyển của cá.', 'Fins and tail are the fish’s body parts for moving.') } },
          { type: 'chain', title: q('Lớp gì phủ lên cơ thể con vật?', 'What covers an animal’s body?'), items: [
            { svg: picFur, alt: q('Con mèo và kính lúp: lông mềm, mảnh như sợi chỉ.', 'A cat and a magnifier: soft hair, thin like threads.'),
              text: q('Mèo, chó có **lông mao**. Lông mao giữ ấm cơ thể.', 'Cats and dogs have **fur**. Fur keeps the body warm.') },
            { svg: picFeathers, alt: q('Con gà và kính lúp: một chiếc lông vũ có cuống ở giữa.', 'A hen and a magnifier: one feather with a stalk in the middle.'),
              text: q('Gà, chim có **lông vũ**. Lông vũ giữ ấm, giúp chim bay.', 'Hens and birds have **feathers**. They keep warm and help birds fly.') },
            { svg: picScales, alt: q('Con cá, con rắn và kính lúp: vảy nhỏ xếp lớp như mái ngói.', 'A fish, a snake and a magnifier: small scales in rows, like roof tiles.'),
              text: q('Cá, rắn có **vảy** xếp lớp như ngói. Vảy che chở cơ thể.', 'Fish and snakes have **scales** in rows, like tiles. Scales protect the body.') },
            { svg: picShell, alt: q('Con rùa, con cua và kính lúp: những tấm cứng ghép lại.', 'A turtle, a crab and a magnifier: hard plates fitted together.'),
              text: q('Rùa có **mai**, cua có **vỏ cứng**, như cái khiên.', 'A turtle and a crab have a **hard shell**, like a shield.') },
            { svg: picSkin, alt: q('Con ếch và kính lúp: da trơn, ướt, có giọt nước.', 'A frog and a magnifier: smooth, wet skin with drops of water.'),
              text: q('Ếch có **da trần**, không lông, không vảy. Da ếch luôn ẩm.', 'A frog has **bare skin**: no fur, no scales. It is always damp.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Rắn không có lớp bao phủ.”** Chưa đúng. Rắn có vảy khô xếp lớp. Lớn lên, rắn còn lột bỏ lớp da cũ.',
            '**“Snakes have no body covering.”** Not true. A snake has dry scales in rows. As it grows, it even sheds its old skin.') },
          { type: 'chain', title: q('Con vật đi lại bằng gì?', 'How do animals get around?'), items: [
            { svg: picWalk, alt: q('Con mèo và con chó đang chạy bằng bốn chân.', 'A cat and a dog running on four legs.'),
              text: q('Mèo, chó dùng **chân** để đi, chạy, nhảy.', 'Cats and dogs use their **legs** to walk, run and jump.') },
            { svg: picFly, alt: q('Con chim én dang cánh bay giữa trời.', 'A swallow spreads its wings and flies in the sky.'),
              text: q('Chim dùng **cánh** để bay.', 'Birds use their **wings** to fly.') },
            { svg: picSwim, alt: q('Con cá bơi trong nước, có nhãn vây và đuôi.', 'A fish swimming in water, labelled fins and tail.'),
              text: q('Cá dùng **vây** và **đuôi** để bơi.', 'Fish use their **fins** and **tail** to swim.') },
            { svg: picSlither, alt: q('Con rắn trườn trên cát, không có chân.', 'A snake slithering on sand, with no legs.'),
              text: q('Rắn không có chân. Rắn **trườn** bằng cả thân.', 'A snake has no legs. It **slithers** with its whole body.') },
            { svg: picFrogJump, alt: q('Con ếch nhảy từ bờ sang lá sen. Chân sau dài, có màng.', 'A frog jumps from the bank to a lily pad. Its back legs are long and webbed.'),
              text: q('Ếch có chân sau dài, có màng. Ếch nhảy xa, bơi giỏi.', 'A frog has long webbed back legs. It jumps far and swims well.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Con vật nào cũng có chân.”** Chưa đúng. Cá, rắn, giun đất không có chân. Chúng vẫn đi lại được bằng vây hoặc cả thân.',
            '**“Every animal has legs.”** Not true. Fish, snakes and earthworms have no legs. They still get around with fins or their whole body.') },
          { type: 'check', question: { id: 'c-hen-fly', type: 'mcq',
            figure: { svg: figHenSwallow, alt: q('Con gà bay một đoạn thấp, ngắn. Con chim én bay cao, xa.', 'A hen flies a low, short hop. A swallow flies high and far.') },
            prompt: q('Gà cũng có cánh. Vì sao gà không bay xa như chim én?', 'A hen has wings too. Why can’t it fly far like a swallow?'),
            options: [
              { text: q('Gà nặng, cánh ngắn', 'A hen is heavy, with short wings'), correct: true, feedback: q('Đúng. Thân gà nặng mà cánh lại ngắn. Gà chỉ bay thấp, bay ngắn.', 'Yes. A hen’s body is heavy and its wings are short. It only flies low and short.') },
              { text: q('Gà lười, không chịu bay', 'A hen is lazy and won’t fly'), feedback: q('Không phải do lười. Dù cố hết sức, gà vẫn chỉ bay thấp vì thân nặng, cánh ngắn.', 'It is not laziness. Even trying hard, a hen flies low, because its body is heavy and its wings are short.') },
              { text: q('Gà không có lông vũ', 'A hen has no feathers'), feedback: q('Gà có lông vũ, giống chim. Gà bay kém vì thân nặng, cánh ngắn.', 'A hen does have feathers, like birds. It flies badly because its body is heavy and its wings are short.') }
            ],
            explain: q('Có cánh chưa chắc bay giỏi. Còn tuỳ thân nặng hay nhẹ, cánh dài hay ngắn.', 'Having wings does not mean flying well. It depends on body weight and wing length.') } },
          { type: 'callout', kind: 'myth', text: q('**“Gà có cánh nên bay giỏi như chim én.”** Chưa đúng. Gà nặng, cánh ngắn, chỉ bay thấp và ngắn. Gà đi lại bằng chân là chính.',
            '**“A hen has wings, so it flies as well as a swallow.”** Not true. A hen is heavy with short wings, and flies only low and short. It mostly gets around on its legs.') },
          { type: 'chain', title: q('Bộ phận giúp con vật sống sót', 'Body parts that help animals survive'), items: [
            { svg: picQuills, alt: q('Con nhím dựng những chiếc lông dài, nhọn trên lưng.', 'A porcupine raises long, sharp quills on its back.'),
              text: q('Gặp nguy, nhím xù **lông nhọn**. Con khác không dám cắn.', 'In danger, a porcupine raises its **sharp quills**. Others dare not bite.') },
            { svg: picTurtleHide, alt: q('Con rùa đang bò, rồi rụt đầu và chân vào mai.', 'A turtle walking, then pulling its head and legs into its shell.'),
              text: q('Gặp nguy, rùa rụt đầu và chân vào **mai**.', 'In danger, a turtle pulls its head and legs into its **shell**.') },
            { svg: picMice, alt: q('Trên đất nâu, con chuột nâu khó thấy, con chuột xám dễ thấy.', 'On brown soil, the brown mouse is hard to see and the grey mouse is easy to see.'),
              text: q('Chuột lông nâu lẫn vào đất. Cú, mèo khó nhìn thấy.', 'A brown mouse blends into the soil. Owls and cats can hardly see it.') }
          ] },
          { type: 'callout', kind: 'myth', text: q('**“Cá heo sống dưới nước nên là cá.”** Chưa đúng. Cá heo không có vảy. Cá heo phải ngoi lên mặt nước để thở.',
            '**“Dolphins live in water, so they are fish.”** Not true. A dolphin has no scales. It must come up to the surface to breathe.') },
          { type: 'callout', kind: 'model', text: q('Hình trong bài vẽ đơn giản. Con vật thật có nhiều kiểu. Ví dụ, hầu hết cá có vảy, nhưng cá trê có da trơn.',
            'The pictures in this lesson are simple. Real animals vary a lot. For example, most fish have scales, but catfish have smooth skin.') }
        ]
      },

      /* 4 ---------------------------------------------------------------- */
      summary: {
        figure: { svg: figMap,
          alt: q('Sơ đồ cả bài. Con vật có ba phần: đầu, mình, chân. Lớp bao phủ: lông mao, lông vũ, vảy, mai, da trần. Di chuyển: đi, chạy bằng chân; bay bằng cánh; bơi bằng vây; trườn bằng cả thân.',
            'Map of the lesson. An animal has three parts: head, body, legs. Body coverings: fur, feathers, scales, shell, bare skin. Moving: walk and run on legs, fly with wings, swim with fins, slither with the whole body.'),
          caption: q('Cả bài trong một hình.', 'The whole lesson in one picture.') },
        keyPoints: [
          { svg: picCatParts, alt: q('Con mèo có nhãn đầu, mình, chân.', 'A cat labelled head, body, legs.'),
            text: q('Cơ thể: đầu, mình, cơ quan di chuyển.', 'Body: head, body, parts for moving.') },
          { svg: picFur, alt: q('Con mèo và lông mao dưới kính lúp.', 'A cat and its fur in a magnifier.'),
            text: q('Lông mao, lông vũ giữ ấm.', 'Fur and feathers keep animals warm.') },
          { svg: picScales, alt: q('Cá, rắn và vảy dưới kính lúp.', 'A fish, a snake and scales in a magnifier.'),
            text: q('Vảy, mai che chở cơ thể.', 'Scales and shells protect the body.') },
          { svg: picSkin, alt: q('Con ếch và da trần ẩm dưới kính lúp.', 'A frog and its damp bare skin in a magnifier.'),
            text: q('Ếch có da trần, luôn ẩm.', 'A frog has bare skin, always damp.') },
          { svg: picMoveTrio, alt: q('Mèo đi bằng chân, chim én bay bằng cánh, cá bơi bằng vây.', 'A cat walks on legs, a swallow flies with wings, a fish swims with fins.'),
            text: q('Chân đi, cánh bay, vây bơi.', 'Legs walk, wings fly, fins swim.') },
          { svg: picNoLegs, alt: q('Con cá, con giun đất và con rắn đều không có chân.', 'A fish, an earthworm and a snake: none of them has legs.'),
            text: q('Cá, rắn, giun không có chân.', 'Fish, snakes and worms have no legs.') }
        ],
        links: [
          { lesson: 's3-plant-parts', note: q('Cây cũng có các bộ phận, mỗi bộ phận một việc. Con xem cây sống khác con vật thế nào nhé.', 'Plants have parts too, each with a job. See how a plant lives differently from an animal.') }
        ]
      },

      /* 5 ---------------------------------------------------------------- */
      practice: {
        questions: [
          { id: 'p-cover', type: 'classify', kind: 'explain',
            prompt: q('Cơ thể con vật này có lớp gì che phủ?', 'What covers this animal’s body?'),
            buckets: [{ id: 'fur', label: q('Lông mao', 'Fur') }, { id: 'feathers', label: q('Lông vũ', 'Feathers') }, { id: 'scales', label: q('Vảy', 'Scales') }, { id: 'shell', label: q('Mai, vỏ cứng', 'Hard shell') }],
            items: [
              { text: q('Con trâu', 'Buffalo'), bucket: 'fur', feedback: q('Trâu có lông mao thưa, ngắn, màu đen xám.', 'A buffalo has short, thin, dark grey fur.') },
              { text: q('Con thỏ', 'Rabbit'), bucket: 'fur', feedback: q('Thỏ có lông mao dày, mềm, giữ ấm.', 'A rabbit has thick soft fur that keeps it warm.') },
              { text: q('Con vịt', 'Duck'), bucket: 'feathers', feedback: q('Vịt có lông vũ. Lông vịt không thấm nước.', 'A duck has feathers. They keep the water out.') },
              { text: q('Chim bồ câu', 'Pigeon'), bucket: 'feathers', feedback: q('Chim bồ câu có lông vũ, nhờ đó bay được.', 'A pigeon has feathers, which help it fly.') },
              { text: q('Cá rô', 'Climbing perch'), bucket: 'scales', feedback: q('Cá rô có vảy cứng xếp lớp.', 'A climbing perch has hard scales in rows.') },
              { text: q('Thằn lằn', 'Lizard'), bucket: 'scales', feedback: q('Thằn lằn có vảy nhỏ, khô, giống rắn.', 'A lizard has small dry scales, like a snake.') },
              { text: q('Con rùa', 'Turtle'), bucket: 'shell', feedback: q('Rùa có mai cứng che lưng.', 'A turtle has a hard shell on its back.') },
              { text: q('Con cua', 'Crab'), bucket: 'shell', feedback: q('Cua có vỏ cứng bao bọc thân.', 'A crab has a hard shell around its body.') }
            ],
            explain: q('Nhìn kĩ bề mặt cơ thể: lông mềm, lông có cuống, vảy xếp lớp hay tấm cứng.', 'Look closely at the body: soft hair, feathers with a stalk, scales in rows, or a hard plate.') },

          { id: 'p-move', type: 'classify', kind: 'explain',
            prompt: q('Con vật này đi lại chủ yếu bằng cách nào?', 'How does this animal mainly get around?'),
            buckets: [{ id: 'walk', label: q('Đi, chạy', 'Walk, run') }, { id: 'fly', label: q('Bay', 'Fly') }, { id: 'swim', label: q('Bơi', 'Swim') }, { id: 'crawl', label: q('Bò, trườn', 'Crawl, slither') }],
            items: [
              { text: q('Con ngựa', 'Horse'), bucket: 'walk', feedback: q('Ngựa có bốn chân khoẻ, chạy rất nhanh.', 'A horse has four strong legs and runs very fast.') },
              { text: q('Con voi', 'Elephant'), bucket: 'walk', feedback: q('Voi đi bằng bốn chân to như cột nhà.', 'An elephant walks on four legs as thick as posts.') },
              { text: q('Chim én', 'Swallow'), bucket: 'fly', feedback: q('Chim én có cánh dài, nhọn, bay cả ngày.', 'A swallow has long pointed wings and flies all day.') },
              { text: q('Con ong', 'Bee'), bucket: 'fly', feedback: q('Ong bay bằng bốn cánh mỏng.', 'A bee flies with four thin wings.') },
              { text: q('Cá vàng', 'Goldfish'), bucket: 'swim', feedback: q('Cá vàng bơi bằng vây và đuôi.', 'A goldfish swims with its fins and tail.') },
              { text: q('Cá heo', 'Dolphin'), bucket: 'swim', feedback: q('Cá heo bơi rất giỏi, dù cá heo không phải là cá.', 'A dolphin swims very well, even though it is not a fish.') },
              { text: q('Con rắn', 'Snake'), bucket: 'crawl', feedback: q('Rắn không có chân, trườn bằng cả thân.', 'A snake has no legs; it slithers with its whole body.') },
              { text: q('Giun đất', 'Earthworm'), bucket: 'crawl', feedback: q('Giun không có chân, bò bằng cả thân.', 'An earthworm has no legs; it crawls with its whole body.') }
            ],
            explain: q('Con xem con vật có gì: chân để đi, cánh để bay, vây để bơi. Không có chân thì bò hoặc trườn.', 'See what it has: legs to walk, wings to fly, fins to swim. With no legs, it crawls or slithers.') },

          { id: 'p-error', type: 'mcq', kind: 'find-error',
            prompt: q('Tí nhìn con giun đất và nói: “Giun dài, không có chân, vậy giun là rắn nhỏ.” Con nghĩ sao?', 'Ti looks at an earthworm: “It is long with no legs, so it is a small snake.” What do you think?'),
            options: [
              { text: q('Giun có da trần, còn rắn có vảy', 'Worms have bare skin; snakes have scales'), correct: true, feedback: q('Đúng. Rắn có vảy khô xếp lớp. Giun có da trần, ẩm. Hai con khác nhau ở lớp bao phủ.', 'Yes. A snake has dry scales in rows. A worm has bare damp skin. Their coverings differ.') },
              { text: q('Giun có chân nhỏ, rắn thì không có', 'A worm has tiny legs; a snake has none'), feedback: q('Giun đất không có chân nào cả, rắn cũng vậy.', 'An earthworm has no legs at all, and neither does a snake.') },
              { text: q('Tí đúng: dài, không chân là rắn', 'Ti is right: long and legless is a snake'), feedback: q('Cá trê cũng không có chân mà không phải rắn. Con xem lớp bao phủ nhé.', 'Catfish have no legs either, and they are not snakes. Look at the covering.') }
            ],
            explain: q('Muốn biết hai con vật có giống nhau không, con xem cả lớp bao phủ, không chỉ xem chân.', 'To compare two animals, look at the covering too, not only the legs.') },

          { id: 'p-whatif', type: 'mcq', kind: 'what-if',
            prompt: q('Nếu con rùa không có mai thì sao?', 'What if a turtle had no shell?'),
            options: [
              { text: q('Rùa bò nhanh hơn, an toàn hơn', 'It would crawl faster and be safer'), feedback: q('Bò nhanh hơn một chút cũng không thoát được. Mai mới là chỗ rùa trốn khi gặp nguy.', 'A little faster would not save it. The shell is where a turtle hides from danger.') },
              { text: q('Rùa dễ bị con khác cắn', 'Other animals could bite it easily'), correct: true, feedback: q('Đúng. Mai cứng như cái khiên. Mất mai, thân mềm của rùa dễ bị cắn.', 'Yes. The shell is like a shield. Without it, the turtle’s soft body is easy to bite.') },
              { text: q('Rùa sẽ mọc lông để thay mai', 'It would grow fur instead of a shell'), feedback: q('Con vật không tự mọc lớp bao phủ mới khi cần. Rùa sinh ra đã có mai.', 'Animals do not grow a new covering when they need one. A turtle is born with its shell.') }
            ],
            explain: q('Lớp bao phủ giúp con vật sống sót nhờ giữ ấm và che chở cơ thể.', 'A body covering helps an animal survive: it keeps it warm, shields and protects it.') },

          { id: 'p-legs', type: 'numeric', kind: 'compute',
            figure: { svg: figLegs, alt: q('Hai con gà và một con mèo đứng trên cỏ.', 'Two hens and a cat standing on the grass.') },
            prompt: q('Bà nuôi 2 con gà mái và 1 con mèo mướp ngoài sân. Đếm được tất cả bao nhiêu chân?', 'Grandma keeps 2 hens and 1 cat in the yard. How many legs are there altogether?'),
            answer: 8, unit: q('chân', 'legs'),
            commonErrors: [
              { value: 12, feedback: q('Gà chỉ có 2 chân thôi, không phải 4. Hai cánh của gà không phải là chân.', 'A hen has only 2 legs, not 4. Its two wings are not legs.') },
              { value: 6, feedback: q('Mèo có 4 chân, không phải 2. Đếm lại chân mèo trong hình nhé.', 'A cat has 4 legs, not 2. Count the cat’s legs in the picture again.') },
              { value: 3, feedback: q('3 là số con vật. Câu này hỏi tổng số chân của cả ba con.', '3 is the number of animals. The question asks for all their legs.') }
            ],
            wrongFeedback: q('Mỗi con gà 2 chân, con mèo 4 chân. Cộng lại: 2 + 2 + 4.', 'Each hen has 2 legs, the cat has 4. Add them: 2 + 2 + 4.'),
            explain: q('2 + 2 + 4 = 8 chân.', '2 + 2 + 4 = 8 legs.') },

          { id: 'p-frog', type: 'mcq', kind: 'explain',
            prompt: q('Buổi sáng nắng, đất khô ráo. Thằn lằn nằm phơi nắng, còn ếch trốn vào chỗ ẩm. Vì sao?', 'On a sunny morning the ground is dry. The lizard lies in the sun, but the frog hides in a damp place. Why?'),
            options: [
              { text: q('Ếch có vảy nên nóng hơn thằn lằn', 'Frogs have scales, so they get hotter'), feedback: q('Ếch không có vảy. Thằn lằn mới có vảy khô.', 'Frogs have no scales. The lizard is the one with dry scales.') },
              { text: q('Ếch có da trần, phơi nắng dễ bị khô', 'Frogs have bare skin; sun dries it out'), correct: true, feedback: q('Đúng. Vảy giúp thằn lằn đỡ mất nước. Da ếch không có gì che nên mau khô.', 'Yes. Scales help the lizard keep its water. A frog’s skin has no cover, so it dries fast.') },
              { text: q('Ếch chậm quá, không kịp ra chỗ nắng', 'Frogs are too slow to reach the sun'), feedback: q('Ếch có bốn chân, nhảy rất nhanh và xa.', 'A frog has four legs and jumps fast and far.') }
            ],
            explain: q('Da trần không có gì che. Ếch cần chỗ ẩm để da khỏi khô.', 'Bare skin has nothing over it. A frog needs damp places so its skin does not dry out.') },

          { id: 'p-connect', type: 'mcq', kind: 'connect',
            figure: { svg: "<svg viewBox=\"0 0 400 333\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\"><rect x=\"14\" y=\"14\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#eff6ff\" stroke=\"#2563eb\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"46\" font-size=\"22\">Cây đứng yên</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#2563eb\" font-weight=\"700\" y=\"71\" font-size=\"18\">Plants stay put</text></g><path d=\"M200,95 L200,123 M193,114 L200,123 L207,114\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"129\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#f0fdfa\" stroke=\"#0f766e\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"161\" font-size=\"22\">Lá làm thức ăn</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#0f766e\" font-weight=\"700\" y=\"186\" font-size=\"18\">Leaves make food</text></g><path d=\"M200,210 L200,238 M193,229 L200,238 L207,229\" fill=\"none\" stroke=\"#64748B\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"14\" y=\"244\" width=\"372\" height=\"75\" rx=\"12\" fill=\"#fffbeb\" stroke=\"#d97706\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"276\" font-size=\"22\">Con vật đi lại → ?</text><text class=\"en\" x=\"200\" text-anchor=\"middle\" fill=\"#d97706\" font-weight=\"700\" y=\"301\" font-size=\"18\">Animals move → ?</text></g></svg>", alt: { vi: 'Sơ đồ so sánh cây đứng yên tự làm thức ăn với con vật đi lại kèm dấu hỏi.', en: 'Diagram comparing plants making food with animals moving around, marked with a question mark.' } },
            prompt: q('Ở bài trước, cây đứng yên một chỗ. Con vật thì đi lại. Con vật đi lại để làm gì?', 'In the plant lesson, plants stay in one place. Animals move around. Why do animals move?'),
            options: [
              { text: q('Để đón nắng, tự làm thức ăn', 'To catch sunlight and make food'), feedback: q('Đó là việc của lá cây. Con vật không tự làm thức ăn nhờ nắng.', 'That is what leaves do. Animals cannot make food from sunlight.') },
              { text: q('Để hút nước bằng chân như rễ', 'To take in water through legs, like roots'), feedback: q('Chân không hút nước như rễ cây. Con vật uống nước bằng miệng.', 'Legs do not take in water like roots. Animals drink with their mouths.') },
              { text: q('Để tìm thức ăn, tránh nguy', 'To find food and avoid danger'), correct: true, feedback: q('Đúng. Con vật không tự làm thức ăn, nên phải đi tìm. Đi lại còn giúp con vật chạy trốn.', 'Yes. Animals cannot make their own food, so they go and find it. Moving also lets them escape danger.') }
            ],
            explain: q('Cây tự làm thức ăn nhờ lá. Con vật phải đi tìm thức ăn.', 'Plants make food in their leaves. Animals have to go and find food.') },

          /* Added 12/12/2026 (Tự soạn theo SGK Tự nhiên và Xã hội 3 (Kết nối tri thức), chủ đề Thực vật và động vật; CẦN KIỂM SGK: số bài; words and picture our own). Đổi dữ kiện so với c-fish-move: con cá thành con vịt. */
          { id: 's3-ap-whatif-duck-swim', type: 'mcq', kind: 'what-if',
            figure: { svg: figDuckSwim, alt: q('Con vịt đang bơi trên mặt ao xanh, phần chân dưới mặt nước được làm mờ kèm dấu hỏi.', 'A duck swimming on a pond with its underwater feet blurred and marked with a question mark.') },
            prompt: q('Vịt bơi được trên ao nhờ bộ phận nào?', 'Which body part helps a duck swim on a pond?'),
            options: [
              { text: q('Hai chân có màng', 'Two webbed feet'), correct: true, feedback: q('Đúng! Màng nối giữa các ngón chân giúp vịt quạt nước, đẩy thân tiến lên trên mặt ao.', 'Right! Webbing between the toes helps the duck push water and move across the pond.') },
              { text: q('Đôi cánh quạt nước', 'Two paddling wings'), feedback: q('Khi bơi, vịt xếp cánh gọn trên lưng. Cánh dùng để bay.', 'When swimming, a duck folds its wings on its back. Wings are for flying.') },
              { text: q('Lớp lông vũ nhẹ', 'Light feathers'), feedback: q('Lông vũ giúp vịt giữ ấm và không thấm nước, nhưng không đẩy vịt bơi đi được.', 'Feathers keep the duck warm and dry, but they do not push the duck forward.') }
            ],
            explain: q('Khác với cá bơi bằng vây và đuôi, vịt bơi trên mặt ao nhờ hai chân có màng quạt nước như mái chèo.', 'Unlike fish that swim with fins and a tail, ducks swim on a pond using two webbed feet like paddles.') }
        ]
      },

      /* 6 ---------------------------------------------------------------- */
      apply: {
        intro: q('Cuối tuần, con về quê thăm bà. Nhà bà có gà, có mèo, có ao cá.', 'At the weekend you visit Grandma in the countryside. She has hens, a cat and a fish pond.'),
        questions: [
          { id: 'a-cat-winter', type: 'mcq', kind: 'real-world',
            prompt: q('Trời rét, mèo nằm cuộn tròn trong ổ, lông xù lên. Lông mao giúp mèo thế nào?', 'On a cold day the cat curls up in its bed with its fur fluffed up. How does the fur help?'),
            options: [
              { text: q('Mèo xù lông vì đang giận', 'The cat is fluffed up because it is angry'), feedback: q('Mèo có xù lông khi sợ hay giận. Nhưng nằm cuộn tròn lúc trời rét là để giữ ấm.', 'Cats do fluff up when scared or angry. But curling up on a cold day is to keep warm.') },
              { text: q('Lông giữ hơi ấm cho mèo', 'The fur keeps the cat warm'), correct: true, feedback: q('Đúng. Lông mao dày, xù lên giữ hơi ấm sát người mèo.', 'Yes. Thick fluffed-up fur keeps the warmth close to the cat’s body.') },
              { text: q('Lông giúp mèo che nắng', 'The fur shades the cat from the sun'), feedback: q('Trời đang rét, không phải trời nắng. Ở đây lông giúp mèo giữ ấm.', 'It is a cold day, not a sunny one. Here the fur helps the cat stay warm.') }
            ],
            explain: q('Lông mao, lông vũ giữ ấm cho con vật.', 'Fur and feathers keep animals warm.') },

          { id: 'a-hen', type: 'mcq', kind: 'real-world',
            prompt: q('Vườn rau của bà có hàng rào thấp. Sáng nay, trong vườn có dấu chân gà. Bà nên làm gì?', 'Grandma’s vegetable garden has a low fence. This morning there are hen tracks inside. What should she do?'),
            options: [
              { text: q('Đào rãnh quanh vườn vì gà chỉ biết đi', 'Dig a ditch, because hens can only walk'), feedback: q('Gà có cánh, bay được một đoạn ngắn qua rãnh.', 'Hens have wings and can flutter over a ditch.') },
              { text: q('Để yên vì gà không bay được qua rào', 'Do nothing: hens cannot fly over it'), feedback: q('Rào thấp nên gà vẫn bay được qua. Dấu chân gà cho thấy điều đó.', 'The fence is low, so hens can fly over it. The tracks show it.') },
              { text: q('Làm rào cao hơn vì gà bay thấp, ngắn', 'Make it higher: hens fly low and short'), correct: true, feedback: q('Đúng. Gà nặng, cánh ngắn, khó bay qua rào cao.', 'Yes. Hens are heavy with short wings, so a high fence stops them.') }
            ],
            explain: q('Gà đi lại bằng chân là chính, chỉ bay thấp và ngắn.', 'Hens mostly get around on their legs and only fly low and short.') },

          { id: 'a-legs', type: 'classify', kind: 'real-world',
            prompt: q('Quanh nhà bà, con vật nào có chân, con nào không?', 'Around Grandma’s house, which animals have legs and which do not?'),
            buckets: [{ id: 'legs', label: q('Có chân', 'Has legs') }, { id: 'none', label: q('Không có chân', 'No legs') }],
            items: [
              { text: q('Con gà', 'Hen'), bucket: 'legs', feedback: q('Gà có 2 chân.', 'A hen has 2 legs.') },
              { text: q('Con mèo', 'Cat'), bucket: 'legs', feedback: q('Mèo có 4 chân.', 'A cat has 4 legs.') },
              { text: q('Con ếch', 'Frog'), bucket: 'legs', feedback: q('Ếch có 4 chân, chân sau dài, có màng.', 'A frog has 4 legs; the back ones are long and webbed.') },
              { text: q('Con vịt', 'Duck'), bucket: 'legs', feedback: q('Vịt có 2 chân có màng để bơi.', 'A duck has 2 webbed feet for swimming.') },
              { text: q('Cá trong ao', 'Fish in the pond'), bucket: 'none', feedback: q('Cá không có chân. Cá bơi bằng vây và đuôi.', 'A fish has no legs. It swims with fins and tail.') },
              { text: q('Giun đất', 'Earthworm'), bucket: 'none', feedback: q('Giun đất không có chân, bò bằng cả thân.', 'An earthworm has no legs; it crawls with its body.') },
              { text: q('Con lươn', 'Eel'), bucket: 'none', feedback: q('Lươn không có chân, trườn và bơi bằng cả thân.', 'An eel has no legs; it wriggles and swims with its whole body.') },
              { text: q('Con rắn nước', 'Water snake'), bucket: 'none', feedback: q('Rắn nước không có chân, trườn và bơi bằng cả thân.', 'A water snake has no legs; it slithers and swims with its body.') }
            ],
            explain: q('Không phải con vật nào cũng có chân.', 'Not every animal has legs.') }
        ],
        mission: q('**Thử ở nhà:** con quan sát 3 con vật quanh nhà hoặc trong sách tranh (gà, mèo, cá cảnh...) rồi vẽ lại từng con. Ghi hai điều: lớp bao phủ là gì và con vật đi lại bằng gì.\nChỉ nhìn, không chạm vào chó, mèo lạ. Chạm vào con vật xong nhớ rửa tay bằng xà phòng.',
          '**Try at home:** watch 3 animals near your home or in a picture book (hens, cats, pet fish...). Draw each one. Write two things: its body covering, and how it gets around.\nJust look; do not touch dogs or cats you do not know. After touching an animal, wash your hands with soap.')
      },

      /* 7 ---------------------------------------------------------------- */
      review: {
        cards: [
          { id: 'three-parts', front: q('Cơ thể con vật thường gồm mấy phần? Kể tên.', 'How many parts does an animal’s body usually have? Name them.'),
            back: q('Ba phần: đầu, mình và cơ quan di chuyển (chân, cánh hoặc vây).', 'Three: head, body and the parts for moving (legs, wings or fins).') },
          { id: 'fur-job', front: q('Lông mao giúp mèo, chó thế nào?', 'How does fur help cats and dogs?'),
            back: q('Lông mao giữ ấm cơ thể, nhất là khi trời rét.', 'Fur keeps the body warm, especially on cold days.') },
          { id: 'feather-job', front: q('Con vật nào có lông vũ? Lông vũ giúp gì?', 'Which animals have feathers? What do they do?'),
            back: q('Gà, vịt, chim. Lông vũ giữ ấm và giúp chim bay.', 'Hens, ducks and birds. Feathers keep them warm and help birds fly.') },
          { id: 'snake-scales', front: q('Rắn có lớp bao phủ không? Đó là gì?', 'Does a snake have a body covering? What is it?'),
            back: q('Có. Rắn có vảy khô, nhỏ, xếp lớp như mái ngói.', 'Yes. A snake has small dry scales in rows, like roof tiles.') },
          { id: 'no-legs', front: q('Con vật nào cũng có chân phải không? Cho ví dụ.', 'Does every animal have legs? Give examples.'),
            back: q('Không. Cá bơi bằng vây; rắn, giun đất đi lại bằng cả thân.', 'No. Fish swim with fins; snakes and earthworms move with their whole body.') },
          { id: 'hen-wings', front: q('Con vật có cánh có chắc bay giỏi không? Cho ví dụ.', 'Does having wings mean flying well? Give an example.'),
            back: q('Không. Gà có cánh nhưng thân nặng, cánh ngắn nên chỉ bay thấp.', 'No. A hen has wings, but its heavy body and short wings let it fly only low.') },
          { id: 'dolphin', front: q('Cá heo có phải là cá không?', 'Is a dolphin a fish?'),
            back: q('Không. Cá heo không có vảy, phải ngoi lên mặt nước để thở.', 'No. A dolphin has no scales and must come up to the surface to breathe.') },
          { id: 'frog-skin', front: q('Da ếch có gì đặc biệt?', 'What is special about a frog’s skin?'),
            back: q('Ếch có da trần, không lông, không vảy. Da ếch cần luôn ẩm.', 'A frog has bare skin, with no fur or scales. It must stay damp.') },
          { id: 'survive', front: q('Kể một bộ phận giúp con vật thoát nguy.', 'Name a body part that helps an animal escape danger.'),
            back: q('Rùa rụt đầu vào mai cứng. Nhím xù lông nhọn nên con khác không dám cắn.', 'A turtle’s shell: it pulls its head inside. A porcupine’s quills: others dare not bite.') },
          { id: 'plant-animal', front: q('Cây và con vật khác nhau ở chỗ nào?', 'How are plants and animals different?'),
            back: q('Cây đứng yên, tự làm thức ăn nhờ lá. Con vật đi lại để tìm thức ăn. Xem lại bài bộ phận của cây.', 'Plants stay put and make food in their leaves. Animals move to find food. See the plant parts lesson.') }
        ]
      }
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
/* <hinh-tro-choi> Sinh tự động bởi tools/hinh-tro-choi.js từ đề xuất hình lớp 3, lớp 7 đã soát. Đừng sửa tay. */
(function (root) { root.KL.extendLesson("s3-animal-parts", {
 "figures": {
  "p-error": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fff1f2\"/><rect x=\"16\" y=\"148\" width=\"368\" height=\"56\" rx=\"12\" fill=\"#d97706\" opacity=\"0.28\" stroke=\"#92400e\" stroke-width=\"2\"/><path d=\"M55,165 Q95,125 135,160 Q175,190 215,155 Q245,132 275,155\" fill=\"none\" stroke=\"#f472b6\" stroke-width=\"14\" stroke-linecap=\"round\"/><path d=\"M55,165 Q95,125 135,160 Q175,190 215,155 Q245,132 275,155\" fill=\"none\" stroke=\"#db2777\" stroke-width=\"2.5\" stroke-dasharray=\"6,8\"/><circle cx=\"278\" cy=\"153\" r=\"3\" fill=\"#1e293b\"/><rect x=\"24\" y=\"18\" width=\"286\" height=\"68\" rx=\"12\" fill=\"#fff\" stroke=\"#dc2626\" stroke-width=\"2.2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"167\" y=\"42\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Dài, không chân = rắn?</text><text class=\"en\" x=\"167\" y=\"67\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Long, no legs = snake?</text></g><circle cx=\"352\" cy=\"52\" r=\"24\" fill=\"#ea580c\"/><text x=\"352\" y=\"61\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Con giun đất uốn mình trên luống đất nâu, kèm lời Tí hỏi: dài, không chân là rắn?",
    "en": "An earthworm wriggling on brown soil, with Ti asking: long with no legs, is it a snake?"
   }
  },
  "p-whatif": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#fefce8\"/><g transform=\"translate(95,125)\"><ellipse cx=\"0\" cy=\"0\" rx=\"46\" ry=\"30\" fill=\"#15803d\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><path d=\"M-32,0 Q0,-22 32,0 M-16,-24 L-16,18 M16,-24 L16,18\" fill=\"none\" stroke=\"#86efac\" stroke-width=\"2\"/><circle cx=\"-48\" cy=\"8\" r=\"12\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"-52\" cy=\"6\" r=\"2.2\" fill=\"#1e293b\"/><rect x=\"-32\" y=\"24\" width=\"14\" height=\"16\" rx=\"5\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect x=\"18\" y=\"24\" width=\"14\" height=\"16\" rx=\"5\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2\"/></g><line x1=\"158\" y1=\"125\" x2=\"216\" y2=\"125\" stroke=\"#ea580c\" stroke-width=\"3.5\"/><polygon points=\"224,125 216,128.6 216,121.4\" fill=\"#ea580c\"/><g transform=\"translate(302,125)\"><ellipse cx=\"0\" cy=\"0\" rx=\"46\" ry=\"30\" fill=\"#fff\" stroke=\"#475569\" stroke-width=\"2.5\" stroke-dasharray=\"6,5\"/><circle cx=\"-48\" cy=\"8\" r=\"12\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"-32\" y=\"24\" width=\"14\" height=\"16\" rx=\"5\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/><rect x=\"18\" y=\"24\" width=\"14\" height=\"16\" rx=\"5\" fill=\"#cbd5e1\" stroke=\"#475569\" stroke-width=\"2\"/></g><circle cx=\"302\" cy=\"125\" r=\"20\" fill=\"#ea580c\"/><text x=\"302\" y=\"133\" text-anchor=\"middle\" font-size=\"25\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Con rùa có mai cứng bên trái, mũi tên sang hình bóng con rùa mất mai bên phải.",
    "en": "A turtle with a hard shell on the left, arrow to a turtle silhouette missing its shell with a question mark."
   }
  },
  "p-frog": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#ecfdf5\"/><ellipse cx=\"200\" cy=\"176\" rx=\"165\" ry=\"30\" fill=\"#93c5fd\" stroke=\"#2563eb\" stroke-width=\"2\"/><ellipse cx=\"180\" cy=\"162\" rx=\"88\" ry=\"22\" fill=\"#22c55e\" stroke=\"#15803d\" stroke-width=\"2.5\"/><g transform=\"translate(180,118) scale(1.35)\"><ellipse cx=\"0\" cy=\"8\" rx=\"26\" ry=\"18\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><circle cx=\"-12\" cy=\"-12\" r=\"9\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><circle cx=\"12\" cy=\"-12\" r=\"9\" fill=\"#4ade80\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><circle cx=\"-12\" cy=\"-13\" r=\"4\" fill=\"#fff\"/><circle cx=\"-12\" cy=\"-13\" r=\"2\" fill=\"#1e293b\"/><circle cx=\"12\" cy=\"-13\" r=\"4\" fill=\"#fff\"/><circle cx=\"12\" cy=\"-13\" r=\"2\" fill=\"#1e293b\"/><path d=\"M-12,4 Q0,12 12,4\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><ellipse cx=\"-24\" cy=\"20\" rx=\"10\" ry=\"6\" fill=\"#22c55e\" stroke=\"#1e293b\" stroke-width=\"2\"/><ellipse cx=\"24\" cy=\"20\" rx=\"10\" ry=\"6\" fill=\"#22c55e\" stroke=\"#1e293b\" stroke-width=\"2\"/></g><path d=\"M168,104 Q180,96 196,104\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\"/><line x1=\"284\" y1=\"72\" x2=\"228.9\" y2=\"104\" stroke=\"#ea580c\" stroke-width=\"3\"/><polygon points=\"222,108 227.1,100.9 230.7,107.1\" fill=\"#ea580c\"/><circle cx=\"310\" cy=\"62\" r=\"24\" fill=\"#ea580c\"/><text x=\"310\" y=\"71\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Con ếch xanh da trơn ngồi trên lá sen cạnh ao nước mát.",
    "en": "A smooth green frog sitting on a lotus pad by a cool pond with a question mark pointing to its skin."
   }
  },
  "a-cat-winter": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#eff6ff\"/><rect x=\"24\" y=\"22\" width=\"118\" height=\"96\" rx=\"8\" fill=\"#dbeafe\" stroke=\"#2563eb\" stroke-width=\"2.5\"/><line x1=\"83\" y1=\"22\" x2=\"83\" y2=\"118\" stroke=\"#2563eb\" stroke-width=\"2\"/><line x1=\"24\" y1=\"70\" x2=\"142\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"2\"/><path d=\"M36,48 Q64,38 92,48 M46,92 Q78,82 118,92\" fill=\"none\" stroke=\"#38bdf8\" stroke-width=\"3\" stroke-linecap=\"round\"/><ellipse cx=\"235\" cy=\"164\" rx=\"86\" ry=\"32\" fill=\"#fed7aa\" stroke=\"#ea580c\" stroke-width=\"2.5\"/><g transform=\"translate(235,136) scale(1.25)\"><ellipse cx=\"0\" cy=\"12\" rx=\"34\" ry=\"20\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><circle cx=\"-18\" cy=\"2\" r=\"15\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><polygon points=\"-30,-8 -26,-22 -16,-11\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2\"/><polygon points=\"-8,-11 -4,-22 -16,-10\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M-24,2 Q-20,5 -16,2 M-14,2 Q-10,5 -6,2\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M26,20 Q42,10 34,-4\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><circle cx=\"342\" cy=\"62\" r=\"24\" fill=\"#ea580c\"/><text x=\"342\" y=\"71\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#fff\">?</text></svg>",
   "alt": {
    "vi": "Chú mèo cuộn tròn lông xù trong ổ ấm, ngoài cửa sổ gió lạnh mùa đông kèm dấu chấm hỏi.",
    "en": "A fluffy cat curled in a warm bed while cold winter wind blows outside the window, with a question mark."
   }
  },
  "a-hen": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f0f9ff\"/><path d=\"M0,104 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z\" fill=\"#d6a06b\"/><g fill=\"#fde68a\" stroke=\"#92400e\" stroke-width=\"2.5\" stroke-linejoin=\"round\"><path d=\"M14,112 V76 L22,68 L30,76 V112 Z\"/><path d=\"M46,112 V76 L54,68 L62,76 V112 Z\"/><path d=\"M78,112 V76 L86,68 L94,76 V112 Z\"/><path d=\"M110,112 V76 L118,68 L126,76 V112 Z\"/><path d=\"M142,112 V76 L150,68 L158,76 V112 Z\"/><path d=\"M174,112 V76 L182,68 L190,76 V112 Z\"/><path d=\"M206,112 V76 L214,68 L222,76 V112 Z\"/><path d=\"M238,112 V76 L246,68 L254,76 V112 Z\"/><path d=\"M270,112 V76 L278,68 L286,76 V112 Z\"/><path d=\"M302,112 V76 L310,68 L318,76 V112 Z\"/><path d=\"M334,112 V76 L342,68 L350,76 V112 Z\"/><path d=\"M366,112 V76 L374,68 L382,76 V112 Z\"/><rect x=\"4\" y=\"86\" width=\"392\" height=\"9\" rx=\"3\"/></g><g stroke=\"#15803d\" stroke-width=\"2.5\"><ellipse cx=\"39\" cy=\"140\" rx=\"15\" ry=\"11\" fill=\"#4ade80\"/><ellipse cx=\"65\" cy=\"140\" rx=\"15\" ry=\"11\" fill=\"#4ade80\"/><circle cx=\"52\" cy=\"135\" r=\"13\" fill=\"#86efac\"/></g><g stroke=\"#15803d\" stroke-width=\"2.5\"><ellipse cx=\"115\" cy=\"140\" rx=\"15\" ry=\"11\" fill=\"#4ade80\"/><ellipse cx=\"141\" cy=\"140\" rx=\"15\" ry=\"11\" fill=\"#4ade80\"/><circle cx=\"128\" cy=\"135\" r=\"13\" fill=\"#86efac\"/></g><g stroke=\"#15803d\" stroke-width=\"2.5\"><ellipse cx=\"191\" cy=\"140\" rx=\"15\" ry=\"11\" fill=\"#4ade80\"/><ellipse cx=\"217\" cy=\"140\" rx=\"15\" ry=\"11\" fill=\"#4ade80\"/><circle cx=\"204\" cy=\"135\" r=\"13\" fill=\"#86efac\"/></g><g stroke=\"#15803d\" stroke-width=\"2.5\"><ellipse cx=\"39\" cy=\"196\" rx=\"15\" ry=\"11\" fill=\"#4ade80\"/><ellipse cx=\"65\" cy=\"196\" rx=\"15\" ry=\"11\" fill=\"#4ade80\"/><circle cx=\"52\" cy=\"191\" r=\"13\" fill=\"#86efac\"/></g><g stroke=\"#15803d\" stroke-width=\"2.5\"><ellipse cx=\"335\" cy=\"196\" rx=\"15\" ry=\"11\" fill=\"#4ade80\"/><ellipse cx=\"361\" cy=\"196\" rx=\"15\" ry=\"11\" fill=\"#4ade80\"/><circle cx=\"348\" cy=\"191\" r=\"13\" fill=\"#86efac\"/></g><g class=\"track\" transform=\"translate(350 132) rotate(-125)\"><path d=\"M0,8 V-12 M0,2 L-9,-8 M0,2 L9,-8\" fill=\"none\" stroke=\"#431407\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g class=\"track\" transform=\"translate(316 152) rotate(-115)\"><path d=\"M0,8 V-12 M0,2 L-9,-8 M0,2 L9,-8\" fill=\"none\" stroke=\"#431407\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g class=\"track\" transform=\"translate(278 164) rotate(-105)\"><path d=\"M0,8 V-12 M0,2 L-9,-8 M0,2 L9,-8\" fill=\"none\" stroke=\"#431407\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g class=\"track\" transform=\"translate(238 178) rotate(-95)\"><path d=\"M0,8 V-12 M0,2 L-9,-8 M0,2 L9,-8\" fill=\"none\" stroke=\"#431407\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g class=\"track\" transform=\"translate(196 180) rotate(-90)\"><path d=\"M0,8 V-12 M0,2 L-9,-8 M0,2 L9,-8\" fill=\"none\" stroke=\"#431407\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g class=\"track\" transform=\"translate(152 186) rotate(-95)\"><path d=\"M0,8 V-12 M0,2 L-9,-8 M0,2 L9,-8\" fill=\"none\" stroke=\"#431407\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><g class=\"track\" transform=\"translate(108 180) rotate(-90)\"><path d=\"M0,8 V-12 M0,2 L-9,-8 M0,2 L9,-8\" fill=\"none\" stroke=\"#431407\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g><circle cx=\"352\" cy=\"36\" r=\"24\" fill=\"#ea580c\"/><text x=\"352\" y=\"46\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "Vườn rau có hàng rào thấp. Trên đất giữa các cây rau có một hàng dấu chân gà, kèm dấu hỏi.",
    "en": "A vegetable garden with a low fence. A line of hen tracks runs between the vegetables, with a question mark."
   }
  }
 },
 "prompts": {
  "p-error": "Tí nhìn con giun đất và nói: “Giun dài, không có chân, vậy giun là rắn nhỏ.” Con nghĩ sao?"
 },
 "optionPics": {
  "a-cat-winter": [
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"100\" cy=\"78\" r=\"36\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><polygon points=\"68,52 74,26 92,45\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2\"/><polygon points=\"132,52 126,26 108,45\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2\"/><line x1=\"78\" y1=\"64\" x2=\"94\" y2=\"72\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><line x1=\"122\" y1=\"64\" x2=\"106\" y2=\"72\" stroke=\"#1e293b\" stroke-width=\"3.5\"/><circle cx=\"86\" cy=\"76\" r=\"3\" fill=\"#1e293b\"/><circle cx=\"114\" cy=\"76\" r=\"3\" fill=\"#1e293b\"/><path d=\"M88,94 Q100,84 112,94\" fill=\"none\" stroke=\"#64748b\" stroke-width=\"3\"/><polygon points=\"154,28 144,48 154,48 148,66 168,42 157,42\" fill=\"#dc2626\"/></svg>",
    "alt": {
     "vi": "Mặt mèo nhăn mày đang giận dữ kèm tia sét nhỏ.",
     "en": "An angry cat face with furrowed brows and a small lightning bolt."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><ellipse cx=\"100\" cy=\"80\" rx=\"68\" ry=\"44\" fill=\"#ffffff\" stroke=\"#64748b\" stroke-width=\"3\" stroke-dasharray=\"7,5\"/><g transform=\"translate(100,72) scale(1.05)\"><ellipse cx=\"0\" cy=\"12\" rx=\"34\" ry=\"20\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><circle cx=\"-18\" cy=\"2\" r=\"15\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><polygon points=\"-30,-8 -26,-22 -16,-11\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2\"/><polygon points=\"-8,-11 -4,-22 -16,-10\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M-24,2 Q-20,5 -16,2 M-14,2 Q-10,5 -6,2\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M26,20 Q42,10 34,-4\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/></g></svg>",
    "alt": {
     "vi": "Chú mèo nằm cuộn tròn, quanh mình có một vòng nét đứt.",
     "en": "A curled cat with a dashed ring around its body."
    }
   },
   {
    "svg": "<svg viewBox=\"0 0 200 140\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"200\" height=\"140\" rx=\"16\" fill=\"#f8fafc\"/><circle cx=\"160\" cy=\"32\" r=\"14\" fill=\"#facc15\" stroke=\"#64748b\" stroke-width=\"2\"/><line x1=\"178.0\" y1=\"32.0\" x2=\"185.0\" y2=\"32.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"172.7\" y1=\"44.7\" x2=\"177.7\" y2=\"49.7\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"50.0\" x2=\"160.0\" y2=\"57.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"147.3\" y1=\"44.7\" x2=\"142.3\" y2=\"49.7\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"142.0\" y1=\"32.0\" x2=\"135.0\" y2=\"32.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"147.3\" y1=\"19.3\" x2=\"142.3\" y2=\"14.3\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"160.0\" y1=\"14.0\" x2=\"160.0\" y2=\"7.0\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><line x1=\"172.7\" y1=\"19.3\" x2=\"177.7\" y2=\"14.3\" stroke=\"#64748b\" stroke-width=\"2.5\" stroke-linecap=\"round\"/><g transform=\"translate(92,82) scale(0.95)\"><ellipse cx=\"6\" cy=\"14\" rx=\"26\" ry=\"16\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><circle cx=\"-22\" cy=\"-2\" r=\"15\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><polygon points=\"-34,-12 -30,-25 -20,-15\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2\"/><polygon points=\"-14,-15 -10,-25 -22,-13\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"-27\" cy=\"-4\" r=\"2.2\" fill=\"#1e293b\"/><circle cx=\"-17\" cy=\"-4\" r=\"2.2\" fill=\"#1e293b\"/><path d=\"M-25,3 Q-22,6 -19,3\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"1.8\"/><g class=\"legs\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linecap=\"round\"><path class=\"leg\" d=\"M-12,26 V38\"/><path class=\"leg\" d=\"M-3,26 V38\"/><path class=\"leg\" d=\"M13,26 V38\"/><path class=\"leg\" d=\"M22,26 V38\"/></g><path d=\"M30,8 Q44,-6 36,-18\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"3.5\" stroke-linecap=\"round\"/></g></svg>",
    "alt": {
     "vi": "Chú mèo đứng bằng bốn chân dưới nắng gắt.",
     "en": "A cat standing on four legs under bright hot sun."
    }
   }
  ]
 },
 "cards": {
  "three-parts": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(200,116)\"><rect class=\"leg\" x=\"-38\" y=\"12\" width=\"12\" height=\"38\" rx=\"5\" fill=\"#b45309\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect class=\"leg\" x=\"11\" y=\"14\" width=\"12\" height=\"36\" rx=\"5\" fill=\"#b45309\" stroke=\"#1e293b\" stroke-width=\"2\"/><ellipse cx=\"8\" cy=\"6\" rx=\"46\" ry=\"24\" fill=\"#d97706\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><circle cx=\"-46\" cy=\"-14\" r=\"22\" fill=\"#d97706\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><ellipse cx=\"-62\" cy=\"-6\" rx=\"8\" ry=\"14\" fill=\"#92400e\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"-50\" cy=\"-18\" r=\"3\" fill=\"#1e293b\"/><rect class=\"leg\" x=\"-24\" y=\"24\" width=\"12\" height=\"28\" rx=\"5\" fill=\"#d97706\" stroke=\"#1e293b\" stroke-width=\"2\"/><rect class=\"leg\" x=\"26\" y=\"24\" width=\"12\" height=\"28\" rx=\"5\" fill=\"#d97706\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M52,0 Q70,-16 62,-26\" fill=\"none\" stroke=\"#92400e\" stroke-width=\"6\" stroke-linecap=\"round\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"76\" y=\"35\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Đầu</text><text class=\"en\" x=\"76\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Head</text></g><line x1=\"104\" y1=\"52\" x2=\"130.2\" y2=\"76.5\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><polygon points=\"136,82 127.7,79.2 132.6,73.9\" fill=\"#2563eb\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"258\" y=\"35\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Mình</text><text class=\"en\" x=\"258\" y=\"60\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Body</text></g><line x1=\"252\" y1=\"66\" x2=\"229.7\" y2=\"86.9\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><polygon points=\"226,94 226.5,85.2 232.9,88.6\" fill=\"#15803d\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"300\" y=\"181\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Chân</text><text class=\"en\" x=\"300\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Legs</text></g><line x1=\"262\" y1=\"184\" x2=\"247.4\" y2=\"167.9\" stroke=\"#94a3b8\" stroke-width=\"2.5\"/><polygon points=\"242,162 250,165.5 244.7,170.3\" fill=\"#ea580c\"/></svg>",
   "alt": {
    "vi": "Chú chó bốn chân có ba nhãn mũi tên chỉ Đầu, Mình và Chân.",
    "en": "A four-legged dog with three arrow labels pointing to Head, Body and Legs."
   }
  },
  "fur-job": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M24,44 Q64,34 104,44 M296,44 Q336,34 376,44\" fill=\"none\" stroke=\"#60a5fa\" stroke-width=\"3\" stroke-linecap=\"round\"/><ellipse cx=\"200\" cy=\"96\" rx=\"76\" ry=\"50\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"3\" stroke-dasharray=\"7,5\"/><g transform=\"translate(200,86) scale(1.15)\"><ellipse cx=\"0\" cy=\"12\" rx=\"34\" ry=\"20\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><circle cx=\"-18\" cy=\"2\" r=\"15\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2.2\"/><polygon points=\"-30,-8 -26,-22 -16,-11\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2\"/><polygon points=\"-8,-11 -4,-22 -16,-10\" fill=\"#fbbf24\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M-24,2 Q-20,5 -16,2 M-14,2 Q-10,5 -6,2\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2\"/><path d=\"M26,20 Q42,10 34,-4\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lông mao giữ ấm</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Fur keeps warm</text></g></svg>",
   "alt": {
    "vi": "Chú mèo cuộn tròn giữa gió lạnh, quanh mình có vòng nét đứt, ghi Lông mao giữ ấm.",
    "en": "A curled cat in cold wind with a dashed ring around its body, labelled Fur keeps warm."
   }
  },
  "feather-job": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><rect x=\"16\" y=\"16\" width=\"368\" height=\"132\" rx=\"14\" fill=\"#ffffff\"/><g transform=\"translate(200,82)\"><path d=\"M-90,-18 Q-40,-42 0,-6 Q40,-42 90,-18 Q45,8 0,14 Q-45,8 -90,-18 Z\" fill=\"#38bdf8\" stroke=\"#1e293b\" stroke-width=\"2.5\"/><ellipse cx=\"0\" cy=\"4\" rx=\"22\" ry=\"14\" fill=\"#0284c7\" stroke=\"#1e293b\" stroke-width=\"2\"/><circle cx=\"24\" cy=\"-2\" r=\"10\" fill=\"#0284c7\" stroke=\"#1e293b\" stroke-width=\"2\"/><polygon points=\"34,-2 45,2 34,6\" fill=\"#facc15\"/><circle cx=\"27\" cy=\"-4\" r=\"2\" fill=\"#fff\"/></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Lông vũ: giữ ấm, giúp bay</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Feathers: warmth &amp; flight</text></g></svg>",
   "alt": {
    "vi": "Chú chim sải đôi cánh phủ lông vũ, ghi Lông vũ: giữ ấm, giúp bay.",
    "en": "A bird spreading its feathered wings, labelled Feathers: warmth & flight."
   }
  },
  "snake-scales": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><path d=\"M120,136 C162,76 212,158 264,98 C294,64 316,96 336,96\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"26\" stroke-linecap=\"round\"/><path d=\"M138,118 Q146,108 154,118 M152,110 Q160,100 168,110 M168,114 Q176,104 184,114 M186,124 Q194,114 202,124 M206,130 Q214,120 222,130 M228,124 Q236,114 244,124 M248,110 Q256,100 264,110 M268,94 Q276,84 284,94 M288,88 Q296,78 304,88\" fill=\"none\" stroke=\"#14532d\" stroke-width=\"2.2\"/><ellipse cx=\"342\" cy=\"96\" rx=\"20\" ry=\"13\" fill=\"#15803d\"/><circle cx=\"348\" cy=\"91\" r=\"3\" fill=\"#fef08a\"/><circle cx=\"348\" cy=\"91\" r=\"1.5\" fill=\"#1e293b\"/><path d=\"M362,96 L378,96 M378,96 L386,90 M378,96 L386,102\" stroke=\"#dc2626\" stroke-width=\"2.2\" fill=\"none\"/><line x1=\"162\" y1=\"106\" x2=\"98\" y2=\"74\" stroke=\"#475569\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/><circle cx=\"66\" cy=\"64\" r=\"36\" fill=\"#dcfce7\" stroke=\"#15803d\" stroke-width=\"2.5\"/><path d=\"M38,52 Q48,66 58,52 Q68,66 78,52 Q88,66 96,52 M36,68 Q46,82 56,68 Q66,82 76,68 Q86,82 96,68 M44,82 Q54,94 64,82 Q74,94 84,82\" fill=\"#4ade80\" stroke=\"#14532d\" stroke-width=\"2\"/><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Rắn: da khô có vảy xếp lớp</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Snake: dry overlapping scales</text></g></svg>",
   "alt": {
    "vi": "Con rắn kèm vòng tròn phóng to lớp vảy, ghi Rắn: da khô có vảy xếp lớp.",
    "en": "A snake with a zoomed circle showing its scales, labelled Snake: dry overlapping scales."
   }
  },
  "frog-skin": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#f8fafc\"/><g transform=\"translate(0 -16)\"><g class=\"leg\" stroke=\"#15803d\" stroke-width=\"2.5\" fill=\"#22c55e\"><ellipse cx=\"140\" cy=\"150\" rx=\"20\" ry=\"6\"/><ellipse cx=\"148\" cy=\"132\" rx=\"22\" ry=\"15\"/></g><g class=\"leg\" stroke=\"#15803d\" stroke-width=\"2.5\" fill=\"#22c55e\"><ellipse cx=\"260\" cy=\"150\" rx=\"20\" ry=\"6\"/><ellipse cx=\"252\" cy=\"132\" rx=\"22\" ry=\"15\"/></g><ellipse cx=\"200\" cy=\"118\" rx=\"52\" ry=\"34\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2.5\"/><circle cx=\"172\" cy=\"82\" r=\"12\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"172\" cy=\"82\" r=\"5\" fill=\"#1e293b\"/><circle cx=\"228\" cy=\"82\" r=\"12\" fill=\"#4ade80\" stroke=\"#15803d\" stroke-width=\"2\"/><circle cx=\"228\" cy=\"82\" r=\"5\" fill=\"#1e293b\"/><path d=\"M188,108 Q193,118 188,122 Q183,118 188,108 Z\" fill=\"#38bdf8\"/><path d=\"M214,114 Q219,124 214,128 Q209,124 214,114 Z\" fill=\"#38bdf8\"/><path d=\"M200,124 Q205,134 200,138 Q195,134 200,124 Z\" fill=\"#38bdf8\"/><g class=\"leg\" stroke=\"#15803d\" stroke-width=\"2.5\" fill=\"#4ade80\"><path d=\"M174,130 L170,150 L182,150 L186,132 Z\" stroke-linejoin=\"round\"/><ellipse cx=\"175\" cy=\"153\" rx=\"11\" ry=\"4.5\"/></g><g class=\"leg\" stroke=\"#15803d\" stroke-width=\"2.5\" fill=\"#4ade80\"><path d=\"M226,130 L230,150 L218,150 L214,132 Z\" stroke-linejoin=\"round\"/><ellipse cx=\"225\" cy=\"153\" rx=\"11\" ry=\"4.5\"/></g></g><g class=\"bi-svg\"><text class=\"vi\" x=\"200\" y=\"181\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"700\" fill=\"#1e293b\">Ếch: da trần ẩm ướt</text><text class=\"en\" x=\"200\" y=\"206\" text-anchor=\"middle\" font-size=\"18\" fill=\"#1e293b\">Frog: moist bare skin</text></g></svg>",
   "alt": {
    "vi": "Con ếch xanh bốn chân, trên mình có giọt nước, ghi Ếch: da trần ẩm ướt.",
    "en": "A green four-legged frog with water drops on its body, labelled Frog: moist bare skin."
   }
  }
 },
 "open": {
  "id": "a-own",
  "type": "open",
  "kind": "connect",
  "prompt": {
   "vi": "Con tưởng tượng một con vật sống ở nơi rất lạnh và phải bơi để tìm thức ăn. Con cho nó lớp bao phủ và bộ phận di chuyển nào? Vì sao?",
   "en": "Imagine an animal that lives in a very cold place and must swim to find food. Which covering and which moving parts would you give it? Why?"
  },
  "points": [
   {
    "vi": "Lớp bao phủ giữ ấm, như lông mao hoặc lông vũ dày.",
    "en": "A covering that keeps it warm, such as thick fur or feathers."
   },
   {
    "vi": "Bộ phận giúp bơi, như vây hoặc chân có màng.",
    "en": "Parts for swimming, such as fins or webbed feet."
   }
  ],
  "model": {
   "vi": "Con cho nó bộ lông dày để giữ ấm và bốn chân có màng để quạt nước khi bơi.",
   "en": "I give it thick fur to keep warm and four webbed feet to push the water."
  },
  "explain": {
   "vi": "Lớp bao phủ và bộ phận di chuyển phù hợp giúp con vật sống được ở nơi của nó.",
   "en": "The right covering and moving parts help an animal live in its place."
  },
  "figure": {
   "svg": "<svg viewBox=\"0 0 400 220\" xmlns=\"http://www.w3.org/2000/svg\"><rect width=\"400\" height=\"220\" rx=\"16\" fill=\"#e0f2fe\"/><path d=\"M0,130 L46,72 L78,104 L120,56 L176,130 Z\" fill=\"#ffffff\" stroke=\"#93c5fd\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M0,128 H400 V204 Q400,220 384,220 H16 Q0,220 0,204 Z\" fill=\"#38bdf8\"/><path d=\"M0,128 q25,-8 50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0 t50,0\" fill=\"none\" stroke=\"#0284c7\" stroke-width=\"3\"/><path d=\"M206,150 L222,112 L352,106 L376,150 Z\" fill=\"#ffffff\" stroke=\"#93c5fd\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M206,150 L376,150 L350,184 L240,180 Z\" fill=\"#bae6fd\" stroke=\"#93c5fd\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M40,176 q14,-7 28,0 t28,0 M116,200 q14,-7 28,0 t28,0\" fill=\"none\" stroke=\"#e0f2fe\" stroke-width=\"3\" stroke-linecap=\"round\"/><g stroke=\"#60a5fa\" stroke-width=\"2.5\" stroke-linecap=\"round\"><path d=\"M26,30 H42 M30,23 L38,37 M38,23 L30,37\"/><path d=\"M142,26 H158 M146,19 L154,33 M154,19 L146,33\"/><path d=\"M208,60 H224 M212,53 L220,67 M220,53 L212,67\"/><path d=\"M354,34 H370 M358,27 L366,41 M366,27 L358,41\"/><path d=\"M364,84 H380 M368,77 L376,91 M376,77 L368,91\"/></g><circle cx=\"287\" cy=\"70\" r=\"24\" fill=\"#ea580c\"/><text x=\"287\" y=\"80\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"700\" fill=\"#ffffff\">?</text></svg>",
   "alt": {
    "vi": "Núi băng, tảng băng trôi trên mặt nước lạnh, tuyết rơi và một dấu hỏi trên tảng băng.",
    "en": "An icy mountain, an ice floe on cold water, falling snow and a question mark above the floe."
   }
  }
 }
}); })(typeof window !== 'undefined' ? window : globalThis);
/* </hinh-tro-choi> */
/* <anh-ai> Sinh tự động bởi tools/anh-ai.js từ ảnh Z-Image đã soát. Đừng sửa tay. */
(function (root) { root.KL.photoLesson("s3-animal-parts", [
 {
  "q": "c-fish-move",
  "img": "fish-swimming",
  "h": 225,
  "alt": {
   "vi": "Một con cá rô đang bơi trong làn nước ao trong xanh có rong xanh bên dưới.",
   "en": "A climbing perch fish swimming through clear pond water above green water plants."
  }
 },
 {
  "q": "p-error",
  "img": "earthworm-on-soil",
  "h": 225,
  "alt": {
   "vi": "Một con giun đất màu nâu hồng đang bò trên nền đất vườn ẩm màu nâu sẫm.",
   "en": "A pinkish-brown earthworm moving across damp dark brown garden soil."
  }
 },
 {
  "q": "p-whatif",
  "img": "turtle-on-grass",
  "h": 225,
  "alt": {
   "vi": "Một con rùa nhỏ có mai cứng đang bò chậm rãi trên bãi cỏ xanh cạnh ao.",
   "en": "A small brown turtle with a hard shell walking across green grass near a pond."
  }
 },
 {
  "q": "p-frog",
  "img": "frog-by-pond",
  "h": 225,
  "alt": {
   "vi": "Một con ếch xanh da bóng ướt ngồi trên lá sen rộng bên bờ ao làng.",
   "en": "A glossy green frog resting on a large lotus leaf at the edge of a pond."
  }
 },
 {
  "q": "a-cat-winter",
  "img": "cat-curled-basket",
  "h": 225,
  "alt": {
   "vi": "Một con mèo vàng trắng lông xù nằm cuộn tròn trong chiếc ổ đan bằng tre vào buổi sáng lạnh.",
   "en": "A fluffy yellow-and-white cat curled up tightly inside a woven bamboo basket on a chilly morning."
  }
 },
 {
  "at": "steps.why.blocks.9.items.0",
  "img": "porcupine-quills",
  "h": 225,
  "alt": {
   "vi": "Một con nhím nâu đang dựng những chiếc lông dài nhọn sọc đen trắng trên lưng.",
   "en": "A brown porcupine raising its long sharp black-and-white quills on its back."
  }
 }
]); })(typeof window !== 'undefined' ? window : globalThis);
/* </anh-ai> */

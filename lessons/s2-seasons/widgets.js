/* [Claude] s2-seasons widgets (grade 2, Tự nhiên và Xã hội). Idea from the Gemini draft (tnxh-lop1-2/gemini-3-bai.md).
 * "wardrobe": pick a region (Miền Bắc / Miền Nam), then a season of that region (Xuân, Hạ, Thu, Đông / Mùa mưa, Mùa khô).
 * The scene (sky, tree, weather) changes with the season. The child taps one of three clothes (warm coat, cool T-shirt,
 * raincoat) to dress the child figure: a right choice gets spoken praise, a wrong one a gentle spoken hint.
 * Facts used: the North has four seasons, the South two (rainy, dry). Winter in the North is cold and windy; the scene
 * never shows snow (it almost never snows there). No months are named anywhere.
 * Pure model: KL.widgets['s2-seasons/wardrobe'].model (tests/s2-seasons.test.js).
 * Drawing kit (strings, no DOM): KL.widgets['s2-seasons/wardrobe'].art, reused by lesson.js so the pictures match.
 * All text and drawings are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* ---------------- pure model ---------------- */
  var SEASONS = { north: ['spring', 'summer', 'autumn', 'winter'], south: ['rainy', 'dry'] };
  var WEATHER = {
    north: { spring: 'mild', summer: 'hot', autumn: 'cool', winter: 'cold' },
    south: { rainy: 'rain', dry: 'sunny' }
  };
  /** What fits each kind of weather. Spring (getting warmer, early spring can still be chilly) and autumn (cool, chilly
   *  mornings) accept BOTH the T-shirt and the warm coat: either is sensible. Only the raincoat is wrong there, because the
   *  scene shows no rain. Hot summer and the sunny dry season: T-shirt only. Cold winter: coat only. Rain: raincoat only. */
  var FITS = { mild: ['tshirt', 'coat'], hot: ['tshirt'], cool: ['tshirt', 'coat'], cold: ['coat'], rain: ['raincoat'], sunny: ['tshirt'] };
  var CLOTHES = ['coat', 'tshirt', 'raincoat'];
  /** Step-2 tasks: [region, season, the clothes that tick it]. */
  var TASKS = { winter: ['north', 'winter', 'coat'], rainy: ['south', 'rainy', 'raincoat'], summer: ['north', 'summer', 'tshirt'] };

  var LABEL = {
    north: { vi: 'Miền Bắc', en: 'The North' }, south: { vi: 'Miền Nam', en: 'The South' },
    spring: { vi: 'Xuân', en: 'Spring' }, summer: { vi: 'Hạ', en: 'Summer' }, autumn: { vi: 'Thu', en: 'Autumn' }, winter: { vi: 'Đông', en: 'Winter' },
    rainy: { vi: 'Mùa mưa', en: 'Rainy season' }, dry: { vi: 'Mùa khô', en: 'Dry season' },
    coat: { vi: 'Áo khoác ấm', en: 'Warm coat' }, tshirt: { vi: 'Áo thun mát', en: 'Cool T-shirt' }, raincoat: { vi: 'Áo mưa', en: 'Raincoat' }
  };
  /** Spoken when a season is picked: what the weather is like. */
  var WEATHER_SAY = {
    mild: { vi: 'Mùa xuân: trời ấm dần, cây ra lộc, hoa nở. Con chọn áo nào?', en: 'Spring: it gets warmer, buds and flowers come out. Which clothes?' },
    hot: { vi: 'Mùa hạ: trời nắng, nóng. Con chọn áo nào?', en: 'Summer: sunny and hot. Which clothes?' },
    cool: { vi: 'Mùa thu: trời mát, lá vàng rơi. Con chọn áo nào?', en: 'Autumn: cool, yellow leaves fall. Which clothes?' },
    cold: { vi: 'Mùa đông: trời lạnh, gió rét. Con chọn áo nào?', en: 'Winter: cold and windy. Which clothes?' },
    rain: { vi: 'Mùa mưa: trời mưa nhiều. Con chọn áo nào?', en: 'Rainy season: lots of rain. Which clothes?' },
    sunny: { vi: 'Mùa khô: ít mưa, nắng nhiều. Con chọn áo nào?', en: 'Dry season: little rain, lots of sun. Which clothes?' }
  };
  /** Praise for a right choice, by weather (and clothes where two fit). */
  var PRAISE = {
    'mild-tshirt': { vi: 'Đúng rồi! Trời xuân ấm dần, áo thun là vừa.', en: 'Right! Spring is getting warmer: a T-shirt is fine.' },
    'mild-coat': { vi: 'Được đấy! Đầu xuân còn se lạnh, mặc áo khoác cho ấm.', en: 'Good! Early spring can still be chilly: a coat keeps you warm.' },
    'hot-tshirt': { vi: 'Giỏi quá! Trời nắng nóng, áo thun mát thật dễ chịu.', en: 'Well done! It is hot: a cool T-shirt feels nice.' },
    'cool-tshirt': { vi: 'Đúng rồi! Trời thu mát, áo thun là vừa.', en: 'Right! Autumn is cool: a T-shirt is fine.' },
    'cool-coat': { vi: 'Được đấy! Sáng thu se lạnh, mặc áo khoác cho ấm.', en: 'Good! Autumn mornings are chilly: a coat keeps you warm.' },
    'cold-coat': { vi: 'Giỏi quá! Trời lạnh, áo khoác ấm giữ ấm cho bạn.', en: 'Well done! It is cold: the warm coat keeps the child warm.' },
    'rain-raincoat': { vi: 'Giỏi quá! Có áo mưa, bạn nhỏ không bị ướt.', en: 'Well done! With a raincoat the child stays dry.' },
    'sunny-tshirt': { vi: 'Đúng rồi! Mùa khô nắng nóng, áo thun mát là vừa.', en: 'Right! The dry season is sunny and hot: a cool T-shirt fits.' }
  };
  /** Gentle hint for a wrong choice, by weather (and the wrong clothes where it helps). */
  var HINT = {
    'mild-raincoat': { vi: 'Hôm nay trời không mưa. Con thử chọn áo khác nhé.', en: 'It is not raining today. Try other clothes.' },
    'cool-raincoat': { vi: 'Hôm nay trời không mưa. Con thử chọn áo khác nhé.', en: 'It is not raining today. Try other clothes.' },
    'hot-coat': { vi: 'Trời nóng lắm, mặc áo khoác sẽ bí. Con chọn áo mát hơn nhé.', en: 'It is very hot: a coat is too warm. Pick something cooler.' },
    'hot-raincoat': { vi: 'Trời nắng, không mưa. Con chọn áo mát hơn nhé.', en: 'It is sunny, not raining. Pick something cooler.' },
    'cold-tshirt': { vi: 'Trời lạnh lắm, áo thun mỏng quá. Con chọn áo ấm hơn nhé.', en: 'It is very cold: a T-shirt is too thin. Pick something warmer.' },
    'cold-raincoat': { vi: 'Trời lạnh nhưng không mưa. Con chọn áo ấm hơn nhé.', en: 'It is cold but not raining. Pick something warmer.' },
    'rain-coat': { vi: 'Trời mưa to, áo khoác sẽ ướt hết. Con chọn áo che mưa nhé.', en: 'Heavy rain would soak the coat. Pick something for rain.' },
    'rain-tshirt': { vi: 'Trời mưa to, áo thun sẽ ướt hết. Con chọn áo che mưa nhé.', en: 'Heavy rain would soak the T-shirt. Pick something for rain.' },
    'sunny-coat': { vi: 'Mùa khô nắng nóng, áo khoác sẽ bí. Con chọn áo mát hơn nhé.', en: 'The dry season is hot: a coat is too warm. Pick something cooler.' },
    'sunny-raincoat': { vi: 'Mùa khô ít mưa. Con chọn áo mát hơn nhé.', en: 'The dry season has little rain. Pick something cooler.' }
  };

  var model = {
    REGIONS: ['north', 'south'], CLOTHES: CLOTHES, TASKS: TASKS, LABEL: LABEL,
    /** Seasons of a region, in order: north 4, south 2. */
    seasonsOf: function (region) { return (SEASONS[region] || []).slice(); },
    /** Weather key of a season: 'mild' | 'hot' | 'cool' | 'cold' | 'rain' | 'sunny' (null if the region has no such season). */
    weatherOf: function (region, season) { return (WEATHER[region] && WEATHER[region][season]) || null; },
    /** Clothes that fit a season (one or two of 'coat', 'tshirt', 'raincoat'). */
    fitting: function (region, season) { var w = model.weatherOf(region, season); return w ? FITS[w].slice() : []; },
    /** Does this clothes fit this season? */
    fits: function (region, season, clothes) { return model.fitting(region, season).indexOf(clothes) >= 0; },
    /** Step-2 task ticked by this choice, or null. */
    taskFor: function (region, season, clothes) {
      for (var k in TASKS) if (TASKS[k][0] === region && TASKS[k][1] === season && TASKS[k][2] === clothes) return k;
      return null;
    },
    /** Spoken message after tapping clothes: praise or a gentle hint. */
    message: function (region, season, clothes) {
      var w = model.weatherOf(region, season);
      return model.fits(region, season, clothes) ? PRAISE[w + '-' + clothes] : HINT[w + '-' + clothes];
    },
    weatherSay: function (region, season) { return WEATHER_SAY[model.weatherOf(region, season)]; }
  };

  /* ---------------- drawing kit (strings) ---------------- */
  var SKIN = '#fcd9b6', LINE = '#9a3412', INK = '#1e293b';
  function g(x, y, s, inner) { return '<g transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>'; }
  function sun(x, y, r, color) {
    var s = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      s += '<line x1="' + (x + Math.cos(a) * (r + 6)).toFixed(1) + '" y1="' + (y + Math.sin(a) * (r + 6)).toFixed(1) + '" x2="' + (x + Math.cos(a) * (r + 16)).toFixed(1) + '" y2="' + (y + Math.sin(a) * (r + 16)).toFixed(1) + '" stroke="' + (color || '#f59e0b') + '" stroke-width="4" stroke-linecap="round"/>';
    }
    return s + '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#fbbf24" stroke="' + (color || '#f59e0b') + '" stroke-width="3"/>';
  }
  function cloud(x, y, s, fill) {
    return g(x, y, s, '<path d="M-40,14 Q-52,14 -50,0 Q-48,-14 -32,-12 Q-28,-32 -6,-30 Q12,-42 28,-24 Q48,-26 48,-6 Q58,4 48,14 Z" fill="' + (fill || '#e2e8f0') + '" stroke="#64748b" stroke-width="3" stroke-linejoin="round"/>');
  }
  function drops(x, y, s, n) {
    var out = '';
    for (var i = 0; i < (n || 4); i++) out += '<line x1="' + (-30 + i * 20) + '" y1="' + (24 + (i % 2) * 8) + '" x2="' + (-36 + i * 20) + '" y2="' + (40 + (i % 2) * 8) + '" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>';
    return g(x, y, s, out);
  }
  function rainCloud(x, y, s) { return cloud(x, y, s, '#cbd5e1') + drops(x, y, s); }
  function wind(x, y, s) {
    return g(x, y, s, '<path d="M-30,-14 H14 Q28,-14 26,-26 Q22,-36 12,-30 M-30,0 H28 M-30,14 H10 Q24,14 22,26 Q18,36 8,30" stroke="#64748b" stroke-width="4" fill="none" stroke-linecap="round"/>');
  }
  function blossom(x, y, s) {
    var p = '';
    for (var k = 0; k < 5; k++) { var a = -Math.PI / 2 + k * 2 * Math.PI / 5; p += '<circle cx="' + (Math.cos(a) * 12).toFixed(1) + '" cy="' + (Math.sin(a) * 12).toFixed(1) + '" r="10" fill="#f9a8d4" stroke="#db2777" stroke-width="2"/>'; }
    return g(x, y, s, p + '<circle r="7" fill="#fde047" stroke="#db2777" stroke-width="2"/>');
  }
  function leaf(x, y, s, fill) {
    return g(x, y, s, '<path d="M0,-26 Q22,-8 0,24 Q-22,-8 0,-26 Z" fill="' + (fill || '#f59e0b') + '" stroke="#92400e" stroke-width="3"/><path d="M0,-18 V30" stroke="#92400e" stroke-width="3"/>');
  }
  function hat(x, y, s) {
    return g(x, y, s, '<path d="M-26,10 Q-26,-24 0,-24 Q26,-24 26,10 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/><rect x="-30" y="6" width="60" height="14" rx="6" fill="#93c5fd" stroke="#1e3a8a" stroke-width="3"/><circle cy="-28" r="8" fill="#fff" stroke="#1e3a8a" stroke-width="3"/>');
  }
  function storm(x, y, s) {
    return g(x, y, s, '<path d="M0,0 m-4,0 a4,4 0 1,1 8,0 a10,10 0 1,1 -20,0 a16,16 0 1,1 32,0 a22,22 0 1,1 -44,0" fill="none" stroke="#475569" stroke-width="4" stroke-linecap="round"/>');
  }
  function snowflake(x, y, s) {
    var out = '';
    for (var i = 0; i < 3; i++) out += '<line x1="0" y1="-20" x2="0" y2="20" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" transform="rotate(' + (i * 60) + ')"/>';
    return g(x, y, s, out + '<circle r="4" fill="#38bdf8"/>');
  }
  /** Small season badge: spring blossom, summer sun, autumn leaf, winter wool hat (never a snowflake), rainy cloud, dry sun. */
  function seasonIcon(season, x, y, s) {
    s = s || 1;
    if (season === 'spring') return blossom(x, y, s);
    if (season === 'summer') return g(x, y, s, sun(0, 0, 14));
    if (season === 'autumn') return leaf(x, y, s);
    if (season === 'winter') return hat(x, y, s * 0.9);
    if (season === 'rainy') return rainCloud(x, y - 8 * s, s * 0.6);
    if (season === 'dry') return g(x, y, s, sun(0, 0, 14, '#ea580c'));
    return '';
  }

  /* garments as icons, centred on (x, y) */
  var GARMENT = {
    coat: '<path d="M-14,-34 L14,-34 L36,-22 L44,20 L32,22 L28,-6 L28,36 L-28,36 L-28,-6 L-32,22 L-44,20 L-36,-22 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/><path d="M0,-30 V36" stroke="#7f1d1d" stroke-width="3"/><circle cx="6" cy="-10" r="3" fill="#fde68a"/><circle cx="6" cy="6" r="3" fill="#fde68a"/><circle cx="6" cy="22" r="3" fill="#fde68a"/><path d="M-16,-34 Q0,-24 16,-34 L16,-28 Q0,-18 -16,-28 Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>',
    tshirt: '<path d="M-14,-30 Q0,-20 14,-30 L40,-18 L32,0 L22,-6 L22,32 L-22,32 L-22,-6 L-32,0 L-40,-18 Z" fill="#fb923c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>',
    raincoat: '<path d="M-16,-30 Q-18,-50 0,-52 Q18,-50 16,-30 L38,30 L-38,30 Z" fill="#22c55e" stroke="#166534" stroke-width="3" stroke-linejoin="round"/><path d="M-10,-34 Q0,-44 10,-34" stroke="#166534" stroke-width="3" fill="#bbf7d0"/><path d="M0,-28 V30" stroke="#166534" stroke-width="3"/><circle cx="-6" cy="-6" r="3" fill="#fff"/><circle cx="-6" cy="12" r="3" fill="#fff"/>'
  };
  function garment(kind, x, y, s) { return g(x, y, s, GARMENT[kind] || ''); }

  /** A child standing with feet at (x, y). clothes: 'coat' | 'tshirt' | 'raincoat' | 'none'.
   *  mood: 'happy' (smile) | 'ok' (flat mouth) | 'cold' (shiver lines) | 'hot' (sweat drops) | 'wet' (drops on head). */
  function child(x, y, s, clothes, mood) {
    var o = '';
    var legs = function (fill) { return '<rect x="-15" y="-42" width="12" height="40" rx="5" fill="' + fill + '"/><rect x="3" y="-42" width="12" height="40" rx="5" fill="' + fill + '"/>'; };
    var shoes = function (fill) { return '<ellipse cx="-10" cy="0" rx="11" ry="6" fill="' + fill + '"/><ellipse cx="10" cy="0" rx="11" ry="6" fill="' + fill + '"/>'; };
    var head = '<circle cx="0" cy="-118" r="22" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="3"/><path d="M-22,-120 Q-20,-146 0,-144 Q20,-146 22,-120 Q12,-134 0,-132 Q-12,-134 -22,-120 Z" fill="' + INK + '"/>' +
      '<circle cx="-8" cy="-118" r="3" fill="' + INK + '"/><circle cx="8" cy="-118" r="3" fill="' + INK + '"/>' +
      (mood === 'happy' ? '<path d="M-9,-108 Q0,-99 9,-108" stroke="' + LINE + '" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<path d="M-7,-105 H7" stroke="' + LINE + '" stroke-width="3" stroke-linecap="round"/>');
    if (clothes === 'coat') {
      o += legs('#1e3a8a') + shoes('#78350f');
      o += '<rect x="-34" y="-92" width="12" height="48" rx="6" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/><rect x="22" y="-92" width="12" height="48" rx="6" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/>';
      o += '<path d="M-24,-96 H24 L26,-34 H-26 Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="3" stroke-linejoin="round"/><path d="M0,-96 V-34" stroke="#7f1d1d" stroke-width="2"/><circle cx="5" cy="-80" r="2.5" fill="#fde68a"/><circle cx="5" cy="-64" r="2.5" fill="#fde68a"/><circle cx="5" cy="-48" r="2.5" fill="#fde68a"/>';
      o += head + '<rect x="-20" y="-100" width="40" height="10" rx="5" fill="#facc15" stroke="#a16207" stroke-width="2"/>';
      o += '<path d="M-23,-124 Q-23,-150 0,-150 Q23,-150 23,-124 Z" fill="#3b82f6" stroke="#1e3a8a" stroke-width="3"/><circle cx="0" cy="-152" r="6" fill="#fff" stroke="#1e3a8a" stroke-width="2"/>';
    } else if (clothes === 'tshirt') {
      o += legs(SKIN) + shoes('#475569');
      o += '<rect x="-20" y="-50" width="40" height="16" rx="4" fill="#2563eb"/>';
      o += '<rect x="-32" y="-82" width="10" height="34" rx="5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/><rect x="22" y="-82" width="10" height="34" rx="5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/>';
      o += '<path d="M-22,-96 H22 L34,-84 L28,-76 L22,-80 L22,-48 H-22 L-22,-80 L-28,-76 L-34,-84 Z" fill="#fb923c" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>' + head;
    } else if (clothes === 'raincoat') {
      o += legs('#334155') + '<rect x="-17" y="-16" width="14" height="16" rx="3" fill="#facc15" stroke="#a16207" stroke-width="2"/><rect x="3" y="-16" width="14" height="16" rx="3" fill="#facc15" stroke="#a16207" stroke-width="2"/>';
      o += '<path d="M-22,-96 H22 L36,-22 H-36 Z" fill="#22c55e" stroke="#166534" stroke-width="3" stroke-linejoin="round"/><path d="M0,-96 V-22" stroke="#166534" stroke-width="2"/>';
      o += head + '<path d="M-26,-112 Q-28,-150 0,-150 Q28,-150 26,-112 Q22,-140 0,-140 Q-22,-140 -26,-112 Z" fill="#22c55e" stroke="#166534" stroke-width="3"/>';
    } else {
      o += legs(SKIN) + shoes('#475569') + '<rect x="-20" y="-50" width="40" height="16" rx="4" fill="#94a3b8"/>';
      o += '<rect x="-32" y="-92" width="10" height="44" rx="5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/><rect x="22" y="-92" width="10" height="44" rx="5" fill="' + SKIN + '" stroke="' + LINE + '" stroke-width="2"/>';
      o += '<path d="M-20,-96 H20 V-48 H-20 Z" fill="#f1f5f9" stroke="#64748b" stroke-width="3"/>' + head;
    }
    if (mood === 'cold') o += '<path d="M-46,-120 q-6,8 0,16 q6,8 0,16 M46,-120 q6,8 0,16 q-6,8 0,16" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round"/>';
    if (mood === 'hot') o += '<path d="M30,-140 q6,10 0,14 q-6,-4 0,-14 Z M-32,-132 q6,10 0,14 q-6,-4 0,-14 Z" fill="#7dd3fc"/>';
    if (mood === 'wet') o += '<path d="M-14,-164 v10 M0,-170 v10 M14,-164 v10" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>';
    return g(x, y, s, o);
  }

  function tree(x, y, s, season) {
    var trunk = '<rect x="-8" y="-80" width="16" height="80" fill="#92400e"/>';
    var c = '';
    if (season === 'winter') {
      c = '<path d="M0,-70 L-30,-110 M0,-80 L26,-118 M-16,-92 L-36,-96 M14,-100 L36,-104 M0,-80 L0,-128" stroke="#78350f" stroke-width="6" stroke-linecap="round"/>';
    } else {
      var fill = { spring: '#86efac', summer: '#16a34a', autumn: '#f59e0b' }[season] || '#22c55e';
      c = '<circle cx="0" cy="-104" r="44" fill="' + fill + '" stroke="' + (season === 'autumn' ? '#b45309' : '#166534') + '" stroke-width="3"/>';
      if (season === 'spring') [[-22, -116], [12, -130], [24, -96], [-8, -88], [-26, -90], [4, -110]].forEach(function (p) { c += blossom(p[0], p[1], 0.45); });
      if (season === 'summer') [[-20, -118], [16, -126], [24, -94], [-10, -90], [0, -108]].forEach(function (p) { c += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#dc2626"/>'; });
      if (season === 'autumn') c += '<circle cx="-12" cy="-118" r="16" fill="#fbbf24"/><circle cx="18" cy="-96" r="14" fill="#ea580c"/>';
    }
    return g(x, y, s, trunk + c);
  }
  function palm(x, y, s) {
    return g(x, y, s, '<path d="M-4,0 Q-10,-60 6,-118 L14,-116 Q2,-60 8,0 Z" fill="#a16207" stroke="#78350f" stroke-width="2"/>' +
      '<path d="M10,-118 Q-24,-140 -54,-110 Q-24,-124 10,-118 Z M10,-118 Q44,-140 70,-108 Q40,-124 10,-118 Z M10,-118 Q-8,-150 -30,-150 Q-6,-138 10,-118 Z M10,-118 Q30,-152 52,-146 Q26,-136 10,-118 Z" fill="#16a34a" stroke="#166534" stroke-width="2"/>' +
      '<circle cx="4" cy="-112" r="6" fill="#78350f"/><circle cx="16" cy="-110" r="6" fill="#78350f"/>');
  }

  /** Whole scene, 400 × 260 user units, no text. */
  function scene(region, season, clothes, mood) {
    var w = model.weatherOf(region, season), o = '';
    var sky = { mild: '#e0f2fe', hot: '#7dd3fc', cool: '#fef3c7', cold: '#cbd5e1', rain: '#94a3b8', sunny: '#bae6fd' }[w] || '#e0f2fe';
    var ground = { mild: '#86efac', hot: '#4ade80', cool: '#d9f99d', cold: '#a8a29e', rain: '#65a30d', sunny: '#d6a77a' }[w] || '#86efac';
    o += '<rect width="400" height="260" rx="16" fill="' + sky + '"/><path d="M0,200 H400 V244 Q400,260 384,260 H16 Q0,260 0,244 Z" fill="' + ground + '"/>';
    if (w === 'mild') o += sun(330, 52, 20, '#fbbf24') + cloud(200, 46, 0.7, '#fff');
    if (w === 'hot') o += sun(330, 56, 28);
    if (w === 'cool') o += sun(330, 52, 18, '#fbbf24') + leaf(150, 120, 0.5, '#f59e0b') + leaf(176, 170, 0.45, '#ea580c') + leaf(320, 150, 0.5, '#fbbf24');
    if (w === 'cold') o += cloud(300, 52, 0.9, '#e2e8f0') + cloud(170, 40, 0.7, '#e2e8f0') + wind(330, 140, 0.9) + wind(160, 110, 0.7);
    if (w === 'rain') {
      o += cloud(110, 44, 1, '#64748b') + cloud(290, 40, 1.1, '#64748b');
      for (var i = 0; i < 16; i++) { var rx = 20 + i * 24, ry = 80 + (i % 4) * 26; o += '<line x1="' + rx + '" y1="' + ry + '" x2="' + (rx - 8) + '" y2="' + (ry + 18) + '" stroke="#1d4ed8" stroke-width="3" stroke-linecap="round"/>'; }
      o += '<ellipse cx="320" cy="226" rx="50" ry="9" fill="#60a5fa"/>';
    }
    if (w === 'sunny') { o += sun(330, 56, 28, '#ea580c'); o += '<path d="M40,226 l20,8 l14,-6 M300,222 l18,10 l20,-8 M150,238 l16,-6 l14,8" stroke="#92400e" stroke-width="3" fill="none"/>'; }
    if (w === 'cool') o += '';
    o += region === 'south' ? palm(80, 210, 1) : tree(84, 210, 1, season);
    o += child(240, 236, 1, clothes || 'none', mood || 'ok');
    return o;
  }

  /* ---------------- the widget ---------------- */
  function wardrobe(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('s2-seasons', '.wr{display:flex;flex-direction:column;gap:.7rem}.wr-row{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}' +
      '.wr-seasons{display:grid;gap:.5rem}.wr-seasons.n4{grid-template-columns:repeat(4,1fr)}.wr-seasons.n2{grid-template-columns:1fr 1fr}' +
      '.wr-clothes{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem}' +
      '.wr .wk-btn{min-height:56px;font-size:1.05rem;font-weight:800;padding:.3rem .4rem}' +
      '.wr .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}' +
      '.wr .wk-btn[aria-pressed="true"] span{color:#fff}' +
      '.wr-cl{display:flex;flex-direction:column;align-items:center;gap:.15rem}.wr-cl svg{width:64px;height:52px}' +
      '.wr .wr-scene{width:100%;height:auto;display:block}');
    var st = { region: 'north', season: 'spring', clothes: null };
    var wrap = h('div.wr'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'ws-msg' });
    function say(b) { KL.ui.clear(msg).appendChild(bi(b)); if (KL.speak) KL.speak.say(b); }

    var regionBtns = model.REGIONS.map(function (r) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': 'region', 'data-region': r }, bi(LABEL[r]));
      b.addEventListener('click', function () {
        st.region = r; st.season = model.seasonsOf(r)[0]; st.clothes = null;
        drawSeasons(); draw();
        say(model.weatherSay(st.region, st.season));
      });
      return b;
    });
    var seasonsBox = h('div.wr-seasons', { 'data-role': 'ws-seasons' });
    var svg = S.create(400, 260, { alt: { vi: 'Khung cảnh theo mùa và bạn nhỏ', en: 'A seasonal scene and a child' } });
    svg.setAttribute('data-role', 'ws-scene');
    svg.setAttribute('class', (svg.getAttribute('class') || '') + ' wr-scene');
    var clothesBtns = CLOTHES.map(function (c) {
      var icon = '<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' + garment(c, 50, 42, 0.85) + '</svg>';
      var b = h('button.wk-btn.wr-cl', { type: 'button', 'data-role': 'clothes', 'data-clothes': c });
      var holder = h('span'); holder.innerHTML = icon;
      b.appendChild(holder.firstChild); b.appendChild(bi(LABEL[c]));
      b.addEventListener('click', function () { dress(c); });
      return b;
    });

    function drawSeasons() {
      KL.ui.clear(seasonsBox);
      var list = model.seasonsOf(st.region);
      seasonsBox.className = 'wr-seasons n' + list.length;
      list.forEach(function (s) {
        var b = h('button.wk-btn', { type: 'button', 'data-role': 'season', 'data-season': s, 'aria-pressed': s === st.season ? 'true' : 'false' }, bi(LABEL[s]));
        b.addEventListener('click', function () {
          st.season = s; st.clothes = null; draw();
          say(model.weatherSay(st.region, st.season));
        });
        seasonsBox.appendChild(b);
      });
    }
    function draw() {
      var fit = st.clothes ? model.fits(st.region, st.season, st.clothes) : null, w = model.weatherOf(st.region, st.season);
      var mood = fit === null ? 'ok' : fit ? 'happy' : (w === 'cold' ? 'cold' : w === 'rain' ? 'wet' : (w === 'hot' || w === 'sunny') ? 'hot' : 'ok');
      svg.innerHTML = scene(st.region, st.season, st.clothes || 'none', mood);
      svg.setAttribute('data-region', st.region);
      svg.setAttribute('data-season', st.season);
      svg.setAttribute('data-weather', w);
      svg.setAttribute('data-clothes', st.clothes || 'none');
      svg.setAttribute('data-fit', fit === null ? '' : fit ? 'yes' : 'no');
      regionBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-region') === st.region ? 'true' : 'false'); });
      Array.prototype.forEach.call(seasonsBox.children, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-season') === st.season ? 'true' : 'false'); });
      clothesBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-clothes') === st.clothes ? 'true' : 'false'); });
    }
    function dress(c) {
      st.clothes = c; draw();
      say(model.message(st.region, st.season, c));
      var task = model.taskFor(st.region, st.season, c);
      if (task) ctx.done(task);
    }

    wrap.appendChild(h('div.wr-row', { 'data-role': 'ws-regions' }, regionBtns));
    wrap.appendChild(seasonsBox);
    wrap.appendChild(svg);
    wrap.appendChild(h('div.wr-clothes', { 'data-role': 'ws-clothes' }, clothesBtns));
    wrap.appendChild(msg);
    host.appendChild(wrap);
    drawSeasons(); draw();
    return { destroy: function () {} };
  }
  wardrobe.model = model;
  wardrobe.art = { sun: sun, cloud: cloud, rainCloud: rainCloud, wind: wind, blossom: blossom, leaf: leaf, hat: hat, storm: storm, snowflake: snowflake,
    seasonIcon: seasonIcon, garment: garment, child: child, tree: tree, palm: palm, scene: scene, g: g };
  KL.registerWidget('s2-seasons/wardrobe', wardrobe);
})(typeof window !== 'undefined' ? window : globalThis);

/* [Opus] s3-climate-zones widgets (TNXH 3, Trái Đất và các đới khí hậu): "s3-climate-zones/globe".
 *
 * A globe seen from the side (straight in front of the equator, centred on longitude 105° E so Viet Nam is in the
 * middle), coloured in the five climate zones, North Pole at the top. Four games, all buttons and taps (no dragging):
 *   1. "zones":   tap a zone (on the globe or on its button) to see its name, hot or cold, and some animals and plants.
 *   2. "sun":     a beam of three parallel sunbeams comes from the Sun on the left. Move it north or south:
 *                 the same beam lights a short patch at the equator and a long patch near a pole.
 *   3. "home":    put each animal back in its zone.
 *   4. "vietnam": Viet Nam is drawn in red. Which hemisphere? Which zone?
 *
 * Pure model (no DOM, unit-tested): KL.widgets['s3-climate-zones/globe'].model
 *   ZONES (5 zones, north to south), KINDS, ORDER, TROPIC, POLAR (23.5° and 66.5°: used inside only, never taught)
 *   zoneOf(lat) -> zone id, kindOf(lat) -> 'hot'|'temperate'|'cold', zone(id), hemisphere(lat)
 *   isSymmetric() -> true when every zone has a mirror twin across the equator
 *   ANIMALS, home(animal) -> zone id, homeKind(animal), fits(animal, zoneId)
 *   PLANTS, plantKind(plant)
 *   VIETNAM, vietnamZone() -> 'hot'
 *   beam(latC, half, R) -> the patch lit by a beam of parallel sunbeams, spread(lat) = 1 / cos(lat), strength(lat) = cos(lat)
 *   project(lon, lat, g) -> orthographic projection used by every drawing
 *   draw.* -> SVG markup strings (no DOM), shared with lesson.js so the pictures match the widget.
 * Simplifications (said in the lesson's "model" callout): the zone borders are imaginary lines; the Sun is drawn on the
 * left, level with the equator (as around March and September) and the Earth's tilt is left out; coastlines are rough.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TROPIC = 23.5, POLAR = 66.5;
  var ORDER = ['cold-n', 'temp-n', 'hot', 'temp-s', 'cold-s'];
  var ZONES = [
    { id: 'cold-n', kind: 'cold', hemi: 'north', from: POLAR, to: 90 },
    { id: 'temp-n', kind: 'temperate', hemi: 'north', from: TROPIC, to: POLAR },
    { id: 'hot', kind: 'hot', hemi: 'both', from: -TROPIC, to: TROPIC },
    { id: 'temp-s', kind: 'temperate', hemi: 'south', from: -POLAR, to: -TROPIC },
    { id: 'cold-s', kind: 'cold', hemi: 'south', from: -90, to: -POLAR }
  ];
  var KINDS = {
    hot: { name: { vi: 'Đới nóng', en: 'Hot zone' }, alt: { vi: 'nhiệt đới', en: 'tropics' }, warm: 3,
      feel: { vi: 'Nóng quanh năm', en: 'Hot all year' } },
    temperate: { name: { vi: 'Đới ôn hoà', en: 'Temperate zone' }, alt: { vi: 'ôn đới', en: 'mild zone' }, warm: 2,
      feel: { vi: 'Không quá nóng, không quá lạnh, có bốn mùa', en: 'Not too hot, not too cold, four seasons' } },
    cold: { name: { vi: 'Đới lạnh', en: 'Cold zone' }, alt: { vi: 'hàn đới', en: 'polar zone' }, warm: 1,
      feel: { vi: 'Rất lạnh, băng tuyết gần như quanh năm', en: 'Very cold, ice and snow almost all year' } }
  };
  var SIDE = { north: { vi: 'phía bắc', en: 'in the north' }, south: { vi: 'phía nam', en: 'in the south' }, both: { vi: 'ở giữa', en: 'in the middle' } };

  /* Animals for the "home" game: each one lives in ONE zone only (polar bear: Arctic; emperor penguin: Antarctica;
   * giant panda: mountains of central China, about 28-34° N; kiwi: New Zealand, about 34-47° S). The elephant is a
   * hot-zone animal (Africa, South and South-East Asia). */
  var ANIMALS = {
    'polar-bear': { zone: 'cold-n', name: { vi: 'Gấu trắng', en: 'Polar bear' } },
    penguin: { zone: 'cold-s', name: { vi: 'Chim cánh cụt', en: 'Penguin' } },
    elephant: { zone: 'hot', name: { vi: 'Voi', en: 'Elephant' } },
    panda: { zone: 'temp-n', name: { vi: 'Gấu trúc', en: 'Giant panda' } },
    kiwi: { zone: 'temp-s', name: { vi: 'Chim kiwi', en: 'Kiwi bird' } }
  };
  var ANIMAL_ORDER = ['polar-bear', 'elephant', 'penguin', 'panda', 'kiwi'];
  var PLANTS = {
    coconut: { kind: 'hot', name: { vi: 'Cây dừa', en: 'Coconut palm' } },
    banana: { kind: 'hot', name: { vi: 'Cây chuối', en: 'Banana plant' } },
    maple: { kind: 'temperate', name: { vi: 'Cây phong', en: 'Maple tree' } },
    apple: { kind: 'temperate', name: { vi: 'Cây táo', en: 'Apple tree' } },
    moss: { kind: 'cold', name: { vi: 'Rêu', en: 'Moss' } }
  };
  /** What the info card shows for each zone (animal ids from ANIMALS, plant ids from PLANTS). */
  var LIVES = {
    'cold-n': { animals: ['polar-bear'], plants: ['moss'] },
    'temp-n': { animals: ['panda'], plants: ['maple', 'apple'] },
    hot: { animals: ['elephant'], plants: ['coconut', 'banana'] },
    'temp-s': { animals: ['kiwi'], plants: ['apple'] },
    'cold-s': { animals: ['penguin'], plants: ['moss'] }
  };
  /* Viet Nam: from Mũi Cà Mau (about 8°34' N) to Lũng Cú (about 23°23' N), all north of the equator and south of 23.5° N. */
  var VIETNAM = { latMin: 8.6, latMax: 23.4, lonMin: 102.1, lonMax: 109.5 };

  function rad(d) { return d * Math.PI / 180; }
  function deg(r) { return r * 180 / Math.PI; }
  function checkLat(lat) { if (typeof lat !== 'number' || isNaN(lat) || lat < -90 || lat > 90) throw new RangeError('latitude must be between -90 and 90'); }

  var model = {
    TROPIC: TROPIC, POLAR: POLAR, ORDER: ORDER, ZONES: ZONES, KINDS: KINDS, SIDE: SIDE, ANIMALS: ANIMALS, ANIMAL_ORDER: ANIMAL_ORDER,
    PLANTS: PLANTS, LIVES: LIVES, VIETNAM: VIETNAM,
    /** Zone id at a latitude (degrees, north positive). Borders: |lat| <= 23.5 hot; 23.5 < |lat| < 66.5 temperate; >= 66.5 cold. */
    zoneOf: function (lat) {
      checkLat(lat);
      var a = Math.abs(lat);
      if (a <= TROPIC) return 'hot';
      if (a < POLAR) return lat > 0 ? 'temp-n' : 'temp-s';
      return lat > 0 ? 'cold-n' : 'cold-s';
    },
    kindOf: function (lat) { return model.zone(model.zoneOf(lat)).kind; },
    zone: function (id) { for (var i = 0; i < ZONES.length; i++) if (ZONES[i].id === id) return ZONES[i]; return null; },
    /** Full bilingual name of a zone, e.g. "Đới ôn hoà phía bắc". */
    zoneName: function (id) {
      var z = model.zone(id), k = KINDS[z.kind];
      if (z.hemi === 'both') return { vi: k.name.vi, en: k.name.en };
      return { vi: k.name.vi + ' ' + SIDE[z.hemi].vi, en: (z.hemi === 'north' ? 'Northern ' : 'Southern ') + k.name.en.charAt(0).toLowerCase() + k.name.en.slice(1) };
    },
    hemisphere: function (lat) { checkLat(lat); return lat > 0 ? 'north' : lat < 0 ? 'south' : 'equator'; },
    /** Warmer zones have a bigger number: hot 3, temperate 2, cold 1. */
    warmth: function (lat) { return KINDS[model.kindOf(lat)].warm; },
    /** Five zones, mirror images across the equator: same kind at lat and -lat, ZONES list reads the same both ways. */
    isSymmetric: function () {
      for (var lat = 0; lat <= 90; lat += 0.25) if (model.kindOf(lat) !== model.kindOf(-lat)) return false;
      for (var i = 0; i < ZONES.length; i++) {
        var a = ZONES[i], b = ZONES[ZONES.length - 1 - i];
        if (a.kind !== b.kind || Math.abs(a.from + b.to) > 1e-9 || Math.abs(a.to + b.from) > 1e-9) return false;
      }
      return true;
    },
    home: function (animal) { return ANIMALS[animal] ? ANIMALS[animal].zone : null; },
    homeKind: function (animal) { var z = model.home(animal); return z ? model.zone(z).kind : null; },
    fits: function (animal, zoneId) { return model.home(animal) === zoneId; },
    plantKind: function (plant) { return PLANTS[plant] ? PLANTS[plant].kind : null; },
    vietnamZone: function () {
      var a = model.zoneOf(VIETNAM.latMin), b = model.zoneOf(VIETNAM.latMax);
      return a === b ? a : null;
    },
    /** Sun level with the equator (no tilt). A beam of parallel sunbeams, centre at height R·sin(latC), half-width `half`,
     *  hits the side of the Earth that faces the Sun between lat1 and lat2. Returns null if part of the beam misses. */
    beam: function (latC, half, R) {
      var c = R * Math.sin(rad(latC)), lo = c - half, hi = c + half;
      if (hi > R || lo < -R) return null;
      var lat1 = deg(Math.asin(lo / R)), lat2 = deg(Math.asin(hi / R));
      return { lat1: lat1, lat2: lat2, arc: R * rad(lat2 - lat1), width: 2 * half };
    },
    /** How much wider the lit patch is than the beam, for a thin beam at latitude lat (1 at the equator). */
    spread: function (lat) { return 1 / Math.cos(rad(lat)); },
    /** Sunlight per piece of ground, compared with the equator (1 at the equator, 0 at the poles). */
    strength: function (lat) { return Math.max(0, Math.cos(rad(lat))); },
    /** Orthographic projection seen from in front of (lat 0, lon0). g = { cx, cy, R, lon0 }. */
    project: function (lon, lat, g) {
      var la = rad(lat), dl = rad(lon - (g.lon0 == null ? 105 : g.lon0));
      return { x: g.cx + g.R * Math.cos(la) * Math.sin(dl), y: g.cy - g.R * Math.sin(la), visible: Math.cos(la) * Math.cos(dl) >= 0 };
    }
  };

  /* ================================================================ drawing kit (strings, no DOM) */
  var C = {
    ink: '#1e293b', muted: '#64748b', ocean: '#93c5fd', land: '#86efac', landLine: '#16a34a', rim: '#1e3a8a', red: '#dc2626',
    sun: '#fbbf24', sunLine: '#f59e0b',
    zone: { hot: '#fdba74', temperate: '#bbf7d0', cold: '#7dd3fc' },
    zoneLine: { hot: '#c2410c', temperate: '#15803d', cold: '#2563eb' },
    zoneInk: { hot: '#9a3412', temperate: '#14532d', cold: '#1e40af' },
    faded: '#e2e8f0'
  };
  function n(v) { return +v.toFixed(1); }
  function T(x, y, vi, en, o) { return KL.svg.t(x, y, vi, en, o); }
  /** Bilingual label with a white halo so it stays readable on a busy picture. */
  function halo(x, y, vi, en, o) { return '<g style="paint-order:stroke;stroke:#ffffff;stroke-width:5px;stroke-linejoin:round">' + T(x, y, vi, en, o) + '</g>'; }

  /* Rough coastlines (lon, lat), only the half of the world seen from 105° E. Drawn small: a sketch, not a map. */
  var LANDS = [
    // Eurasia (east of 20° E), with Arabia, India, Indochina and the Malay peninsula
    '20,70 30,70 40,67 44,68 55,68 60,69 70,73 80,73 90,76 100,77 110,74 115,73 130,71 140,72 150,71 160,70 170,70 180,68 190,66 ' +
    '178,62 170,60 163,58 160,54 156,51 155,57 150,59 143,59 141,54 140,48 135,43 131,42.5 129,40 129.5,36 129,35 126.5,34.5 126,37 125,39.5 ' +
    '121.5,39 121,40.5 118,39 119,37.5 122.5,37 120,35 121,32 122,30 121,28 120,26 119,25 117,23.5 114,22.3 111,21.5 110,20.3 109.7,21.5 ' +
    '108,21.6 106.8,20.8 106.3,20.2 105.9,19.6 105.8,18.8 106.4,18 106.7,17.3 107.3,16.7 108.2,16.1 108.9,15.2 109.2,13.9 109.3,12.6 109,11.5 ' +
    '108.1,10.9 107.2,10.4 106.5,9.5 105.5,9 104.8,8.6 104.9,9.6 104.5,10.4 103.5,10.6 102.5,12 100.9,12.7 100.5,13.5 100,12.5 99.2,10 100.3,8 ' +
    '101,6.8 102.5,6 103.4,4 103.5,2 104.2,1.4 103,1.5 101,2.8 100.3,5 98.3,8 98.5,10 98.5,13 97.7,16.5 95,15.8 94.3,16.5 94.5,19 93,20.5 ' +
    '91.8,22.3 90,21.8 88.5,21.6 87,21.4 86,20 84,18.3 82.3,17 80.3,15.5 80.2,13 79.8,10.3 78,8.5 77.5,8.1 76.5,9.5 75,12.5 73.8,15.5 72.8,19 ' +
    '72.6,21.5 70,21 68.5,23.5 66.5,25.3 61.5,25.2 57.3,25.8 59.8,22.5 57,18.8 55,17 52,15.8 48,14 45,12.8 43.3,12.7 42.5,15.5 39,21.5 ' +
    '36.5,26 34.8,28.5 34,27.8 32.5,30 34.5,31.5 35.8,34.5 36,36.5 32,36.2 28,36.7 26.5,38 26.5,40.5 23,40 22,37 21,38 20,40',
    // Africa (east of 20° E) and Madagascar
    '20,31.5 25,31.8 29,31 32.3,31.2 32.5,30 33,28 34,26 35.5,23.5 37.3,19 38.5,17.5 39.5,15.5 41.5,13.5 43.2,11.6 44.5,10.4 51.2,11.8 ' +
    '50.8,10 49,6 46,2 43,-0.5 41,-2 39.5,-5 39.3,-8 40.3,-11 40.6,-15 36.8,-18 35.3,-22 35.5,-24 33,-26 32.5,-28.5 30.5,-31 27.5,-33.5 25,-34 20,-34.8',
    '49.3,-12 50.4,-15.5 49.5,-17 48,-22 47,-25 45.2,-25.5 44,-22.5 44.3,-20 44,-17 46.3,-15.7 47.8,-14',
    // Australia, New Guinea, Borneo, Sumatra, Java, Philippines, Japan, Taiwan, Hainan, Sri Lanka, New Zealand
    '114,-22 114,-26 115,-34 118,-35 124,-33 129,-31.5 135,-34.5 138,-35 140,-38 146,-39 150,-37 153,-31 153,-25 149,-20 146,-19 145,-15 142,-11 ' +
    '141,-13 136,-12 131,-12 129,-15 126,-14 122,-17 119,-20',
    '131,-1.3 132.5,-0.4 134.2,-1 135.5,-3.3 138,-1.7 141,-2.6 144.5,-3.8 147.3,-6 147.9,-8 149.9,-10.3 147,-10 145,-7.8 143.5,-9.1 141,-9.1 ' +
    '139.2,-8.1 138,-8.3 137.5,-6.5 135,-4.4 133,-4 132,-2.8',
    '109.6,2 109.6,-1 110.2,-2.9 111.7,-3 114.5,-4 116,-3.5 116.5,-1.5 117.6,0.5 118,2 119.2,5.2 117.2,7 116,6 115,5 113,3.2 111,1.8',
    '95.3,5.6 97.5,5.2 100.3,2.3 103.8,-1 106,-3 106,-5.8 104.5,-5.9 102.3,-4 100.3,-0.8 98.7,1.7',
    '105.2,-6.8 106.5,-6 108.3,-6.3 110.4,-6.9 112.6,-6.9 114.5,-7.8 114.4,-8.7 111,-8.2 108,-7.8 105.4,-7',
    '120.5,18.5 122.3,18.4 121.6,15.6 124.2,13 125.5,11 126.6,8 126,6.3 124.2,6.4 122,7 122.8,10.5 120.6,13.5 120,16',
    '129.7,33.2 130.3,31.2 131.5,31.5 132,33.5 135.5,33.5 136.9,34.3 138.8,34.6 140.9,35.7 140.9,37.5 141.5,38.3 142,39.5 141.4,41.4 141.2,42.6 ' +
    '143.3,42 145.5,43.3 144.5,44 141.8,45.4 141.5,44 140.3,43.2 140,42.3 140,41.2 139.9,40 139.7,38.5 138.5,37.3 137,37 136.7,36.2 135.6,35.6 133,35.5 131,34.4',
    '121,25.2 122,25 121.5,23 120.8,21.9 120.1,23 120.3,24.5',
    '108.6,19.2 110,20.1 111,19.6 110.3,18.4 109.4,18.2',
    '79.9,9.8 81.9,7.5 81,6 80,6.3 79.8,8',
    '172.7,-34.4 174.3,-35.6 175.8,-37 178.5,-37.7 177,-39.5 176,-41.3 174.8,-41.3 174.5,-39.8 173.8,-39.2 174.6,-37.5',
    '172.6,-40.5 174.3,-41.6 173.2,-43 171.2,-44.5 170.6,-45.9 168.4,-46.6 166.5,-46 168.3,-44 171,-42.3',
    // Antarctica (the part facing us)
    '20,-69.5 40,-69 60,-67 80,-66.5 90,-66.5 100,-66 110,-66 120,-66.5 135,-66 150,-68 165,-71 175,-75 190,-78 190,-90 20,-90'
  ];
  var VN_SHAPE = '102.15,22.4 102.5,22.75 103.5,22.6 104,22.8 105.3,23.35 106.2,22.95 106.7,22.85 108,21.55 106.8,20.8 106.3,20.2 105.9,19.6 ' +
    '105.8,18.8 106.4,18 106.7,17.3 107.3,16.7 108.2,16.1 108.9,15.2 109.2,13.9 109.3,12.6 109,11.5 108.1,10.9 107.2,10.4 106.5,9.5 105.5,9 ' +
    '104.8,8.6 104.9,9.6 104.5,10.4 105,10.9 106.1,11.7 107.5,12.4 107.5,14.4 107.6,15.4 107.2,16.2 106.6,16.9 105.6,17.8 105.2,18.6 104.1,19.2 ' +
    '104.9,20 104.4,20.8 103.2,20.8 102.8,21.6';
  function polyPath(str, g) {
    var pts = str.split(' ').map(function (p) { var a = p.split(','); return model.project(+a[0], +a[1], g); });
    return 'M' + pts.map(function (p) { return n(p.x) + ',' + n(p.y); }).join(' L') + ' Z';
  }
  /** The part of the disc between two latitudes (top > bottom), seen from the equator: straight lines, round sides. */
  function bandPath(top, bottom, g) {
    var y1 = g.cy - g.R * Math.sin(rad(top)), y2 = g.cy - g.R * Math.sin(rad(bottom));
    var w1 = g.R * Math.cos(rad(top)), w2 = g.R * Math.cos(rad(bottom)), R = g.R, cx = g.cx;
    return 'M' + n(cx - w1) + ',' + n(y1) + ' L' + n(cx + w1) + ',' + n(y1) + ' A' + R + ',' + R + ' 0 0 1 ' + n(cx + w2) + ',' + n(y2) +
      ' L' + n(cx - w2) + ',' + n(y2) + ' A' + R + ',' + R + ' 0 0 1 ' + n(cx - w1) + ',' + n(y1) + ' Z';
  }
  /** y of a latitude on the globe. */
  function yAt(lat, g) { return g.cy - g.R * Math.sin(rad(lat)); }
  /** Point on the globe's outline at latitude lat, on the left (side='L', facing the Sun) or the right. */
  function rimAt(lat, g, side) { var s = side === 'R' ? 1 : -1; return { x: g.cx + s * g.R * Math.cos(rad(lat)), y: yAt(lat, g) }; }

  /** Globe. o: { cx, cy, R, lon0=105, bands=true, land=true, vn=false, hi: [zone ids or kinds] (others greyed),
   *  equator=true, axis=false, poles=false (dots), halves: false|true (tint the two hemispheres instead of zones), attrs: true (data-zone hit areas) } */
  function globe(o) {
    var g = { cx: o.cx, cy: o.cy, R: o.R, lon0: o.lon0 == null ? 105 : o.lon0 }, s = '';
    var hi = o.hi ? [].concat(o.hi) : null;
    function lit(z) { return !hi || hi.indexOf(z.id) >= 0 || hi.indexOf(z.kind) >= 0; }
    if (o.axis) s += '<line x1="' + g.cx + '" y1="' + n(g.cy - g.R - 22) + '" x2="' + g.cx + '" y2="' + n(g.cy + g.R + 22) + '" stroke="#334155" stroke-width="5" stroke-linecap="round"/>';
    if (o.halves) {
      s += '<path d="' + bandPath(90, 0, g) + '" fill="' + (o.halves === 'south' ? C.faded : '#bfdbfe') + '"/>';
      s += '<path d="' + bandPath(0, -90, g) + '" fill="' + (o.halves === 'north' ? C.faded : '#fde68a') + '"/>';
    } else if (o.bands === false) {
      s += '<circle cx="' + g.cx + '" cy="' + g.cy + '" r="' + g.R + '" fill="' + C.ocean + '"/>';
    } else {
      ZONES.forEach(function (z) {
        s += '<path d="' + bandPath(z.to, z.from, g) + '" fill="' + (lit(z) ? C.zone[z.kind] : C.faded) + '"' + (hi && lit(z) ? ' stroke="' + C.zoneLine[z.kind] + '" stroke-width="3"' : '') +
          (o.attrs ? ' data-zone="' + z.id + '" style="cursor:pointer"' : '') + '/>';
      });
    }
    if (o.land !== false) {
      var plain = o.bands === false;
      s += '<g fill="' + (plain ? C.land : 'rgba(21,94,59,0.28)') + '" stroke="' + (plain ? C.landLine : 'rgba(21,94,59,0.55)') + '" stroke-width="' + (plain ? 2 : 1.2) +
        '" stroke-linejoin="round"' + (o.attrs ? ' pointer-events="none"' : '') + '>';
      LANDS.forEach(function (str) { s += '<path d="' + polyPath(str, g) + '"/>'; });
      s += '</g>';
    }
    if (!o.halves && o.bands !== false) {   // thin white borders between zones
      [POLAR, TROPIC, -TROPIC, -POLAR].forEach(function (lat) {
        var y = yAt(lat, g), w = g.R * Math.cos(rad(lat));
        s += '<line x1="' + n(g.cx - w) + '" y1="' + n(y) + '" x2="' + n(g.cx + w) + '" y2="' + n(y) + '" stroke="#ffffff" stroke-width="1.5"' + (o.attrs ? ' pointer-events="none"' : '') + '/>';
      });
    }
    if (o.equator !== false) s += '<line x1="' + n(g.cx - g.R) + '" y1="' + g.cy + '" x2="' + n(g.cx + g.R) + '" y2="' + g.cy + '" stroke="' + C.red + '" stroke-width="3.5" stroke-dasharray="9 6"' + (o.attrs ? ' pointer-events="none"' : '') + '/>';
    if (o.vn) s += '<path d="' + polyPath(VN_SHAPE, g) + '" fill="' + C.red + '" stroke="#7f1d1d" stroke-width="1.5" stroke-linejoin="round"' + (o.attrs ? ' pointer-events="none"' : '') + '/>';
    s += '<circle cx="' + g.cx + '" cy="' + g.cy + '" r="' + g.R + '" fill="none" stroke="' + C.rim + '" stroke-width="4"' + (o.attrs ? ' pointer-events="none"' : '') + '/>';
    if (o.poles) s += '<circle cx="' + g.cx + '" cy="' + n(g.cy - g.R) + '" r="6" fill="' + C.ink + '"/><circle cx="' + g.cx + '" cy="' + n(g.cy + g.R) + '" r="6" fill="' + C.ink + '"/>';
    return s;
  }
  /** Where Viet Nam is on a globe (its middle), for labels and rings. */
  function vnCentre(o) { return model.project(106, 16, { cx: o.cx, cy: o.cy, R: o.R, lon0: o.lon0 == null ? 105 : o.lon0 }); }

  /** Plain Earth like in s3-day-night (blue ocean, green land), seen from the side. */
  function earth(cx, cy, R, opts) {
    opts = opts || {};
    return globe({ cx: cx, cy: cy, R: R, bands: false, equator: !!opts.equator, lon0: opts.lon0 == null ? 105 : opts.lon0, poles: opts.poles });
  }

  function sun(cx, cy, r) {
    var rays = '';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      rays += '<line x1="' + n(cx + Math.cos(a) * (r + 6)) + '" y1="' + n(cy + Math.sin(a) * (r + 6)) + '" x2="' + n(cx + Math.cos(a) * (r + 6 + r * 0.6)) + '" y2="' + n(cy + Math.sin(a) * (r + 6 + r * 0.6)) +
        '" stroke="' + C.sunLine + '" stroke-width="' + Math.max(3, n(r / 5)) + '" stroke-linecap="round"/>';
    }
    return rays + '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + C.sun + '" stroke="' + C.sunLine + '" stroke-width="3"/>';
  }
  function head(x, y, ang, color, L, w) {
    L = L || 13;
    var hx = x - L * Math.cos(ang - 0.5), hy = y - L * Math.sin(ang - 0.5), kx = x - L * Math.cos(ang + 0.5), ky = y - L * Math.sin(ang + 0.5);
    return '<path d="M' + n(hx) + ',' + n(hy) + ' L' + n(x) + ',' + n(y) + ' L' + n(kx) + ',' + n(ky) + '" fill="none" stroke="' + color + '" stroke-width="' + (w || 4) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function arrow(x1, y1, x2, y2, color, w) {
    return '<line x1="' + n(x1) + '" y1="' + n(y1) + '" x2="' + n(x2) + '" y2="' + n(y2) + '" stroke="' + (color || C.muted) + '" stroke-width="' + (w || 4) + '" stroke-linecap="round"/>' +
      head(x2, y2, Math.atan2(y2 - y1, x2 - x1), color || C.muted, 12, w);
  }
  /** Sunbeams from the left at heights dys (measured up from the centre) to the globe's outline; the lit patch is drawn
   *  as a thick arc on the outline. Returns markup. */
  function beamOnGlobe(g, latC, half, x0, opts) {
    opts = opts || {};
    var b = model.beam(latC, half, g.R);
    if (!b) return '';
    var s = '', c = g.R * Math.sin(rad(latC));
    [c - half, c, c + half].forEach(function (dy) {
      var x = g.cx - Math.sqrt(g.R * g.R - dy * dy), y = g.cy - dy;
      s += arrow(x0, y, x - 3, y, opts.ray || C.sunLine, 4);
    });
    var p1 = rimAt(b.lat1, g, 'L'), p2 = rimAt(b.lat2, g, 'L');
    var str = model.strength(latC);
    s += '<path d="M' + n(p1.x) + ',' + n(p1.y) + ' A' + g.R + ',' + g.R + ' 0 0 1 ' + n(p2.x) + ',' + n(p2.y) + '" fill="none" stroke="' + (opts.patch || '#ea580c') +
      '" stroke-width="11" stroke-linecap="round" opacity="' + n(0.3 + 0.7 * str) + '"/>';
    return s;
  }

  /* ---------- animals and plants: drawn around (0,0), about 70 units wide; place with g(x, y, s, inner) ---------- */
  function place(x, y, s, inner, flip) { return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + (flip ? -s : s) + ' ' + s + ')">' + inner + '</g>'; }
  var ART = {
    'polar-bear': '<g stroke="#64748b" stroke-width="2.5" stroke-linejoin="round" fill="#f8fafc">' +
      '<rect x="-25" y="4" width="9" height="17" rx="4"/><rect x="-12" y="6" width="9" height="15" rx="4"/><rect x="7" y="4" width="9" height="17" rx="4"/><rect x="17" y="6" width="9" height="15" rx="4"/>' +
      '<ellipse cx="-3" cy="-2" rx="29" ry="16"/><circle cx="22" cy="-19" r="4.5"/><ellipse cx="28" cy="-10" rx="13" ry="11"/><ellipse cx="38" cy="-7" rx="8" ry="5.5"/></g>' +
      '<circle cx="45" cy="-8" r="2.8" fill="#1e293b"/><circle cx="30" cy="-13" r="2.2" fill="#1e293b"/>',
    penguin: '<ellipse cx="-7" cy="29" rx="7" ry="3.5" fill="#f59e0b"/><ellipse cx="7" cy="29" rx="7" ry="3.5" fill="#f59e0b"/>' +
      '<path d="M-15,-6 Q-26,8 -20,20" stroke="#1e293b" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M15,-6 Q26,8 20,20" stroke="#1e293b" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="2" rx="17" ry="28" fill="#1e293b"/><ellipse cx="0" cy="8" rx="11.5" ry="20" fill="#f8fafc"/>' +
      '<ellipse cx="-10" cy="-10" rx="3.5" ry="5" fill="#fbbf24"/><ellipse cx="10" cy="-10" rx="3.5" ry="5" fill="#fbbf24"/>' +
      '<circle cx="-5.5" cy="-16" r="3.2" fill="#fff"/><circle cx="5.5" cy="-16" r="3.2" fill="#fff"/><circle cx="-5" cy="-16" r="1.6" fill="#1e293b"/><circle cx="5" cy="-16" r="1.6" fill="#1e293b"/>' +
      '<path d="M-4,-11 L4,-11 L0,-4 Z" fill="#f59e0b"/>',
    elephant: '<g fill="#94a3b8" stroke="#475569" stroke-width="2.5" stroke-linejoin="round">' +
      '<rect x="-24" y="5" width="10" height="19" rx="3"/><rect x="-11" y="7" width="10" height="17" rx="3"/><rect x="5" y="5" width="10" height="19" rx="3"/><rect x="16" y="7" width="9" height="17" rx="3"/>' +
      '<ellipse cx="-3" cy="-2" rx="28" ry="18"/><circle cx="26" cy="-10" r="14"/></g>' +
      '<path d="M36,-4 C43,4 42,15 37,23" stroke="#475569" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M36,-4 C43,4 42,15 37,23" stroke="#94a3b8" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="18" cy="-8" rx="10" ry="13" fill="#cbd5e1" stroke="#475569" stroke-width="2.5"/><circle cx="30" cy="-14" r="2.3" fill="#1e293b"/>' +
      '<path d="M33,1 Q39,6 44,1" stroke="#ffffff" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M-31,-6 Q-36,2 -34,8" stroke="#475569" stroke-width="2.5" fill="none"/>',
    panda: '<g fill="#1e293b"><ellipse cx="-11" cy="23" rx="8" ry="6"/><ellipse cx="11" cy="23" rx="8" ry="6"/></g>' +
      '<ellipse cx="0" cy="8" rx="20" ry="17" fill="#f8fafc" stroke="#475569" stroke-width="2.5"/>' +
      '<ellipse cx="-18" cy="6" rx="6" ry="10" fill="#1e293b" transform="rotate(20 -18 6)"/><ellipse cx="18" cy="6" rx="6" ry="10" fill="#1e293b" transform="rotate(-20 18 6)"/>' +
      '<circle cx="-11" cy="-28" r="6" fill="#1e293b"/><circle cx="11" cy="-28" r="6" fill="#1e293b"/>' +
      '<circle cx="0" cy="-17" r="15" fill="#f8fafc" stroke="#475569" stroke-width="2.5"/>' +
      '<ellipse cx="-6" cy="-19" rx="4.5" ry="6" fill="#1e293b" transform="rotate(25 -6 -19)"/><ellipse cx="6" cy="-19" rx="4.5" ry="6" fill="#1e293b" transform="rotate(-25 6 -19)"/>' +
      '<circle cx="-5.5" cy="-20" r="1.6" fill="#fff"/><circle cx="5.5" cy="-20" r="1.6" fill="#fff"/><ellipse cx="0" cy="-11" rx="3" ry="2.2" fill="#1e293b"/>',
    kiwi: '<path d="M-5,12 L-7,26 M-7,26 L-12,27 M-7,26 L-3,27 M6,12 L6,26 M6,26 L1,27 M6,26 L10,27" stroke="#78716c" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<ellipse cx="-2" cy="0" rx="22" ry="16" fill="#a16207" stroke="#713f12" stroke-width="2.5"/><circle cx="17" cy="-7" r="8" fill="#a16207" stroke="#713f12" stroke-width="2.5"/>' +
      '<path d="M23,-5 Q34,0 44,10" stroke="#d6d3d1" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="19" cy="-9" r="1.8" fill="#1e293b"/>',
    coconut: '<path d="M2,32 Q8,0 -2,-24" stroke="#92400e" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<g stroke="#15803d" stroke-width="6" fill="none" stroke-linecap="round"><path d="M-2,-24 Q-20,-36 -34,-20"/><path d="M-2,-24 Q-14,-42 -24,-42"/><path d="M-2,-24 Q8,-44 24,-40"/><path d="M-2,-24 Q18,-34 32,-18"/><path d="M-2,-24 Q-24,-24 -30,-6"/></g>' +
      '<circle cx="-5" cy="-19" r="4.5" fill="#78350f"/><circle cx="2" cy="-18" r="4.5" fill="#78350f"/>',
    banana: '<path d="M0,32 L0,-6" stroke="#65a30d" stroke-width="7" stroke-linecap="round"/>' +
      '<g fill="#4ade80" stroke="#15803d" stroke-width="2"><path d="M0,-6 Q-30,-30 -30,-8 Q-16,-4 0,-6 Z"/><path d="M0,-6 Q30,-34 32,-10 Q16,-4 0,-6 Z"/><path d="M0,-6 Q-6,-44 8,-42 Q8,-20 0,-6 Z"/></g>' +
      '<path d="M4,4 q10,2 12,12 M4,8 q8,3 8,12" stroke="#eab308" stroke-width="4" fill="none" stroke-linecap="round"/>',
    maple: '<rect x="-4" y="6" width="8" height="26" rx="2" fill="#92400e"/>' +
      '<g stroke="#9a3412" stroke-width="2"><circle cx="-14" cy="-4" r="14" fill="#f97316"/><circle cx="14" cy="-4" r="14" fill="#ef4444"/><circle cx="0" cy="-18" r="16" fill="#dc2626"/><circle cx="0" cy="4" r="12" fill="#fb923c"/></g>',
    apple: '<rect x="-4" y="6" width="8" height="26" rx="2" fill="#92400e"/>' +
      '<g stroke="#15803d" stroke-width="2" fill="#4ade80"><circle cx="-14" cy="-4" r="14"/><circle cx="14" cy="-4" r="14"/><circle cx="0" cy="-18" r="16"/><circle cx="0" cy="4" r="12"/></g>' +
      '<g fill="#dc2626"><circle cx="-10" cy="-8" r="4"/><circle cx="8" cy="-16" r="4"/><circle cx="12" cy="2" r="4"/><circle cx="-2" cy="4" r="4"/></g>',
    moss: '<path d="M-30,26 Q-30,4 -12,8 Q-6,-8 8,4 Q24,-2 30,26 Z" fill="#65a30d" stroke="#3f6212" stroke-width="2.5"/>' +
      '<g fill="#a3e635"><circle cx="-16" cy="14" r="4"/><circle cx="2" cy="10" r="4"/><circle cx="18" cy="14" r="4"/></g>'
  };
  function art(id, x, y, s, flip) { return place(x, y, s || 1, ART[id], flip); }
  function snowflake(x, y, r, color) {
    var s = '', c = color || '#3b82f6';
    for (var i = 0; i < 3; i++) {
      var a = i * Math.PI / 3, dx = Math.cos(a) * r, dy = Math.sin(a) * r;
      s += '<line x1="' + n(x - dx) + '" y1="' + n(y - dy) + '" x2="' + n(x + dx) + '" y2="' + n(y + dy) + '"/>';
    }
    return '<g stroke="' + c + '" stroke-width="' + Math.max(2.5, n(r / 5)) + '" stroke-linecap="round">' + s + '</g>';
  }
  /** Ice floe (flat white block) with its top at y. */
  function ice(x, y, w) {
    return '<path d="M' + n(x - w / 2) + ',' + n(y) + ' L' + n(x + w / 2) + ',' + n(y) + ' L' + n(x + w / 2 - 10) + ',' + n(y + 16) + ' L' + n(x - w / 2 + 8) + ',' + n(y + 16) + ' Z" fill="#f0f9ff" stroke="#60a5fa" stroke-width="2.5" stroke-linejoin="round"/>';
  }
  /** Thermometer standing at (x, yTop) height h; level 0..1; colour by level. */
  function thermo(x, yTop, h, level, color) {
    var bulbY = yTop + h, inner = h - 10, fillTop = yTop + 6 + inner * (1 - level);
    return '<rect x="' + n(x - 8) + '" y="' + n(yTop) + '" width="16" height="' + n(h) + '" rx="8" fill="#ffffff" stroke="#475569" stroke-width="3"/>' +
      '<rect x="' + n(x - 3.5) + '" y="' + n(fillTop) + '" width="7" height="' + n(bulbY - fillTop) + '" fill="' + color + '"/>' +
      '<circle cx="' + n(x) + '" cy="' + n(bulbY + 6) + '" r="12" fill="' + color + '" stroke="#475569" stroke-width="3"/>';
  }

  model.draw = { C: C, globe: globe, earth: earth, sun: sun, arrow: arrow, head: head, beamOnGlobe: beamOnGlobe, bandPath: bandPath, yAt: yAt, rimAt: rimAt,
    vnCentre: vnCentre, art: art, ART: ART, snowflake: snowflake, ice: ice, thermo: thermo, halo: halo, polyPath: polyPath, LANDS: LANDS, VN_SHAPE: VN_SHAPE };

  /* ================================================================ widget */
  var G = { cx: 200, cy: 222, R: 145 };     // widget globe (viewBox 400 x 440)
  var LABEL_Y = { 'cold-n': 36, 'temp-n': 120, hot: 246, 'temp-s': 312, 'cold-s': 400 };
  /* where an animal sits once it is home (on or beside its own zone) */
  var SEAT = { 'polar-bear': [298, 72, 0.85], penguin: [300, 382, 0.85], elephant: [104, 226, 0.8], panda: [292, 124, 0.85], kiwi: [292, 318, 0.8] };
  var BEAM_STEPS = [-60, -30, 0, 30, 60], BEAM_HALF = 16;

  function svgMarkup(st) {
    var s = '<svg viewBox="0 0 400 440" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="440" rx="16" fill="#f8fafc"/>';
    var hi = null;
    if (st.mode === 'zones' && st.zone) hi = [st.zone];
    s += globe({ cx: G.cx, cy: G.cy, R: G.R, attrs: true, hi: hi, vn: st.mode === 'vietnam' || (st.mode === 'zones' && st.zone === 'hot') });
    if (st.mode === 'zones' && st.zone && model.zone(st.zone).kind === 'cold') {   // the cold caps are thin: ring the chosen one
      var north = st.zone === 'cold-n', w = G.R * Math.cos(rad(POLAR)) + 16;
      s += '<ellipse cx="' + G.cx + '" cy="' + n(north ? G.cy - G.R + 5 : G.cy + G.R - 5) + '" rx="' + n(w) + '" ry="16" fill="none" stroke="' + C.zoneLine.cold + '" stroke-width="4" stroke-dasharray="7 5" pointer-events="none"/>';
    }
    // labels: one per zone, the same in every game
    ORDER.forEach(function (id) {
      var z = model.zone(id), k = KINDS[z.kind];
      var dim = hi && hi.indexOf(id) < 0;
      s += '<g data-zone="' + id + '" style="cursor:pointer"' + (dim ? ' opacity="0.45"' : '') + '>' +
        halo(G.cx, LABEL_Y[id], k.name.vi, k.name.en, { size: 22, weight: 800, fill: C.zoneInk[z.kind] }) + '</g>';
    });
    if (st.mode === 'sun') {
      s += sun(34, 34, 17);
      s += beamOnGlobe(G, BEAM_STEPS[st.beam], BEAM_HALF, 6);
    }
    if (st.mode === 'home') {
      Object.keys(st.placed).forEach(function (a) { var p = SEAT[a]; s += art(a, p[0], p[1], p[2]); });
    }
    if (st.mode === 'vietnam') {
      var c = model.project(106, 16, { cx: G.cx, cy: G.cy, R: G.R, lon0: 105 });
      s += '<circle cx="' + n(c.x) + '" cy="' + n(c.y) + '" r="26" fill="none" stroke="' + C.red + '" stroke-width="3.5" stroke-dasharray="6 5"/>' +
        '<line x1="' + n(c.x + 26) + '" y1="' + n(c.y) + '" x2="300" y2="' + n(c.y) + '" stroke="' + C.red + '" stroke-width="3"/>' +
        halo(345, n(c.y + 7), 'Việt Nam', 'Viet Nam', { size: 22, weight: 800, fill: C.red });
    }
    return s + '</svg>';
  }

  function globeWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    var st = { mode: 'zones', zone: null, seen: {}, beam: 2, beamSeen: { 0: true }, placed: {}, animal: 0, vnHemi: null, vnDone: false, msg: null };
    KL.ui.addStyle('s3-climate-zones', '.cz3 .wk-btn,.cz3 .wk-seg button{min-height:48px;font-size:1rem;padding:.35rem .85rem}' +
      '.cz3-fig{max-width:460px;margin:0 auto}.cz3-fig svg{display:block;width:100%;height:auto}.cz3-row{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.6rem}' +
      '.cz3-zbtn{border-width:3px !important}.cz3-card{display:flex;gap:.6rem;align-items:center;margin-top:.6rem;padding:.4rem .6rem;border-radius:14px;background:#fff;border:2px solid var(--line)}' +
      '.cz3-card svg{height:auto;flex:none;min-width:0}.cz3-bar{height:14px;border-radius:7px;background:#e2e8f0;overflow:hidden;margin-top:.3rem}.cz3-bar>span{display:block;height:100%;background:#f97316}');
    var wrap = h('div.cz3');
    host.appendChild(wrap);

    function seg(label, options, get, set, role) {
      var box = h('div.wk-seg', { role: 'group', 'data-role': role });
      function draw() {
        KL.ui.clear(box);
        options.forEach(function (o) {
          box.appendChild(h('button', { type: 'button', 'aria-pressed': get() === o.value ? 'true' : 'false', 'data-value': String(o.value),
            onclick: function () { set(o.value); draw(); } }, bi(o.label)));
        });
      }
      draw();
      return h('div.wk-group', null, [bi(label, 'span', 'wk-label'), box]);
    }
    wrap.appendChild(h('div.wk-controls', null, [seg({ vi: 'Chọn trò chơi', en: 'Choose a game' }, [
      { value: 'zones', label: { vi: '1. Các đới', en: '1. The zones' } },
      { value: 'sun', label: { vi: '2. Chùm nắng', en: '2. Sunbeams' } },
      { value: 'home', label: { vi: '3. Về nhà', en: '3. Animal homes' } },
      { value: 'vietnam', label: { vi: '4. Việt Nam', en: '4. Viet Nam' } }
    ], function () { return st.mode; }, function (v) { st.mode = v; st.msg = null; render(); }, 'mode')]));

    var fig = h('div.cz3-fig', { role: 'img', 'data-role': 'globe' });
    fig.addEventListener('click', function (e) {
      var t = e.target;
      while (t && t !== fig && !(t.getAttribute && t.getAttribute('data-zone'))) t = t.parentNode;
      if (t && t !== fig) tapZone(t.getAttribute('data-zone'));
    });
    wrap.appendChild(fig);
    var zoneRow = h('div.cz3-row', { 'data-role': 'zone-buttons' });
    ORDER.forEach(function (id) {
      var z = model.zone(id);
      zoneRow.appendChild(h('button.wk-btn.cz3-zbtn', { type: 'button', 'data-zone': id, style: 'border-color:' + C.zoneLine[z.kind] + ';background:' + C.zone[z.kind],
        onclick: function () { tapZone(id); } }, bi(model.zoneName(id))));
    });
    wrap.appendChild(h('div.wk-group', null, [bi({ vi: 'Bấm vào một đới trên quả địa cầu hoặc ở đây (từ bắc xuống nam)', en: 'Tap a zone on the globe or here (north to south)' }, 'span', 'wk-label'), zoneRow]));
    var extra = h('div.cz3-row', { 'data-role': 'extra' });
    var card = h('div', { 'data-role': 'card' });
    var out = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    [extra, card, out, msg].forEach(function (x) { wrap.appendChild(x); });

    function iconSvg(ids, labels) {
      var W = 170, w = W * ids.length, s = '<svg viewBox="0 0 ' + w + ' 156" xmlns="http://www.w3.org/2000/svg" style="width:' + (ids.length > 1 ? 100 : 46) + '%;max-width:' + (W * ids.length * 1.2) + 'px">';
      ids.forEach(function (id, i) {
        s += art(id, W / 2 + W * i, 50, 1.05);
        if (labels) s += T(W / 2 + W * i, 112, labels[i].vi, labels[i].en, { size: Math.min(30, Math.floor((W - 8) / (labels[i].vi.length * 0.56))), weight: 800, fill: C.ink });   // longest name (Chim cánh cụt) shrinks to fit its 170-wide slot
      });
      return s + '</svg>';
    }
    function setHtml(node, markup) { node.innerHTML = markup; var svg = node.querySelector('svg'); if (svg) { svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('class', 'kl-svg'); } return node; }

    function tapZone(id) {
      if (st.mode === 'zones') {
        st.zone = id; st.seen[id] = true;
        if (Object.keys(st.seen).length === 5) ctx.done('zones');
      } else if (st.mode === 'sun') {
        // tapping a zone moves the beam towards it
        var z = model.zone(id), target = z.kind === 'hot' ? 0 : z.kind === 'temperate' ? 30 : 60;
        if (z.hemi === 'south') target = -target;
        st.beam = BEAM_STEPS.indexOf(target);
        beamMoved();
      } else if (st.mode === 'home') {
        var a = ANIMAL_ORDER[st.animal];
        if (!a) return;
        var name = ANIMALS[a].name;
        if (model.fits(a, id)) {
          st.placed[a] = true; st.animal++;
          st.msg = { ok: true, vi: 'Đúng rồi! ' + name.vi + ' sống ở ' + model.zoneName(id).vi.toLowerCase() + '.', en: 'Yes! The ' + name.en.toLowerCase() + ' lives in the ' + model.zoneName(id).en.toLowerCase() + '.' };
          if (st.animal >= ANIMAL_ORDER.length) { st.msg = null; ctx.done('home'); }
        } else st.msg = { ok: false, vi: wrongHome(a, id).vi, en: wrongHome(a, id).en };
      } else if (st.mode === 'vietnam') {
        if (!st.vnHemi) { st.msg = { ok: false, vi: 'Trước hết, con chọn bán cầu ở nút bên dưới nhé.', en: 'First choose the hemisphere with the buttons below.' }; }
        else if (id === model.vietnamZone()) { st.vnDone = true; st.msg = { ok: true, vi: 'Đúng! Việt Nam nằm trong đới nóng, ở bán cầu Bắc. Vì vậy nước ta nóng nhiều tháng trong năm.', en: 'Yes! Viet Nam is in the hot zone, in the Northern Hemisphere. That is why it is warm for most of the year.' }; ctx.done('vietnam'); }
        else st.msg = { ok: false, vi: 'Chưa đúng. Con nhìn hình đỏ của Việt Nam, phần đó nằm trong dải màu cam ở giữa, gần xích đạo.', en: 'Not yet. Look at the red shape of Viet Nam: it sits in the orange band in the middle, near the equator.' };
      }
      render();
    }
    function wrongHome(a, id) {
      var right = model.zone(model.home(a)), z = model.zone(id);
      if (right.kind === z.kind) return { vi: 'Gần đúng! Đây cũng là ' + KINDS[z.kind].name.vi.toLowerCase() + ', nhưng ở ' + SIDE[z.hemi].vi + '. ' + ANIMALS[a].name.vi + ' sống ở ' + SIDE[right.hemi].vi + '. Thử đới bên kia xích đạo.',
        en: 'Close! This is also a ' + KINDS[z.kind].name.en.toLowerCase() + ', but ' + SIDE[z.hemi].en + '. The ' + ANIMALS[a].name.en.toLowerCase() + ' lives ' + SIDE[right.hemi].en + '. Try the zone across the equator.' };
      if (right.kind === 'cold') return { vi: ANIMALS[a].name.vi + ' cần nơi băng tuyết rất lạnh. Đới này ấm quá.', en: 'The ' + ANIMALS[a].name.en.toLowerCase() + ' needs a very cold place with ice and snow. This zone is too warm.' };
      if (right.kind === 'hot') return { vi: 'Voi cần nơi nóng quanh năm, có nhiều cây cỏ. Đới này lạnh quá.', en: 'Elephants need a place that is hot all year, with lots of plants. This zone is too cold.' };
      return { vi: ANIMALS[a].name.vi + ' sống ở nơi không quá nóng, không quá lạnh. Thử một đới ôn hoà.', en: 'The ' + ANIMALS[a].name.en.toLowerCase() + ' lives where it is not too hot and not too cold. Try a temperate zone.' };
    }
    function beamMoved() {
      var lat = BEAM_STEPS[st.beam];
      st.beamSeen[lat] = true;
      if (st.beamSeen[0] && (st.beamSeen[60] || st.beamSeen[-60])) ctx.done('sun');
    }

    function render() {
      setHtml(fig, svgMarkup(st));
      fig.setAttribute('aria-label', KL.i18n.plain({ vi: 'Quả địa cầu tô năm đới khí hậu: đới lạnh, đới ôn hoà, đới nóng, đới ôn hoà, đới lạnh, từ bắc xuống nam.', en: 'A globe coloured in five climate zones: cold, temperate, hot, temperate, cold, from north to south.' }));
      Array.prototype.forEach.call(zoneRow.querySelectorAll('button'), function (b) {
        var id = b.getAttribute('data-zone');
        b.setAttribute('aria-pressed', (st.mode === 'zones' && st.zone === id) ? 'true' : 'false');
      });
      KL.ui.clear(extra); KL.ui.clear(card); KL.ui.clear(out);
      var m;
      if (st.mode === 'zones') {
        if (!st.zone) m = { vi: 'Bấm vào từng đới để xem nóng hay lạnh, có con vật và cây gì. Có tất cả 5 đới.', en: 'Tap each zone to see if it is hot or cold, and which animals and plants live there. There are 5 zones.' };
        else {
          var z = model.zone(st.zone), k = KINDS[z.kind], lv = LIVES[st.zone];
          out.appendChild(bi(model.zoneName(st.zone), 'span', 'wk-value'));
          out.appendChild(bi(k.feel, 'span', 'wk-value'));
          var ids = lv.animals.concat(lv.plants);
          card.appendChild(setHtml(h('div.cz3-card'), iconSvg(ids, ids.map(function (i) { return (ANIMALS[i] || PLANTS[i]).name; }))));
          var seen = Object.keys(st.seen).length;
          m = seen < 5 ? { vi: 'Con đã xem ' + seen + ' trên 5 đới. ' + (z.kind === 'hot' ? 'Hình đỏ là Việt Nam, nằm trong đới nóng.' : 'Đới này có một đới anh em ở bên kia xích đạo.'),
            en: 'You have looked at ' + seen + ' of the 5 zones. ' + (z.kind === 'hot' ? 'The red shape is Viet Nam, in the hot zone.' : 'This zone has a twin on the other side of the equator.') }
            : { vi: 'Đủ 5 đới rồi: 1 đới nóng ở giữa, 2 đới ôn hoà, 2 đới lạnh ở hai cực. Hai nửa giống nhau như soi gương.', en: 'All 5 zones: 1 hot zone in the middle, 2 temperate zones, 2 cold zones at the poles. The two halves match like a mirror.' };
        }
      } else if (st.mode === 'sun') {
        var lat = BEAM_STEPS[st.beam], strong = model.strength(lat);
        extra.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'north', disabled: st.beam >= BEAM_STEPS.length - 1 ? 'disabled' : null,
          onclick: function () { if (st.beam < BEAM_STEPS.length - 1) { st.beam++; beamMoved(); render(); } } }, bi({ vi: 'Lên phía bắc', en: 'Move north' })));
        extra.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'south', disabled: st.beam <= 0 ? 'disabled' : null,
          onclick: function () { if (st.beam > 0) { st.beam--; beamMoved(); render(); } } }, bi({ vi: 'Xuống phía nam', en: 'Move south' })));
        var where = lat === 0 ? { vi: 'xích đạo', en: 'the equator' } : Math.abs(lat) === 30 ? { vi: 'giữa xích đạo và cực', en: 'halfway to a pole' } : { vi: 'gần cực', en: 'near a pole' };
        out.appendChild(bi({ vi: 'Chùm nắng chiếu vào: ' + where.vi, en: 'The beam shines on: ' + where.en }, 'span', 'wk-value'));
        var bar = h('div', null, [bi({ vi: 'Nắng trên mỗi chỗ đất', en: 'Sunshine on each piece of ground' }, 'span', 'wk-label'),
          h('div.cz3-bar', { 'data-role': 'strength', 'data-value': String(Math.round(strong * 100)) }, [h('span', { style: 'width:' + Math.round(strong * 100) + '%' })])]);
        card.appendChild(bar);
        m = lat === 0 ? { vi: 'Ở xích đạo, 3 tia nắng chiếu gần như thẳng, dồn vào một vệt ngắn. Nắng đậm nên rất nóng.', en: 'At the equator the 3 sunbeams hit almost straight on and crowd into a short patch. Strong sun, so it is very hot.' }
          : Math.abs(lat) === 30 ? { vi: 'Vẫn 3 tia nắng ấy, nhưng chiếu hơi xiên. Vệt nắng dài hơn, nên mỗi chỗ ấm ít hơn.', en: 'The same 3 sunbeams, but a little slanted. The patch is longer, so each spot gets less warmth.' }
          : { vi: 'Gần cực, 3 tia nắng chiếu xiên và trải ra một vệt rất dài. Nắng loãng ra nên lạnh.', en: 'Near a pole the 3 sunbeams are slanted and spread over a very long patch. The sunshine is thin, so it is cold.' };
      } else if (st.mode === 'home') {
        var a = ANIMAL_ORDER[st.animal];
        if (a) {
          card.appendChild(setHtml(h('div.cz3-card', { 'data-role': 'animal', 'data-value': a }), iconSvg([a])));
          card.firstChild.appendChild(bi({ vi: ANIMALS[a].name.vi + ' sống ở đới nào? Bấm vào đới đó.', en: 'Where does the ' + ANIMALS[a].name.en.toLowerCase() + ' live? Tap its zone.' }, 'b'));
        }
        out.appendChild(bi({ vi: 'Đã về nhà: ' + Object.keys(st.placed).length + '/' + ANIMAL_ORDER.length, en: 'Home: ' + Object.keys(st.placed).length + '/' + ANIMAL_ORDER.length }, 'span', 'wk-value'));
        extra.appendChild(h('button.wk-btn', { type: 'button', 'data-role': 'again', onclick: function () { st.placed = {}; st.animal = 0; st.msg = null; render(); } }, bi({ vi: 'Chơi lại', en: 'Play again' })));
        m = st.msg || (a ? { vi: 'Đưa từng con vật về đúng đới khí hậu.', en: 'Take each animal back to its own zone.' }
          : { vi: 'Cả 5 con vật đã về nhà. Gấu trắng ở tận phía bắc, chim cánh cụt ở tận phía nam nên không bao giờ gặp nhau.', en: 'All 5 animals are home. The polar bear is far in the north and the penguin far in the south: they never meet.' });
      } else {
        extra.appendChild(seg({ vi: 'Việt Nam ở bán cầu nào?', en: 'Which hemisphere is Viet Nam in?' }, [
          { value: 'north', label: { vi: 'Bán cầu Bắc', en: 'Northern Hemisphere' } },
          { value: 'south', label: { vi: 'Bán cầu Nam', en: 'Southern Hemisphere' } }
        ], function () { return st.vnHemi; }, function (v) {
          st.vnHemi = v;
          st.msg = v === 'north' ? { ok: true, vi: 'Đúng! Việt Nam ở phía trên đường xích đạo, tức là ở bán cầu Bắc. Giờ bấm vào đới có Việt Nam.', en: 'Yes! Viet Nam is above the equator, so it is in the Northern Hemisphere. Now tap the zone that has Viet Nam.' }
            : { ok: false, vi: 'Chưa đúng. Đường đỏ nét đứt là xích đạo. Việt Nam nằm phía trên đường ấy, gần cực Bắc hơn.', en: 'Not yet. The red dashed line is the equator. Viet Nam is above it, closer to the North Pole.' };
          render();
        }, 'hemisphere'));
        m = st.msg || { vi: 'Hình đỏ là Việt Nam. Con tìm xem nước ta ở bán cầu nào, đới nào.', en: 'The red shape is Viet Nam. Find which hemisphere and which zone it is in.' };
      }
      KL.ui.clear(msg).appendChild(bi(m));
      msg.setAttribute('data-ok', m && m.ok === false ? 'false' : 'true');
    }
    render();
    return { destroy: function () {} };
  }
  globeWidget.model = model;
  KL.registerWidget('s3-climate-zones/globe', globeWidget);
})(typeof window !== 'undefined' ? window : globalThis);

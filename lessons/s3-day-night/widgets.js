/* [Sonnet-C] s3-day-night widgets.
 *
 * "s3-day-night/spin-earth": the Earth seen from above the North Pole. The Sun is on the left and always lights
 * the half of the Earth that faces it. The child turns the Earth (slider, buttons, drag or auto-spin) and watches
 * two friends: "me" (Viet Nam) and a friend on the opposite side of the Earth.
 *
 * Pure model (illustrative, stated as a model in the lesson):
 *   angle theta = how far the Earth has turned, counter-clockwise seen from above the North Pole
 *               (that is the direction west -> east).
 *   "Me" starts facing the Sun (noon) at theta = 0. The friend starts on the far side (midnight).
 *   local solar hour  h = 12 + (phi - 180) / 15,  phi = angle of the person's position (maths convention)
 *   daytime = 6 < h < 18   (model: a half Earth is lit; the real length of daylight changes with seasons)
 *   the friend is exactly 12 hours away, so one of the two is always in the dark side or on the edge.
 * Exposed as KL.widgets['s3-day-night/spin-earth'].model for unit tests.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PHASES = {
    sunrise:   { vi: 'Gần bình minh', en: 'Near sunrise' },   morning: { vi: 'Buổi sáng', en: 'Morning' },
    noon:      { vi: 'Trưa', en: 'Noon' },            afternoon: { vi: 'Buổi chiều', en: 'Afternoon' },
    sunset:    { vi: 'Gần hoàng hôn', en: 'Near sunset' },     evening: { vi: 'Buổi tối', en: 'Evening' },
    midnight:  { vi: 'Nửa đêm', en: 'Midnight' },     night: { vi: 'Đêm khuya', en: 'Late night' }
  };

  function mod(a, n) { return ((a % n) + n) % n; }

  var model = {
    PHASES: PHASES, mod: mod,
    /** Angle of the person's position on the Earth (degrees, maths convention: 0 = right, 90 = up, 180 = left = towards the Sun). */
    position: function (theta, who) { return mod(180 + theta + (who === 'friend' ? 180 : 0), 360); },
    /** Local solar hour 0..24 for the person. */
    hour: function (theta, who) { return mod(12 + (model.position(theta, who) - 180) / 15, 24); },
    isDay: function (hour) { return hour > 6 && hour < 18; },
    /** Sky brightness 0..1 (smooth, so dawn and dusk are gradual). */
    brightness: function (hour) {
      var c = Math.cos((hour - 12) * 15 * Math.PI / 180);
      return Math.max(0, Math.min(1, (c + 0.12) / 0.3));
    },
    phase: function (h) {
      if (h >= 5.5 && h < 6.5) return 'sunrise';
      if (h >= 6.5 && h < 11) return 'morning';
      if (h >= 11 && h < 13) return 'noon';
      if (h >= 13 && h < 17.5) return 'afternoon';
      if (h >= 17.5 && h < 18.5) return 'sunset';
      if (h >= 18.5 && h < 23) return 'evening';
      if (h >= 23 || h < 1) return 'midnight';
      return 'night';
    },
    /** Angle theta (0..360) at which "me" has the given local hour. */
    thetaForHour: function (hour) { return mod((hour - 12) * 15, 360); },
    /** Do both people see the Sun at the same moment? (never) */
    bothSeeSun: function (theta) { return model.isDay(model.hour(theta, 'me')) && model.isDay(model.hour(theta, 'friend')); },
    /** Where the Sun is drawn in a sky panel: null at night, else {t: 0..1 east to west, height: 0..1}. */
    sunInSky: function (hour) {
      if (!(hour >= 6 && hour <= 18)) return null;
      var t = (hour - 6) / 12;
      return { t: t, height: Math.sin(Math.PI * t) };
    },
    /** Shortest signed turn from a to b in degrees (-180..180). */
    delta: function (a, b) { return mod(b - a + 180, 360) - 180; },
    clock: function (hour) {
      var m = Math.floor(mod(hour, 24) * 60 + 0.5) % 1440;
      var hh = Math.floor(m / 60), mm = m % 60;
      return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
    }
  };

  function spinEarth(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var W = 640, H = 430, CX = 400, CY = 160, R = 95;
    var theta = 0, total = 0, spinning = false, seen = {}, lastKey = null;
    var done = { sunrise: false, midnight: false };
    var reduce = S.reducedMotion();
    var ME = '#dc2626', FR = '#2563eb';

    KL.ui.addStyle('s3-day-night', '.dn-legend{display:flex;flex-wrap:wrap;gap:.4rem .9rem;margin-top:.5rem;font-weight:800;font-size:.85rem}' +
      '.dn-chip{display:inline-flex;align-items:center;gap:.35rem}.dn-dot{width:14px;height:14px;border-radius:50%;display:inline-block}' +
      '.dn-btn{min-height:48px;font-size:1rem}.dn-both{margin-top:.5rem;padding:.5rem .8rem;border-radius:12px;background:#fff;border:2px solid var(--line);font-weight:800}' +
      '.dn-both b{color:#dc2626}.dn-row{display:flex;gap:.6rem;align-items:center;flex-wrap:wrap}.dn-row .wk-range{flex:1;min-width:180px}');

    var svg = S.create(W, H, { alt: { vi: 'Trái Đất nhìn từ phía trên cực Bắc. Mặt Trời ở bên trái, chiếu sáng nửa Trái Đất. Hai bạn nhỏ đứng ở hai phía đối diện nhau.', en: 'The Earth seen from above the North Pole. The Sun is on the left and lights half of the Earth. Two children stand on opposite sides.' } });
    var arrowSun = S.arrowMarker(svg, '#f59e0b'), arrowRot = S.arrowMarker(svg, '#15803d');
    svg.appendChild(el('defs', null, [el('clipPath', { id: 'dn-earth-clip' }, [el('circle', { cx: CX, cy: CY, r: R })])]));
    svg.appendChild(el('rect', { x: 0, y: 0, width: W, height: 306, fill: '#f1f5f9' }));

    // Sun
    var rays = '';
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      rays += '<line x1="' + (82 + Math.cos(a) * 52).toFixed(1) + '" y1="' + (CY + Math.sin(a) * 52).toFixed(1) + '" x2="' + (82 + Math.cos(a) * 70).toFixed(1) + '" y2="' + (CY + Math.sin(a) * 70).toFixed(1) + '" stroke="#f59e0b" stroke-width="6" stroke-linecap="round"/>';
    }
    var sun = el('g'); sun.innerHTML = rays + '<circle cx="82" cy="' + CY + '" r="44" fill="#fbbf24" stroke="#f59e0b" stroke-width="5"/>';
    svg.appendChild(sun);
    svg.appendChild(S.biText(82, CY + 98, { vi: 'Mặt Trời', en: 'Sun' }, { size: 17, weight: 800, fill: '#92400e' }));
    [-60, -30, 0, 30, 60].forEach(function (dy) {
      svg.appendChild(el('line', { x1: 160, y1: CY + dy, x2: 262, y2: CY + dy, stroke: '#f59e0b', 'stroke-width': 4, 'stroke-dasharray': '10 8', 'stroke-linecap': 'round', 'marker-end': arrowSun }));
    });

    // Earth: ocean disc, turning surface, night half, markers
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: R, fill: '#93c5fd', stroke: '#1e3a8a', 'stroke-width': 4 }));
    var surface = el('g', { 'clip-path': 'url(#dn-earth-clip)' });
    var surfaceTurn = el('g');
    [ 'M-60,-52 C-40,-80 -8,-70 -4,-44 C0,-24 -30,-18 -46,-28 C-58,-34 -66,-40 -60,-52 Z',
      'M20,-10 C44,-24 76,-10 72,16 C68,40 40,58 22,40 C8,26 6,2 20,-10 Z',
      'M-70,24 C-52,10 -30,18 -26,40 C-22,62 -44,74 -62,62 C-76,52 -80,36 -70,24 Z',
      'M30,-70 C48,-76 62,-64 56,-52 C48,-44 34,-48 30,-70 Z' ].forEach(function (d) {
      surfaceTurn.appendChild(el('path', { d: d, fill: '#86efac', stroke: '#16a34a', 'stroke-width': 3, 'stroke-linejoin': 'round' }));
    });
    surface.appendChild(surfaceTurn);
    svg.appendChild(surface);
    svg.appendChild(el('path', { d: 'M' + CX + ',' + (CY - R) + ' A' + R + ',' + R + ' 0 0 1 ' + CX + ',' + (CY + R) + ' Z', fill: 'rgba(15,23,42,0.58)' }));
    svg.appendChild(el('line', { x1: CX, y1: CY - R - 14, x2: CX, y2: CY + R + 14, stroke: '#475569', 'stroke-width': 2.5, 'stroke-dasharray': '6 6' }));
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: R, fill: 'none', stroke: '#1e3a8a', 'stroke-width': 4 }));

    var markers = el('g');
    function marker(color, angleDeg) {
      var g = el('g', { transform: 'rotate(' + angleDeg + ')' });
      g.appendChild(el('line', { x1: R, y1: 0, x2: R + 20, y2: 0, stroke: color, 'stroke-width': 5, 'stroke-linecap': 'round' }));
      g.appendChild(el('circle', { cx: R + 30, cy: 0, r: 11, fill: color, stroke: '#ffffff', 'stroke-width': 3 }));
      return g;
    }
    var markerTurn = el('g');
    markerTurn.appendChild(marker(ME, 180)); markerTurn.appendChild(marker(FR, 0));
    markers.appendChild(markerTurn);
    svg.appendChild(markers);

    var pole = el('g'); pole.setAttribute('style', 'paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round');
    pole.appendChild(S.biText(CX, CY + 24, { vi: 'cực Bắc', en: 'North Pole' }, { size: 13, weight: 800, fill: '#1e293b' }));
    svg.appendChild(el('circle', { cx: CX, cy: CY, r: 5, fill: '#1e293b' }));
    svg.appendChild(pole);

    // rotation arrow (counter-clockwise seen from above) and captions
    svg.appendChild(el('path', { d: S.arcPath(448, 34, 12, 30, 300), fill: 'none', stroke: '#15803d', 'stroke-width': 5, 'stroke-linecap': 'round', 'marker-end': arrowRot }));
    svg.appendChild(S.biText(W - 12, 30, { vi: 'Quay từ tây sang đông', en: 'Turns west to east' }, { size: 16, weight: 800, anchor: 'end', fill: '#15803d' }));
    svg.appendChild(S.biText(14, 26, { vi: 'Nhìn từ phía trên cực Bắc xuống', en: 'Seen from above the North Pole' }, { size: 15, weight: 700, anchor: 'start', fill: '#334155' }));
    svg.appendChild(S.biText(W - 12, 296, { vi: 'Hình không đúng tỉ lệ', en: 'Not to scale' }, { size: 13, anchor: 'end', fill: '#64748b' }));

    var hit = el('circle', { cx: CX, cy: CY, r: R, fill: 'transparent', 'data-role': 'earth', style: 'cursor:grab' });
    svg.appendChild(hit);

    // sky panels
    function panel(x, color, title) {
      var g = el('g', { transform: 'translate(' + x + ' 316)' });
      var skyR = el('rect', { x: 0, y: 0, width: 290, height: 106, rx: 12, fill: '#7dd3fc', stroke: color, 'stroke-width': 4 });
      var stars = el('g');
      [[34, 20], [80, 40], [124, 16], [170, 36], [222, 18], [246, 46], [60, 58], [196, 60]].forEach(function (s) { stars.appendChild(el('circle', { cx: s[0], cy: s[1], r: 2.4, fill: '#fff' })); });
      var sunD = el('circle', { r: 12, fill: '#fde047', stroke: '#f59e0b', 'stroke-width': 3 });
      var ground = el('rect', { x: 2, y: 74, width: 286, height: 30, rx: 8, fill: '#4d7c0f' });
      var kid = el('g', { transform: 'translate(145 74)' });
      kid.innerHTML = '<line x1="0" y1="0" x2="0" y2="-16" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-23" r="7" fill="#fcd34d" stroke="#1e293b" stroke-width="2.5"/>' +
        '<line x1="0" y1="-12" x2="-8" y2="-5" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/><line x1="0" y1="-12" x2="8" y2="-5" stroke="#1e293b" stroke-width="3" stroke-linecap="round"/>';
      var east = S.biText(32, 88, { vi: 'Đông', en: 'East' }, { size: 13, weight: 800, fill: '#ecfccb', gap: 11 });
      var west = S.biText(258, 88, { vi: 'Tây', en: 'West' }, { size: 13, weight: 800, fill: '#ecfccb', gap: 11 });
      var head = el('g'); head.setAttribute('style', 'paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round');
      head.appendChild(S.biText(10, 20, title, { size: 15, weight: 800, anchor: 'start', fill: color }));
      var time = el('g'); time.setAttribute('style', 'paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round');
      [skyR, stars, sunD, ground, kid, east, west, head, time].forEach(function (n) { g.appendChild(n); });
      svg.appendChild(g);
      return { sky: skyR, stars: stars, sun: sunD, time: time };
    }
    var pMe = panel(20, ME, { vi: 'Chỗ con', en: 'You' });
    var pFr = panel(330, FR, { vi: 'Chỗ bạn', en: 'Friend' });

    function mix(c1, c2, t) {
      function p(c) { return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)]; }
      var a = p(c1), b = p(c2);
      return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join(',') + ')';
    }
    function drawPanel(pn, hour) {
      var b = model.brightness(hour), ph = model.phase(hour);
      var color = mix('#172554', '#7dd3fc', b);
      if (ph === 'sunrise' || ph === 'sunset') color = mix('#7c3aed', '#fb923c', 0.5 + 0.5 * b);
      pn.sky.setAttribute('fill', color);
      pn.stars.setAttribute('opacity', (1 - b).toFixed(2));
      var s = model.sunInSky(hour);
      if (s) { pn.sun.setAttribute('visibility', 'visible'); pn.sun.setAttribute('cx', (26 + s.t * 218).toFixed(1)); pn.sun.setAttribute('cy', (74 - 8 - s.height * 46).toFixed(1)); }
      else pn.sun.setAttribute('visibility', 'hidden');
      S.clear(pn.time);
      pn.time.appendChild(S.biText(280, 20, { vi: model.clock(hour) + ' ' + PHASES[ph].vi, en: model.clock(hour) + ' ' + PHASES[ph].en }, { size: 15, weight: 800, anchor: 'end', fill: '#1e293b' }));
    }

    // controls
    var slider = h('input.wk-range', { type: 'range', min: 0, max: 359, step: 1, value: 0, 'data-role': 'angle', 'aria-label': KL.i18n.plain({ vi: 'Góc quay của Trái Đất', en: 'How far the Earth has turned' }) });
    slider.addEventListener('input', function () { update(parseFloat(slider.value), true); });
    var spinBtn = h('button.wk-btn.dn-btn', { type: 'button', 'data-role': 'spin', 'aria-pressed': 'false', onclick: function () { spinning = !spinning; drawSpin(); } });
    function drawSpin() { spinBtn.setAttribute('aria-pressed', spinning ? 'true' : 'false'); KL.ui.clear(spinBtn).appendChild(bi(spinning ? { vi: 'Dừng', en: 'Stop' } : { vi: 'Quay', en: 'Spin' })); }
    var jumpBox = h('div.wk-seg', { role: 'group', 'data-role': 'jump' });
    [{ v: 6, l: { vi: 'Bình minh', en: 'Sunrise' } }, { v: 12, l: { vi: 'Trưa', en: 'Noon' } }, { v: 18, l: { vi: 'Hoàng hôn', en: 'Sunset' } }, { v: 0, l: { vi: 'Nửa đêm', en: 'Midnight' } }].forEach(function (j) {
      jumpBox.appendChild(h('button.dn-btn', { type: 'button', 'data-value': String(j.v), onclick: function () { spinning = false; drawSpin(); update(model.thetaForHour(j.v), false, true); } }, bi(j.l)));
    });
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var both = h('div.dn-both', { 'data-role': 'both' });
    function chip(color, text) { return h('span.dn-chip', null, [h('span.dn-dot', { style: 'background:' + color }), bi(text)]); }
    var legend = h('div.dn-legend', null, [chip(ME, { vi: 'Con (Việt Nam)', en: 'You (Viet Nam)' }), chip(FR, { vi: 'Bạn ở phía đối diện', en: 'A friend on the opposite side' })]);
    var note = bi({ vi: 'Đây là mô hình. Giờ trong hình là giờ Mặt Trời theo mô hình, hơi khác giờ ở đồng hồ thật. Mặt Trời thật to và xa hơn rất nhiều so với hình vẽ. Trời sáng dần trước bình minh và tối dần sau hoàng hôn: đó là chạng vạng.', en: 'This is a model. The hours are "Sun time" in the model, a little different from real clocks. The real Sun is much bigger and much further away than in the drawing. The sky brightens before sunrise and darkens after sunset: that is twilight.' }, 'p', 'muted');
    [svg, legend,
      h('div.wk-group', null, [bi({ vi: 'Quay Trái Đất: kéo thanh trượt, kéo quả cầu, hoặc bấm nút', en: 'Turn the Earth: drag the slider, drag the globe, or press a button' }, 'span', 'wk-label'),
        h('div.dn-row', null, [slider, spinBtn])]),
      h('div.wk-group', null, [bi({ vi: 'Nhảy tới lúc (giờ ở chỗ con)', en: 'Jump to (time where you are)' }, 'span', 'wk-label'), jumpBox]),
      readout, msg, both, note].forEach(function (n) { host.appendChild(n); });
    drawSpin();

    S.drag(svg, hit, {
      start: function (pt) { dragA = angleOf(pt); },
      move: function (pt) { var a = angleOf(pt); update(theta + model.delta(dragA, a), true); dragA = a; },
      end: function () {},
      key: function (dx) { update(theta + (dx > 0 ? 5 : -5), true); }
    });
    var dragA = 0;
    function angleOf(pt) { return Math.atan2(-(pt.y - CY), pt.x - CX) * 180 / Math.PI; }

    function update(newTheta, user, jumped) {
      newTheta = model.mod(newTheta, 360);
      var d = model.delta(theta, newTheta);
      if (!jumped && d > 0) total += d;
      theta = newTheta;
      slider.value = String(Math.floor(theta) % 360);
      draw();
      var hMe = model.hour(theta, 'me');
      seen[Math.floor(hMe)] = true;
      var ph = model.phase(hMe);
      if (user !== undefined || true) {
        if (ph === 'sunrise' && !done.sunrise) { done.sunrise = true; ctx.done('sunrise'); }
        if (ph === 'midnight' && !done.midnight) { done.midnight = true; ctx.done('midnight'); }
      }
      if (total >= 360) ctx.done('turn');
      if (Object.keys(seen).length >= 12) ctx.done('both');
    }

    function draw() {
      var tf = 'translate(' + CX + ' ' + CY + ') rotate(' + (-theta).toFixed(2) + ')';
      surfaceTurn.setAttribute('transform', tf);
      markerTurn.setAttribute('transform', tf);
      var hMe = model.hour(theta, 'me'), hFr = model.hour(theta, 'friend');
      drawPanel(pMe, hMe); drawPanel(pFr, hFr);
      var phMe = model.phase(hMe), phFr = model.phase(hFr);
      var key = phMe + '|' + phFr + '|' + model.clock(hMe);
      if (key !== lastKey) {
        lastKey = key;
        KL.ui.clear(readout);
        readout.appendChild(h('span.wk-value', { style: 'color:' + ME }, bi({ vi: 'Chỗ con: ' + model.clock(hMe) + ', ' + PHASES[phMe].vi.toLowerCase(), en: 'You: ' + model.clock(hMe) + ', ' + PHASES[phMe].en.toLowerCase() })));
        readout.appendChild(h('span.wk-value', { style: 'color:' + FR }, bi({ vi: 'Chỗ bạn: ' + model.clock(hFr) + ', ' + PHASES[phFr].vi.toLowerCase(), en: 'Friend: ' + model.clock(hFr) + ', ' + PHASES[phFr].en.toLowerCase() })));
        var text;
        if (phMe === 'sunrise') text = { vi: 'Bình minh ở chỗ con: nơi con đứng vừa đi vào vùng sáng, ở phía đông. Bên kia Trái Đất đang là hoàng hôn.', en: 'Sunrise where you are: your spot is just entering the lit half, on the east side. On the far side it is sunset.' };
        else if (phMe === 'sunset') text = { vi: 'Hoàng hôn ở chỗ con: nơi con đứng sắp đi vào vùng tối, ở phía tây. Bên kia Trái Đất đang là bình minh.', en: 'Sunset where you are: your spot is about to enter the dark half, on the west side. On the far side it is sunrise.' };
        else if (model.isDay(hMe)) text = { vi: 'Chỗ con là ban ngày vì đang quay về phía Mặt Trời. Chỗ bạn ở phía đối diện nên là ban đêm.', en: 'It is day where you are, because you face the Sun. Your friend is on the opposite side, so it is night there.' };
        else text = { vi: 'Chỗ con là ban đêm vì đang quay lưng với Mặt Trời. Chỗ bạn ở phía đối diện nên là ban ngày.', en: 'It is night where you are, because you face away from the Sun. Your friend is on the opposite side, so it is day there.' };
        KL.ui.clear(msg).appendChild(bi(text));
        KL.ui.clear(both).appendChild(h('span', null, [bi({ vi: 'Cả hai bạn cùng thấy Mặt Trời cùng lúc? ', en: 'Both children see the Sun at the same time? ' }, 'span'),
          bi({ vi: model.bothSeeSun(theta) ? 'CÓ' : 'KHÔNG', en: model.bothSeeSun(theta) ? 'YES' : 'NO' }, 'b')]));
      }
    }

    function frame(dt) {
      if (spinning) update(theta + (reduce ? 20 : 40) * dt, false);
    }
    update(0, false); done.sunrise = false; done.midnight = false;
    var stop = S.animate(host, frame);
    return { destroy: function () { stop(); } };
  }
  spinEarth.model = model;

  KL.registerWidget('s3-day-night/spin-earth', spinEarth);
})(typeof window !== 'undefined' ? window : globalThis);

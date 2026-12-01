/* p7-light-shadow widgets (KHTN 7 KNTT Bai 15). One lab with four parts:
 *   straight - three cards with holes: light passes only when the holes are in a straight line.
 *   beam     - parallel, convergent and divergent beams (rays are samples of a beam).
 *   shadow   - sliders for source width, lamp-to-blocker and blocker-to-screen distance; umbra and penumbra widths.
 *   energy   - lamp, solar panel, fan and black card: light carries energy; a shield stops it (illustrative levels).
 * Pure geometry is exposed as KL.widgets['p7-light-shadow/shadow-lab'].model (tests/p7-light-shadow.test.js).
 * Scale of the shadow part: 1 px = 0.5 cm (illustrative).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var SOURCE_X = 90, BLOCK_X = 290, CENTER_Y = 146, BLOCK_HALF = 32;
  var NEAR = 420, FAR = 555;
  var CM = 0.5;                 // cm per px in the shadow part
  var FOCUS = 0.7;              // convergent beam meets at 70% of the way
  var HOLE_TOL = 3;             // px
  var BLOCK = '#334155', INK = '#172554', UMBRA = '#1e293b', PENUMBRA = '#93c5fd', LIT = '#fef3c7', RAY = '#9a3412', GOLD = '#b45309';

  function project(start, edge, screenX, blockX) {
    blockX = blockX == null ? BLOCK_X : blockX;
    return start + (edge - start) * (screenX - SOURCE_X) / (blockX - SOURCE_X);
  }

  // Straight rays from a centred line source past an opaque segment. Returns half-widths of the shadow on the screen.
  function shadow(halfSource, screenX, blockX) {
    return {
      outer: project(-halfSource, BLOCK_HALF, screenX, blockX),
      inner: Math.max(0, project(halfSource, BLOCK_HALF, screenX, blockX))
    };
  }

  var model = {
    project: project,
    shadow: shadow,
    /** Width of ONE partial-shadow band (per side). With an umbra it equals sourceWidth * d2 / d1. */
    band: function (halfSource, screenX, blockX) { var e = shadow(halfSource, screenX, blockX); return e.outer - e.inner; },
    /** Ray y at fraction t (0 = source, 1 = far end) for a ray that starts at offset off. */
    beamY: function (type, off, t) {
      if (type === 'parallel') return off;
      if (type === 'convergent') return off * (1 - t / FOCUS);
      return off * t;           // divergent: all rays leave one point
    },
    beamWidth: function (type, t, half) { return 2 * Math.abs(model.beamY(type, half, t)); },
    /** Do three cards let a narrow beam through? Only when the middle hole is in line with the others. */
    passes: function (offset) { return Math.abs(offset) <= HOLE_TOL; },
    /** Illustrative light level reaching the panel: 0 none, 1 far lamp, 3 near lamp. */
    level: function (on, shielded, near) { return on && !shielded ? (near ? 3 : 1) : 0; },
    FOCUS: FOCUS, CM: CM
  };

  function lab(host, ctx) {
    var S = KL.svg, ui = KL.ui, el = S.el, h = ui.h, bi = ui.bi;
    var mode = 'straight', lastObservation;
    var st = {
      offset: 30, seenAligned: false, seenOff: false,
      beam: 'parallel', beams: {},
      half: 0, d1px: 200, d2px: 130, seenPoint: false, seenWide: false, bandMin: 1e9, bandMax: 0,
      on: true, shield: false, near: true, seenLit: false, seenShield: false
    };
    var svg = S.create(640, 302, { alt: { vi: 'Phòng thí nghiệm ánh sáng và bóng', en: 'Light and shadow lab' } });
    var scene = el('g'), out = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'observation' });
    var tabs = h('div.wk-seg'), ctrl = h('div.wk-controls'), read = h('div.wk-readout');
    var marker = S.arrowMarker(svg, RAY);
    svg.appendChild(scene);

    function add(tag, attrs) { var n = el(tag, attrs); scene.appendChild(n); return n; }
    function line(x1, y1, x2, y2, attrs) { return add('line', Object.assign({ x1: x1, y1: y1, x2: x2, y2: y2 }, attrs)); }
    function text(x, y, vi, en, size) { scene.appendChild(S.biText(x, y, { vi: vi, en: en }, { size: size || 15, fill: INK, weight: 700 })); }
    function pts(list) { return list.map(function (p) { return p.join(','); }).join(' '); }
    function ray(x1, y1, x2, y2, arrow, style) {
      var s = Object.assign({ stroke: RAY, 'stroke-width': 1.8 }, style || {});
      line(x1, y1, x2, y2, s);
      if (arrow) line(x1, y1, x1 + (x2 - x1) * 0.55, y1 + (y2 - y1) * 0.55, Object.assign({ 'marker-end': marker }, s));
    }
    function slider(role, vi, en, min, max, step, value, onInput, fmt) {
      var val = h('span.wk-value', { 'data-role': role + '-value' });
      var input = h('input.wk-range', { type: 'range', min: min, max: max, step: step, value: value, 'data-role': role, 'aria-label': KL.i18n.plain({ vi: vi, en: en }) });
      function show() { val.textContent = fmt(Number(input.value)); }
      input.addEventListener('input', function () { onInput(Number(input.value)); show(); });
      show();
      return h('div.wk-group', null, [bi({ vi: vi, en: en }, 'p', 'wk-label'), input, val]);
    }
    function toggle(role, value, vi, en, pressed, click) {
      var b = h('button.wk-btn', { type: 'button', 'data-role': role, 'data-value': value, 'aria-pressed': String(pressed), onclick: click }, bi({ vi: vi, en: en }));
      return b;
    }
    function group(vi, en, controls) { return h('div.wk-group', null, [bi({ vi: vi, en: en }, 'p', 'wk-label'), h('div.wk-seg', null, controls)]); }
    function fmt1(n) { return String(Math.round(n * 10) / 10).replace('.', ','); }
    function observe(vi, en) { lastObservation = { vi: vi, en: en }; svg.setAttribute('aria-label', KL.i18n.plain(lastObservation)); ui.clear(out).appendChild(bi(lastObservation)); }
    function legend(items) {
      ui.clear(read);
      items.forEach(function (i) { read.appendChild(bi({ vi: i[0], en: i[1] }, 'span', 'wk-value')); });
    }
    function bg() { add('rect', { width: 640, height: 302, rx: 12, fill: '#f8fafc' }); }

    /* ---------- part 1: straight line ---------- */
    var CARD_X = [190, 310, 430], HOLE = 7;
    function card(x, holeY) {
      add('rect', { x: x - 6, y: 40, width: 12, height: Math.max(0, holeY - HOLE - 40), fill: BLOCK });
      add('rect', { x: x - 6, y: holeY + HOLE, width: 12, height: Math.max(0, 252 - holeY - HOLE), fill: BLOCK });
    }
    function drawStraight() {
      var holeY = CENTER_Y + st.offset, ok = model.passes(st.offset);
      bg();
      line(70, CENTER_Y, 560, CENTER_Y, { stroke: '#cbd5e1', 'stroke-width': 1.5, 'stroke-dasharray': '6 6' });
      card(CARD_X[0], CENTER_Y); card(CARD_X[1], holeY); card(CARD_X[2], CENTER_Y);
      var endX = ok ? 556 : CARD_X[1] - 6;
      ray(86, CENTER_Y, endX, CENTER_Y, true, { 'stroke-width': 3 });
      add('circle', { cx: 78, cy: CENTER_Y, r: 10, fill: '#fde68a', stroke: GOLD, 'stroke-width': 2 });
      add('rect', { x: 556, y: CENTER_Y - 110, width: 14, height: 220, fill: ok ? LIT : '#e2e8f0', stroke: BLOCK, 'stroke-width': 2 });
      if (ok) add('circle', { cx: 563, cy: CENTER_Y, r: 7, fill: '#f59e0b' });
      else add('circle', { cx: CARD_X[1] - 12, cy: CENTER_Y, r: 5, fill: '#f59e0b' });
      text(78, 276, 'Đèn nhỏ', 'Small lamp');
      text(CARD_X[0], 276, 'Bìa 1', 'Card 1'); text(CARD_X[1], 276, 'Bìa 2', 'Card 2'); text(CARD_X[2], 276, 'Bìa 3', 'Card 3');
      text(563, 276, 'Màn', 'Screen');
      if (ok) st.seenAligned = true; else if (Math.abs(st.offset) >= 20) st.seenOff = true;
      if (st.seenAligned && st.seenOff) ctx.done('straight');
      if (ok) observe('Ba lỗ thẳng hàng nên chùm hẹp tới được màn và hiện một chấm sáng.', 'The three holes line up: the narrow beam reaches the screen and makes a bright spot.');
      else observe('Lỗ bìa 2 lệch ' + Math.abs(st.offset) * CM + ' cm nên chùm đập vào phần bìa đặc và màn không sáng.', 'Card 2’s hole is ' + Math.abs(st.offset) * CM + ' cm off: the beam hits solid card and the screen stays dark.');
      legend([['Nét đứt: đường thẳng đi qua hai lỗ ngoài', 'Dashed: straight line through the outer holes'], ['Chấm cam: nơi ánh sáng dừng lại', 'Orange dot: where the light stops']]);
    }
    function buildStraight() {
      ctrl.appendChild(slider('hole-offset', 'Dời lỗ của bìa 2 lên xuống', 'Move the hole of card 2 up or down', -40, 40, 10, st.offset,
        function (v) { st.offset = v; draw(); }, function (v) { return fmt1(v * CM) + ' cm'; }));
    }

    /* ---------- part 2: beams ---------- */
    var BEAMS = {
      parallel: ['Chùm song song có các tia không gặp nhau, bề rộng chùm giữ nguyên.', 'Parallel beam: the rays never meet and the beam keeps its width.'],
      convergent: ['Chùm hội tụ có các tia gặp nhau ở một điểm rồi tách ra, và bề rộng nhỏ dần tới điểm đó.', 'Convergent beam: the rays meet at one point and then spread; the width shrinks towards that point.'],
      divergent: ['Chùm phân kì có các tia tỏa ra từ một điểm, và bề rộng chùm tăng dần.', 'Divergent beam: the rays spread out from one point and the beam keeps widening.']
    };
    function drawBeam() {
      var X0 = 110, X1 = 560, offs = [-60, -30, 0, 30, 60], type = st.beam;
      function X(t) { return X0 + t * (X1 - X0); }
      bg();
      var top = [], bottom = [];
      for (var i = 0; i <= 20; i++) { var t = i / 20; top.push([X(t), CENTER_Y + model.beamY(type, -60, t)]); bottom.unshift([X(t), CENTER_Y + model.beamY(type, 60, t)]); }
      add('polygon', { points: pts(top.concat(bottom)), fill: '#fde68a', opacity: 0.55 });
      offs.forEach(function (o) { ray(X(0), CENTER_Y + model.beamY(type, o, 0), X(1), CENTER_Y + model.beamY(type, o, 1), true); });
      if (type === 'divergent') add('circle', { cx: X0, cy: CENTER_Y, r: 9, fill: '#fde68a', stroke: GOLD, 'stroke-width': 2 });
      else line(X0, CENTER_Y - 66, X0, CENTER_Y + 66, { stroke: GOLD, 'stroke-width': 9, 'stroke-linecap': 'round' });
      var w = model.beamWidth(type, 1, 60);
      line(X1, CENTER_Y - w / 2, X1, CENTER_Y + w / 2, { stroke: '#f59e0b', 'stroke-width': 14 });
      add('rect', { x: X1 - 7, y: CENTER_Y - 110, width: 14, height: 220, fill: 'none', stroke: BLOCK, 'stroke-width': 2 });
      if (type === 'convergent') { add('circle', { cx: X(FOCUS), cy: CENTER_Y, r: 6, fill: '#dc2626' }); text(X(FOCUS), 262, 'Điểm hội tụ', 'Meeting point'); }
      text(X0, 276, 'Nguồn', 'Source'); text(X1, 276, 'Màn', 'Screen');
      st.beams[type] = true;
      if (st.beams.parallel && st.beams.convergent && st.beams.divergent) ctx.done('beams');
      observe(BEAMS[type][0], BEAMS[type][1]);
      legend([['Nền vàng: cả chùm sáng', 'Yellow area: the whole beam'], ['Nét cam: vài tia đại diện', 'Orange lines: a few sample rays']]);
    }
    function buildBeam() {
      var b = [['parallel', 'Song song', 'Parallel'], ['convergent', 'Hội tụ', 'Convergent'], ['divergent', 'Phân kì', 'Divergent']].map(function (o) {
        return toggle('beam-type', o[0], o[1], o[2], st.beam === o[0], function () { st.beam = o[0]; draw(); });
      });
      ctrl.appendChild(group('Loại chùm sáng', 'Type of beam', b));
    }

    /* ---------- part 3: shadow ---------- */
    function drawShadow() {
      var half = st.half, blockX = SOURCE_X + st.d1px, screen = blockX + st.d2px, e = shadow(half, screen, blockX);
      function sy(v) { return Math.min(110, v); }
      function poly(hh, fill, op) {
        add('polygon', { points: pts([[blockX, CENTER_Y - BLOCK_HALF], [screen, CENTER_Y - hh], [screen, CENTER_Y + hh], [blockX, CENTER_Y + BLOCK_HALF]]), fill: fill, opacity: op });
      }
      bg();
      poly(e.outer, PENUMBRA, 0.68);
      poly(e.inner, UMBRA, 0.88);
      [-BLOCK_HALF, BLOCK_HALF].forEach(function (edge) {
        [-half, half].forEach(function (s, i) {
          if (i && !half) return;
          ray(SOURCE_X, CENTER_Y + s, screen, CENTER_Y + project(s, edge, screen, blockX), true);
        });
      });
      line(blockX, CENTER_Y - BLOCK_HALF, blockX, CENTER_Y + BLOCK_HALF, { stroke: BLOCK, 'stroke-width': 12 });
      if (half) line(SOURCE_X, CENTER_Y - half, SOURCE_X, CENTER_Y + half, { stroke: GOLD, 'stroke-width': 9, 'stroke-linecap': 'round' });
      else add('circle', { cx: SOURCE_X, cy: CENTER_Y, r: 6, fill: GOLD });
      line(screen, CENTER_Y - 110, screen, CENTER_Y + 110, { stroke: LIT, 'stroke-width': 16 });
      line(screen, CENTER_Y - sy(e.outer), screen, CENTER_Y + sy(e.outer), { stroke: PENUMBRA, 'stroke-width': 16 });
      line(screen, CENTER_Y - sy(e.inner), screen, CENTER_Y + sy(e.inner), { stroke: UMBRA, 'stroke-width': 16 });
      add('rect', { x: screen - 8, y: CENTER_Y - 110, width: 16, height: 220, fill: 'none', stroke: BLOCK, 'stroke-width': 2 });
      text(SOURCE_X, 275, 'Nguồn', 'Source'); text(blockX, 275, 'Vật chắn', 'Blocker'); text(screen, 275, 'Màn', 'Screen');

      var band = model.band(half, screen, blockX), bandCm = band * CM, umbraCm = 2 * e.inner * CM;
      if (!half) st.seenPoint = true;
      else {
        st.seenWide = true;
        st.bandMin = Math.min(st.bandMin, band); st.bandMax = Math.max(st.bandMax, band);
      }
      if (st.seenPoint && st.seenWide) ctx.done('compare-source');
      if (st.bandMax - st.bandMin >= 10) ctx.done('compare-screen');
      var d1 = st.d1px * CM, d2 = st.d2px * CM;
      read.setAttribute('data-band', String(Math.round(bandCm * 10) / 10));
      legend([
        ['Bề rộng nguồn: ' + fmt1(half) + ' cm', 'Source width: ' + fmt1(half) + ' cm'],
        ['Nguồn → vật chắn: ' + fmt1(d1) + ' cm', 'Source to blocker: ' + fmt1(d1) + ' cm'],
        ['Vật chắn → màn: ' + fmt1(d2) + ' cm', 'Blocker to screen: ' + fmt1(d2) + ' cm'],
        ['Mỗi dải nửa tối: ' + fmt1(bandCm) + ' cm', 'Each partial-shadow band: ' + fmt1(bandCm) + ' cm'],
        ['Vùng tối: ' + (e.inner > 0 ? fmt1(umbraCm) + ' cm' : 'không còn') , 'Full shadow: ' + (e.inner > 0 ? fmt1(umbraCm) + ' cm' : 'gone')]
      ]);
      if (!half) observe('Nguồn điểm thì không có dải nửa tối, nên rìa bóng sắc.', 'Point source: no partial-shadow band, so the edge is sharp.');
      else if (e.inner <= 0) observe('Nguồn rộng hơn vật chắn và màn đủ xa nên vùng tối biến mất, chỉ còn nửa tối.', 'The source is wider than the blocker and the screen is far enough: the full shadow is gone, only partial shadow remains.');
      else observe('Nguồn rộng thì ở giữa là vùng tối, hai bên là dải nửa tối rộng ' + fmt1(bandCm) + ' cm.', 'Wide source: full shadow in the middle, a partial-shadow band ' + fmt1(bandCm) + ' cm wide on each side.');
    }
    function buildShadow() {
      ctrl.appendChild(slider('source-width', 'Bề rộng nguồn sáng', 'Width of the light source', 0, 40, 4, st.half, function (v) { st.half = v; draw(); }, function (v) { return fmt1(v) + ' cm'; }));
      ctrl.appendChild(slider('lamp-gap', 'Khoảng cách nguồn → vật chắn', 'Source to blocker distance', 100, 200, 20, st.d1px, function (v) { st.d1px = v; draw(); }, function (v) { return fmt1(v * CM) + ' cm'; }));
      ctrl.appendChild(slider('screen-gap', 'Khoảng cách vật chắn → màn', 'Blocker to screen distance', 80, 280, 20, st.d2px, function (v) { st.d2px = v; draw(); }, function (v) { return fmt1(v * CM) + ' cm'; }));
    }

    /* ---------- part 4: energy ---------- */
    function drawEnergy() {
      var lvl = model.level(st.on, st.shield, st.near), lampX = st.near ? 150 : 90, panelX = 430;
      bg();
      if (st.on) {
        [[-1, 90], [1, 214]].forEach(function (p) {
          var y = p[1];
          add('polygon', { points: pts([[lampX + 12, CENTER_Y - 14], [st.shield ? 300 : panelX - 6, y - 36], [st.shield ? 300 : panelX - 6, y + 36], [lampX + 12, CENTER_Y + 14]]), fill: '#fde68a', opacity: st.shield ? 0.45 : 0.6 });
        });
        [90, 214].forEach(function (y) { ray(lampX + 12, CENTER_Y, st.shield ? 294 : panelX - 8, y, true); });
      }
      add('circle', { cx: lampX, cy: CENTER_Y, r: 14, fill: st.on ? '#fde68a' : '#e2e8f0', stroke: GOLD, 'stroke-width': 2.5 });
      if (st.shield) add('rect', { x: 296, y: 36, width: 12, height: 226, fill: BLOCK });
      // solar panel
      add('rect', { x: panelX, y: 64, width: 70, height: 52, rx: 4, fill: '#1e3a8a', stroke: '#0f172a', 'stroke-width': 2 });
      line(panelX + 35, 64, panelX + 35, 116, { stroke: '#93c5fd', 'stroke-width': 1.5 }); line(panelX, 90, panelX + 70, 90, { stroke: '#93c5fd', 'stroke-width': 1.5 });
      // fan on the wire
      line(panelX + 70, 90, 560, 90, { stroke: '#475569', 'stroke-width': 2.5 });
      var fx = 580, fy = 90, ang = lvl * 0.5;
      for (var k = 0; k < 3; k++) {
        var a = ang + k * 2.0944;
        add('ellipse', { cx: fx + 16 * Math.cos(a), cy: fy + 16 * Math.sin(a), rx: lvl ? 12 : 11, ry: 5, transform: 'rotate(' + Math.round(a * 57.3) + ' ' + (fx + 16 * Math.cos(a)) + ' ' + (fy + 16 * Math.sin(a)) + ')', fill: lvl ? '#0d9488' : '#94a3b8' });
      }
      add('circle', { cx: fx, cy: fy, r: 5, fill: '#334155' });
      // black card and thermometer
      add('rect', { x: panelX, y: 192, width: 70, height: 44, rx: 3, fill: '#0f172a' });
      add('rect', { x: 560, y: 160, width: 14, height: 80, rx: 7, fill: '#fff', stroke: BLOCK, 'stroke-width': 2 });
      add('rect', { x: 563, y: 238 - lvl * 24, width: 8, height: lvl * 24, fill: '#dc2626' });
      text(lampX, 262, 'Đèn', 'Lamp'); text(panelX + 35, 40, 'Pin mặt trời', 'Solar panel'); text(panelX + 35, 262, 'Bìa đen', 'Black card');
      text(580, 40, 'Quạt', 'Fan'); text(567, 262, 'Nhiệt độ', 'Warmth');
      if (st.on && !st.shield) st.seenLit = true;
      if (st.on && st.shield) st.seenShield = true;
      if (st.seenLit && st.seenShield) ctx.done('energy');
      var name = ['không có', 'yếu', '', 'mạnh'][lvl], nameEn = ['none', 'weak', '', 'strong'][lvl];
      legend([['Mức ánh sáng tới: ' + name + ' (minh hoạ)', 'Light reaching them: ' + nameEn + ' (illustration)'], ['Quạt quay khi pin có điện', 'The fan turns when the panel makes electricity']]);
      if (!st.on) observe('Đèn tắt nên không có ánh sáng tới, quạt đứng yên và bìa không ấm lên.', 'Lamp off: no light arrives, the fan is still and the card does not warm.');
      else if (st.shield) observe('Tấm chắn giữ lại ánh sáng nên không có năng lượng tới pin và bìa, quạt đứng yên.', 'The shield stops the light: no energy reaches the panel or the card, so the fan is still.');
      else observe(st.near ? 'Đèn gần nên nhiều ánh sáng tới, pin cấp điện cho quạt và bìa đen ấm lên rõ.' : 'Đèn xa nên ánh sáng tới yếu hơn, quạt quay chậm và bìa ấm lên ít.', st.near ? 'Lamp near: lots of light arrives, the panel powers the fan and the black card warms clearly.' : 'Lamp far: weaker light, the fan turns slowly and the card warms a little.');
    }
    function buildEnergy() {
      ctrl.appendChild(group('Đèn', 'Lamp', [
        toggle('lamp', 'on', 'Bật', 'On', st.on, function () { st.on = true; draw(); }),
        toggle('lamp', 'off', 'Tắt', 'Off', !st.on, function () { st.on = false; draw(); })]));
      ctrl.appendChild(group('Tấm chắn sáng', 'Light shield', [
        toggle('shield', 'none', 'Không', 'None', !st.shield, function () { st.shield = false; draw(); }),
        toggle('shield', 'in', 'Chắn', 'In place', st.shield, function () { st.shield = true; draw(); })]));
      ctrl.appendChild(group('Khoảng cách đèn', 'Lamp distance', [
        toggle('lamp-dist', 'near', 'Gần', 'Near', st.near, function () { st.near = true; draw(); }),
        toggle('lamp-dist', 'far', 'Xa', 'Far', !st.near, function () { st.near = false; draw(); })]));
    }

    var MODES = {
      straight: { label: ['Truyền thẳng', 'Straight path'], build: buildStraight, draw: drawStraight },
      beam: { label: ['Chùm sáng', 'Beams'], build: buildBeam, draw: drawBeam },
      shadow: { label: ['Bóng', 'Shadows'], build: buildShadow, draw: drawShadow },
      energy: { label: ['Năng lượng', 'Energy'], build: buildEnergy, draw: drawEnergy }
    };
    var tabButtons = {};
    Object.keys(MODES).forEach(function (m) {
      tabButtons[m] = h('button.wk-btn', { type: 'button', 'data-role': 'lab-part', 'data-value': m, onclick: function () { setMode(m); } }, bi({ vi: MODES[m].label[0], en: MODES[m].label[1] }));
      tabs.appendChild(tabButtons[m]);
    });
    function draw() {
      S.clear(scene);
      MODES[mode].draw();
      Object.keys(tabButtons).forEach(function (m) { tabButtons[m].setAttribute('aria-pressed', String(m === mode)); });
      refreshPressed();
    }
    function refreshPressed() {
      Array.prototype.forEach.call(ctrl.querySelectorAll('button[data-role]'), function (b) {
        var r = b.getAttribute('data-role'), v = b.getAttribute('data-value'), on = false;
        if (r === 'beam-type') on = st.beam === v;
        else if (r === 'lamp') on = (v === 'on') === st.on;
        else if (r === 'shield') on = (v === 'in') === st.shield;
        else if (r === 'lamp-dist') on = (v === 'near') === st.near;
        b.setAttribute('aria-pressed', String(on));
      });
    }
    function setMode(m) { mode = m; ui.clear(ctrl); MODES[m].build(); draw(); }

    host.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Phần thí nghiệm', en: 'Part of the lab' }, 'p', 'wk-label'), tabs])]));
    host.appendChild(ctrl);
    host.appendChild(svg);
    host.appendChild(read);
    host.appendChild(out);
    setMode('straight');
    ctx.onLang(function () { svg.setAttribute('aria-label', KL.i18n.plain(lastObservation)); });
  }

  lab.model = model;
  KL.registerWidget('p7-light-shadow/shadow-lab', lab);
})(typeof window !== 'undefined' ? window : globalThis);

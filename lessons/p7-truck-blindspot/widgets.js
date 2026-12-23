/* p7-truck-blindspot/mirror-fov-lab:
 * Interactive top-down road map for a truck's right-side flat mirror (Rule 31, 45, 70, 91).
 * Exact flat-mirror geometry (viewBox 400x286):
 *   Cab: x=100..220, y=48..96; Cargo box: x=100..220, y=98..218.
 *   Sidewalk on far right: x=298..394.
 *   Driver eye E(208, 80) INSIDE the cab (48<80<96) and behind mirror y=54.
 *   Right-side flat mirror at y=54, x=218..236.
 *   Virtual eye E'(208, 28) symmetric across y=54 (54 - 28 = 80 - 54 = 26).
 *   Boundary rays from E' through mirror edges obey i = i' exactly.
 *   Safe spot C(346, 206) sits on the sidewalk outside the turning sweep and inside the mirror cone.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var CAB = { x: 100, y: 48, w: 120, h: 48 };
  var MIRROR_Y = 54;
  var MIRROR_X1 = 218;
  var MIRROR_X2 = 236;
  var EYE = { x: 208, y: 80 };
  var EYE_IMG = { x: 208, y: 2 * MIRROR_Y - EYE.y }; /* (208, 28) exact reflection across y=54 */

  function rayXAtY(mirrorX, targetY) {
    var dx = mirrorX - EYE_IMG.x;
    var dy = MIRROR_Y - EYE_IMG.y;
    return mirrorX + (targetY - MIRROR_Y) * (dx / dy);
  }
  function incidentAngleDeg(mirrorX) {
    return Math.atan2(Math.abs(mirrorX - EYE.x), Math.abs(EYE.y - MIRROR_Y)) * 180 / Math.PI;
  }
  function reflectedAngleDeg(mirrorX) {
    var x2 = rayXAtY(mirrorX, 206);
    return Math.atan2(Math.abs(x2 - mirrorX), 206 - MIRROR_Y) * 180 / Math.PI;
  }
  function inMirrorCone(x, y) {
    if (y <= MIRROR_Y) return false;
    var leftBound = rayXAtY(MIRROR_X1, y);
    var rightBound = rayXAtY(MIRROR_X2, y);
    return x >= leftBound && x <= rightBound;
  }

  var POSITIONS = [
    { id: 'front', code: 'A', x: 160, y: 24, vi: 'A: Sát đầu xe', en: 'A: Front bumper' },
    { id: 'beside', code: 'B', x: 241, y: 170, vi: 'B: Sát hông phải', en: 'B: Close to its right side' },
    { id: 'rear', code: 'D', x: 160, y: 252, vi: 'D: Sát đuôi xe', en: 'D: Right behind rear' },
    { id: 'safe', code: 'C', x: 346, y: 206, vi: 'C: Trên vỉa hè, ngoài tầm rẽ', en: 'C: On sidewalk, outside turn' }
  ];

  function checkVisibleSpot(posId) {
    var p = POSITIONS.find(function (item) { return item.id === posId; });
    return Boolean(p && inMirrorCone(p.x, p.y));
  }

  var model = {
    CAB: CAB,
    MIRROR_Y: MIRROR_Y,
    MIRROR_X1: MIRROR_X1,
    MIRROR_X2: MIRROR_X2,
    EYE: EYE,
    EYE_IMG: EYE_IMG,
    POSITIONS: POSITIONS,
    rayXAtY: rayXAtY,
    incidentAngleDeg: incidentAngleDeg,
    reflectedAngleDeg: reflectedAngleDeg,
    inMirrorCone: inMirrorCone,
    checkVisibleSpot: checkVisibleSpot
  };

  function addBiText(S, svg, x, y, vi, en, opts) {
    var g = S.el('g', { class: 'bi-svg' });
    var fs = (opts && opts.size) || 21;
    var enFs = Math.max(18, fs - 3);
    var gap = Math.max(24, Math.ceil(fs * 1.15));
    var anchor = (opts && opts.anchor) || 'middle';
    var weight = (opts && opts.weight) || 800;
    var fill = (opts && opts.fill) || '#1e293b';
    g.appendChild(S.el('text', { x: x, y: y, 'text-anchor': anchor, 'font-size': fs, 'font-weight': weight, fill: fill, class: 'vi', text: vi }));
    g.appendChild(S.el('text', { x: x, y: y + gap, 'text-anchor': anchor, 'font-size': enFs, 'font-weight': weight, fill: fill, class: 'en', text: en }));
    svg.appendChild(g);
  }

  function mirrorFovLab(host, ctx) {
    var ui = KL.ui, h = ui.h, S = KL.svg;
    var state = { unlocked: false, activeId: null, showSym: true, inspected: {} };
    var reported = {};
    function markDone(id) {
      if (reported[id]) return;
      reported[id] = true;
      if (ctx && ctx.done) ctx.done(id);
    }

    var wrap = h('div', { class: 'widget-box' });
    var title = h('div', { class: 'widget-title' }, [
      ui.bi({ vi: 'Bản đồ từ trên xuống: Chạm điểm A, B, C, D quanh xe tải', en: 'Top-down map: Click spots A, B, C, D around the truck' }, 'span')
    ]);
    var readout = h('div', { class: 'kl-readout', 'aria-live': 'polite' });
    var svgWrap = h('div', { class: 'kl-svg-wrap' });
    var feedback = h('div', { class: 'widget-note', 'aria-live': 'polite' });

    var symBtn = h('button', {
      type: 'button',
      class: 'widget-btn',
      disabled: true,
      'data-role': 'toggle-sym',
      'aria-label': 'Ẩn hoặc hiện tia dựng đối xứng E phẩy / Toggle virtual eye E prime rays',
      onclick: function () {
        if (!state.unlocked) return;
        state.showSym = !state.showSym;
        render();
      }
    }, [ui.bi({ vi: 'Bật / tắt tia dựng ảnh ảo E\'', en: 'Toggle virtual eye E\' rays' }, 'span')]);
    symBtn.disabled = true;

    function selectSpot(pos) {
      var finished = null;
      state.activeId = pos.id;
      ui.clear(feedback);
      if (!state.unlocked) {
        if (checkVisibleSpot(pos.id)) {
          state.unlocked = true;
          state.inspected[pos.id] = true;
          symBtn.disabled = false;
          feedback.appendChild(ui.bi({
            vi: 'Đúng! Điểm C trên vỉa hè nằm trong nón gương phải và ngoài tầm rẽ. Hãy bấm thêm A, B, D để so sánh vùng mù.',
            en: 'Right! Spot C on the sidewalk is inside the right mirror cone and outside the turn sweep. Now click A, B, and D to compare blind spots.'
          }, 'span'));
          finished = 'find-visible';
        } else {
          feedback.appendChild(ui.bi({
            vi: 'Điểm ' + pos.code + ' nằm ngoài vùng gương phải nhìn thấy — hãy thử chạm điểm khác trên bản đồ!',
            en: 'Spot ' + pos.code + ' is outside the right mirror’s view — try clicking another marker on the map!'
          }, 'span'));
        }
      } else {
        state.inspected[pos.id] = true;
        var vis = inMirrorCone(pos.x, pos.y);
        feedback.appendChild(ui.bi({
          vi: pos.vi + ': ' + (vis ? 'nằm TRONG vùng gương phải. Tài xế có thể thấy con nếu đang nhìn gương. Con vẫn chờ trên vỉa hè.' : 'nằm trong VÙNG MÙ nguy hiểm (tuyệt đối không đứng chờ).'),
          en: pos.en + ': ' + (vis ? 'INSIDE the right mirror view. The driver can see you if they are looking. Still wait on the sidewalk.' : 'in a dangerous BLIND SPOT (never wait here).')
        }, 'span'));
        if (Object.keys(state.inspected).length >= 3) {
          finished = 'inspect-zones';
        }
      }
      render();
      if (finished) markDone(finished);   /* only after the result is on screen */
    }

    function render() {
      ui.clear(readout);
      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 400 286',
        role: 'group',
        'aria-label': 'Bản đồ tương tác vùng nhìn gương phải xe tải / Interactive truck right-mirror field-of-view map'
      });
      svg.appendChild(S.el('rect', { x: 2, y: 2, width: 396, height: 282, rx: 12, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 1.5 }));
      /* Roadway and sidewalk */
      svg.appendChild(S.el('rect', { x: 86, y: 4, width: 212, height: 278, fill: '#f1f5f9' }));
      svg.appendChild(S.el('rect', { x: 298, y: 4, width: 98, height: 278, rx: 8, fill: '#ecfdf5', stroke: '#86efac', 'stroke-width': 1.5 }));
      addBiText(S, svg, 347, 84, 'Vỉa hè', 'Sidewalk', { size: 21, weight: 800, fill: '#15803d' });

      if (state.unlocked) {
        var xL = rayXAtY(MIRROR_X1, 274);
        var yR = MIRROR_Y + (394 - MIRROR_X2) * ((MIRROR_Y - EYE_IMG.y) / (MIRROR_X2 - EYE_IMG.x));
        var pts = MIRROR_X1 + ',' + MIRROR_Y + ' ' + MIRROR_X2 + ',' + MIRROR_Y + ' 394,' + yR.toFixed(1) + ' 394,274 ' + xL.toFixed(1) + ',274';
        svg.appendChild(S.el('polygon', { points: pts, 'data-cone': '1', fill: 'rgba(34,197,94,0.20)', stroke: '#15803d', 'stroke-width': 2 }));
        if (state.showSym) {
          svg.appendChild(S.el('line', { x1: EYE_IMG.x, y1: EYE_IMG.y, x2: MIRROR_X1, y2: MIRROR_Y, stroke: '#6d28d9', 'stroke-dasharray': '4 3', 'stroke-width': 1.6 }));
          svg.appendChild(S.el('line', { x1: EYE_IMG.x, y1: EYE_IMG.y, x2: MIRROR_X2, y2: MIRROR_Y, stroke: '#6d28d9', 'stroke-dasharray': '4 3', 'stroke-width': 1.6 }));
          svg.appendChild(S.el('circle', { cx: EYE_IMG.x, cy: EYE_IMG.y, r: 5, fill: '#6d28d9' }));
          svg.appendChild(S.el('text', { x: 190, y: 27, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: '#6d28d9', text: "E'" }));
        }
      }

      /* Cab (y=48..96) and cargo box (y=98..218) */
      svg.appendChild(S.el('rect', { x: CAB.x, y: CAB.y, width: CAB.w, height: CAB.h, rx: 10, fill: '#cbd5e1', stroke: '#334155', 'stroke-width': 2.2 }));
      svg.appendChild(S.el('rect', { x: 100, y: 98, width: 120, height: 120, rx: 6, fill: '#e2e8f0', stroke: '#334155', 'stroke-width': 2.2 }));
      addBiText(S, svg, 160, 152, 'XE TẢI', 'TRUCK', { size: 21, weight: 800, fill: '#334155' });
      svg.appendChild(S.el('text', { x: 146, y: 80, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 700, fill: '#334155', text: 'Cabin' }));

      /* Driver eye E inside cab & mirror ahead of eye */
      svg.appendChild(S.el('circle', { cx: EYE.x, cy: EYE.y, r: 5, fill: '#0369a1' }));
      svg.appendChild(S.el('text', { x: 192, y: 88, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: '#0369a1', text: 'E' }));
      svg.appendChild(S.el('line', { x1: MIRROR_X1, y1: MIRROR_Y, x2: MIRROR_X2, y2: MIRROR_Y, stroke: '#0284c7', 'stroke-width': 5, 'stroke-linecap': 'round' }));
      addBiText(S, svg, 262, 24, 'Gương', 'Mirror', { size: 21, weight: 800, fill: '#0369a1' });

      /* Clickable accessible markers A, B, C, D directly in SVG (Rule 46) */
      POSITIONS.forEach(function (pos) {
        var isSel = state.activeId === pos.id;
        var vis = inMirrorCone(pos.x, pos.y);
        var fill = !state.unlocked ? (isSel ? '#b45309' : '#c2410c') : (vis ? '#15803d' : '#dc2626');
        var g = S.el('g', {
          role: 'button',
          tabindex: '0',
          'data-spot': pos.id,
          'aria-label': pos.vi + ' / ' + pos.en,
          style: 'cursor:pointer'
        });
        g.addEventListener('click', function () { selectSpot(pos); });
        g.addEventListener('keydown', function (ev) {
          if (ev && (ev.key === 'Enter' || ev.key === ' ')) {
            if (ev.preventDefault) ev.preventDefault();
            selectSpot(pos);
          }
        });
        g.appendChild(S.el('circle', { cx: pos.x, cy: pos.y, r: 18, fill: 'rgba(255,255,255,0.01)' }));
        g.appendChild(S.el('circle', { cx: pos.x, cy: pos.y, r: isSel ? 16 : 14, fill: fill, stroke: '#ffffff', 'stroke-width': isSel ? 3 : 2 }));
        g.appendChild(S.el('text', { x: pos.x, y: pos.y + 7, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: '#ffffff', text: pos.code }));
        svg.appendChild(g);
      });

      addBiText(S, svg, 44, 128, 'Chạm', 'Click', { size: 21, weight: 800, fill: '#475569' });
      svg.appendChild(S.el('text', { x: 44, y: 190, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: '#475569', text: 'A–D' }));

      if (!state.unlocked) {
        readout.appendChild(ui.bi({
          vi: 'Nhiệm vụ 1: Chạm điểm A, B, C hoặc D nằm trong vùng nhìn thấy của gương phải để mở nón tia phản xạ.',
          en: 'Task 1: Click marker A, B, C, or D inside the right mirror’s view to reveal the reflected cone.'
        }, 'span'));
      } else {
        var count = Object.keys(state.inspected).length;
        readout.appendChild(ui.bi({
          vi: 'Đã kiểm tra ' + count + '/4 điểm quanh xe (xanh = trong nón gương trên vỉa hè, đỏ = vùng mù).',
          en: 'Inspected ' + count + '/4 spots around the truck (green = in mirror cone on sidewalk, red = blind spot).'
        }, 'span'));
      }
      svgWrap.appendChild(svg);
    }

    wrap.appendChild(title);
    wrap.appendChild(readout);
    wrap.appendChild(svgWrap);
    wrap.appendChild(h('div', { class: 'widget-note', 'data-role': 'model-note' }, [
      ui.bi({ vi: 'Sơ đồ đơn giản hoá: mắt tài xế E vẽ gần gương để dễ nhìn tia.', en: 'Simplified diagram: the driver’s eye E is drawn near the mirror so the rays are easy to see.' }, 'span')
    ]));
    wrap.appendChild(h('div', { class: 'widget-controls' }, [symBtn]));
    wrap.appendChild(feedback);
    host.appendChild(wrap);
    render();
  }

  mirrorFovLab.model = model;
  KL.registerWidget('p7-truck-blindspot/mirror-fov-lab', mirrorFovLab);
})(typeof window !== 'undefined' ? window : globalThis);

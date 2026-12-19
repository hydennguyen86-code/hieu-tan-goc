/* p7-truck-blindspot/mirror-fov-lab:
 * Interactive top-down road map for a truck's right-side flat mirror (distinct template, Rule 61).
 * Exact flat-mirror geometry (Rule 45 & 70):
 *   Cab: x=120..240, y=44..92; Cargo box: x=120..240, y=94..214.
 *   Driver eye E(228, 76) INSIDE the cab (y in 44..92).
 *   Right-side flat mirror in front of eye at y=50, x=238..256.
 *   Virtual eye E'(228, 24) symmetric across y=50 (50 - 24 = 76 - 50 = 26).
 *   Boundary rays from E' through mirror edges obey i = i' exactly.
 * Task 1 (find-visible): click the marker on the road map that lies inside the right mirror's view (Rule 41/60).
 * Task 2 (inspect-zones): inspect at least 3 different zones around the truck to compare blind spots vs visible cone.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var CAB = { x: 120, y: 44, w: 120, h: 48 };
  var MIRROR_Y = 50;
  var MIRROR_X1 = 238;
  var MIRROR_X2 = 256;
  var EYE = { x: 228, y: 76 }; /* strictly inside cab: 120<228<240, 44<76<92, and behind mirror y=50 */
  var EYE_IMG = { x: 228, y: 2 * MIRROR_Y - EYE.y }; /* (228, 24) exact reflection across y=50 */

  function rayXAtY(mirrorX, targetY) {
    var dx = mirrorX - EYE_IMG.x;
    var dy = MIRROR_Y - EYE_IMG.y;
    return mirrorX + (targetY - MIRROR_Y) * (dx / dy);
  }
  function incidentAngleDeg(mirrorX) {
    return Math.atan2(Math.abs(mirrorX - EYE.x), Math.abs(EYE.y - MIRROR_Y)) * 180 / Math.PI;
  }
  function reflectedAngleDeg(mirrorX) {
    var x2 = rayXAtY(mirrorX, 194);
    return Math.atan2(Math.abs(x2 - mirrorX), 194 - MIRROR_Y) * 180 / Math.PI;
  }
  function inMirrorCone(x, y) {
    if (y <= MIRROR_Y) return false;
    var leftBound = rayXAtY(MIRROR_X1, y);
    var rightBound = rayXAtY(MIRROR_X2, y);
    return x >= leftBound && x <= rightBound;
  }

  var POSITIONS = [
    { id: 'front', code: 'A', x: 180, y: 20, vi: 'A: Sát đầu xe', en: 'A: Front bumper' },
    { id: 'beside', code: 'B', x: 262, y: 150, vi: 'B: Sát hông phải', en: 'B: Beside right door' },
    { id: 'rear', code: 'D', x: 180, y: 238, vi: 'D: Sát đuôi xe', en: 'D: Right behind rear' },
    { id: 'safe', code: 'C', x: 352, y: 194, vi: 'C: Lùi xa bên phải', en: 'C: Back & wide right' }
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
    var base = { x: x, y: y, 'text-anchor': 'middle', 'font-size': (opts && opts.size) || 18, 'font-weight': (opts && opts.weight) || 800, fill: (opts && opts.fill) || '#1e293b' };
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'vi', text: vi })));
    svg.appendChild(S.el('text', Object.assign({}, base, { class: 'en', text: en })));
  }

  function mirrorFovLab(host, ctx) {
    var ui = KL.ui, h = ui.h, S = KL.svg;
    var state = { unlocked: false, activeId: null, showSym: true, inspected: {} };

    var wrap = h('div', { class: 'widget-box' });
    var title = h('div', { class: 'widget-title' }, [
      ui.bi({ vi: 'Bản đồ tương tác từ trên xuống: Chạm điểm A, B, C, D quanh xe tải', en: 'Interactive top-down map: Click spots A, B, C, D around the truck' }, 'span')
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
      state.activeId = pos.id;
      ui.clear(feedback);
      if (!state.unlocked) {
        if (checkVisibleSpot(pos.id)) {
          state.unlocked = true;
          state.inspected[pos.id] = true;
          symBtn.disabled = false;
          feedback.appendChild(ui.bi({
            vi: 'Đúng! Điểm C nằm trọn trong nón tia phản xạ của gương phải. Giờ hãy bấm thử thêm các điểm A, B, D để đối chiếu vùng mù.',
            en: 'Right! Spot C lies inside the right mirror’s reflected cone. Now click A, B, and D to inspect the blind spots.'
          }, 'span'));
          if (ctx && ctx.done) ctx.done('find-visible');
        } else {
          feedback.appendChild(ui.bi({
            vi: 'Điểm ' + pos.code + ' chưa nằm trong vùng gương phải nhìn thấy — hãy thử chạm điểm khác trên bản đồ!',
            en: 'Spot ' + pos.code + ' is outside the right mirror’s view — try clicking another marker on the map!'
          }, 'span'));
        }
      } else {
        state.inspected[pos.id] = true;
        var vis = inMirrorCone(pos.x, pos.y);
        feedback.appendChild(ui.bi({
          vi: pos.vi + ': ' + (vis ? 'nằm TRONG nón gương phải (tài xế nhìn thấy qua gương).' : 'nằm trong VÙNG MÙ (ngoài nón gương phải).'),
          en: pos.en + ': ' + (vis ? 'INSIDE the right mirror cone (visible in mirror).' : 'in a BLIND SPOT (outside the right mirror).')
        }, 'span'));
        if (Object.keys(state.inspected).length >= 3 && ctx && ctx.done) {
          ctx.done('inspect-zones');
        }
      }
      render();
    }

    function render() {
      ui.clear(readout);
      ui.clear(svgWrap);
      var svg = S.el('svg', {
        viewBox: '0 0 420 264',
        role: 'group',
        'aria-label': 'Bản đồ tương tác vùng nhìn gương phải xe tải / Interactive truck right-mirror field-of-view map'
      });
      svg.appendChild(S.el('rect', { x: 0, y: 0, width: 420, height: 264, rx: 12, fill: '#f8fafc' }));
      svg.appendChild(S.el('rect', { x: 100, y: 0, width: 312, height: 264, fill: '#f1f5f9' }));

      if (state.unlocked) {
        var xL = rayXAtY(MIRROR_X1, 248);
        var yR = MIRROR_Y + (412 - MIRROR_X2) * ((MIRROR_Y - EYE_IMG.y) / (MIRROR_X2 - EYE_IMG.x));
        var pts = MIRROR_X1 + ',' + MIRROR_Y + ' ' + MIRROR_X2 + ',' + MIRROR_Y + ' 412,' + yR.toFixed(1) + ' 412,248 ' + xL.toFixed(1) + ',248';
        svg.appendChild(S.el('polygon', { points: pts, 'data-cone': '1', fill: 'rgba(34,197,94,0.22)', stroke: '#15803d', 'stroke-width': 2 }));
        if (state.showSym) {
          svg.appendChild(S.el('line', { x1: EYE_IMG.x, y1: EYE_IMG.y, x2: MIRROR_X1, y2: MIRROR_Y, stroke: '#6d28d9', 'stroke-dasharray': '4 3', 'stroke-width': 1.6 }));
          svg.appendChild(S.el('line', { x1: EYE_IMG.x, y1: EYE_IMG.y, x2: MIRROR_X2, y2: MIRROR_Y, stroke: '#6d28d9', 'stroke-dasharray': '4 3', 'stroke-width': 1.6 }));
          svg.appendChild(S.el('circle', { cx: EYE_IMG.x, cy: EYE_IMG.y, r: 5, fill: '#6d28d9' }));
          addBiText(S, svg, 250, 28, "E'", "E'", { size: 18, weight: 800, fill: '#6d28d9' });
        }
      }

      /* Cab (y=44..92) and cargo box (y=94..214) */
      svg.appendChild(S.el('rect', { x: CAB.x, y: CAB.y, width: CAB.w, height: CAB.h, rx: 10, fill: '#cbd5e1', stroke: '#334155', 'stroke-width': 2.2 }));
      svg.appendChild(S.el('rect', { x: 120, y: 94, width: 120, height: 120, rx: 6, fill: '#e2e8f0', stroke: '#334155', 'stroke-width': 2.2 }));
      addBiText(S, svg, 180, 158, 'XE TẢI', 'TRUCK', { size: 18, weight: 800, fill: '#334155' });
      addBiText(S, svg, 166, 74, 'Cabin', 'Cab', { size: 18, weight: 700, fill: '#334155' });

      /* Driver eye E inside cab & mirror ahead of eye */
      svg.appendChild(S.el('circle', { cx: EYE.x, cy: EYE.y, r: 5, fill: '#0369a1' }));
      addBiText(S, svg, 212, 82, 'E', 'E', { size: 18, weight: 800, fill: '#0369a1' });
      svg.appendChild(S.el('line', { x1: MIRROR_X1, y1: MIRROR_Y, x2: MIRROR_X2, y2: MIRROR_Y, stroke: '#0284c7', 'stroke-width': 5, 'stroke-linecap': 'round' }));
      addBiText(S, svg, 304, 54, 'Gương', 'Mirror', { size: 18, weight: 800, fill: '#0369a1' });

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
        g.appendChild(S.el('circle', { cx: pos.x, cy: pos.y, r: isSel ? 15 : 13, fill: fill, stroke: '#ffffff', 'stroke-width': isSel ? 3 : 2 }));
        g.appendChild(S.el('text', { x: pos.x, y: pos.y + 6, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#ffffff', text: pos.code }));
        svg.appendChild(g);
      });

      addBiText(S, svg, 50, 126, 'Chạm', 'Click', { size: 18, weight: 800, fill: '#475569' });
      addBiText(S, svg, 50, 152, 'A–D', 'A–D', { size: 18, weight: 800, fill: '#475569' });

      if (!state.unlocked) {
        readout.appendChild(ui.bi({
          vi: 'Nhiệm vụ 1: Chạm trực tiếp điểm A, B, C hoặc D nằm trong vùng nhìn thấy của gương phải để hiện nón tia phản xạ.',
          en: 'Task 1: Click marker A, B, C, or D that lies inside the right mirror’s view to reveal the reflected cone.'
        }, 'span'));
      } else {
        var count = Object.keys(state.inspected).length;
        readout.appendChild(ui.bi({
          vi: 'Đã kiểm tra ' + count + '/4 điểm quanh xe (xanh = trong nón gương, đỏ = vùng mù).',
          en: 'Inspected ' + count + '/4 spots around the truck (green = in mirror cone, red = blind spot).'
        }, 'span'));
      }
      svgWrap.appendChild(svg);
    }

    wrap.appendChild(title);
    wrap.appendChild(readout);
    wrap.appendChild(svgWrap);
    wrap.appendChild(h('div', { class: 'widget-controls' }, [symBtn]));
    wrap.appendChild(feedback);
    host.appendChild(wrap);
    render();
  }

  mirrorFovLab.model = model;
  KL.registerWidget('p7-truck-blindspot/mirror-fov-lab', mirrorFovLab);
})(typeof window !== 'undefined' ? window : globalThis);

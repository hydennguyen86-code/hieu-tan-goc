/* m9-right-triangle widgets (Toán 9 tập một, Chương IV Bài 12, Kết nối tri thức).
 * "tree-height": adjust distance d & elevation angle α to compute tree height H = eye + d * tan(α).
 * Pure model: KL.widgets['m9-right-triangle/tree-height'].model (no DOM).
 * All examples and geometry are self-written (not copied from SGK).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', PAPER = '#f8fafc';
  var BLUE = '#2563eb', GREEN = '#16a34a', ORANGE = '#ea580c';

  function r2(v) { return Math.round(v * 100) / 100; }
  function fmt2(v) { return r2(v).toFixed(2).replace('.', ','); }

  /** Pure function: compute object height H = eye + d * tan(angleDeg).
   * Returns height rounded to 2 decimal places (meters). */
  function height(d, angleDeg, eye) {
    var dist = Number(d);
    var deg = Number(angleDeg);
    var e = eye === undefined ? 0 : Number(eye);
    if (!(dist > 0) || !(deg > 0 && deg < 90)) throw new Error('invalid distance or angle');
    var rad = deg * Math.PI / 180;
    return r2(e + dist * Math.tan(rad));
  }

  function tasksDone(state) {
    var s = state || {};
    return {
      tried45: !!s.saw45,
      triedDist: !!s.changedDist
    };
  }

  function renderSvg(d, angleDeg, eye) {
    var H = height(d, angleDeg, eye);
    var rise = r2(H - eye);
    /* Draw schematic/scaled scene inside 360x228 */
    var groundY = 194, eyeY = 176, personX = 56, treeX = 56 + Math.round(d * 10.5);
    var maxRisePx = 112;
    var risePx = Math.min(maxRisePx, Math.max(24, Math.round((rise / 25) * maxRisePx)));
    var topY = eyeY - risePx;

    var s = '<svg viewBox="0 0 360 228" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="360" height="228" rx="14" fill="' + PAPER + '"/>';
    s += '<text x="180" y="24" text-anchor="middle" font-size="16" font-weight="800" fill="' + INK + '">H = ' + fmt2(eye) + ' + ' + d + ' · tan ' + angleDeg + '° ≈ ' + fmt2(H) + ' m</text>';

    /* Ground */
    s += '<line x1="20" y1="' + groundY + '" x2="340" y2="' + groundY + '" stroke="#64748b" stroke-width="2.5"/>';

    /* Person */
    s += '<line x1="' + personX + '" y1="' + groundY + '" x2="' + personX + '" y2="' + eyeY + '" stroke="' + INK + '" stroke-width="3"/>';
    s += '<circle cx="' + personX + '" cy="' + (eyeY - 6) + '" r="5" fill="' + INK + '"/>';

    /* Tree trunk & canopy */
    s += '<line x1="' + treeX + '" y1="' + groundY + '" x2="' + treeX + '" y2="' + topY + '" stroke="#92400e" stroke-width="6" stroke-linecap="round"/>';
    s += '<circle cx="' + treeX + '" cy="' + (topY + 10) + '" r="18" fill="#86efac" stroke="' + GREEN + '" stroke-width="2"/>';

    /* Right triangle: horizontal eye-line & sightline */
    s += '<polygon points="' + personX + ',' + eyeY + ' ' + treeX + ',' + eyeY + ' ' + treeX + ',' + topY + '" fill="rgba(37,99,235,0.12)" stroke="' + BLUE + '" stroke-width="2"/>';
    s += '<path d="M' + (treeX - 10) + ',' + eyeY + ' V' + (eyeY - 10) + ' H' + treeX + '" fill="none" stroke="' + BLUE + '" stroke-width="2"/>';

    /* Labels */
    s += '<text x="' + r2((personX + treeX) / 2) + '" y="' + (groundY + 20) + '" text-anchor="middle" font-size="16" font-weight="800" fill="' + BLUE + '">d = ' + d + ' m</text>';
    s += '<text x="' + (personX + 22) + '" y="' + (eyeY - 6) + '" text-anchor="start" font-size="15" font-weight="800" fill="' + ORANGE + '">' + angleDeg + '°</text>';
    s += '<text x="' + (treeX + 24) + '" y="' + r2((eyeY + topY) / 2 + 6) + '" text-anchor="start" font-size="15" font-weight="800" fill="' + GREEN + '">' + fmt2(rise) + ' m</text>';
    s += '<text x="' + (personX - 8) + '" y="' + (eyeY + 8) + '" text-anchor="end" font-size="15" font-weight="700" fill="' + MUTED + '">1,5m</text>';
    s += '</svg>';
    return s;
  }

  var model = {
    height: height,
    tasksDone: tasksDone,
    renderSvg: renderSvg
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m9-tree-h',
      '.m9th-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.m9th-svg svg{display:block;width:100%;max-width:380px}'
    );

    var state = { d: 12, angle: 35, eye: 1.5, saw45: false, changedDist: false };
    var wrap = h('div.m9th-wrap');
    var svgHost = h('div.m9th-svg', { 'data-role': 'scene' });
    var dRow = h('div.wk-seg');
    var aRow = h('div.wk-seg');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function setD(val) {
      state.d = val;
      if (val !== 12) state.changedDist = true;
      var done = tasksDone(state);
      if (done.triedDist && ctx && ctx.done) ctx.done('change-dist');
      draw();
      var H = height(state.d, state.angle, state.eye);
      say({
        vi: 'Khoảng cách d = ' + val + ' m, góc nâng ' + state.angle + '° → chiều cao cây H ≈ ' + fmt2(H) + ' m (làm tròn 2 chữ số thập phân).',
        en: 'Distance d = ' + val + ' m, angle ' + state.angle + '° → tree height H ≈ ' + H.toFixed(2) + ' m (2 d.p.).'
      });
    }

    function setAngle(val) {
      state.angle = val;
      if (val === 45) state.saw45 = true;
      var done = tasksDone(state);
      if (done.tried45 && ctx && ctx.done) ctx.done('measure-45');
      draw();
      var H = height(state.d, state.angle, state.eye);
      if (val === 45) {
        say({
          vi: 'Với góc 45°, tan 45° = 1 nên phần cây trên tầm mắt bằng đúng d = ' + state.d + ' m → H = 1,5 + ' + state.d + ' = ' + fmt2(H) + ' m!',
          en: 'At 45°, tan 45° = 1, so height above eye equals d = ' + state.d + ' m → H = ' + H.toFixed(2) + ' m!'
        });
      } else {
        say({
          vi: 'Góc nâng ' + val + '° cho H = 1,5 + ' + state.d + ' · tan ' + val + '° ≈ ' + fmt2(H) + ' m.',
          en: 'Angle ' + val + '° gives H = 1.5 + ' + state.d + ' · tan ' + val + '° ≈ ' + H.toFixed(2) + ' m.'
        });
      }
    }

    function draw() {
      svgHost.innerHTML = renderSvg(state.d, state.angle, state.eye);
      ui.clear(dRow);
      [10, 12, 16, 20].forEach(function (v) {
        dRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'd-' + v,
          'aria-pressed': String(state.d === v),
          onclick: function () { setD(v); }
        }, 'd = ' + v + ' m'));
      });
      ui.clear(aRow);
      [30, 35, 45, 50].forEach(function (v) {
        aRow.appendChild(h('button', {
          type: 'button',
          'data-role': 'a-' + v,
          'aria-pressed': String(state.angle === v),
          onclick: function () { setAngle(v); }
        }, v + '°'));
      });
    }

    wrap.appendChild(h('div.wk-label', null, bi({
      vi: '1. Chỉnh khoảng cách đứng d (tầm mắt cao 1,5 m):',
      en: '1. Adjust standing distance d (eye height 1.5 m):'
    })));
    wrap.appendChild(svgHost);
    wrap.appendChild(dRow);
    wrap.appendChild(h('div.wk-label', null, bi({
      vi: '2. Chỉnh góc nâng α nhìn lên ngọn cây:',
      en: '2. Adjust elevation angle α to the treetop:'
    })));
    wrap.appendChild(aRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    say({
      vi: 'Thử chọn góc 45° và đổi khoảng cách d để thấy công thức H = 1,5 + d · tan α hoạt động.',
      en: 'Try 45° and change distance d to see H = 1.5 + d · tan α in action.'
    });
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m9-right-triangle/tree-height', mount);
})(typeof window !== 'undefined' ? window : globalThis);

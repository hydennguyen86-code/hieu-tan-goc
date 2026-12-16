/* Widget for m8-rect-rhombus-square: combine right-angle and equal-side conditions on a parallelogram. */
(function (root) {
  'use strict';

  function dist(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
  }

  function dot(u, v) {
    return u.x * v.x + u.y * v.y;
  }

  function properties(pts) {
    var ab = dist(pts[0], pts[1]);
    var bc = dist(pts[1], pts[2]);
    var cd = dist(pts[2], pts[3]);
    var da = dist(pts[3], pts[0]);
    var ac = dist(pts[0], pts[2]);
    var bd = dist(pts[1], pts[3]);

    /* Angle at A (between AB and AD) */
    var uA = { x: pts[1].x - pts[0].x, y: pts[1].y - pts[0].y };
    var vA = { x: pts[3].x - pts[0].x, y: pts[3].y - pts[0].y };
    var cosA = dot(uA, vA) / (Math.hypot(uA.x, uA.y) * Math.hypot(vA.x, vA.y));
    var angleA = Math.acos(Math.max(-1, Math.min(1, cosA))) * 180 / Math.PI;

    /* Angle between diagonals AC and BD */
    var uD = { x: pts[2].x - pts[0].x, y: pts[2].y - pts[0].y };
    var vD = { x: pts[3].x - pts[1].x, y: pts[3].y - pts[1].y };
    var cosD = Math.abs(dot(uD, vD)) / (Math.hypot(uD.x, uD.y) * Math.hypot(vD.x, vD.y));
    var diagAngle = Math.acos(Math.max(-1, Math.min(1, cosD))) * 180 / Math.PI;

    var fourEqualSides = Math.abs(ab - bc) < 0.8 && Math.abs(bc - cd) < 0.8 && Math.abs(cd - da) < 0.8;
    var rightAngle = Math.abs(angleA - 90) < 0.8;
    var diagEqual = Math.abs(ac - bd) < 0.8;
    var diagPerp = Math.abs(diagAngle - 90) < 0.8;

    return {
      ab: ab, bc: bc, cd: cd, da: da, ac: ac, bd: bd,
      angleA: angleA,
      diagAngle: diagAngle,
      fourEqualSides: fourEqualSides,
      rightAngle: rightAngle,
      diagEqual: diagEqual,
      diagPerp: diagPerp
    };
  }

  function classify(pts) {
    var p = properties(pts);
    if (p.rightAngle && p.fourEqualSides) return 'square';
    if (p.rightAngle) return 'rectangle';
    if (p.fourEqualSides) return 'rhombus';
    return 'parallelogram';
  }

  function tasksDone(state) {
    var done = [];
    if (!state) return done;
    if (state.sawRect) done.push('rect');
    if (state.sawRhombus) done.push('rhombus');
    if (state.sawSquare) done.push('square');
    return done;
  }

  var PRESETS = {
    parallelogram: {
      vi: 'Hình bình hành thường',
      en: 'General parallelogram',
      pts: [{ x: 120, y: 46 }, { x: 280, y: 46 }, { x: 240, y: 146 }, { x: 80, y: 146 }]
    },
    rectangle: {
      vi: 'Hình chữ nhật',
      en: 'Rectangle',
      pts: [{ x: 100, y: 46 }, { x: 280, y: 46 }, { x: 280, y: 146 }, { x: 100, y: 146 }]
    },
    rhombus: {
      vi: 'Hình thoi',
      en: 'Rhombus',
      pts: [{ x: 190, y: 30 }, { x: 280, y: 96 }, { x: 190, y: 162 }, { x: 100, y: 96 }]
    },
    square: {
      vi: 'Hình vuông',
      en: 'Square',
      pts: [{ x: 134, y: 40 }, { x: 246, y: 40 }, { x: 246, y: 152 }, { x: 134, y: 152 }]
    }
  };

  var model = {
    dist: dist,
    properties: properties,
    classify: classify,
    PRESETS: PRESETS,
    tasksDone: tasksDone
  };

  function widget(container, ctx) {
    var h = root.KL.ui.h;
    var bi = root.KL.ui.bi;
    var clear = root.KL.ui.clear;

    var state = {
      addRight: false,
      addEqualSides: false,
      sawRect: false,
      sawRhombus: false,
      sawSquare: false
    };

    function currentKey() {
      if (state.addRight && state.addEqualSides) return 'square';
      if (state.addRight) return 'rectangle';
      if (state.addEqualSides) return 'rhombus';
      return 'parallelogram';
    }

    function sync() {
      var k = currentKey();
      if (k === 'rectangle') state.sawRect = true;
      if (k === 'rhombus') state.sawRhombus = true;
      if (k === 'square') state.sawSquare = true;
      var done = tasksDone(state);
      for (var i = 0; i < done.length; i++) ctx.done(done[i]);
    }

    function render() {
      clear(container);
      var key = currentKey();
      var pts = PRESETS[key].pts;
      var p = properties(pts);

      var controls = h('div', { class: 'wk-row' }, [
        h('button', {
          type: 'button',
          class: 'wk-btn' + (state.addRight ? ' is-active' : ''),
          onClick: function () {
            state.addRight = !state.addRight;
            sync();
            render();
          }
        }, [bi({ vi: (state.addRight ? '✓ ' : '+ ') + 'Góc vuông (AC = BD)', en: (state.addRight ? '✓ ' : '+ ') + 'Right angle (AC = BD)' })]),
        h('button', {
          type: 'button',
          class: 'wk-btn' + (state.addEqualSides ? ' is-active' : ''),
          onClick: function () {
            state.addEqualSides = !state.addEqualSides;
            sync();
            render();
          }
        }, [bi({ vi: (state.addEqualSides ? '✓ ' : '+ ') + '4 cạnh bằng (AC ⊥ BD)', en: (state.addEqualSides ? '✓ ' : '+ ') + '4 equal sides (AC ⊥ BD)' })])
      ]);

      var polyStr = pts.map(function (pt) { return pt.x + ',' + pt.y; }).join(' ');
      var fillCol = key === 'square' ? '#f3e8ff' : key === 'rectangle' ? '#dbeafe' : key === 'rhombus' ? '#dcfce7' : '#f1f5f9';
      var strokeCol = key === 'square' ? '#7e22ce' : key === 'rectangle' ? '#1d4ed8' : key === 'rhombus' ? '#15803d' : '#475569';
      var cx = (pts[0].x + pts[2].x) / 2;
      var cy = (pts[0].y + pts[2].y) / 2;

      var svgHtml = '<svg viewBox="0 0 380 192" style="width:100%;max-width:420px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
        '<polygon points="' + polyStr + '" fill="' + fillCol + '" fill-opacity="0.7" stroke="' + strokeCol + '" stroke-width="2.6"/>' +
        '<line x1="' + pts[0].x + '" y1="' + pts[0].y + '" x2="' + pts[2].x + '" y2="' + pts[2].y + '" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3"/>' +
        '<line x1="' + pts[1].x + '" y1="' + pts[1].y + '" x2="' + pts[3].x + '" y2="' + pts[3].y + '" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 3"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#0f172a"/>' +
        '<text x="' + (pts[0].x - 18) + '" y="' + (pts[0].y - 6) + '" font-size="18" font-weight="700" fill="#0f172a">A</text>' +
        '<text x="' + (pts[1].x + 7) + '" y="' + (pts[1].y - 6) + '" font-size="18" font-weight="700" fill="#0f172a">B</text>' +
        '<text x="' + (pts[2].x + 7) + '" y="' + (pts[2].y + 18) + '" font-size="18" font-weight="700" fill="#0f172a">C</text>' +
        '<text x="' + (pts[3].x - 18) + '" y="' + (pts[3].y + 18) + '" font-size="18" font-weight="700" fill="#0f172a">D</text>' +
        '</svg>';
      var figBox = h('div');
      figBox.innerHTML = svgHtml;

      var readout = h('div', { class: 'wk-value' }, [
        bi({
          vi: PRESETS[key].vi + ' · Â = ' + Math.round(p.angleA) + '° · Góc (AC, BD) = ' + Math.round(p.diagAngle) + '°',
          en: PRESETS[key].en + ' · A = ' + Math.round(p.angleA) + '° · Angle (AC, BD) = ' + Math.round(p.diagAngle) + '°'
        })
      ]);

      var msg = h('div', { class: 'wk-msg' }, [
        bi({
          vi: 'AB = ' + p.ab.toFixed(0) + ', BC = ' + p.bc.toFixed(0) + ' · AC = ' + p.ac.toFixed(0) + ', BD = ' + p.bd.toFixed(0) +
            (key === 'square' ? ' → Vừa là hình chữ nhật vừa là hình thoi.' :
              key === 'rectangle' ? ' → Hai đường chéo bằng nhau, không cần vuông góc.' :
              key === 'rhombus' ? ' → Hai đường chéo vuông góc, không cần bằng nhau.' :
              ' → Bật từng điều kiện để tạo các hình đặc biệt.'),
          en: 'AB = ' + p.ab.toFixed(0) + ', BC = ' + p.bc.toFixed(0) + ' · AC = ' + p.ac.toFixed(0) + ', BD = ' + p.bd.toFixed(0) +
            (key === 'square' ? ' → Both a rectangle and a rhombus.' :
              key === 'rectangle' ? ' → Equal diagonals, not necessarily perpendicular.' :
              key === 'rhombus' ? ' → Perpendicular diagonals, not necessarily equal.' :
              ' → Toggle conditions to build special parallelograms.')
        })
      ]);

      container.appendChild(controls);
      container.appendChild(figBox);
      container.appendChild(readout);
      container.appendChild(msg);
    }

    render();
  }

  widget.model = model;
  root.KL.registerWidget('m8-rect-rhombus-square/quad-classifier', widget);
})(typeof window === 'undefined' ? globalThis : window);

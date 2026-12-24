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
    var reported = {};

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
      for (var i = 0; i < done.length; i++) {
        if (!reported[done[i]]) {
          reported[done[i]] = true;
          ctx.done(done[i]);
        }
      }
    }

    /* The two switches are built once; refresh() only updates what they show, so the keyboard focus is never lost. */
    var LABELS = {
      addRight: { vi: 'Góc vuông (AC = BD)', en: 'Right angle (AC = BD)' },
      addEqualSides: { vi: '4 cạnh bằng nhau (AC ⊥ BD)', en: '4 equal sides (AC ⊥ BD)' }
    };
    var btns = {};
    var controls = h('div', { class: 'wk-seg' }, ['addRight', 'addEqualSides'].map(function (k) {
      btns[k] = h('button', {
        type: 'button',
        class: 'wk-btn',
        'aria-pressed': 'false',
        onclick: function () {
          state[k] = !state[k];
          sync();
          refresh();
        }
      });
      return btns[k];
    }));
    var figBox = h('div');
    var readout = h('div', { class: 'wk-value' });
    var msg = h('div', { class: 'wk-msg' });

    function show(box, text) {
      clear(box);
      box.appendChild(bi(text));
    }

    function letter(p, dx, dy, name) {
      return '<text x="' + (p.x + dx) + '" y="' + (p.y + dy) + '" font-size="21" font-weight="700" fill="#0f172a">' + name + '</text>';
    }

    function refresh() {
      var key = currentKey();
      var pts = PRESETS[key].pts;
      var p = properties(pts);
      var thoi = key === 'rhombus';

      Object.keys(btns).forEach(function (k) {
        var mark = state[k] ? '✓ ' : '+ ';
        btns[k].setAttribute('aria-pressed', String(state[k]));
        show(btns[k], { vi: mark + LABELS[k].vi, en: mark + LABELS[k].en });
      });

      var fillCol = key === 'square' ? '#f3e8ff' : key === 'rectangle' ? '#dbeafe' : thoi ? '#dcfce7' : '#f1f5f9';
      var strokeCol = key === 'square' ? '#7e22ce' : key === 'rectangle' ? '#1d4ed8' : thoi ? '#15803d' : '#475569';
      figBox.innerHTML = '<svg viewBox="0 0 380 192" style="width:100%;max-width:420px;display:block;margin:8px auto;background:#f8fafc;border-radius:10px;border:1px solid #cbd5e1">' +
        '<polygon points="' + pts.map(function (pt) { return pt.x + ',' + pt.y; }).join(' ') + '" fill="' + fillCol + '" fill-opacity="0.7" stroke="' + strokeCol + '" stroke-width="2.6"/>' +
        '<line x1="' + pts[0].x + '" y1="' + pts[0].y + '" x2="' + pts[2].x + '" y2="' + pts[2].y + '" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 3"/>' +
        '<line x1="' + pts[1].x + '" y1="' + pts[1].y + '" x2="' + pts[3].x + '" y2="' + pts[3].y + '" stroke="#0f766e" stroke-width="1.6" stroke-dasharray="5 3"/>' +
        '<circle cx="' + (pts[0].x + pts[2].x) / 2 + '" cy="' + (pts[0].y + pts[2].y) / 2 + '" r="3.5" fill="#0f172a"/>' +
        (thoi ? letter(pts[0], 12, -2, 'A') + letter(pts[1], 8, 7, 'B') + letter(pts[2], 12, 18, 'C') + letter(pts[3], -22, 7, 'D')
          : letter(pts[0], -18, -6, 'A') + letter(pts[1], 7, -6, 'B') + letter(pts[2], 7, 18, 'C') + letter(pts[3], -18, 18, 'D')) +
        '</svg>';

      show(readout, {
        vi: PRESETS[key].vi + ' · Â = ' + Math.round(p.angleA) + '° · Góc (AC, BD) = ' + Math.round(p.diagAngle) + '°',
        en: PRESETS[key].en + ' · ∠A = ' + Math.round(p.angleA) + '° · Angle (AC, BD) = ' + Math.round(p.diagAngle) + '°'
      });

      var lengths = 'AB = ' + p.ab.toFixed(0) + ', BC = ' + p.bc.toFixed(0) + ' · AC = ' + p.ac.toFixed(0) + ', BD = ' + p.bd.toFixed(0) + ' → ';
      var note = {
        square: { vi: 'Vừa là hình chữ nhật vừa là hình thoi.', en: 'Both a rectangle and a rhombus.' },
        rectangle: { vi: 'Hai đường chéo bằng nhau, không cần vuông góc.', en: 'Equal diagonals, not necessarily perpendicular.' },
        rhombus: { vi: 'Hai đường chéo vuông góc, không cần bằng nhau.', en: 'Perpendicular diagonals, not necessarily equal.' },
        parallelogram: { vi: 'Bật từng điều kiện để tạo các hình đặc biệt.', en: 'Toggle conditions to build special parallelograms.' }
      }[key];
      show(msg, { vi: lengths + note.vi, en: lengths + note.en });
    }

    [h('div', { class: 'wk-controls' }, [controls]), figBox, readout, msg].forEach(function (el) { container.appendChild(el); });
    refresh();
  }

  widget.model = model;
  root.KL.registerWidget('m8-rect-rhombus-square/quad-classifier', widget);
})(typeof window === 'undefined' ? globalThis : window);

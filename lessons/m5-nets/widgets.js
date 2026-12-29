/* Widget: m5-nets/fold — Build 6-square cube nets on a 5x5 grid, fold in SVG perspective,
 * find opposite faces, and predict rolling a cylinder net whose rectangle is too long.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var ALL_FACES = ['bottom', 'top', 'east', 'west', 'north', 'south'];
  var OPPOSITE = {
    bottom: 'top',
    top: 'bottom',
    east: 'west',
    west: 'east',
    north: 'south',
    south: 'north'
  };

  function normKey(v) {
    return v[0] + ',' + v[1] + ',' + v[2];
  }

  var NORMAL_TO_FACE = {
    '0,0,-1': 'bottom',
    '0,0,1': 'top',
    '1,0,0': 'east',
    '-1,0,0': 'west',
    '0,1,0': 'south',
    '0,-1,0': 'north'
  };

  function neg(v) { return [-v[0], -v[1], -v[2]]; }

  function connected(cells) {
    if (!Array.isArray(cells) || cells.length === 0) return false;
    var map = {};
    for (var i = 0; i < cells.length; i++) {
      var k = cells[i][0] + ',' + cells[i][1];
      if (map[k] !== undefined) return false;
      map[k] = i;
    }
    var seen = {};
    var queue = [0];
    seen[0] = true;
    var count = 0;
    var dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    while (queue.length) {
      var idx = queue.shift();
      count++;
      var r = cells[idx][0], c = cells[idx][1];
      for (var d = 0; d < dirs.length; d++) {
        var nk = (r + dirs[d][0]) + ',' + (c + dirs[d][1]);
        if (map[nk] !== undefined && !seen[map[nk]]) {
          seen[map[nk]] = true;
          queue.push(map[nk]);
        }
      }
    }
    return count === cells.length;
  }

  function stepFrame(frame, dr, dc) {
    var n = frame.n, u = frame.u, v = frame.v;
    if (dr === 0 && dc === 1) return { n: u, u: neg(n), v: v };
    if (dr === 0 && dc === -1) return { n: neg(u), u: n, v: v };
    if (dr === 1 && dc === 0) return { n: v, u: u, v: neg(n) };
    if (dr === -1 && dc === 0) return { n: neg(v), u: u, v: n };
    return frame;
  }

  function fold(cells) {
    if (!connected(cells)) {
      return {
        connected: false,
        faces: [],
        byFace: {},
        overlaps: [],
        missing: ALL_FACES.slice(),
        valid: false
      };
    }
    var map = {};
    for (var i = 0; i < cells.length; i++) {
      map[cells[i][0] + ',' + cells[i][1]] = i;
    }
    var frames = new Array(cells.length);
    var faces = new Array(cells.length);
    frames[0] = { n: [0, 0, -1], u: [1, 0, 0], v: [0, 1, 0] };
    faces[0] = 'bottom';
    var queue = [0];
    var dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    while (queue.length) {
      var cur = queue.shift();
      var r = cells[cur][0], c = cells[cur][1];
      for (var d = 0; d < dirs.length; d++) {
        var dr = dirs[d][0], dc = dirs[d][1];
        var nk = (r + dr) + ',' + (c + dc);
        var ni = map[nk];
        if (ni !== undefined && !frames[ni]) {
          frames[ni] = stepFrame(frames[cur], dr, dc);
          faces[ni] = NORMAL_TO_FACE[normKey(frames[ni].n)];
          queue.push(ni);
        }
      }
    }
    var byFace = {};
    for (var f = 0; f < ALL_FACES.length; f++) byFace[ALL_FACES[f]] = [];
    for (var j = 0; j < faces.length; j++) byFace[faces[j]].push(j);
    var overlaps = [];
    var missing = [];
    for (var m = 0; m < ALL_FACES.length; m++) {
      var fn = ALL_FACES[m];
      if (byFace[fn].length > 1) overlaps.push(fn);
      if (byFace[fn].length === 0) missing.push(fn);
    }
    return {
      connected: true,
      faces: faces,
      byFace: byFace,
      overlaps: overlaps,
      missing: missing,
      valid: cells.length === 6 && overlaps.length === 0 && missing.length === 0
    };
  }

  function isCubeNet(cells) {
    return Array.isArray(cells) && cells.length === 6 && fold(cells).valid;
  }

  function canon(cells) {
    if (!Array.isArray(cells) || cells.length === 0) return '';
    var transforms = [
      function (r, c) { return [r, c]; },
      function (r, c) { return [c, -r]; },
      function (r, c) { return [-r, -c]; },
      function (r, c) { return [-c, r]; },
      function (r, c) { return [r, -c]; },
      function (r, c) { return [-c, -r]; },
      function (r, c) { return [-r, c]; },
      function (r, c) { return [c, r]; }
    ];
    var best = null;
    for (var t = 0; t < transforms.length; t++) {
      var pts = [];
      var minR = Infinity, minC = Infinity;
      for (var i = 0; i < cells.length; i++) {
        var p = transforms[t](cells[i][0], cells[i][1]);
        pts.push(p);
        if (p[0] < minR) minR = p[0];
        if (p[1] < minC) minC = p[1];
      }
      for (var j = 0; j < pts.length; j++) {
        pts[j] = [pts[j][0] - minR, pts[j][1] - minC];
      }
      pts.sort(function (a, b) { return a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]; });
      var key = pts.map(function (p) { return p[0] + ',' + p[1]; }).join(';');
      if (best === null || key < best) best = key;
    }
    return best;
  }

  function opposite(cells, idx) {
    var res = fold(cells);
    if (!res.valid || idx < 0 || idx >= cells.length) return -1;
    var oppName = OPPOSITE[res.faces[idx]];
    return res.byFace[oppName][0];
  }

  var OPP_NETS = [
    {
      cells: [[0, 1], [1, 0], [1, 1], [1, 2], [1, 3], [2, 1]],
      star: 1
    },
    {
      cells: [[0, 1], [1, 0], [1, 1], [1, 2], [2, 2], [2, 3]],
      star: 2
    }
  ];

  var model = {
    connected: connected,
    fold: fold,
    isCubeNet: isCubeNet,
    canon: canon,
    opposite: opposite,
    OPP_NETS: OPP_NETS
  };

  /* ---- 3D folding geometry for simple SVG perspective preview ---- */
  function vecAdd(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
  function vecSub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function vecScale(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
  function vecDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function vecCross(a, b) {
    return [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
  }

  function rotateAroundAxis(pt, origin, axis, angle) {
    var p = vecSub(pt, origin);
    var c = Math.cos(angle), s = Math.sin(angle);
    var kxp = vecCross(axis, p);
    var kdp = vecDot(axis, p);
    var r = [
      p[0] * c + kxp[0] * s + axis[0] * kdp * (1 - c),
      p[1] * c + kxp[1] * s + axis[1] * kdp * (1 - c),
      p[2] * c + kxp[2] * s + axis[2] * kdp * (1 - c)
    ];
    return vecAdd(origin, r);
  }

  function computeFoldedQuads(cells, pct) {
    if (!cells.length) return [];
    var angle = (Math.max(0, Math.min(100, pct)) / 100) * (Math.PI / 2);
    var map = {};
    for (var i = 0; i < cells.length; i++) map[cells[i][0] + ',' + cells[i][1]] = i;

    // Build spanning tree from cell 0 if connected; otherwise keep flat
    var quads = new Array(cells.length);
    var isConn = connected(cells);
    var r0 = cells[0][0], c0 = cells[0][1];

    if (!isConn) {
      for (var flat = 0; flat < cells.length; flat++) {
        var fr = cells[flat][0] - r0, fc = cells[flat][1] - c0;
        quads[flat] = {
          idx: flat,
          pts: [
            [fc, fr, 0],
            [fc + 1, fr, 0],
            [fc + 1, fr + 1, 0],
            [fc, fr + 1, 0]
          ]
        };
      }
      return quads;
    }

    // Root cell 0 at [0..1, 0..1, 0], local frame u=[1,0,0], v=[0,1,0], n=[0,0,-1]
    var states = new Array(cells.length);
    states[0] = {
      origin: [0, 0, 0],
      u: [1, 0, 0],
      v: [0, 1, 0],
      n: [0, 0, -1]
    };
    var queue = [0];
    var dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    while (queue.length) {
      var cur = queue.shift();
      var st = states[cur];
      var cr = cells[cur][0], cc = cells[cur][1];
      for (var d = 0; d < dirs.length; d++) {
        var dr = dirs[d][0], dc = dirs[d][1];
        var ni = map[(cr + dr) + ',' + (cc + dc)];
        if (ni !== undefined && !states[ni]) {
          // Flat neighbour corners before folding around the shared edge
          var baseOrigin = vecAdd(st.origin, vecAdd(vecScale(st.u, dc), vecScale(st.v, dr)));
          var hingePt, hingeAxis;
          if (dc === 1) {
            hingePt = vecAdd(st.origin, st.u);
            hingeAxis = vecScale(st.v, -1); // curls upward (+z = -n)
          } else if (dc === -1) {
            hingePt = st.origin;
            hingeAxis = st.v;
          } else if (dr === 1) {
            hingePt = vecAdd(st.origin, st.v);
            hingeAxis = st.u;
          } else {
            hingePt = st.origin;
            hingeAxis = vecScale(st.u, -1);
          }
          var p0 = rotateAroundAxis(baseOrigin, hingePt, hingeAxis, angle);
          var pU = rotateAroundAxis(vecAdd(baseOrigin, st.u), hingePt, hingeAxis, angle);
          var pV = rotateAroundAxis(vecAdd(baseOrigin, st.v), hingePt, hingeAxis, angle);
          var newU = vecSub(pU, p0);
          var newV = vecSub(pV, p0);
          var newN = vecScale(vecCross(newU, newV), -1);
          states[ni] = { origin: p0, u: newU, v: newV, n: newN };
          queue.push(ni);
        }
      }
    }

    for (var k = 0; k < cells.length; k++) {
      var s = states[k];
      var a = s.origin;
      var b = vecAdd(a, s.u);
      var c = vecAdd(b, s.v);
      var dPt = vecAdd(a, s.v);
      quads[k] = { idx: k, pts: [a, b, c, dPt] };
    }
    return quads;
  }

  function projectIso(pt) {
    // Simple orthographic isometric projection
    var x = pt[0], y = pt[1], z = pt[2];
    var sx = (x - y) * 0.86;
    var sy = (x + y) * 0.46 - z * 0.92;
    var depth = x + y + z * 0.35;
    return { x: sx, y: sy, d: depth };
  }

  function faceCubeQuad(faceName) {
    if (faceName === 'bottom') return [[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]];
    if (faceName === 'top') return [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]];
    if (faceName === 'east') return [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]];
    if (faceName === 'west') return [[0, 0, 0], [0, 1, 0], [0, 1, 1], [0, 0, 1]];
    if (faceName === 'south') return [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]];
    return [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]];
  }

  function biSpan(vi, en) {
    var wrap = document.createElement('span');
    wrap.className = 'bi';
    var sVi = document.createElement('span');
    sVi.className = 'vi';
    sVi.textContent = vi;
    var sEn = document.createElement('span');
    sEn.className = 'en';
    sEn.textContent = en;
    wrap.appendChild(sVi);
    wrap.appendChild(sEn);
    return wrap;
  }

  function makeBtn(role, vi, en, styleText) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.setAttribute('data-role', role);
    btn.style.cssText = 'min-height:44px;padding:8px 12px;border-radius:10px;border:1.5px solid #cbd5e1;background:#ffffff;color:#0f172a;font-weight:700;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;' + (styleText || '');
    btn.appendChild(biSpan(vi, en));
    return btn;
  }

  function styleBtnActive(btn, active) {
    if (active) {
      btn.style.background = '#0f766e';
      btn.style.borderColor = '#0f766e';
      btn.style.color = '#ffffff';
      var spans = btn.querySelectorAll('.vi, .en');
      for (var i = 0; i < spans.length; i++) spans[i].style.color = '#ffffff';
    } else {
      btn.style.background = '#ffffff';
      btn.style.borderColor = '#cbd5e1';
      btn.style.color = '#0f172a';
      var spans2 = btn.querySelectorAll('.vi, .en');
      for (var j = 0; j < spans2.length; j++) {
        spans2[j].style.color = spans2[j].className === 'en' ? '#475569' : '#0f172a';
      }
    }
  }

  function foldWidget(container, ctx) {
    var state = {
      tab: 'build',
      grid: [], // array of [r, c], starts EMPTY
      foldPct: 0,
      savedCanons: [],
      buildMsg: null,

      oppIdx: 0,
      oppPicked: -1,
      oppFoldPct: 0,
      oppSolved: [false, false],
      oppMsg: null,

      predPicked: -1,
      predRevealed: false,
      predMsg: null
    };

    var rootEl = document.createElement('div');
    rootEl.className = 'm5-nets-widget';
    rootEl.style.cssText = 'font-family:inherit;display:flex;flex-direction:column;gap:12px;';

    // Tabs bar
    var tabBar = document.createElement('div');
    tabBar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';
    var tabBuild = makeBtn('tab-build', '1. Tạo 2 tờ bìa', '1. Build 2 nets');
    var tabOpp = makeBtn('tab-opposite', '2. Mặt đối diện', '2. Opposite face');
    var tabPred = makeBtn('tab-predict', '3. Đoán hình trụ', '3. Predict cylinder');
    tabBar.appendChild(tabBuild);
    tabBar.appendChild(tabOpp);
    tabBar.appendChild(tabPred);
    rootEl.appendChild(tabBar);

    var panel = document.createElement('div');
    panel.style.cssText = 'background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:10px;';
    rootEl.appendChild(panel);
    container.innerHTML = '';
    container.appendChild(rootEl);

    function hasCell(r, c) {
      for (var i = 0; i < state.grid.length; i++) {
        if (state.grid[i][0] === r && state.grid[i][1] === c) return i;
      }
      return -1;
    }

    function renderPreviewSvg(cells, pct, highlightIdx, starIdx) {
      var svg = KL.svg.create(400, 195);
      // Hatch pattern for overlapping faces
      var defs = KL.svg.el('defs', {}, [
        KL.svg.el('pattern', { id: 'm5ne-hatch', width: 8, height: 8, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, [
          KL.svg.el('rect', { width: 8, height: 8, fill: '#fecaca' }, []),
          KL.svg.el('line', { x1: 0, y1: 0, x2: 0, y2: 8, stroke: '#dc2626', 'stroke-width': 3 }, [])
        ])
      ]);
      svg.appendChild(defs);
      svg.appendChild(KL.svg.el('rect', { x: 2, y: 2, width: 396, height: 191, rx: 12, fill: '#ffffff', stroke: '#e2e8f0', 'stroke-width': 1.5 }, []));

      if (!cells.length) {
        svg.appendChild(KL.svg.biText(200, 92, {
          vi: 'Bấm vào lưới bên trên để đặt 6 ô vuông',
          en: 'Tap squares on the grid above to place 6 tiles'
        }, { size: 17, weight: 600, fill: '#64748b' }));
        return svg;
      }

      var foldRes = fold(cells);
      var quads = computeFoldedQuads(cells, pct);

      // Compute bounding box of projected vertices to auto-fit into [40..360] x [24..160]
      var allProj = [];
      var projectedQuads = [];
      for (var i = 0; i < quads.length; i++) {
        var pts2 = [];
        var avgD = 0;
        for (var p = 0; p < 4; p++) {
          var pr = projectIso(quads[i].pts[p]);
          pts2.push(pr);
          allProj.push(pr);
          avgD += pr.d;
        }
        projectedQuads.push({ idx: quads[i].idx, pts: pts2, d: avgD / 4 });
      }

      var missingQuads = [];
      if (pct >= 80 && foldRes.connected && foldRes.missing.length) {
        for (var m = 0; m < foldRes.missing.length; m++) {
          var mq = faceCubeQuad(foldRes.missing[m]);
          var mPts = [];
          var mD = 0;
          for (var mp = 0; mp < 4; mp++) {
            var mpr = projectIso(mq[mp]);
            mPts.push(mpr);
            allProj.push(mpr);
            mD += mpr.d;
          }
          missingQuads.push({ pts: mPts, d: mD / 4 });
        }
      }

      var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      for (var q = 0; q < allProj.length; q++) {
        if (allProj[q].x < minX) minX = allProj[q].x;
        if (allProj[q].x > maxX) maxX = allProj[q].x;
        if (allProj[q].y < minY) minY = allProj[q].y;
        if (allProj[q].y > maxY) maxY = allProj[q].y;
      }
      var spanX = Math.max(1.5, maxX - minX);
      var spanY = Math.max(1.5, maxY - minY);
      var scale = Math.min(280 / spanX, 118 / spanY, 54);
      var cx = 200 - ((minX + maxX) / 2) * scale;
      var cy = 88 - ((minY + maxY) / 2) * scale;

      function toPoly(pts) {
        return pts.map(function (pt) {
          return (cx + pt.x * scale).toFixed(1) + ',' + (cy + pt.y * scale).toFixed(1);
        }).join(' ');
      }

      projectedQuads.sort(function (a, b) { return a.d - b.d; });

      for (var k = 0; k < projectedQuads.length; k++) {
        var item = projectedQuads[k];
        var faceName = foldRes.connected ? foldRes.faces[item.idx] : null;
        var isOverlap = pct >= 80 && faceName && foldRes.overlaps.indexOf(faceName) !== -1;
        var fill = isOverlap ? 'url(#m5ne-hatch)' : '#ccfbf1';
        var stroke = isOverlap ? '#dc2626' : '#0f766e';
        if (item.idx === starIdx) {
          fill = '#fef3c7';
          stroke = '#d97706';
        } else if (item.idx === highlightIdx) {
          fill = '#dbeafe';
          stroke = '#2563eb';
        }
        svg.appendChild(KL.svg.el('polygon', {
          points: toPoly(item.pts),
          fill: fill,
          'fill-opacity': 0.88,
          stroke: stroke,
          'stroke-width': 2
        }, []));

        if (item.idx === starIdx) {
          var sx = cx + (item.pts[0].x + item.pts[2].x) / 2 * scale;
          var sy = cy + (item.pts[0].y + item.pts[2].y) / 2 * scale;
          svg.appendChild(KL.svg.el('text', {
            x: sx.toFixed(1),
            y: (sy + 6).toFixed(1),
            'text-anchor': 'middle',
            'font-size': 18,
            'font-weight': 700,
            fill: '#b45309',
            text: '★'
          }, []));
        }
      }

      // Draw dashed open faces when folded
      for (var u = 0; u < missingQuads.length; u++) {
        svg.appendChild(KL.svg.el('polygon', {
          points: toPoly(missingQuads[u].pts),
          fill: 'none',
          stroke: '#dc2626',
          'stroke-width': 2,
          'stroke-dasharray': '6 4'
        }, []));
      }

      var statusVi = pct === 0 ? 'Trải phẳng' : (pct >= 95 ? 'Đã gấp' : 'Đang gấp ' + pct + '%');
      var statusEn = pct === 0 ? 'Flat' : (pct >= 95 ? 'Folded' : 'Folding ' + pct + '%');
      if (pct >= 80 && foldRes.connected && foldRes.overlaps.length) {
        statusVi = 'Sọc đỏ: ô đè nhau';
        statusEn = 'Red stripes: squares overlap';
      }
      svg.appendChild(KL.svg.biText(200, 168, { vi: statusVi, en: statusEn }, { size: 17, weight: 600, fill: '#334155' }));
      return svg;
    }

    function renderBuildTab() {
      var intro = document.createElement('div');
      intro.style.cssText = 'font-size:15px;color:#0f172a;font-weight:600;';
      intro.appendChild(biSpan(
        'Chọn 6 ô vuông liền cạnh để tạo 2 tờ bìa khác nhau gấp thành hộp lập phương. Đã lưu: ' + state.savedCanons.length + '/2.',
        'Pick 6 joined squares to build 2 different cube nets. Saved: ' + state.savedCanons.length + '/2.'
      ));
      panel.appendChild(intro);

      // 5x5 grid
      var gridWrap = document.createElement('div');
      gridWrap.style.cssText = 'display:grid;grid-template-columns:repeat(5,48px);gap:6px;justify-content:center;';
      for (var r = 0; r < 5; r++) {
        for (var c = 0; c < 5; c++) {
          (function (rr, cc) {
            var active = hasCell(rr, cc) !== -1;
            var cellBtn = document.createElement('button');
            cellBtn.type = 'button';
            cellBtn.setAttribute('data-role', 'cell-' + rr + '-' + cc);
            cellBtn.setAttribute('aria-label', 'Row ' + (rr + 1) + ' Col ' + (cc + 1));
            cellBtn.style.cssText = 'width:48px;min-height:44px;height:48px;border-radius:8px;border:2px solid ' + (active ? '#0f766e' : '#cbd5e1') + ';background:' + (active ? '#14b8a6' : '#ffffff') + ';cursor:pointer;';
            cellBtn.addEventListener('click', function () {
              var idx = hasCell(rr, cc);
              if (idx !== -1) state.grid.splice(idx, 1);
              else state.grid.push([rr, cc]);
              state.buildMsg = null;
              render();
            });
            gridWrap.appendChild(cellBtn);
          })(r, c);
        }
      }
      panel.appendChild(gridWrap);

      // Fold slider
      var sliderRow = document.createElement('div');
      sliderRow.style.cssText = 'display:flex;align-items:center;gap:10px;justify-content:center;flex-wrap:wrap;';
      var lbl = document.createElement('label');
      lbl.style.cssText = 'font-weight:700;font-size:14px;color:#0f172a;';
      lbl.appendChild(biSpan('Gấp (' + state.foldPct + '%)', 'Fold (' + state.foldPct + '%)'));
      var slider = document.createElement('input');
      slider.type = 'range';
      slider.min = '0';
      slider.max = '100';
      slider.value = String(state.foldPct);
      slider.setAttribute('data-role', 'fold-slider');
      slider.style.cssText = 'width:180px;min-height:44px;';
      slider.addEventListener('input', function () {
        // Redraw only the picture, so the slider keeps its grip while it is being dragged
        state.foldPct = Number(slider.value) || 0;
        lbl.innerHTML = '';
        lbl.appendChild(biSpan('Gấp (' + state.foldPct + '%)', 'Fold (' + state.foldPct + '%)'));
        view.innerHTML = '';
        view.appendChild(renderPreviewSvg(state.grid, state.foldPct, -1, -1));
      });
      sliderRow.appendChild(lbl);
      sliderRow.appendChild(slider);
      panel.appendChild(sliderRow);

      // SVG preview
      var view = document.createElement('div');
      view.appendChild(renderPreviewSvg(state.grid, state.foldPct, -1, -1));
      panel.appendChild(view);

      // Action buttons
      var actRow = document.createElement('div');
      actRow.style.cssText = 'display:flex;gap:8px;justify-content:center;flex-wrap:wrap;';
      var checkBtn = makeBtn('check-net', 'Kiểm tra & lưu', 'Check & save');
      styleBtnActive(checkBtn, true);
      checkBtn.addEventListener('click', function () {
        if (state.grid.length === 0) {
          state.buildMsg = {
            ok: false,
            vi: 'Con hãy bấm chọn 6 ô vuông trên lưới trước rồi kiểm tra nhé.',
            en: 'Please tap 6 squares on the grid first, then check.'
          };
          render();
          return;
        }
        state.foldPct = 100;
        if (state.grid.length !== 6) {
          state.buildMsg = {
            ok: false,
            vi: 'Đang có ' + state.grid.length + ' ô vuông. Hình lập phương cần đúng 6 ô.',
            en: 'You have ' + state.grid.length + ' squares. A cube needs exactly 6.'
          };
          render();
          return;
        }
        if (!connected(state.grid)) {
          state.buildMsg = {
            ok: false,
            vi: 'Các ô đang rời nhau. Con hãy xếp 6 ô dính liền cạnh nhau.',
            en: 'Some squares are separated. Connect all 6 along shared edges.'
          };
          render();
          return;
        }
        if (!isCubeNet(state.grid)) {
          state.buildMsg = {
            ok: false,
            vi: 'Có ô đè lên nhau (sọc đỏ) nên có mặt bị hở. Con thử dời một ô.',
            en: 'Some squares overlap (red stripes), so a face is left open. Try moving one square.'
          };
          render();
          return;
        }
        var key = canon(state.grid);
        if (state.savedCanons.indexOf(key) !== -1) {
          state.buildMsg = {
            ok: false,
            vi: 'Tờ bìa này chỉ xoay hoặc lật từ tờ con đã lưu. Con tìm một dáng khác.',
            en: 'This is a turn or flip of your saved net. Try a different shape.'
          };
          render();
          return;
        }
        state.savedCanons.push(key);
        if (state.savedCanons.length >= 2) {
          state.buildMsg = {
            ok: true,
            vi: 'Đúng cả hai. Hai tờ bìa khác dáng mà cùng gấp thành hình lập phương.',
            en: 'Both are right. Two different shapes, and each folds into a cube.'
          };
          ctx.done('t-two-nets');
        } else {
          state.buildMsg = {
            ok: true,
            vi: 'Gấp kín rồi, đã lưu tờ thứ nhất. Giờ con tìm một dáng khác.',
            en: 'It closes. First net saved. Now find a different shape.'
          };
        }
        render();
      });

      var clearBtn = makeBtn('clear-grid', 'Xoá lưới', 'Clear grid');
      clearBtn.addEventListener('click', function () {
        state.grid = [];
        state.foldPct = 0;
        state.buildMsg = null;
        render();
      });
      actRow.appendChild(checkBtn);
      actRow.appendChild(clearBtn);
      panel.appendChild(actRow);

      if (state.buildMsg) {
        var msg = document.createElement('div');
        msg.setAttribute('data-role', 'build-status');
        msg.style.cssText = 'padding:8px 12px;border-radius:10px;font-size:14px;font-weight:600;background:' + (state.buildMsg.ok ? '#dcfce7' : '#fef3c7') + ';color:' + (state.buildMsg.ok ? '#166534' : '#92400e') + ';';
        msg.appendChild(biSpan(state.buildMsg.vi, state.buildMsg.en));
        panel.appendChild(msg);
      }
    }

    function renderOppTab() {
      var netObj = OPP_NETS[state.oppIdx];
      var header = document.createElement('div');
      header.style.cssText = 'font-size:15px;color:#0f172a;font-weight:600;';
      header.appendChild(biSpan(
        'Chọn ô sẽ nằm đối diện ô có dấu sao (★), rồi bấm Gấp kiểm tra. Đã đúng: ' + (state.oppSolved[0] + state.oppSolved[1]) + '/2.',
        'Pick the square opposite the star (★), then press Fold & check. Solved: ' + (state.oppSolved[0] + state.oppSolved[1]) + '/2.'
      ));
      panel.appendChild(header);

      var switchRow = document.createElement('div');
      switchRow.style.cssText = 'display:flex;gap:8px;justify-content:center;';
      for (var s = 0; s < 2; s++) {
        (function (si) {
          var b = makeBtn('opp-net-' + si, 'Tờ bìa ' + (si + 1) + (state.oppSolved[si] ? ' (xong)' : ''), 'Net ' + (si + 1) + (state.oppSolved[si] ? ' (done)' : ''));
          styleBtnActive(b, state.oppIdx === si);
          b.addEventListener('click', function () {
            state.oppIdx = si;
            state.oppPicked = -1;
            state.oppFoldPct = 0;
            state.oppMsg = null;
            render();
          });
          switchRow.appendChild(b);
        })(s);
      }
      panel.appendChild(switchRow);

      // Clickable flat net layout
      var netGrid = document.createElement('div');
      netGrid.style.cssText = 'display:grid;grid-template-columns:repeat(4,52px);gap:6px;justify-content:center;';
      var cellMap = {};
      for (var i = 0; i < netObj.cells.length; i++) {
        cellMap[netObj.cells[i][0] + ',' + netObj.cells[i][1]] = i;
      }
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 4; c++) {
          var idx = cellMap[r + ',' + c];
          if (idx === undefined) {
            var spacer = document.createElement('div');
            spacer.style.cssText = 'width:52px;height:48px;';
            netGrid.appendChild(spacer);
          } else {
            (function (ci) {
              var isStar = ci === netObj.star;
              var isPick = ci === state.oppPicked;
              var b = document.createElement('button');
              b.type = 'button';
              b.setAttribute('data-role', 'opp-face-' + ci);
              b.style.cssText = 'width:52px;min-height:44px;height:48px;border-radius:8px;border:2px solid ' + (isStar ? '#d97706' : (isPick ? '#2563eb' : '#0f766e')) + ';background:' + (isStar ? '#fef3c7' : (isPick ? '#dbeafe' : '#ccfbf1')) + ';color:#0f172a;font-weight:700;font-size:16px;cursor:' + (isStar ? 'default' : 'pointer') + ';';
              b.textContent = isStar ? '★' : String(ci + 1);
              if (!isStar) {
                b.addEventListener('click', function () {
                  state.oppPicked = ci;
                  state.oppFoldPct = 0;
                  state.oppMsg = null;
                  render();
                });
              }
              netGrid.appendChild(b);
            })(idx);
          }
        }
      }
      panel.appendChild(netGrid);

      panel.appendChild(renderPreviewSvg(netObj.cells, state.oppFoldPct, state.oppPicked, netObj.star));

      var btnRow = document.createElement('div');
      btnRow.style.cssText = 'display:flex;gap:8px;justify-content:center;';
      var foldBtn = makeBtn('fold-check', 'Gấp kiểm tra', 'Fold & check');
      styleBtnActive(foldBtn, true);
      foldBtn.addEventListener('click', function () {
        if (state.oppPicked === -1) {
          state.oppMsg = {
            ok: false,
            vi: 'Con hãy bấm chọn một ô vuông trên tờ bìa trước nhé.',
            en: 'Please pick a square on the net first.'
          };
          render();
          return;
        }
        state.oppFoldPct = 100;
        var target = opposite(netObj.cells, netObj.star);
        if (state.oppPicked === target) {
          state.oppSolved[state.oppIdx] = true;
          var bothDone = state.oppSolved[0] && state.oppSolved[1];
          state.oppMsg = {
            ok: true,
            vi: bothDone ? 'Đúng cả hai tờ bìa.' : 'Đúng rồi. Mặt đó nằm đối diện ô sao. Con thử tiếp tờ bìa còn lại.',
            en: bothDone ? 'Both nets are right.' : 'Right. That face is opposite the star. Now try the other net.'
          };
          if (bothDone) ctx.done('t-opposite');
        } else {
          state.oppMsg = {
            ok: false,
            vi: 'Gấp xong, ô này vẫn chung một cạnh với ô sao. Con giữ ô sao làm đáy, dựng từng ô quanh nó lên xem.',
            en: 'Once folded, this square still shares an edge with the star. Keep the star as the base and lift up the squares around it.'
          };
        }
        render();
      });
      btnRow.appendChild(foldBtn);
      panel.appendChild(btnRow);

      if (state.oppMsg) {
        var m = document.createElement('div');
        m.setAttribute('data-role', 'opp-status');
        m.style.cssText = 'padding:8px 12px;border-radius:10px;font-size:14px;font-weight:600;background:' + (state.oppMsg.ok ? '#dcfce7' : '#fef3c7') + ';color:' + (state.oppMsg.ok ? '#166534' : '#92400e') + ';';
        m.appendChild(biSpan(state.oppMsg.vi, state.oppMsg.en));
        panel.appendChild(m);
      }
    }

    function renderPredictSvg(revealed) {
      var svg = KL.svg.create(400, 175);
      svg.appendChild(KL.svg.el('rect', { x: 2, y: 2, width: 396, height: 171, rx: 12, fill: '#ffffff', stroke: '#e2e8f0', 'stroke-width': 1.5 }, []));
      // The base is 72 units across; the rectangle that wraps once is 72 x 3.14 = 226 units long
      var D = 72, L = revealed ? 226 : 120;
      svg.appendChild(KL.svg.el('circle', { cx: 66, cy: 62, r: D / 2, fill: '#fde68a', stroke: '#b45309', 'stroke-width': 2 }, []));
      svg.appendChild(KL.svg.el('line', { x1: 30, y1: 62, x2: 102, y2: 62, stroke: '#92400e', 'stroke-width': 2.5 }, []));
      svg.appendChild(KL.svg.el('text', { x: 66, y: 55, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#78350f', text: '4 cm' }, []));
      svg.appendChild(KL.svg.el('rect', { x: 146, y: 26, width: L, height: 72, fill: '#ccfbf1', stroke: '#0f766e', 'stroke-width': 2, 'stroke-dasharray': revealed ? 'none' : '7 5' }, []));
      if (revealed) {
        for (var k = 0; k < 3; k++) {
          svg.appendChild(KL.svg.el('rect', { x: 146 + k * D, y: 108, width: D, height: 12, fill: k % 2 ? '#fbbf24' : '#fde68a', stroke: '#92400e', 'stroke-width': 1.5 }, []));
          svg.appendChild(KL.svg.el('text', { x: 146 + k * D + D / 2, y: 69, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: '#0f172a', text: '4 cm' }, []));
          if (k) svg.appendChild(KL.svg.el('line', { x1: 146 + k * D, y1: 26, x2: 146 + k * D, y2: 98, stroke: '#0f766e', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, []));
        }
        svg.appendChild(KL.svg.el('rect', { x: 362, y: 26, width: 10, height: 72, fill: '#fca5a5', stroke: '#b91c1c', 'stroke-width': 1.5 }, []));
        svg.appendChild(KL.svg.biText(200, 145, { vi: 'Hơn 3 lần bề ngang một chút', en: 'A little more than 3 widths' }, { size: 18, weight: 700, fill: '#0f766e' }));
      } else {
        svg.appendChild(KL.svg.el('text', { x: 206, y: 71, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 800, fill: '#0f766e', text: '?' }, []));
        svg.appendChild(KL.svg.biText(200, 134, { vi: 'Dài bao nhiêu thì quấn vừa một vòng?', en: 'How long to wrap once around?' }, { size: 18, weight: 700, fill: '#334155' }));
      }
      return svg;
    }

    function renderPredTab() {
      var qEl = document.createElement('div');
      qEl.style.cssText = 'font-size:15px;color:#0f172a;font-weight:600;';
      qEl.appendChild(biSpan(
        'Đáy tròn đo ngang qua tâm được 4 cm. Hình chữ nhật phải dài khoảng bao nhiêu để cuộn vừa kín một vòng quanh đáy?',
        'The round base is 4 cm across its middle. About how long must the rectangle be to wrap once around it?'
      ));
      panel.appendChild(qEl);
      panel.appendChild(renderPredictSvg(state.predRevealed));

      var opts = [
        { vi: 'Khoảng 4 cm', en: 'About 4 cm' },
        { vi: 'Khoảng 8 cm', en: 'About 8 cm' },
        { vi: 'Khoảng 12 đến 13 cm', en: 'About 12 to 13 cm' }
      ];

      var optRow = document.createElement('div');
      optRow.style.cssText = 'display:flex;flex-direction:column;gap:8px;';
      for (var i = 0; i < opts.length; i++) {
        (function (oi) {
          var b = makeBtn('pred-opt-' + oi, opts[oi].vi, opts[oi].en, 'width:100%;justify-content:flex-start;text-align:left;');
          styleBtnActive(b, state.predPicked === oi);
          if (state.predRevealed) {
            b.disabled = true;
            b.style.opacity = '0.75';
            b.style.cursor = 'not-allowed';
          } else {
            b.addEventListener('click', function () {
              state.predPicked = oi;
              state.predMsg = null;
              render();
            });
          }
          optRow.appendChild(b);
        })(i);
      }
      panel.appendChild(optRow);

      var revBtn = makeBtn('pred-reveal', 'Cuộn xem', 'Roll & check');
      styleBtnActive(revBtn, true);
      if (state.predRevealed) {
        revBtn.disabled = true;
        revBtn.style.opacity = '0.6';
        revBtn.style.cursor = 'not-allowed';
      } else {
        revBtn.addEventListener('click', function () {
          if (state.predPicked === -1) {
            state.predMsg = {
              ok: false,
              vi: 'Con hãy chọn một dự đoán trước khi bấm Cuộn xem nhé.',
              en: 'Please choose a prediction before rolling.'
            };
            render();
            return;
          }
          state.predRevealed = true;
          if (state.predPicked === 2) {
            state.predMsg = {
              ok: true,
              vi: 'Con đoán đúng. Một vòng dài hơn 3 lần bề ngang một chút: 4 × 3,14 = 12,56 cm.',
              en: 'Your guess is right. Once around is a little more than 3 times the width: 4 × 3.14 = 12.56 cm.'
            };
          } else {
            state.predMsg = {
              ok: true,
              vi: 'Con nhìn hình: đặt liền 3 lần bề ngang vẫn thiếu một chút. Một vòng dài 4 × 3,14 = 12,56 cm.',
              en: 'Look: 3 widths in a row are still a little short. Once around is 4 × 3.14 = 12.56 cm.'
            };
          }
          ctx.done('t-predict');
          render();
        });
      }
      panel.appendChild(revBtn);

      if (state.predMsg) {
        var pm = document.createElement('div');
        pm.setAttribute('data-role', 'pred-status');
        pm.style.cssText = 'padding:8px 12px;border-radius:10px;font-size:14px;font-weight:600;background:' + (state.predRevealed ? '#dcfce7' : '#fef3c7') + ';color:' + (state.predRevealed ? '#166534' : '#92400e') + ';';
        pm.appendChild(biSpan(state.predMsg.vi, state.predMsg.en));
        panel.appendChild(pm);
      }
    }

    function render() {
      styleBtnActive(tabBuild, state.tab === 'build');
      styleBtnActive(tabOpp, state.tab === 'opposite');
      styleBtnActive(tabPred, state.tab === 'predict');
      panel.innerHTML = '';
      if (state.tab === 'build') renderBuildTab();
      else if (state.tab === 'opposite') renderOppTab();
      else renderPredTab();
    }

    tabBuild.addEventListener('click', function () { state.tab = 'build'; render(); });
    tabOpp.addEventListener('click', function () { state.tab = 'opposite'; render(); });
    tabPred.addEventListener('click', function () { state.tab = 'predict'; render(); });

    render();
  }

  foldWidget.model = model;
  KL.registerWidget('m5-nets/fold', foldWidget);
})(typeof window !== 'undefined' ? window : globalThis);

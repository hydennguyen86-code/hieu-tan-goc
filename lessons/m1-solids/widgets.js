/* [Gemini] m1-solids widgets (grade 1, Toán 1 · Khối lập phương, khối hộp chữ nhật).
 * CHỜ ĐỐI CHIẾU SGK: Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * "sort": interactive solid sorter + rotator + predict-and-join two cubes.
 * Exports KL.widgets['m1-solids/sort'].model (pure) and .art (shared 3-face oblique solid renderer).
 * All drawings and code are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PAL = {
    blue:   { top: '#bfdbfe', front: '#60a5fa', side: '#2563eb', stroke: '#1e3a8a' },
    amber:  { top: '#fef3c7', front: '#fbbf24', side: '#d97706', stroke: '#92400e' },
    green:  { top: '#bbf7d0', front: '#4ade80', side: '#16a34a', stroke: '#14532d' },
    red:    { top: '#fecaca', front: '#f87171', side: '#dc2626', stroke: '#991b1b' },
    purple: { top: '#e9d5ff', front: '#c084fc', side: '#9333ea', stroke: '#581c87' },
    milk:   { top: '#e0f2fe', front: '#7dd3fc', side: '#0284c7', stroke: '#0c4a6e' },
    brick:  { top: '#fed7aa', front: '#ea580c', side: '#9a3412', stroke: '#7c2d12' },
    tissue: { top: '#d1fae5', front: '#34d399', side: '#059669', stroke: '#065f46' },
    ivory:  { top: '#ffffff', front: '#f1f5f9', side: '#cbd5e1', stroke: '#334155' }
  };

  /** Shared 3-face oblique solid projection from (l, w, h).
   * Front face is a true l x h rectangle (square when l === h); top and right side project by (dx, dy) from w.
   * Three distinct face shades (top lightest, front medium, side darkest). */
  function solid3D(x, y, l, w, h, opts) {
    opts = opts || {};
    var p = typeof opts.pal === 'string' ? (PAL[opts.pal] || PAL.blue) : (opts.pal || PAL.blue);
    var dx = Math.round(w * 0.44);
    var dy = -Math.round(w * 0.30);
    var cls = opts.cls ? ' class="' + opts.cls + '"' : '';
    var sw = opts.sw || 2.4;
    var topPts = [
      x + ',' + y,
      (x + dx) + ',' + (y + dy),
      (x + l + dx) + ',' + (y + dy),
      (x + l) + ',' + y
    ].join(' ');
    var sidePts = [
      (x + l) + ',' + y,
      (x + l + dx) + ',' + (y + dy),
      (x + l + dx) + ',' + (y + h + dy),
      (x + l) + ',' + (y + h)
    ].join(' ');
    var s = '<g' + cls + ' data-l="' + l + '" data-w="' + w + '" data-h="' + h + '">';
    s += '<polygon data-face="top" points="' + topPts + '" fill="' + p.top + '" stroke="' + p.stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    s += '<polygon data-face="side" points="' + sidePts + '" fill="' + p.side + '" stroke="' + p.stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    s += '<rect data-face="front" x="' + x + '" y="' + y + '" width="' + l + '" height="' + h + '" fill="' + p.front + '" stroke="' + p.stroke + '" stroke-width="' + sw + '" stroke-linejoin="round"/>';
    if (opts.extra) s += opts.extra(x, y, l, w, h, dx, dy);
    return s + '</g>';
  }

  function die(x, y, a, cls) {
    return solid3D(x, y, a, a, a, {
      pal: 'ivory', cls: cls,
      extra: function (bx, by, l, w, h, dx, dy) {
        var r = Math.max(2.5, Math.round(a * 0.085));
        var s = '';
        // 5 dots on front face
        var pts = [[0.26, 0.26], [0.74, 0.26], [0.5, 0.5], [0.26, 0.74], [0.74, 0.74]];
        for (var i = 0; i < pts.length; i++) {
          s += '<circle cx="' + (bx + l * pts[i][0]).toFixed(1) + '" cy="' + (by + h * pts[i][1]).toFixed(1) + '" r="' + r + '" fill="#1e293b"/>';
        }
        // 1 dot on top face
        s += '<ellipse cx="' + (bx + l * 0.5 + dx * 0.5).toFixed(1) + '" cy="' + (by + dy * 0.5).toFixed(1) + '" rx="' + (r * 1.1).toFixed(1) + '" ry="' + (r * 0.7).toFixed(1) + '" fill="#dc2626"/>';
        // 2 dots on side face
        s += '<circle cx="' + (bx + l + dx * 0.35).toFixed(1) + '" cy="' + (by + h * 0.34 + dy * 0.35).toFixed(1) + '" r="' + (r * 0.85).toFixed(1) + '" fill="#1e293b"/>';
        s += '<circle cx="' + (bx + l + dx * 0.68).toFixed(1) + '" cy="' + (by + h * 0.68 + dy * 0.68).toFixed(1) + '" r="' + (r * 0.85).toFixed(1) + '" fill="#1e293b"/>';
        return s;
      }
    });
  }

  function rubik(x, y, a, cls) {
    return solid3D(x, y, a, a, a, {
      pal: 'amber', cls: cls,
      extra: function (bx, by, l, w, h, dx, dy) {
        var s = '', fCols = ['#ef4444', '#3b82f6', '#22c55e', '#facc15', '#ffffff', '#f97316', '#3b82f6', '#ef4444', '#22c55e'];
        var cw = l / 3, ch = h / 3;
        for (var r = 0; r < 3; r++) {
          for (var c = 0; c < 3; c++) {
            s += '<rect x="' + (bx + c * cw).toFixed(1) + '" y="' + (by + r * ch).toFixed(1) + '" width="' + cw.toFixed(1) + '" height="' + ch.toFixed(1) + '" fill="' + fCols[r * 3 + c] + '" stroke="#1e293b" stroke-width="1.8"/>';
          }
        }
        // top grid lines
        for (var k = 1; k <= 2; k++) {
          var t = k / 3;
          s += '<line x1="' + (bx + l * t).toFixed(1) + '" y1="' + by + '" x2="' + (bx + l * t + dx).toFixed(1) + '" y2="' + (by + dy) + '" stroke="#1e293b" stroke-width="1.6"/>';
          s += '<line x1="' + (bx + dx * t).toFixed(1) + '" y1="' + (by + dy * t).toFixed(1) + '" x2="' + (bx + l + dx * t).toFixed(1) + '" y2="' + (by + dy * t).toFixed(1) + '" stroke="#1e293b" stroke-width="1.6"/>';
          // side grid lines
          s += '<line x1="' + (bx + l + dx * t).toFixed(1) + '" y1="' + (by + dy * t).toFixed(1) + '" x2="' + (bx + l + dx * t).toFixed(1) + '" y2="' + (by + h + dy * t).toFixed(1) + '" stroke="#1e293b" stroke-width="1.6"/>';
          s += '<line x1="' + (bx + l) + '" y1="' + (by + h * t).toFixed(1) + '" x2="' + (bx + l + dx) + '" y2="' + (by + h * t + dy).toFixed(1) + '" stroke="#1e293b" stroke-width="1.6"/>';
        }
        return s;
      }
    });
  }

  function giftCube(x, y, a, cls) {
    return solid3D(x, y, a, a, a, {
      pal: 'purple', cls: cls,
      extra: function (bx, by, l, w, h, dx, dy) {
        var bw = Math.max(8, Math.round(a * 0.18));
        var mx = bx + (l - bw) / 2, my = by + (h - bw) / 2;
        var s = '<rect x="' + mx + '" y="' + by + '" width="' + bw + '" height="' + h + '" fill="#fde047" stroke="#a16207" stroke-width="1.5"/>';
        s += '<rect x="' + bx + '" y="' + my + '" width="' + l + '" height="' + bw + '" fill="#fde047" stroke="#a16207" stroke-width="1.5"/>';
        var tx = bx + l * 0.5 + dx * 0.5, ty = by + dy * 0.5;
        s += '<ellipse cx="' + (tx - 9).toFixed(1) + '" cy="' + (ty - 5).toFixed(1) + '" rx="9" ry="5" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>';
        s += '<ellipse cx="' + (tx + 9).toFixed(1) + '" cy="' + (ty - 5).toFixed(1) + '" rx="9" ry="5" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>';
        s += '<circle cx="' + tx.toFixed(1) + '" cy="' + (ty - 4).toFixed(1) + '" r="4" fill="#f59e0b" stroke="#a16207" stroke-width="1.5"/>';
        return s;
      }
    });
  }

  function milkBox(x, y, l, w, h, cls) {
    return solid3D(x, y, l, w, h, {
      pal: 'milk', cls: cls,
      extra: function (bx, by, bl, bw, bh, dx, dy) {
        var s = '<rect x="' + (bx + 5) + '" y="' + (by + Math.round(bh * 0.28)) + '" width="' + (bl - 10) + '" height="' + Math.round(bh * 0.44) + '" rx="4" fill="#ffffff" stroke="#0284c7" stroke-width="1.6"/>';
        s += '<circle cx="' + (bx + bl / 2).toFixed(1) + '" cy="' + (by + bh / 2).toFixed(1) + '" r="' + Math.max(5, Math.round(Math.min(bl, bh) * 0.16)) + '" fill="#38bdf8"/>';
        // small cap: on top when standing, on the right-hand end when lying down
        var lying = bl > bh;
        var cx = lying ? bx + bl + dx * 0.5 : bx + bl * 0.35 + dx * 0.5, cy = lying ? by + bh * 0.5 + dy * 0.5 : by + dy * 0.5;
        s += '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + (lying ? 3.2 : 6) + '" ry="' + (lying ? 6 : 3.2) + '" fill="#ffffff" stroke="#0c4a6e" stroke-width="1.6"/>';
        return s;
      }
    });
  }

  function brick(x, y, l, w, h, cls) {
    return solid3D(x, y, l, w, h, {
      pal: 'brick', cls: cls,
      extra: function (bx, by, bl, bw, bh) {
        var s = '<line x1="' + (bx + 6) + '" y1="' + (by + Math.round(bh * 0.36)) + '" x2="' + (bx + bl - 6) + '" y2="' + (by + Math.round(bh * 0.36)) + '" stroke="#fed7aa" stroke-width="1.6" stroke-dasharray="6 4"/>';
        s += '<line x1="' + (bx + 6) + '" y1="' + (by + Math.round(bh * 0.68)) + '" x2="' + (bx + bl - 6) + '" y2="' + (by + Math.round(bh * 0.68)) + '" stroke="#fed7aa" stroke-width="1.6" stroke-dasharray="6 4"/>';
        return s;
      }
    });
  }

  function tissueBox(x, y, l, w, h, cls) {
    return solid3D(x, y, l, w, h, {
      pal: 'tissue', cls: cls,
      extra: function (bx, by, bl, bw, bh, dx, dy) {
        if (bh > bl) {   // stood on its end: the slot is on the side face
          var ex = bx + bl + dx * 0.5, ey = by + bh * 0.5 + dy * 0.5;
          return '<ellipse cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" rx="5" ry="' + Math.round(bh * 0.24) + '" fill="#064e3b"/>' +
            '<path d="M' + ex.toFixed(1) + ',' + (ey - 12).toFixed(1) + ' q22,6 16,14 q8,10 -16,12 z" fill="#ffffff" stroke="#64748b" stroke-width="1.6"/>';
        }
        var cx = bx + bl * 0.5 + dx * 0.5, cy = by + dy * 0.5;
        var s = '<ellipse cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" rx="' + Math.round(bl * 0.24) + '" ry="5" fill="#064e3b"/>';
        s += '<path d="M' + (cx - 12).toFixed(1) + ',' + cy.toFixed(1) + ' q6,-22 14,-16 q10,-8 12,16 z" fill="#ffffff" stroke="#64748b" stroke-width="1.6"/>';
        return s;
      }
    });
  }

  function pencilBox(x, y, l, w, h, cls) {
    return solid3D(x, y, l, w, h, {
      pal: 'amber', cls: cls,
      extra: function (bx, by, bl, bw, bh) {
        var s = '<line x1="' + bx + '" y1="' + (by + Math.round(bh * 0.35)) + '" x2="' + (bx + bl) + '" y2="' + (by + Math.round(bh * 0.35)) + '" stroke="#92400e" stroke-width="2"/>';
        s += '<rect x="' + (bx + bl / 2 - 9) + '" y="' + (by + Math.round(bh * 0.24)) + '" width="18" height="10" rx="3" fill="#fef3c7" stroke="#92400e" stroke-width="1.8"/>';
        return s;
      }
    });
  }

  var model = {
    /** Identify solid type from positive dimensions (l, w, h). */
    kind: function (l, w, h) {
      if (!(l > 0 && w > 0 && h > 0)) return null;
      if (l === w && w === h) return 'cube';
      return 'cuboid';
    },
    /** Rotate 90 deg between standing and lying (swap l and h). Preserves solid kind. */
    rotate: function (dims) {
      if (!Array.isArray(dims) || dims.length !== 3) return null;
      return [dims[2], dims[1], dims[0]];
    },
    /** Place two equal cubes of side a side by side -> cuboid [2a, a, a]. */
    joined: function (a) {
      if (!(a > 0)) return null;
      var dims = [a * 2, a, a];
      return { dims: dims, kind: model.kind(dims[0], dims[1], dims[2]) };
    },
    /** Non-alternating sequence of 6 everyday items: cube, cube, cuboid, cube, cuboid, cuboid */
    ITEMS: [
      { id: 'die',    dims: [68, 68, 68],  name: { vi: 'Con xúc xắc', en: 'Die' },          draw: function (x, y, d) { return die(x, y, d[0]); } },
      { id: 'rubik',  dims: [68, 68, 68],  name: { vi: 'Khối ru-bích', en: 'Rubik cube' },  draw: function (x, y, d) { return rubik(x, y, d[0]); } },
      { id: 'milk',   dims: [52, 38, 94],  name: { vi: 'Hộp sữa', en: 'Milk carton' },      draw: function (x, y, d) { return milkBox(x, y, d[0], d[1], d[2]); } },
      { id: 'gift',   dims: [68, 68, 68],  name: { vi: 'Hộp quà', en: 'Gift box' },  draw: function (x, y, d) { return giftCube(x, y, d[0]); } },
      { id: 'brick',  dims: [108, 44, 52], name: { vi: 'Viên gạch', en: 'Brick' },          draw: function (x, y, d) { return brick(x, y, d[0], d[1], d[2]); } },
      { id: 'tissue', dims: [112, 52, 46], name: { vi: 'Hộp khăn giấy', en: 'Tissue box' }, draw: function (x, y, d) { return tissueBox(x, y, d[0], d[1], d[2]); } }
    ]
  };

  function setBi(el, obj) {
    KL.ui.clear(el).appendChild(KL.ui.bi(obj));
  }

  function sort(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg, T = KL.svg.t;
    KL.ui.addStyle('m1-solids',
      '.so{display:flex;flex-direction:column;gap:.65rem}' +
      '.so svg{width:100%;height:auto;display:block;touch-action:manipulation}' +
      '.so-row{display:flex;flex-wrap:wrap;gap:.55rem;justify-content:center;align-items:center}' +
      '.so .wk-btn{min-height:56px;min-width:6.2rem;font-size:1.05rem;font-weight:800;padding:.45rem .85rem}' +
      '.so .wk-btn.is-on{outline:3px solid #2563eb;background:#dbeafe;color:#1e3a8a}' +
      '.so-stat{font-size:1.05rem;font-weight:800;text-align:center;color:#334155}'
    );

    var st = {
      tab: 'sort',
      idx: 0,
      rotated: false,
      sorted: {},
      guess: null,
      joinedDone: false
    };

    var wrap = h('div.so');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'so-msg' });
    var stat = h('div.so-stat', { 'data-role': 'so-stat' });
    var svg = S.create(400, 236, { alt: { vi: 'Khung xem và xoay các khối hình', en: 'Area to view and rotate solid shapes' } });
    svg.setAttribute('data-role', 'so-board');

    var tabSort = h('button.wk-btn', { type: 'button', 'data-role': 'tab-sort', onclick: function () { switchTab('sort'); } }, bi({ vi: 'Phân loại', en: 'Sort' }));
    var tabPred = h('button.wk-btn', { type: 'button', 'data-role': 'tab-predict', onclick: function () { switchTab('predict'); } }, bi({ vi: 'Đoán trước', en: 'Predict' }));

    var btnCube = h('button.wk-btn', { type: 'button', 'data-role': 'pick-cube', onclick: function () { pickKind('cube'); } }, bi({ vi: 'Khối lập phương', en: 'Cube' }));
    var btnCuboid = h('button.wk-btn', { type: 'button', 'data-role': 'pick-cuboid', onclick: function () { pickKind('cuboid'); } }, bi({ vi: 'Khối hộp chữ nhật', en: 'Cuboid' }));
    var btnRot = h('button.wk-btn', { type: 'button', 'data-role': 'btn-rotate', onclick: function () { doRotate(); } }, bi({ vi: 'Xoay khối', en: 'Rotate' }));
    var btnNext = h('button.wk-btn', { type: 'button', 'data-role': 'btn-next', onclick: function () { doNext(); } }, bi({ vi: 'Vật tiếp', en: 'Next' }));
    var sortRow = h('div.so-row', { 'data-role': 'sort-controls' }, [btnCube, btnCuboid, btnRot, btnNext]);

    var guessCube = h('button.wk-btn', { type: 'button', 'data-role': 'guess-cube', onclick: function () { pickGuess('cube'); } }, bi({ vi: 'Khối lập phương', en: 'Cube' }));
    var guessCuboid = h('button.wk-btn', { type: 'button', 'data-role': 'guess-cuboid', onclick: function () { pickGuess('cuboid'); } }, bi({ vi: 'Khối hộp chữ nhật', en: 'Cuboid' }));
    var btnJoin = h('button.wk-btn', { type: 'button', 'data-role': 'btn-join', onclick: function () { doJoin(); } }, bi({ vi: 'Ghép', en: 'Join' }));
    var btnResetPred = h('button.wk-btn', { type: 'button', 'data-role': 'btn-reset-pred', onclick: function () { resetPred(); } }, bi({ vi: 'Thử lại', en: 'Try again' }));
    var predRow = h('div.so-row', { 'data-role': 'pred-controls', hidden: true }, [guessCube, guessCuboid, btnJoin, btnResetPred]);

    function showMsg(obj, speakNow) {
      setBi(msg, obj);
      if (speakNow && KL.speak) KL.speak.say(obj);
    }

    function curDims() {
      var d = model.ITEMS[st.idx].dims;
      return st.rotated ? model.rotate(d) : d;
    }

    function sortedCount() {
      return Object.keys(st.sorted).length;
    }

    function draw() {
      tabSort.className = 'wk-btn' + (st.tab === 'sort' ? ' is-on' : '');
      tabPred.className = 'wk-btn' + (st.tab === 'predict' ? ' is-on' : '');
      sortRow.hidden = st.tab !== 'sort';
      predRow.hidden = st.tab !== 'predict';

      var out = '<rect width="400" height="236" rx="16" fill="#f8fafc"/>';
      if (st.tab === 'sort') {
        var item = model.ITEMS[st.idx];
        var d = curDims();
        var dx = Math.round(d[1] * 0.44);
        var x = Math.round((400 - (d[0] + dx)) / 2);
        var y = Math.round(92 - d[2] / 2);
        out += item.draw(x, y, d);
        out += T(200, 194, item.name.vi, item.name.en, { size: 26, weight: 800, fill: '#1e293b' });
        svg.setAttribute('data-item', item.id);
        svg.setAttribute('data-rotated', st.rotated ? '1' : '0');
        setBi(stat, { vi: 'Đã xếp đúng: ' + sortedCount() + ' / 6 vật', en: 'Sorted right: ' + sortedCount() + ' / 6 items' });
      } else {
        var a = 56;
        if (!st.joinedDone) {
          out += solid3D(104, 72, a, a, a, { pal: 'blue' });
          out += solid3D(214, 72, a, a, a, { pal: 'blue' });
          out += T(200, 188, '2 khối lập phương', '2 equal cubes', { size: 26, weight: 800, fill: '#1e293b' });
        } else {
          var j = model.joined(a);
          out += solid3D(128, 72, j.dims[0], j.dims[1], j.dims[2], { pal: 'blue' });
          out += '<line x1="184" y1="72" x2="184" y2="128" stroke="#1e3a8a" stroke-width="2" stroke-dasharray="4 3"/>';
          out += T(200, 188, 'Khối hộp chữ nhật', 'A cuboid', { size: 26, weight: 800, fill: '#1e3a8a' });
        }
        svg.setAttribute('data-joined', st.joinedDone ? '1' : '0');
        guessCube.className = 'wk-btn' + (st.guess === 'cube' ? ' is-on' : '');
        guessCuboid.className = 'wk-btn' + (st.guess === 'cuboid' ? ' is-on' : '');
        btnJoin.disabled = !st.guess || st.joinedDone;
        setBi(stat, { vi: 'Ghép sát 2 khối lập phương bằng nhau', en: 'Join 2 equal cubes side by side' });
      }
      svg.innerHTML = out;
    }

    function switchTab(tab) {
      st.tab = tab;
      draw();
      if (tab === 'sort') {
        showMsg({ vi: 'Con nhìn hình, xoay thử rồi chọn đúng tên khối nhé.', en: 'Look, rotate, then pick the right solid name.' }, true);
      } else {
        showMsg({ vi: 'Ghép 2 khối lập phương sát nhau được khối gì? Con đoán rồi bấm Ghép.', en: 'Join 2 cubes side by side: what solid is it? Guess, then tap Join.' }, true);
      }
    }

    function doRotate() {
      st.rotated = !st.rotated;
      draw();
      var item = model.ITEMS[st.idx];
      if (model.kind.apply(null, item.dims) === 'cube') {
        showMsg({ vi: 'Xoay rồi mà trông vẫn y như cũ. Con xem các mặt của nó thế nào nhé.', en: 'Turned, but it looks just the same. What are its faces like?' }, true);
        return;
      }
      ctx.done('rotate');
      showMsg({ vi: 'Đã xoay ' + item.name.vi.toLowerCase() + '. Đặt nằm hay đứng, khối vẫn là khối ấy.', en: 'Rotated the ' + item.name.en.toLowerCase() + '. Turning it does not change its shape.' }, true);
    }

    function pickKind(chosen) {
      var item = model.ITEMS[st.idx];
      var d = curDims();
      var actual = model.kind(d[0], d[1], d[2]);
      if (chosen === actual) {
        st.sorted[item.id] = true;
        var n = sortedCount();
        if (n >= 4) ctx.done('sort-4');
        var label = actual === 'cube' ? { vi: 'khối lập phương', en: 'a cube' } : { vi: 'khối hộp chữ nhật', en: 'a cuboid' };
        st.idx = (st.idx + 1) % model.ITEMS.length;
        st.rotated = false;
        draw();
        showMsg({ vi: 'Đúng rồi! ' + item.name.vi + ' là ' + label.vi + '. Xem vật tiếp theo nào.', en: 'Right! The ' + item.name.en.toLowerCase() + ' is ' + label.en + '. Next item.' }, true);
      } else {
        showMsg({ vi: 'Chưa đúng. Con nhìn các mặt của ' + item.name.vi.toLowerCase() + ' xem đều vuông hay có mặt dài nhé.', en: 'Not quite. Check whether all faces are square or some are longer.' }, true);
      }
    }

    function doNext() {
      st.idx = (st.idx + 1) % model.ITEMS.length;
      st.rotated = false;
      draw();
      var item = model.ITEMS[st.idx];
      showMsg({ vi: 'Vật mới: ' + item.name.vi + '. Con chọn tên khối nhé.', en: 'Next item: ' + item.name.en + '. Pick its solid name.' }, true);
    }

    function pickGuess(g) {
      if (st.joinedDone) return;
      st.guess = g;
      draw();
      var txt = g === 'cube' ? { vi: 'Con đoán khối lập phương. Giờ bấm Ghép để xem nhé.', en: 'You guessed cube. Now tap Join to see.' }
        : { vi: 'Con đoán khối hộp chữ nhật. Giờ bấm Ghép để xem nhé.', en: 'You guessed cuboid. Now tap Join to see.' };
      showMsg(txt, true);
    }

    function doJoin() {
      if (!st.guess || st.joinedDone) return;
      st.joinedDone = true;
      draw();
      ctx.done('predict-join');   // guessing first is the task; a wrong guess still counts
      if (st.guess === 'cuboid') {
        showMsg({ vi: 'Đoán đúng rồi! Ghép 2 khối lập phương sát nhau thành khối hộp chữ nhật dài hơn.', en: 'Spot on! Joining 2 cubes side by side makes a longer cuboid.' }, true);
      } else {
        showMsg({ vi: 'Con xem này, ghép lại thì dài hẳn ra, mặt trước không còn vuông. Đó là khối hộp chữ nhật.', en: 'Look, joined together it is longer and the front is no longer square. It is a cuboid.' }, true);
      }
    }

    function resetPred() {
      st.guess = null;
      st.joinedDone = false;
      draw();
      showMsg({ vi: 'Con đoán lại xem ghép 2 khối lập phương được khối gì, rồi bấm Ghép nhé.', en: 'Guess what joining 2 cubes makes, then tap Join.' }, true);
    }

    wrap.appendChild(h('div.so-row', null, [tabSort, tabPred]));
    wrap.appendChild(stat);
    wrap.appendChild(svg);
    wrap.appendChild(sortRow);
    wrap.appendChild(predRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    // Initial guidance shown in text, not read aloud on open
    showMsg({ vi: 'Con nhìn vật trong hình, xoay thử rồi chọn Khối lập phương hoặc Khối hộp chữ nhật.', en: 'Look at the object, try rotating it, then pick Cube or Cuboid.' }, false);

    return { destroy: function () {} };
  }

  sort.model = model;
  sort.art = {
    PAL: PAL,
    solid3D: solid3D,
    die: die,
    rubik: rubik,
    giftCube: giftCube,
    milkBox: milkBox,
    brick: brick,
    tissueBox: tissueBox,
    pencilBox: pencilBox
  };

  KL.registerWidget('m1-solids/sort', sort);
})(typeof window !== 'undefined' ? window : globalThis);

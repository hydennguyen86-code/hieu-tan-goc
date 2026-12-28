/* [Gemini] m1-make-shapes/puzzle · Interactive shape-making puzzle & predict tab (grade 1, Toán).
 * Pure geometry model (fits, area, overlaps, rotatePts) shared with lesson.js.
 */
(function (root) {
  'use strict';
  var KL = root.KL, styled = false;

  function q(vi, en) { return { vi: vi, en: en }; }

  /* ---------- Pure geometry model ---------- */
  function area(points) {
    if (!Array.isArray(points) || points.length < 3) return 0;
    var sum = 0;
    for (var i = 0; i < points.length; i++) {
      var a = points[i], b = points[(i + 1) % points.length];
      sum += a[0] * b[1] - b[0] * a[1];
    }
    return Math.abs(sum) / 2;
  }

  function centroid(pts) {
    var x = 0, y = 0;
    for (var i = 0; i < pts.length; i++) { x += pts[i][0]; y += pts[i][1]; }
    return [x / pts.length, y / pts.length];
  }

  function rotatePts(pts, turn, cx, cy) {
    var t = ((turn % 4) + 4) % 4;
    if (cx == null || cy == null) {
      var c = centroid(pts);
      cx = c[0]; cy = c[1];
    }
    return pts.map(function (p) {
      var dx = p[0] - cx, dy = p[1] - cy;
      if (t === 0) return [cx + dx, cy + dy];
      if (t === 1) return [cx - dy, cy + dx];
      if (t === 2) return [cx - dx, cy - dy];
      return [cx + dy, cy - dx];
    });
  }

  /* Separating Axis Theorem for convex polygons (strict overlap: touching edges do not overlap) */
  function overlaps(polyA, polyB) {
    var EPS = 0.5;
    function separated(p1, p2) {
      for (var i = 0; i < p1.length; i++) {
        var a = p1[i], b = p1[(i + 1) % p1.length];
        var nx = -(b[1] - a[1]), ny = b[0] - a[0];
        var len = Math.hypot(nx, ny);
        if (len < 1e-6) continue;
        nx /= len; ny /= len;
        var min1 = Infinity, max1 = -Infinity, min2 = Infinity, max2 = -Infinity;
        for (var j = 0; j < p1.length; j++) {
          var v1 = p1[j][0] * nx + p1[j][1] * ny;
          if (v1 < min1) min1 = v1;
          if (v1 > max1) max1 = v1;
        }
        for (var k = 0; k < p2.length; k++) {
          var v2 = p2[k][0] * nx + p2[k][1] * ny;
          if (v2 < min2) min2 = v2;
          if (v2 > max2) max2 = v2;
        }
        if (max1 <= min2 + EPS || max2 <= min1 + EPS) return true;
      }
      return false;
    }
    return !separated(polyA, polyB) && !separated(polyB, polyA);
  }

  /* Piece kinds: 'rtN' is a right triangle with two sides of N (turn 0: square corner at top-left, then clockwise);
   * 'sqN' is a square of side N, which fits its space at every turn. */
  function fits(piece, turn, slot) {
    if (!piece || !slot) return false;
    if (piece.kind !== slot.kind) return false;
    var t = ((turn % 4) + 4) % 4;
    if (Array.isArray(slot.turns)) return slot.turns.indexOf(t) >= 0;
    return t === (((slot.turn || 0) % 4) + 4) % 4;
  }

  /* 4 puzzle boards (2 to 4 pieces each). Every slot's points partition the board frame exactly. */
  var BOARDS = [
    {
      id: 'square',
      name: q('Hình vuông', 'Square'),
      frame: [[150, 40], [250, 40], [250, 140], [150, 140]],
      slots: [
        { id: 's1', kind: 'rt100', turn: 0, pts: [[150, 40], [250, 40], [150, 140]], hint: q('góc trên bên trái', 'the top-left corner') },
        { id: 's2', kind: 'rt100', turn: 2, pts: [[250, 40], [250, 140], [150, 140]], hint: q('góc dưới bên phải', 'the bottom-right corner') }
      ],
      pieces: [
        { id: 'p1', kind: 'rt100', startTurn: 0, fill: '#93c5fd', stroke: '#1d4ed8', label: q('Miếng 1', 'Piece 1') },
        { id: 'p2', kind: 'rt100', startTurn: 1, fill: '#fcd34d', stroke: '#b45309', label: q('Miếng 2', 'Piece 2') }
      ]
    },
    {
      id: 'rect',
      name: q('Chữ nhật', 'Rectangle'),
      frame: [[110, 50], [290, 50], [290, 140], [110, 140]],
      slots: [
        { id: 's1', kind: 'sq90', turns: [0, 1, 2, 3], pts: [[110, 50], [200, 50], [200, 140], [110, 140]], hint: q('nửa bên trái', 'the left half') },
        { id: 's2', kind: 'sq90', turns: [0, 1, 2, 3], pts: [[200, 50], [290, 50], [290, 140], [200, 140]], hint: q('nửa bên phải', 'the right half') }
      ],
      pieces: [
        { id: 'p1', kind: 'sq90', startTurn: 0, fill: '#86efac', stroke: '#15803d', label: q('Miếng 1', 'Piece 1') },
        { id: 'p2', kind: 'sq90', startTurn: 0, fill: '#fdba74', stroke: '#c2410c', label: q('Miếng 2', 'Piece 2') }
      ]
    },
    {
      id: 'roof',
      name: q('Mái nhà', 'Roof'),
      frame: [[160, 50], [240, 50], [320, 130], [80, 130]],
      slots: [
        { id: 's1', kind: 'rt80', turn: 2, pts: [[160, 50], [160, 130], [80, 130]], hint: q('cạnh nghiêng bên trái', 'the left sloping edge') },
        { id: 's2', kind: 'sq80', turns: [0, 1, 2, 3], pts: [[160, 50], [240, 50], [240, 130], [160, 130]], hint: q('ô vuông ở giữa', 'the middle square') },
        { id: 's3', kind: 'rt80', turn: 3, pts: [[240, 50], [320, 130], [240, 130]], hint: q('cạnh nghiêng bên phải', 'the right sloping edge') }
      ],
      pieces: [
        { id: 'p1', kind: 'rt80', startTurn: 0, fill: '#fca5a5', stroke: '#b91c1c', label: q('Miếng 1', 'Piece 1') },
        { id: 'p2', kind: 'sq80', startTurn: 0, fill: '#fde047', stroke: '#a16207', label: q('Miếng 2', 'Piece 2') },
        { id: 'p3', kind: 'rt80', startTurn: 1, fill: '#fca5a5', stroke: '#b91c1c', label: q('Miếng 3', 'Piece 3') }
      ]
    },
    {
      id: 'boat',
      name: q('Con thuyền', 'Boat'),
      frame: [[80, 70], [320, 70], [260, 130], [140, 130]],
      slots: [
        { id: 's1', kind: 'rt60', turn: 1, pts: [[80, 70], [140, 70], [140, 130]], hint: q('mũi thuyền bên trái', 'the left bow') },
        { id: 's2', kind: 'sq60', turns: [0, 1, 2, 3], pts: [[140, 70], [200, 70], [200, 130], [140, 130]], hint: q('khoang giữa trái', 'the left hull') },
        { id: 's3', kind: 'sq60', turns: [0, 1, 2, 3], pts: [[200, 70], [260, 70], [260, 130], [200, 130]], hint: q('khoang giữa phải', 'the right hull') },
        { id: 's4', kind: 'rt60', turn: 0, pts: [[260, 70], [320, 70], [260, 130]], hint: q('mũi thuyền bên phải', 'the right bow') }
      ],
      pieces: [
        { id: 'p1', kind: 'rt60', startTurn: 3, fill: '#93c5fd', stroke: '#1d4ed8', label: q('Miếng 1', 'Piece 1') },
        { id: 'p2', kind: 'sq60', startTurn: 0, fill: '#c4b5fd', stroke: '#6d28d9', label: q('Miếng 2', 'Piece 2') },
        { id: 'p3', kind: 'sq60', startTurn: 0, fill: '#86efac', stroke: '#15803d', label: q('Miếng 3', 'Piece 3') },
        { id: 'p4', kind: 'rt60', startTurn: 2, fill: '#fdba74', stroke: '#c2410c', label: q('Miếng 4', 'Piece 4') }
      ]
    }
  ];

  /* Predict scenario: two congruent right triangles cut from an 80x80 square, one turned, then joined into one big triangle (160x80) */
  var PREDICT = {
    squareA: [[80, 60], [160, 60], [80, 140]],
    squareB: [[160, 60], [160, 140], [80, 140]],
    bigTriA: [[200, 60], [200, 140], [120, 140]],
    bigTriB: [[200, 60], [280, 140], [200, 140]],
    bigOutline: [[200, 60], [280, 140], [120, 140]],
    canMakeBigTri: true
  };

  /* ---------- Shared SVG drawing helper ---------- */
  function ptsAttr(pts) {
    return pts.map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
  }

  function poly(pts, fill, stroke, cls, extra) {
    var attr = 'points="' + ptsAttr(pts) + '" fill="' + (fill || '#93c5fd') + '" stroke="' + (stroke || '#1e293b') + '" stroke-width="3" stroke-linejoin="round"' + (extra || '');
    var inner = '<polygon ' + attr + '/>';
    return cls ? '<g class="' + cls + '">' + inner + '</g>' : inner;
  }

  /* Render a preview icon of a piece at a given turn inside a 64x64 viewBox */
  function piecePtsForIcon(kind, turn) {
    var base;
    if (kind === 'sq90' || kind === 'sq80' || kind === 'sq60') {
      base = [[14, 14], [50, 14], [50, 50], [14, 50]];
    } else {
      base = [[12, 12], [52, 12], [12, 52]];
    }
    return rotatePts(base, turn, 32, 32);
  }

  /* The piece as it would really lie on the space: same size, box corners lined up */
  function wrongPreviewPts(slot, piece, turn) {
    var xs = slot.pts.map(function (p) { return p[0]; }), ys = slot.pts.map(function (p) { return p[1]; });
    var x = Math.min.apply(null, xs), y = Math.min.apply(null, ys), n = Number(piece.kind.slice(2));
    var base = piece.kind.indexOf('sq') === 0 ? [[x, y], [x + n, y], [x + n, y + n], [x, y + n]] : [[x, y], [x + n, y], [x, y + n]];
    return rotatePts(base, turn, x + n / 2, y + n / 2);
  }

  /* ---------- Styles ---------- */
  var CSS = [
    '.ms-wrap{display:flex;flex-direction:column;gap:12px;font-family:inherit}',
    '.ms-tabs,.ms-boards,.ms-tray,.ms-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}',
    '.ms-btn{min-height:56px;min-width:56px;padding:8px 14px;border-radius:14px;border:2.5px solid #cbd5e1;background:#fff;color:#1e293b;font-weight:700;font-size:16px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:8px}',
    '.ms-btn.active{border-color:#2563eb;background:#eff6ff;color:#1d4ed8}',
    '.ms-btn.used{opacity:.45;border-style:dashed}',
    '.ms-btn:disabled{opacity:.45;cursor:not-allowed}',
    '.ms-btn:focus-visible{outline:3px solid #2563eb;outline-offset:2px}',
    '.ms-stage{background:#f8fafc;border:2px solid #cbd5e1;border-radius:16px;padding:8px;display:flex;justify-content:center}',
    '.ms-stage svg{width:100%;max-width:400px;height:auto;display:block}',
    '.ms-msg{min-height:52px;padding:10px 14px;border-radius:14px;background:#eff6ff;border:2px solid #bfdbfe;color:#1e293b;font-weight:700;font-size:17px;text-align:center}',
    '.ms-slot-btn{min-height:56px;min-width:92px;padding:8px 12px;border-radius:14px;border:2.5px dashed #64748b;background:#fff;color:#1e293b;font-weight:700;cursor:pointer}',
    '.ms-slot-btn.filled{border-style:solid;border-color:#16a34a;background:#f0fdf4;color:#15803d}'
  ].join('\n');

  /* ---------- Widget ---------- */
  function widget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    if (!styled) { KL.ui.addStyle('m1-ms', CSS); styled = true; }
    var mode = 'build';
    var boardIdx = 0;
    var placed = {};       // slotId -> pieceId
    var turns = {};        // pieceId -> 0..3
    var selectedId = null;
    var wrongFlash = null; // { slotId, pts }
    var rotatedOnce = false;
    var guess = null;      // 'yes' | 'no'
    var revealed = false;

    function resetBoard(idx) {
      boardIdx = idx;
      placed = {};
      turns = {};
      wrongFlash = null;
      var b = BOARDS[boardIdx];
      b.pieces.forEach(function (p) { turns[p.id] = p.startTurn; });
      selectedId = b.pieces[0].id;
    }
    resetBoard(0);

    var msgEl = h('div', { 'class': 'ms-msg', 'data-role': 'ms-msg', 'aria-live': 'polite' }, []);
    var bodyEl = h('div', { 'class': 'ms-body' }, []);
    var tabBuild = h('button', { type: 'button', 'class': 'ms-btn', 'data-role': 'tab-build', onclick: function () { switchMode('build'); } }, [bi(q('Ghép hình', 'Build'))]);
    var tabPredict = h('button', { type: 'button', 'class': 'ms-btn', 'data-role': 'tab-predict', onclick: function () { switchMode('predict'); } }, [bi(q('Đoán trước', 'Predict'))]);

    var wrap = h('div', { 'class': 'ms-wrap' }, [
      h('div', { 'class': 'ms-tabs' }, [tabBuild, tabPredict]),
      bodyEl,
      msgEl
    ]);
    KL.ui.clear(host);
    host.appendChild(wrap);

    function setMsg(textObj, speakNow) {
      KL.ui.clear(msgEl);
      msgEl.appendChild(bi(textObj));
      if (speakNow && KL.speak && KL.speak.say) KL.speak.say(textObj);
    }

    function isPieceUsed(pid) {
      return Object.keys(placed).some(function (sid) { return placed[sid] === pid; });
    }

    function firstUnusedPiece() {
      var b = BOARDS[boardIdx];
      for (var i = 0; i < b.pieces.length; i++) {
        if (!isPieceUsed(b.pieces[i].id)) return b.pieces[i].id;
      }
      return null;
    }

    function placedCount() { return Object.keys(placed).length; }

    function switchMode(next) {
      mode = next;
      wrongFlash = null;
      render();
      if (mode === 'build') {
        setMsg(q('Con chạm một miếng, xoay nếu cần, rồi chạm chỗ trống để đặt.', 'Tap a piece, turn if needed, then tap an empty spot.'), true);
      } else {
        setMsg(q('Hai tam giác cắt từ hình vuông có ghép thành một tam giác to được không?', 'Can two triangles cut from a square make one big triangle?'), true);
      }
    }

    function selectBoard(idx) {
      resetBoard(idx);
      render();
      setMsg(q('Đã đổi sang khung ' + BOARDS[idx].name.vi.toLowerCase() + '. Con chọn miếng để ghép nhé.', 'Switched to ' + BOARDS[idx].name.en.toLowerCase() + '. Pick a piece to fit.'), true);
    }

    function selectPiece(pid) {
      if (isPieceUsed(pid)) return;
      selectedId = pid;
      wrongFlash = null;
      render();
      setMsg(q('Đã chọn miếng. Nếu chưa khớp hướng, con bấm Xoay rồi chạm chỗ trống.', 'Piece picked. Tap Turn if needed, then tap an empty spot.'), true);
    }

    function rotateSelected() {
      if (!selectedId || isPieceUsed(selectedId)) {
        setMsg(q('Con chọn một miếng chưa đặt trước khi xoay nhé.', 'Pick an unplaced piece before turning.'), true);
        return;
      }
      turns[selectedId] = (turns[selectedId] + 1) % 4;
      rotatedOnce = true;
      wrongFlash = null;
      render();
      setMsg(q('Đã xoay. Con so góc miếng với góc ô trống rồi đặt nhé.', 'Turned. Match its corners to the empty spot, then place it.'), true);
    }

    function trySlot(slotId) {
      var b = BOARDS[boardIdx];
      var slot = b.slots.find(function (s) { return s.id === slotId; });
      if (!slot) return;
      if (placed[slotId]) {
        setMsg(q('Ô này đã có miếng rồi. Con chọn ô còn trống nhé.', 'That spot is full. Tap an empty spot.'), true);
        return;
      }
      var piece = b.pieces.find(function (p) { return p.id === selectedId; });
      if (!piece || isPieceUsed(piece.id)) {
        setMsg(q('Con chạm chọn một miếng bên dưới trước nhé.', 'Tap a piece below first.'), true);
        return;
      }
      var t = turns[piece.id];
      if (fits(piece, t, slot)) {
        placed[slotId] = piece.id;
        wrongFlash = null;
        if (rotatedOnce && piece.startTurn !== t && ctx && ctx.done) ctx.done('rotate-fit');
        selectedId = firstUnusedPiece();
        if (placedCount() === b.slots.length) {
          if (ctx && ctx.done) ctx.done('fit-one');
          render();
          setMsg(q('Khít quá! Không hở, không chồng nhau. Con thử khung khác nhé.', 'Tight fit! No gaps and no overlap. Try another frame.'), true);
        } else {
          render();
          setMsg(q('Vừa khít rồi! Con ghép tiếp miếng còn lại nhé.', 'Fits right in! Place the next piece.'), true);
        }
      } else {
        wrongFlash = { slotId: slotId, pts: wrongPreviewPts(slot, piece, t) };
        render();
        if (piece.kind !== slot.kind) {
          setMsg(q('Miếng này không khớp ' + slot.hint.vi + '. Con thử miếng khác nhé.', 'This piece does not match ' + slot.hint.en + '. Try another piece.'), true);
        } else {
          setMsg(q('Miếng quay sai hướng nên thò ra ngoài. Con bấm Xoay rồi thử lại nhé.', 'It faces the wrong way, so it sticks out. Tap Turn and try again.'), true);
        }
      }
    }

    function renderBuild() {
      var b = BOARDS[boardIdx];
      var boardBtns = BOARDS.map(function (bd, i) {
        return h('button', {
          type: 'button',
          'class': 'ms-btn' + (i === boardIdx ? ' active' : ''),
          'data-role': 'board-' + bd.id,
          onclick: function () { selectBoard(i); }
        }, [bi(bd.name)]);
      });

      var svgMarkup = '<rect width="400" height="190" rx="14" fill="#ffffff"/>' +
        '<polygon points="' + ptsAttr(b.frame) + '" fill="#f1f5f9" stroke="#334155" stroke-width="4" stroke-linejoin="round"/>';
      b.slots.forEach(function (sl, idx) {
        var pid = placed[sl.id];
        if (pid) {
          var p = b.pieces.find(function (x) { return x.id === pid; });
          svgMarkup += poly(sl.pts, p.fill, p.stroke, 'obj-piece');
        } else {
          var c = centroid(sl.pts);
          svgMarkup += '<polygon points="' + ptsAttr(sl.pts) + '" fill="#ffffff" fill-opacity="0.7" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="6 5"/>' +
            '<text x="' + c[0].toFixed(1) + '" y="' + (c[1] + 9).toFixed(1) + '" text-anchor="middle" font-size="24" font-weight="800" fill="#64748b">' + (idx + 1) + '</text>';
        }
      });
      if (wrongFlash) {
        svgMarkup += '<polygon points="' + ptsAttr(wrongFlash.pts) + '" fill="#fca5a5" fill-opacity="0.45" stroke="#dc2626" stroke-width="3" stroke-dasharray="6 4"/>';
      }

      var svgEl = KL.svg.create(400, 190);
      svgEl.setAttribute('data-role', 'puzzle-svg');
      svgEl.setAttribute('data-board', b.id);
      svgEl.setAttribute('data-placed', String(placedCount()));
      svgEl.setAttribute('data-selected', selectedId || '');
      svgEl.innerHTML = svgMarkup;

      var slotBtns = b.slots.map(function (sl, idx) {
        var isFilled = !!placed[sl.id];
        return h('button', {
          type: 'button',
          'class': 'ms-slot-btn' + (isFilled ? ' filled' : ''),
          'data-role': 'slot-' + sl.id,
          onclick: function () { trySlot(sl.id); }
        }, [bi(q('Đặt ô ' + (idx + 1), 'Spot ' + (idx + 1)))]);
      });

      var pieceBtns = b.pieces.map(function (p) {
        var used = isPieceUsed(p.id);
        var active = !used && selectedId === p.id;
        var icon = KL.svg.create(64, 64);
        icon.setAttribute('width', '42');
        icon.setAttribute('height', '42');
        icon.innerHTML = poly(piecePtsForIcon(p.kind, turns[p.id]), p.fill, p.stroke);
        return h('button', {
          type: 'button',
          'class': 'ms-btn' + (active ? ' active' : '') + (used ? ' used' : ''),
          'data-role': 'piece-' + p.id,
          disabled: used ? 'disabled' : null,
          onclick: function () { selectPiece(p.id); }
        }, [icon, bi(p.label)]);
      });

      var rotateBtn = h('button', {
        type: 'button',
        'class': 'ms-btn',
        'data-role': 'btn-rotate',
        onclick: rotateSelected
      }, [bi(q('Xoay miếng', 'Turn piece'))]);

      var resetBtn = h('button', {
        type: 'button',
        'class': 'ms-btn',
        'data-role': 'btn-reset',
        onclick: function () {
          resetBoard(boardIdx);
          render();
          setMsg(q('Đã xếp lại từ đầu. Con chọn miếng rồi đặt vào khung nhé.', 'Reset the frame. Pick a piece and place it.'), true);
        }
      }, [bi(q('Làm lại', 'Reset'))]);

      return h('div', { 'class': 'ms-wrap' }, [
        h('div', { 'class': 'ms-boards' }, boardBtns),
        h('div', { 'class': 'ms-stage' }, [svgEl]),
        h('div', { 'class': 'ms-actions' }, slotBtns),
        h('div', { 'class': 'ms-tray' }, pieceBtns),
        h('div', { 'class': 'ms-actions' }, [rotateBtn, resetBtn])
      ]);
    }

    function renderPredict() {
      var svgMarkup = '<rect width="400" height="190" rx="14" fill="#ffffff"/>';
      if (!revealed) {
        svgMarkup += poly(PREDICT.squareA, '#93c5fd', '#1d4ed8', 'obj-piece') +
          poly(PREDICT.squareB, '#fcd34d', '#b45309', 'obj-piece') +
          '<path d="M182,100 L226,100 M216,92 L226,100 L216,108" fill="none" stroke="#64748b" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<polygon points="295,60 365,140 225,140" fill="#f1f5f9" stroke="#64748b" stroke-width="3" stroke-dasharray="6 5"/>' +
          '<text x="295" y="122" text-anchor="middle" font-size="34" font-weight="800" fill="#475569">?</text>';
      } else {
        svgMarkup += poly(PREDICT.bigTriA, '#fcd34d', '#b45309', 'obj-piece') +
          poly(PREDICT.bigTriB, '#93c5fd', '#1d4ed8', 'obj-piece') +
          '<polygon points="' + ptsAttr(PREDICT.bigOutline) + '" fill="none" stroke="#15803d" stroke-width="4" stroke-linejoin="round"/>';
      }

      var svgEl = KL.svg.create(400, 190);
      svgEl.setAttribute('data-role', 'pred-svg');
      svgEl.setAttribute('data-revealed', revealed ? '1' : '0');
      svgEl.innerHTML = svgMarkup;

      function pickGuess(val) {
        guess = val;
        revealed = false;
        render();
        setMsg(q('Con đã đoán rồi. Bây giờ bấm "Ghép thử" để xem nhé.', 'Good guess. Now press "Try it" to see.'), true);
      }

      var btnYes = h('button', {
        type: 'button',
        'class': 'ms-btn' + (guess === 'yes' ? ' active' : ''),
        'data-role': 'guess-yes',
        onclick: function () { pickGuess('yes'); }
      }, [bi(q('Ghép được', 'Yes, it can'))]);

      var btnNo = h('button', {
        type: 'button',
        'class': 'ms-btn' + (guess === 'no' ? ' active' : ''),
        'data-role': 'guess-no',
        onclick: function () { pickGuess('no'); }
      }, [bi(q('Không được', 'No, it cannot'))]);

      var btnCheck = h('button', {
        type: 'button',
        'class': 'ms-btn',
        'data-role': 'pred-check',
        onclick: function () {
          if (!guess) return;
          revealed = true;
          if (ctx && ctx.done) ctx.done('predict');
          render();
          var msg = guess === 'yes'
            ? q('Con đoán đúng! Xoay miếng xanh rồi đặt sang bên kia là được tam giác to.', 'Right guess! Turn the blue piece, move it across, and you get a big triangle.')
            : q('Nhìn này! Xoay miếng xanh rồi đặt sang bên kia, hai miếng khít thành tam giác to.', 'Look! Turn the blue piece, move it across, and the two make a big triangle.');
          setMsg(msg, true);
        }
      }, [bi(q('Ghép thử', 'Try it'))]);
      btnCheck.disabled = !guess;

      return h('div', { 'class': 'ms-wrap' }, [
        h('div', { 'class': 'ms-stage' }, [svgEl]),
        h('div', { 'class': 'ms-actions' }, [btnYes, btnNo]),
        h('div', { 'class': 'ms-actions' }, [btnCheck])
      ]);
    }

    function render() {
      tabBuild.className = 'ms-btn' + (mode === 'build' ? ' active' : '');
      tabPredict.className = 'ms-btn' + (mode === 'predict' ? ' active' : '');
      KL.ui.clear(bodyEl);
      bodyEl.appendChild(mode === 'build' ? renderBuild() : renderPredict());
    }

    render();
    setMsg(q('Con chạm một miếng, bấm Xoay nếu cần, rồi chạm ô trống để ghép khít.', 'Tap a piece, turn if needed, then tap an empty spot to fit.'), false);
  }

  widget.model = {
    fits: fits,
    area: area,
    overlaps: overlaps,
    rotatePts: rotatePts,
    BOARDS: BOARDS,
    PREDICT: PREDICT
  };
  widget.art = {
    poly: poly,
    ptsAttr: ptsAttr
  };

  KL.registerWidget('m1-make-shapes/puzzle', widget);
})(typeof window !== 'undefined' ? window : globalThis);

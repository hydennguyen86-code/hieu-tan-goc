/* [Gemini] m2-points-lines widgets (grade 2, Toán 2 · Điểm, đoạn thẳng, đường thẳng, ba điểm thẳng hàng).
 * CHỜ ĐỐI CHIẾU SGK: Chương trình GDPT 2018 (Thông tư 32/2018/TT-BGDĐT).
 * "ruler": tap 3 points on a board and place a straightedge ruler to check collinearity,
 * plus a Predict tab with 3 slanted points.
 * Exports KL.widgets['m2-points-lines/ruler'].model (pure).
 * All drawings and code are original.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#d97706', RED = '#b91c1c', SLATE = '#64748b';

  var BOX = { x0: 24, y0: 20, x1: 376, y1: 190 };

  /** Pure geometry model for m2-points-lines. */
  var model = {
    BOX: BOX,
    /** Cross product (b-a) x (c-a). Zero iff a, b, c lie on one straight line. */
    cross: function (a, b, c) {
      if (!a || !b || !c) return NaN;
      return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
    },
    /** True iff three points lie on one straight line (exact integer or tiny float tolerance). */
    collinear: function (a, b, c) {
      if (!a || !b || !c) return false;
      var nums = [a.x, a.y, b.x, b.y, c.x, c.y];
      for (var i = 0; i < nums.length; i++) {
        if (typeof nums[i] !== 'number' || !isFinite(nums[i])) return false;
      }
      var cr = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
      return Math.abs(cr) < 1e-9;
    },
    /** Perpendicular distance from point c to line through a and b. Returns null if a === b. */
    distToLine: function (a, b, c) {
      if (!a || !b || !c) return null;
      var dx = b.x - a.x, dy = b.y - a.y;
      var len = Math.hypot(dx, dy);
      if (len < 1e-9) return null;
      return Math.abs(dx * (c.y - a.y) - dy * (c.x - a.x)) / len;
    },
    /** Clip infinite straight line through a and b to rectangle box = { x0, y0, x1, y1 }.
     *  Returns [p1, p2] on box boundary, or null if a and b coincide or miss box. */
    lineEnds: function (a, b, box) {
      if (!a || !b || !box) return null;
      var dx = b.x - a.x, dy = b.y - a.y;
      if (Math.hypot(dx, dy) < 1e-9) return null;
      var pts = [];
      function addIfUnique(x, y) {
        if (x < box.x0 - 1e-6 || x > box.x1 + 1e-6 || y < box.y0 - 1e-6 || y > box.y1 + 1e-6) return;
        for (var i = 0; i < pts.length; i++) {
          if (Math.hypot(pts[i].x - x, pts[i].y - y) < 1e-4) return;
        }
        pts.push({ x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 });
      }
      if (Math.abs(dx) > 1e-9) {
        var t0 = (box.x0 - a.x) / dx;
        addIfUnique(box.x0, a.y + t0 * dy);
        var t1 = (box.x1 - a.x) / dx;
        addIfUnique(box.x1, a.y + t1 * dy);
      }
      if (Math.abs(dy) > 1e-9) {
        var s0 = (box.y0 - a.y) / dy;
        addIfUnique(a.x + s0 * dx, box.y0);
        var s1 = (box.y1 - a.y) / dy;
        addIfUnique(a.x + s1 * dx, box.y1);
      }
      if (pts.length < 2) return null;
      var d0 = (pts[0].x - a.x) * dx + (pts[0].y - a.y) * dy;
      var d1 = (pts[1].x - a.x) * dx + (pts[1].y - a.y) * dy;
      return d0 <= d1 ? [pts[0], pts[1]] : [pts[1], pts[0]];
    },
    /** 7 board points with horizontal, vertical, and slanted collinear triples.
     *  Every non-collinear triple has perpendicular deviation >= 53 units. */
    BOARD_POINTS: [
      { id: 'A', x: 70,  y: 48,  lx: 50,  ly: 46 },
      { id: 'B', x: 190, y: 48,  lx: 214, ly: 44 },
      { id: 'C', x: 310, y: 48,  lx: 332, ly: 46 },
      { id: 'D', x: 190, y: 108, lx: 214, ly: 104 },
      { id: 'E', x: 190, y: 168, lx: 214, ly: 164 },
      { id: 'G', x: 70,  y: 168, lx: 48,  ly: 174 },
      { id: 'H', x: 310, y: 168, lx: 334, ly: 174 }
    ],
    /** Predict tab: 3 slanted collinear points (not reused in any lesson question). */
    PREDICT_POINTS: [
      { id: 'M', x: 80,  y: 162, lx: 56,  ly: 168 },
      { id: 'N', x: 200, y: 112, lx: 184, ly: 94 },
      { id: 'P', x: 320, y: 62,  lx: 342, ly: 58 }
    ]
  };

  function setBi(el, obj) {
    KL.ui.clear(el).appendChild(KL.ui.bi(obj));
  }

  /** Draw a straightedge ruler bar whose top edge lies exactly along line (p1 -> p2). */
  function rulerSvg(p1, p2) {
    var ends = model.lineEnds(p1, p2, BOX);
    if (!ends) return '';
    var a = ends[0], b = ends[1];
    var dx = b.x - a.x, dy = b.y - a.y;
    var len = Math.hypot(dx, dy);
    if (len < 1) return '';
    var nx = -dy / len, ny = dx / len;
    if (ny < 0) { nx = -nx; ny = -ny; }
    var w = 22;
    var p3x = b.x + nx * w, p3y = b.y + ny * w;
    var p4x = a.x + nx * w, p4y = a.y + ny * w;
    var poly = a.x + ',' + a.y + ' ' + b.x + ',' + b.y + ' ' + p3x.toFixed(1) + ',' + p3y.toFixed(1) + ' ' + p4x.toFixed(1) + ',' + p4y.toFixed(1);
    var ticks = '';
    var step = 20;
    for (var d = step; d < len - 10; d += step) {
      var tx = a.x + (dx / len) * d;
      var ty = a.y + (dy / len) * d;
      var tickLen = (d % 40 === 0) ? 10 : 6;
      ticks += '<line x1="' + tx.toFixed(1) + '" y1="' + ty.toFixed(1) + '" x2="' + (tx + nx * tickLen).toFixed(1) + '" y2="' + (ty + ny * tickLen).toFixed(1) + '" stroke="#92400e" stroke-width="1.5"/>';
    }
    return '<g class="obj-ruler">' +
      '<polygon points="' + poly + '" fill="#fde68a" fill-opacity="0.72" stroke="' + AMBER + '" stroke-width="2"/>' +
      ticks +
      '<line x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="' + AMBER + '" stroke-width="3.2"/>' +
      '</g>';
  }

  function ruler(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-points-lines',
      '.pl{display:flex;flex-direction:column;gap:.65rem}' +
      '.pl svg{width:100%;height:auto;display:block;touch-action:manipulation}' +
      '.pl-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}' +
      '.pl .wk-btn{min-height:56px;min-width:3.6rem;font-size:1.02rem;font-weight:800;padding:.45rem .8rem}' +
      '.pl .wk-btn.is-on{outline:3px solid #2563eb;background:#dbeafe;color:#1e3a8a}' +
      '.pl .wk-btn.is-done{background:#dcfce7;border-color:#16a34a;color:#14532d}' +
      '.pl-stat{font-size:1.02rem;font-weight:800;text-align:center;color:#334155}'
    );

    var st = {
      tab: 'explore',
      selected: [],
      rulerOn: false,
      predGuess: null,
      predChecked: false
    };

    var wrap = h('div', { 'class': 'pl' });
    var stat = h('div', { 'class': 'pl-stat', 'data-role': 'pl-stat' });
    var msg = h('div', { 'class': 'wk-msg', 'aria-live': 'polite', 'data-role': 'pl-msg' });
    var svg = S.create(400, 210, { alt: { vi: 'Bảng điểm và thước thẳng kiểm tra thẳng hàng', en: 'Point board with ruler to check collinearity' } });
    svg.setAttribute('data-role', 'pl-board');

    var tabExp = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'tab-explore', onclick: function () { switchTab('explore'); } }, [bi({ vi: 'Chọn điểm', en: 'Pick points' })]);
    var tabPred = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'tab-predict', onclick: function () { switchTab('predict'); } }, [bi({ vi: 'Đoán trước', en: 'Predict' })]);

    var ptBtns = {};
    var ptRowChildren = [];
    model.BOARD_POINTS.forEach(function (pt) {
      var b = h('button', {
        'class': 'wk-btn',
        type: 'button',
        'data-role': 'pt-' + pt.id,
        onclick: function () { togglePoint(pt.id); }
      }, [bi({ vi: pt.id, en: pt.id })]);
      ptBtns[pt.id] = b;
      ptRowChildren.push(b);
    });
    var ptRow = h('div', { 'class': 'pl-row', 'data-role': 'pt-row' }, ptRowChildren);

    var btnPlace = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'btn-place', onclick: function () { placeRuler(); } }, [bi({ vi: 'Đặt thước', en: 'Place ruler' })]);
    var btnReset = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'btn-reset', onclick: function () { resetExplore(); } }, [bi({ vi: 'Chọn lại', en: 'Reset' })]);
    var expControls = h('div', { 'class': 'pl', 'data-role': 'exp-controls' }, [ptRow, h('div', { 'class': 'pl-row' }, [btnPlace, btnReset])]);

    var gYes = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'guess-yes', onclick: function () { pickGuess('yes'); } }, [bi({ vi: 'Thẳng hàng', en: 'In one line' })]);
    var gNo = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'guess-no', onclick: function () { pickGuess('no'); } }, [bi({ vi: 'Không thẳng hàng', en: 'Not in one line' })]);
    var btnPredCheck = h('button', { 'class': 'wk-btn', type: 'button', 'data-role': 'btn-pred-check', onclick: function () { checkPredict(); } }, [bi({ vi: 'Đặt thước', en: 'Place ruler' })]);
    var predControls = h('div', { 'class': 'pl-row', 'data-role': 'pred-controls', hidden: true }, [gYes, gNo, btnPredCheck]);

    function showMsg(obj, speakNow) {
      setBi(msg, obj);
      if (speakNow && KL.speak) KL.speak.say(obj);
    }

    function getPt(id) {
      for (var i = 0; i < model.BOARD_POINTS.length; i++) {
        if (model.BOARD_POINTS[i].id === id) return model.BOARD_POINTS[i];
      }
      return null;
    }

    function draw() {
      tabExp.setAttribute('class', 'wk-btn' + (st.tab === 'explore' ? ' is-on' : ''));
      tabPred.setAttribute('class', 'wk-btn' + (st.tab === 'predict' ? ' is-on' : ''));
      expControls.hidden = st.tab !== 'explore';
      predControls.hidden = st.tab !== 'predict';

      var out = '<rect width="400" height="210" rx="16" fill="#f8fafc"/>' +
        '<rect x="' + BOX.x0 + '" y="' + BOX.y0 + '" width="' + (BOX.x1 - BOX.x0) + '" height="' + (BOX.y1 - BOX.y0) + '" rx="10" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>';

      if (st.tab === 'explore') {
        var selPts = st.selected.map(getPt).filter(Boolean);
        var isCol = selPts.length === 3 ? model.collinear(selPts[0], selPts[1], selPts[2]) : false;

        if (st.rulerOn && selPts.length === 3) {
          out += rulerSvg(selPts[0], selPts[1]);
        }

        model.BOARD_POINTS.forEach(function (pt) {
          var idx = st.selected.indexOf(pt.id);
          var picked = idx >= 0;
          var fill = SLATE;
          if (picked) {
            if (st.rulerOn && selPts.length === 3) {
              fill = isCol ? GREEN : (idx === 2 ? RED : BLUE);
            } else {
              fill = BLUE;
            }
          }
          out += '<g class="obj-point" data-id="' + pt.id + '">' +
            (picked ? '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="13" fill="' + fill + '" fill-opacity="0.18"/>' : '') +
            '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="6.5" fill="' + fill + '" stroke="#ffffff" stroke-width="2"/>' +
            '<text x="' + pt.lx + '" y="' + pt.ly + '" text-anchor="middle" font-size="22" font-weight="800" fill="' + (picked ? fill : INK) + '">' + pt.id + '</text>' +
            '</g>';
          ptBtns[pt.id].setAttribute('class', 'wk-btn' + (picked ? ' is-on' : ''));
        });

        btnPlace.disabled = st.selected.length !== 3;
        svg.setAttribute('data-selected', st.selected.join(','));
        svg.setAttribute('data-ruler', st.rulerOn ? '1' : '0');
        svg.setAttribute('data-collinear', st.rulerOn && selPts.length === 3 ? (isCol ? '1' : '0') : '');

        var names = st.selected.length ? st.selected.join(', ') : '—';
        setBi(stat, {
          vi: 'Đã chọn (' + st.selected.length + '/3): ' + names,
          en: 'Selected (' + st.selected.length + '/3): ' + names
        });
      } else {
        var pp = model.PREDICT_POINTS;
        if (st.predChecked) {
          out += rulerSvg(pp[0], pp[1]);
        }
        pp.forEach(function (pt) {
          var fill = st.predChecked ? GREEN : BLUE;
          out += '<g class="obj-point" data-id="' + pt.id + '">' +
            '<circle cx="' + pt.x + '" cy="' + pt.y + '" r="7" fill="' + fill + '" stroke="#ffffff" stroke-width="2"/>' +
            '<text x="' + pt.lx + '" y="' + pt.ly + '" text-anchor="middle" font-size="24" font-weight="800" fill="' + fill + '">' + pt.id + '</text>' +
            '</g>';
        });

        gYes.setAttribute('class', 'wk-btn' + (st.predGuess === 'yes' ? ' is-on' : ''));
        gNo.setAttribute('class', 'wk-btn' + (st.predGuess === 'no' ? ' is-on' : ''));
        btnPredCheck.disabled = st.predGuess === null;
        svg.setAttribute('data-pred-checked', st.predChecked ? '1' : '0');

        setBi(stat, {
          vi: 'Ba điểm nằm xiên M, N, P có thẳng hàng không?',
          en: 'Are slanted points M, N and P in one straight line?'
        });
      }

      svg.innerHTML = out;
    }

    function switchTab(tab) {
      st.tab = tab;
      draw();
      if (tab === 'explore') {
        showMsg({ vi: 'Con chạm tên 3 điểm rồi bấm Đặt thước để kiểm tra nhé.', en: 'Tap the names of 3 points, then tap Place ruler to check.' }, true);
      } else {
        showMsg({ vi: 'Ba điểm M, N, P nằm xiên. Con đoán xem có thẳng hàng không rồi bấm Đặt thước nhé.', en: 'Points M, N and P lie on a slant. Guess if they are in one line, then tap Place ruler.' }, true);
      }
    }

    function togglePoint(id) {
      st.rulerOn = false;
      var idx = st.selected.indexOf(id);
      if (idx >= 0) {
        st.selected.splice(idx, 1);
        draw();
        showMsg({ vi: 'Con đã bỏ chọn điểm ' + id + '. Chọn đủ 3 điểm rồi bấm Đặt thước nhé.', en: 'Unpicked point ' + id + '. Pick 3 points, then tap Place ruler.' }, true);
        return;
      }
      if (st.selected.length >= 3) {
        st.selected.shift();
      }
      st.selected.push(id);
      draw();
      if (st.selected.length === 3) {
        showMsg({ vi: 'Đã chọn 3 điểm ' + st.selected.join(', ') + '. Giờ bấm Đặt thước để xem nhé.', en: 'Picked 3 points ' + st.selected.join(', ') + '. Now tap Place ruler.' }, true);
      } else {
        showMsg({ vi: 'Đã chọn điểm ' + id + '. Con chọn thêm cho đủ 3 điểm nhé.', en: 'Picked point ' + id + '. Pick until you have 3 points.' }, true);
      }
    }

    function placeRuler() {
      if (st.selected.length !== 3) {
        showMsg({ vi: 'Con cần chọn đủ 3 điểm trước khi đặt thước nhé.', en: 'Pick 3 points before placing the ruler.' }, true);
        return;
      }
      var selPts = st.selected.map(getPt);
      var isCol = model.collinear(selPts[0], selPts[1], selPts[2]);
      st.rulerOn = true;
      draw();
      if (isCol) {
        ctx.done('find-collinear');
        showMsg({ vi: 'Cả ba điểm ' + st.selected.join(', ') + ' cùng nằm trên mép thước: ba điểm thẳng hàng!', en: 'All three points ' + st.selected.join(', ') + ' lie on the ruler edge: collinear!' }, true);
      } else {
        ctx.done('find-not-collinear');
        showMsg({ vi: 'Điểm ' + st.selected[2] + ' nằm lệch khỏi mép thước: ba điểm không thẳng hàng.', en: 'Point ' + st.selected[2] + ' sits off the ruler edge: not in one line.' }, true);
      }
    }

    function resetExplore() {
      st.selected = [];
      st.rulerOn = false;
      draw();
      showMsg({ vi: 'Đã xoá lựa chọn. Con chọn 3 điểm mới rồi bấm Đặt thước nhé.', en: 'Cleared. Pick 3 new points, then tap Place ruler.' }, true);
    }

    function pickGuess(g) {
      st.predGuess = g;
      st.predChecked = false;
      draw();
      if (g === 'yes') {
        showMsg({ vi: 'Con đoán thẳng hàng. Giờ bấm Đặt thước để kiểm tra nhé.', en: 'You guessed in one line. Now tap Place ruler to check.' }, true);
      } else {
        showMsg({ vi: 'Con đoán không thẳng hàng. Giờ bấm Đặt thước để kiểm tra nhé.', en: 'You guessed not in one line. Now tap Place ruler to check.' }, true);
      }
    }

    function checkPredict() {
      if (st.predGuess === null) {
        showMsg({ vi: 'Con chọn một phương án đoán trước rồi bấm Đặt thước nhé.', en: 'Pick a guess first, then tap Place ruler.' }, true);
        return;
      }
      st.predChecked = true;
      draw();
      ctx.done('predict-slanted');
      if (st.predGuess === 'yes') {
        showMsg({ vi: 'Đoán đúng rồi! Cả ba điểm M, N, P cùng chạm mép thước nên thẳng hàng, dù nằm xiên.', en: 'Spot on! All three points M, N and P touch the ruler edge, so they are in one line even on a slant.' }, true);
      } else {
        showMsg({ vi: 'Nhìn kìa: đặt thước qua M và N thì điểm P cũng chạm mép thước. Nằm xiên vẫn thẳng hàng!', en: 'Look: the ruler through M and N also touches P. Slanted points can still lie in one line!' }, true);
      }
    }

    wrap.appendChild(h('div', { 'class': 'pl-row' }, [tabExp, tabPred]));
    wrap.appendChild(stat);
    wrap.appendChild(svg);
    wrap.appendChild(expControls);
    wrap.appendChild(predControls);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    showMsg({ vi: 'Con chạm tên 3 điểm rồi bấm Đặt thước để kiểm tra nhé.', en: 'Tap the names of 3 points, then tap Place ruler to check.' }, false);

    return { destroy: function () {} };
  }

  ruler.model = model;
  KL.registerWidget('m2-points-lines/ruler', ruler);
})(typeof window !== 'undefined' ? window : globalThis);

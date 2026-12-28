/* [Gemini] m2-lines-solids widgets (grade 2, Toán 2 · Hình phẳng và hình khối).
 * "m2-lines-solids/path": three tabs (one task per screen, buttons built once so focus is preserved).
 *   1. Đường gấp khúc (Bent line): tap points A, B, C, D in order to connect 3 segments (4 cm + 5 cm + 3 cm = 12 cm)
 *      -> completes 'build-path'.
 *   2. Khép tứ giác (Close quad): start with an open 3-segment path M-N-P-Q; tap "Nối khép kín" to close Q-M into a
 *      4-sided quadrilateral -> completes 'close-quad'.
 *   3. Lăn thử (Roll test): guess which solid (cylinder or sphere) rolls in every direction (no pre-selected answer),
 *      then tap "Lăn thử" (Roll test) -> completes 'roll-solid'.
 * Every tap calls KL.speak.say with the new message in an aria-live region.
 * Pure model exposed at KL.widgets['m2-lines-solids/path'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var model = {
    W: 400,
    H: 222,
    // Proportional coordinates (1 cm = 24 px): A(56,144)->B(128,82) (~96px=4cm), B->C(248,82) (120px=5cm), C->D(300,132) (~72px=3cm)
    PATH_PTS: [
      { id: 'A', x: 56, y: 146 },
      { id: 'B', x: 128, y: 82 },
      { id: 'C', x: 248, y: 82 },
      { id: 'D', x: 300, y: 132 }
    ],
    PATH_LENS: [4, 5, 3],
    QUAD_PTS: [
      { id: 'M', x: 96, y: 84 },
      { id: 'N', x: 286, y: 72 },
      { id: 'P', x: 312, y: 172 },
      { id: 'Q', x: 112, y: 180 }
    ],
    length: function (parts) {
      return (parts || []).reduce(function (s, v) { return s + v; }, 0);
    },
    segments: function (points) {
      var n = Array.isArray(points) ? points.length : Number(points) || 0;
      return Math.max(0, n - 1);
    },
    isQuad: function (points, closed) {
      var n = Array.isArray(points) ? points.length : Number(points) || 0;
      return n === 4 && Boolean(closed);
    },
    rolls: function (solid) {
      if (solid === 'sphere') return 'all';
      if (solid === 'cylinder') return 'one-way';
      return 'none';
    }
  };

  function pathSvg(count) {
    var pts = model.PATH_PTS, lens = model.PATH_LENS;
    var out = '<rect width="400" height="222" rx="14" fill="#f8fafc"/>';
    // Connected segments
    for (var i = 0; i < count - 1; i++) {
      var a = pts[i], b = pts[i + 1];
      out += '<line class="obj-seg" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '" stroke="#1d4ed8" stroke-width="5" stroke-linecap="round"/>';
      var mx = [64, 188, 318][i], my = [106, 68, 100][i];
      out += '<text x="' + mx + '" y="' + my + '" text-anchor="middle" font-size="24" font-weight="800" fill="#1e3a8a">' + lens[i] + ' cm</text>';
    }
    // Dots & labels
    for (var j = 0; j < pts.length; j++) {
      var p = pts[j], active = j < count;
      out += '<g class="obj-pt"><circle cx="' + p.x + '" cy="' + p.y + '" r="10" fill="' + (active ? '#2563eb' : '#e2e8f0') + '" stroke="#1e3a8a" stroke-width="2.5"/>';
      out += '<text x="' + p.x + '" y="' + (p.y + 34) + '" text-anchor="middle" font-size="24" font-weight="800" fill="#1e293b">' + p.id + '</text></g>';
    }
    var segs = model.segments(count);
    var total = model.length(lens.slice(0, segs));
    var expr = segs < 2 ? total + ' cm' : lens.slice(0, segs).join(' + ') + ' = ' + total + ' cm';
    out += '<text x="200" y="34" text-anchor="middle" font-size="26" font-weight="800" fill="' + (segs === 3 ? '#15803d' : '#1e293b') + '">' + expr + '</text>';
    return out;
  }

  function quadSvg(closed) {
    var pts = model.QUAD_PTS;
    var out = '<rect width="400" height="222" rx="14" fill="#f8fafc"/>';
    if (closed) {
      var d = pts.map(function (p) { return p.x + ',' + p.y; }).join(' ');
      out += '<polygon class="obj-quad" points="' + d + '" fill="#dcfce7" stroke="#15803d" stroke-width="5" stroke-linejoin="round"/>';
    } else {
      for (var i = 0; i < 3; i++) {
        out += '<line class="obj-seg" x1="' + pts[i].x + '" y1="' + pts[i].y + '" x2="' + pts[i + 1].x + '" y2="' + pts[i + 1].y + '" stroke="#b45309" stroke-width="5" stroke-linecap="round"/>';
      }
      out += '<line x1="' + pts[3].x + '" y1="' + pts[3].y + '" x2="' + pts[0].x + '" y2="' + pts[0].y + '" stroke="#94a3b8" stroke-width="3" stroke-dasharray="6 5"/>';
    }
    pts.forEach(function (p) {
      out += '<g class="obj-vertex"><circle cx="' + p.x + '" cy="' + p.y + '" r="8" fill="#ffffff" stroke="#1e293b" stroke-width="3"/></g>';
    });
    out += closed
      ? KL.svg.t(200, 28, '4 cạnh khép kín', '4 closed sides', { anchor: 'middle', size: 26, weight: 800, fill: '#15803d' })
      : KL.svg.t(200, 28, 'Chưa khép kín', 'Not closed yet', { anchor: 'middle', size: 26, weight: 800, fill: '#b45309' });
    return out;
  }

  function rollSvg(tested) {
    var out = '<rect width="400" height="222" rx="14" fill="#f8fafc"/>';
    var t = KL.svg.t;
    // Cylinder lying on its side, seen from one end: two equal circles (r = 34), so it can only roll left and right
    out += '<g class="obj-cylinder">';
    out += '<circle cx="138" cy="68" r="34" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>';
    out += '<polygon points="66.6,85.4 114.6,43.4 161.4,92.6 113.4,134.6" fill="#93c5fd"/>';
    out += '<path d="M67.6,84.5 L115.6,42.5 M112.4,135.5 L160.4,93.5" stroke="#1d4ed8" stroke-width="2.5"/>';
    out += '<circle cx="90" cy="110" r="34" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>';
    out += '</g>';
    out += '<g class="obj-sphere">';
    out += '<circle cx="290" cy="102" r="42" fill="#fb923c" stroke="#9a3412" stroke-width="3"/>';
    out += '<ellipse cx="290" cy="102" rx="42" ry="13" fill="none" stroke="#9a3412" stroke-width="2" stroke-dasharray="5 4"/>';
    out += '</g>';
    out += t(112, 190, 'Khối trụ', 'Cylinder', { size: 24, weight: 800, fill: '#1e3a8a' });
    out += t(290, 190, 'Khối cầu', 'Sphere', { size: 24, weight: 800, fill: '#9a3412' });
    if (tested) {
      var arrow = function (x1, y1, x2, y2, col) {   // a two-headed arrow
        var d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d;
        var head = function (x, y, s) { return '<polygon points="' + [[x, y], [x - s * 12 * ux - 7 * uy, y - s * 12 * uy + 7 * ux], [x - s * 12 * ux + 7 * uy, y - s * 12 * uy - 7 * ux]].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ') + '" fill="' + col + '"/>'; };
        return '<line x1="' + (x1 + 9 * ux) + '" y1="' + (y1 + 9 * uy) + '" x2="' + (x2 - 9 * ux) + '" y2="' + (y2 - 9 * uy) + '" stroke="' + col + '" stroke-width="4"/>' + head(x1, y1, -1) + head(x2, y2, 1);
      };
      out += arrow(40, 160, 140, 160, '#1d4ed8');
      [0, 45, 90, 135].forEach(function (a) { var c = 64 * Math.cos(a * Math.PI / 180), v = 64 * Math.sin(a * Math.PI / 180); out += arrow(290 - c, 102 - v, 290 + c, 102 + v, '#15803d'); });
      out += '<circle cx="290" cy="102" r="42" fill="#fb923c" stroke="#9a3412" stroke-width="3"/>';
    }
    return out;
  }

  function pathWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-lines-solids', '.ps{display:flex;flex-direction:column;gap:.7rem}.ps svg{width:100%;height:auto;display:block}' +
      '.ps-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}.ps .wk-btn{min-height:56px;min-width:56px;font-size:1.05rem;font-weight:800;padding:.5rem .9rem}' +
      '.ps .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = { tab: 'path', count: 0, closed: false, guess: null, tested: false };
    var wrap = h('div.ps');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'ps-msg' });
    function say(x) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, { alt: { vi: 'Bảng vẽ đường gấp khúc, tứ giác và khối trụ, khối cầu', en: 'Board for bent lines, quadrilaterals, cylinders and spheres' } });
    svg.setAttribute('data-role', 'ps-board');

    function btn(label, role, fn, extra) {
      var b = h('button.wk-btn', Object.assign({ type: 'button', 'data-role': role }, extra || {}), typeof label === 'string' ? h('span', { text: label }) : bi(label));
      b.addEventListener('click', fn);
      return b;
    }

    var tabPath = btn({ vi: 'Đường gấp khúc', en: 'Bent line' }, 'tab-path', function () {
      st.tab = 'path'; draw();
      say({ vi: 'Chạm lần lượt các điểm A, B, C, D để nối đường gấp khúc.', en: 'Tap points A, B, C, D in order to build the bent line.' });
    });
    var tabQuad = btn({ vi: 'Khép tứ giác', en: 'Close quad' }, 'tab-quad', function () {
      st.tab = 'quad'; draw();
      say({ vi: 'Hình đang bị hở. Con bấm Nối khép kín để tạo hình tứ giác nhé.', en: 'The shape is open. Tap Close shape to make a quadrilateral.' });
    });
    var tabRoll = btn({ vi: 'Lăn thử', en: 'Roll test' }, 'tab-roll', function () {
      st.tab = 'roll'; draw();
      say({ vi: 'Đoán xem khối nào lăn được theo mọi hướng, rồi bấm Lăn thử.', en: 'Guess which solid rolls in every direction, then tap Roll test.' });
    });

    // Tab 1 buttons
    var ptBtns = model.PATH_PTS.map(function (p, idx) {
      return btn(p.id, 'pt-' + p.id, function () {
        if (st.count === model.PATH_PTS.length) {
          say({ vi: 'Con đã nối xong rồi. Bấm Làm lại nếu muốn nối lần nữa.', en: 'The line is finished. Tap Reset to build it again.' });
          return;
        }
        if (idx !== st.count) {
          say({ vi: 'Con chạm điểm ' + model.PATH_PTS[st.count].id + ' trước nhé.', en: 'Tap the next point in order: ' + model.PATH_PTS[st.count].id + '.' });
          return;
        }
        st.count++;
        draw();
        if (st.count === 4) {
          say({ vi: 'Xong rồi! 3 đoạn cộng lại dài 12 cm.', en: 'Done! The 3 segments add up to 12 cm.' });
          ctx.done('build-path');
        } else {
          say({ vi: 'Đã nối tới điểm ' + p.id + '.', en: 'Connected to point ' + p.id + '.' });
        }
      });
    });
    var clearPath = btn({ vi: 'Làm lại', en: 'Reset' }, 'reset-path', function () {
      st.count = 0; draw();
      say({ vi: 'Đã xóa. Con chạm điểm A để bắt đầu.', en: 'Cleared. Tap point A to start.' });
    });

    // Tab 2 buttons
    var closeBtn = btn({ vi: 'Nối khép kín', en: 'Close shape' }, 'close-quad', function () {
      st.closed = true; draw();
      say({ vi: 'Khép kín rồi! 4 cạnh thẳng và 4 đỉnh là hình tứ giác.', en: 'Closed! 4 straight sides and 4 corners make a quadrilateral.' });
      ctx.done('close-quad');
    });
    var openBtn = btn({ vi: 'Để hở', en: 'Leave open' }, 'open-quad', function () {
      st.closed = false; draw();
      say({ vi: 'Hình đang bị hở nên chưa phải hình tứ giác.', en: 'An open shape is not a quadrilateral yet.' });
    });

    // Tab 3 buttons
    var guessCyl = btn({ vi: 'Khối trụ', en: 'Cylinder' }, 'guess-cylinder', function () {
      st.guess = 'cylinder'; st.tested = false; draw();
      say({ vi: 'Con đoán khối trụ. Bấm Lăn thử để kiểm tra nhé.', en: 'You guessed cylinder. Tap Roll test to check.' });
    });
    var guessSph = btn({ vi: 'Khối cầu', en: 'Sphere' }, 'guess-sphere', function () {
      st.guess = 'sphere'; st.tested = false; draw();
      say({ vi: 'Con đoán khối cầu. Bấm Lăn thử để kiểm tra nhé.', en: 'You guessed sphere. Tap Roll test to check.' });
    });
    var testRoll = btn({ vi: 'Lăn thử', en: 'Roll test' }, 'roll-test', function () {
      if (!st.guess) {
        say({ vi: 'Con chọn Khối trụ hay Khối cầu trước rồi bấm Lăn thử nhé.', en: 'Pick Cylinder or Sphere first, then tap Roll test.' });
        return;
      }
      st.tested = true; draw();
      if (st.guess === 'sphere') {
        say({ vi: 'Đúng rồi! Khối cầu lăn được theo mọi hướng, còn khối trụ nằm ngang chỉ lăn tới, lăn lui.', en: 'Right! A sphere rolls in every direction, while a cylinder on its side only rolls back and forth.' });
      } else {
        say({ vi: 'Xem hình nhé: khối cầu lăn được theo mọi hướng, còn khối trụ nằm ngang chỉ lăn tới, lăn lui.', en: 'Look: the sphere rolls in every direction, while a cylinder on its side only rolls back and forth.' });
      }
      ctx.done('roll-solid');
    });

    var pathRow = h('div.ps-row', null, ptBtns.concat([clearPath]));
    var quadRow = h('div.ps-row', null, [closeBtn, openBtn]);
    var rollRow = h('div.ps-row', null, [guessCyl, guessSph, testRoll]);

    function draw() {
      if (st.tab === 'path') {
        svg.innerHTML = pathSvg(st.count);
        svg.setAttribute('data-segs', String(model.segments(st.count)));
      } else if (st.tab === 'quad') {
        svg.innerHTML = quadSvg(st.closed);
        svg.setAttribute('data-closed', st.closed ? '1' : '0');
      } else {
        svg.innerHTML = rollSvg(st.tested);
        svg.setAttribute('data-tested', st.tested ? '1' : '0');
      }
      tabPath.setAttribute('aria-pressed', st.tab === 'path' ? 'true' : 'false');
      tabQuad.setAttribute('aria-pressed', st.tab === 'quad' ? 'true' : 'false');
      tabRoll.setAttribute('aria-pressed', st.tab === 'roll' ? 'true' : 'false');
      guessCyl.setAttribute('aria-pressed', st.guess === 'cylinder' ? 'true' : 'false');
      guessSph.setAttribute('aria-pressed', st.guess === 'sphere' ? 'true' : 'false');
      pathRow.hidden = st.tab !== 'path';
      quadRow.hidden = st.tab !== 'quad';
      rollRow.hidden = st.tab !== 'roll';
    }

    wrap.appendChild(h('div.ps-row', null, [tabPath, tabQuad, tabRoll]));
    wrap.appendChild(svg);
    wrap.appendChild(pathRow);
    wrap.appendChild(quadRow);
    wrap.appendChild(rollRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    msg.appendChild(bi({ vi: 'Chạm lần lượt các điểm A, B, C, D để nối đường gấp khúc.', en: 'Tap points A, B, C, D in order to build the bent line.' }));   // shown, not spoken, on opening
    return { destroy: function () {} };
  }

  pathWidget.model = model;
  KL.registerWidget('m2-lines-solids/path', pathWidget);
})(typeof window !== 'undefined' ? window : globalThis);

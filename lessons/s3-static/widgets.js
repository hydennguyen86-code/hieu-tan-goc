/* [Qoder-dot9] s3-static widgets: "static-lab" = ba bàn thí nghiệm về cọ xát nhiễm điện (lớp 3).
 *  1) paper: thước nhựa chưa cọ -> giấy nằm im; cọ vào áo len -> mẩu giấy nhảy lên dính thước
 *  2) hair: lược nhựa chải tóc khô -> từng sợi tóc dựng lên và xoè ra tránh nhau
 *  3) storm: gió và hạt nước cọ xát trong mây -> tích điện đầy -> tia chớp nhảy xuống đất, sấm nổ
 * Pure model: KL.widgets['s3-static/static-lab'].model (no DOM). The draw.* helpers return SVG markup, so lesson.js
 * draws its pictures with exactly the same ruler, hair and cloud as the lab. Counts and steps are illustrative.
 * Counting classes for tests: <rect class="paper up|flat">, <path class="hair up|flat">, <path class="charge-dot">,
 * <path class="bolt">, <path class="rumble">, <g class="sweater|ruler|comb|cloud|head|ground|table|rub-arrow">.
 * Bản 2 (Qoder-dot9 hoàn thiện): sửa lỗi cú pháp ở dòng msg(sMsg, ...) của bàn "Mây và sét" (thiếu nhánh else của
 *   ternary nên tệp không nạp được), hạ dấu tích điện xuống đúng thân thước, kéo tia chớp chạm mặt đất (142 = 300-158).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function n1(v) { return +v.toFixed(1); }

  /* ---------- ruler, sweater, paper bits ---------- */
  /** A plastic ruler: left end at (x,y), `w` long, `t` thick, tilted `rot` degrees about its centre. */
  function ruler(x, y, w, t, rot) {
    var cx = n1(x + w / 2), cy = n1(y + t / 2), s = '<g class="ruler" transform="rotate(' + (rot || 0) + ' ' + cx + ' ' + cy + ')">';
    s += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + t + '" rx="' + n1(t / 3) + '" fill="#a5b4fc" stroke="#3730a3" stroke-width="4"/>';
    for (var i = 1; i <= 6; i++) s += '<path d="M' + n1(x + i * w / 7) + ',' + y + ' L' + n1(x + i * w / 7) + ',' + n1(y + t * 0.45) + '" stroke="#3730a3" stroke-width="3"/>';
    return s + '</g>';
  }
  /** n little + marks sitting on the ruler: how much charge the rubbing put in it. */
  function chargeDots(cx, y, n, gap) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var x = n1(cx + (i - (n - 1) / 2) * (gap || 34));
      s += '<path class="charge-dot" d="M' + (x - 9) + ',' + y + ' L' + (x + 9) + ',' + y + ' M' + x + ',' + (y - 9) + ' L' + x + ',' + (y + 9) +
        '" stroke="#7c3aed" stroke-width="5" stroke-linecap="round"/>';
    }
    return s;
  }
  /** A wool jumper at (x,y), `s` times the card size. */
  function sweater(x, y, s) {
    var w = 92 * s, h = 58 * s, g = '';
    g += '<rect x="' + n1(x - 24 * s) + '" y="' + n1(y + 6 * s) + '" width="' + n1(26 * s) + '" height="' + n1(18 * s) + '" rx="' + n1(8 * s) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="' + n1(4 * s) + '"/>';
    g += '<rect x="' + n1(x + w - 2 * s) + '" y="' + n1(y + 6 * s) + '" width="' + n1(26 * s) + '" height="' + n1(18 * s) + '" rx="' + n1(8 * s) + '" fill="#f9a8d4" stroke="#9d174d" stroke-width="' + n1(4 * s) + '"/>';
    g += '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + n1(10 * s) + '" fill="#fbcfe8" stroke="#9d174d" stroke-width="' + n1(4 * s) + '"/>';
    for (var i = 1; i <= 2; i++) {
      var yy = y + i * h / 3, step = w / 6;
      g += '<path d="M' + n1(x + 8 * s) + ',' + n1(yy) + ' l' + n1(step) + ',-' + n1(9 * s) + ' l' + n1(step) + ',' + n1(9 * s) + ' l' + n1(step) + ',-' + n1(9 * s) + ' l' + n1(step) + ',' + n1(9 * s) +
        '" fill="none" stroke="#9d174d" stroke-width="' + n1(3 * s) + '"/>';
    }
    return '<g class="sweater">' + g + '</g>';
  }
  /** `total` paper bits in slots from x0, gap apart. The first `up` hang by the ruler at yUp, the rest lie at yFlat. */
  function bits(x0, gap, up, total, yUp, yFlat, size) {
    var w = size || 30, h = size ? size * 0.72 : 22, s = '';
    for (var i = 0; i < total; i++) {
      var lift = i < up, x = n1(x0 + i * gap), y = lift ? yUp : yFlat;
      s += '<rect class="paper ' + (lift ? 'up' : 'flat') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + n1(h) + '" rx="4" fill="#fcd34d" stroke="#b45309" stroke-width="3"' +
        (lift ? ' transform="rotate(' + n1(-14 + i * 7) + ' ' + n1(x + w / 2) + ' ' + n1(y + h / 2) + ')"' : '') + '/>';
    }
    return s;
  }
  function table(x1, x2, y) {
    return '<g class="table"><rect x="' + x1 + '" y="' + y + '" width="' + (x2 - x1) + '" height="10" rx="5" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/></g>';
  }

  /* ---------- head, hair, comb ---------- */
  /** A child's head: circle at (cx,cy) radius r, simple face, neck. */
  function head(cx, cy, r) {
    return '<g class="head">' +
      '<path d="M' + n1(cx - r * 0.5) + ',' + n1(cy + r * 0.85) + ' L' + n1(cx - r * 0.5) + ',' + n1(cy + r * 1.5) + ' L' + n1(cx + r * 0.5) + ',' + n1(cy + r * 1.5) +
      ' L' + n1(cx + r * 0.5) + ',' + n1(cy + r * 0.85) + ' Z" fill="#fdba74" stroke="#9a3412" stroke-width="4"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#fed7aa" stroke="#9a3412" stroke-width="4"/>' +
      '<circle cx="' + n1(cx - r * 0.34) + '" cy="' + n1(cy - r * 0.05) + '" r="' + n1(r * 0.08) + '" fill="#1e293b"/>' +
      '<circle cx="' + n1(cx + r * 0.34) + '" cy="' + n1(cy - r * 0.05) + '" r="' + n1(r * 0.08) + '" fill="#1e293b"/>' +
      '<path d="M' + n1(cx - r * 0.22) + ',' + n1(cy + r * 0.34) + ' q' + n1(r * 0.22) + ',' + n1(r * 0.2) + ' ' + n1(r * 0.44) + ',0" fill="none" stroke="#9a3412" stroke-width="4" stroke-linecap="round"/>' +
      '</g>';
  }
  /** `total` hair roots on the top arc of the head. Flat strands lie along the head; the first `risen` stand out on the radius. */
  function hair(cx, cy, r, risen, total, spread) {
    var S = KL.svg, s = '';
    for (var i = 0; i < total; i++) {
      var deg = -50 + i * (100 / (total - 1)), lift = i < risen;
      if (lift) {
        var a = S.onCircle(cx, cy, r, deg), b = S.onCircle(cx, cy, r + 46, deg * spread);
        s += '<path class="hair up" d="M' + n1(a.x) + ',' + n1(a.y) + ' L' + n1(b.x) + ',' + n1(b.y) +
          '" fill="none" stroke="#7c3aed" stroke-width="6" stroke-linecap="round"/>';
      } else {
        s += '<path class="hair flat" d="' + S.arcPath(cx, cy, r + 5, 90 - deg, 90 - deg - 38 * (deg < 0 ? -1 : 1)) +
          '" fill="none" stroke="#78350f" stroke-width="7" stroke-linecap="round"/>';
      }
    }
    return s;
  }
  function comb(x, y, s) {
    var g = '<rect x="' + x + '" y="' + y + '" width="' + n1(84 * s) + '" height="' + n1(16 * s) + '" rx="' + n1(7 * s) + '" fill="#a5b4fc" stroke="#3730a3" stroke-width="' + n1(4 * s) + '"/>';
    for (var i = 0; i < 7; i++) g += '<path d="M' + n1(x + 6 * s + i * 11 * s) + ',' + n1(y + 15 * s) + ' L' + n1(x + 6 * s + i * 11 * s) + ',' + n1(y + 34 * s) + '" stroke="#3730a3" stroke-width="' + n1(4 * s) + '"/>';
    return '<g class="comb">' + g + '</g>';
  }

  /* ---------- cloud, bolt, ground ---------- */
  /** A storm cloud centred on (cx,cy); `s` scales it (1 = lesson card, 1.7 = lab bench). */
  function cloud(cx, cy, s) {
    s = s || 1;
    return '<g class="cloud">' +
      '<circle cx="' + n1(cx - 42 * s) + '" cy="' + n1(cy + 4 * s) + '" r="' + n1(30 * s) + '" fill="#e2e8f0" stroke="#475569" stroke-width="' + n1(4 * s) + '"/>' +
      '<circle cx="' + n1(cx + 42 * s) + '" cy="' + n1(cy + 4 * s) + '" r="' + n1(30 * s) + '" fill="#e2e8f0" stroke="#475569" stroke-width="' + n1(4 * s) + '"/>' +
      '<circle cx="' + cx + '" cy="' + n1(cy - 16 * s) + '" r="' + n1(34 * s) + '" fill="#e2e8f0" stroke="#475569" stroke-width="' + n1(4 * s) + '"/>' +
      '<rect x="' + n1(cx - 62 * s) + '" y="' + n1(cy + 4 * s) + '" width="' + n1(124 * s) + '" height="' + n1(30 * s) + '" rx="' + n1(15 * s) + '" fill="#e2e8f0" stroke="#475569" stroke-width="' + n1(4 * s) + '"/>' +
      '</g>';
  }
  /** `n` charge marks inside the cloud, two rows of three. */
  function cloudDots(cx, cy, n) {
    var s = '', pts = [[-30, -14], [0, -18], [30, -14], [-30, 14], [0, 12], [30, 14]];
    for (var i = 0; i < n; i++) s += '<path class="charge-dot" d="M' + n1(cx + pts[i][0] - 8) + ',' + n1(cy + pts[i][1]) + ' L' + n1(cx + pts[i][0] + 8) + ',' + n1(cy + pts[i][1]) +
      ' M' + n1(cx + pts[i][0]) + ',' + n1(cy + pts[i][1] - 8) + ' L' + n1(cx + pts[i][0]) + ',' + n1(cy + pts[i][1] + 8) + '" stroke="#7c3aed" stroke-width="5" stroke-linecap="round"/>';
    return s;
  }
  /** A lightning bolt falling from (x,y) for `h` units, `w` wide. */
  function bolt(x, y, h) {
    var w = h * 0.24;
    return '<path class="bolt" d="M' + n1(x + w * 0.2) + ',' + y + ' L' + n1(x - w) + ',' + n1(y + h * 0.46) + ' L' + n1(x - w * 0.12) + ',' + n1(y + h * 0.46) +
      ' L' + n1(x - w * 0.75) + ',' + n1(y + h) + ' L' + n1(x + w) + ',' + n1(y + h * 0.3) + ' L' + n1(x + w * 0.25) + ',' + n1(y + h * 0.3) + ' Z" ' +
      'fill="#facc15" stroke="#b45309" stroke-width="4" stroke-linejoin="round"/>';
  }
  /** k sound arcs ringing out of the cloud. */
  function rumble(cx, cy, k) {
    var s = '';
    for (var i = 0; i < k; i++) s += '<path class="rumble" d="M' + n1(cx + 70 + i * 18) + ',' + n1(cy - 26) + ' q18,26 0,52" fill="none" stroke="#0369a1" stroke-width="5" stroke-linecap="round"/>';
    return s;
  }
  function ground(x1, x2, y) {
    return '<g class="ground"><rect x="' + x1 + '" y="' + y + '" width="' + (x2 - x1) + '" height="12" rx="6" fill="#d9f99d" stroke="#4d7c0f" stroke-width="3"/></g>';
  }

  var model = {
    rub: {
      MAX: 5, LIFT: 3, BITS: 5,
      /** Charge steps in the ruler after `r` rubs (never above MAX, never below 0). */
      charge: function (r) { return Math.max(0, Math.min(model.rub.MAX, Math.round(r || 0))); },
      /** Paper bits that jump up: none before 3 rubs, then one more for every extra rub. */
      lifted: function (r) { var c = model.rub.charge(r); return c >= model.rub.LIFT ? c - model.rub.LIFT + 1 : 0; },
      /** 'none' cannot lift anything, 'weak' is not enough yet, 'strong' picks paper up. */
      word: function (r) { var c = model.rub.charge(r); return c === 0 ? 'none' : c < model.rub.LIFT ? 'weak' : 'strong'; },
      nextRub: function (r) { return Math.min(model.rub.MAX, Math.round(r || 0) + 1); }
    },
    hair: {
      STRANDS: 6, MAX: 3, PER: 2,
      /** Strands standing up after `k` comb strokes: two more for every stroke, all six by the third. */
      risen: function (k) { var c = Math.max(0, Math.min(model.hair.MAX, Math.round(k || 0))); return Math.min(model.hair.STRANDS, c * model.hair.PER); },
      stands: function (k) { return model.hair.risen(k) > 0; },
      nextComb: function (k) { return Math.min(model.hair.MAX, Math.round(k || 0) + 1); }
    },
    storm: {
      DOTS: 6,
      /** Charge marks in the cloud after `k` rubs of wind inside it. */
      charge: function (k) { return Math.max(0, Math.min(model.storm.DOTS, Math.round(k || 0))); },
      /** The cloud discharges only when all six marks are in it. */
      strikes: function (k) { return model.storm.charge(k) >= model.storm.DOTS; },
      /** Sound rings out after the flash: loud from four marks up. */
      loud: function (k) { return model.storm.charge(k) >= 4 ? 3 : model.storm.charge(k) >= 2 ? 1 : 0; },
      nextRub: function (k) { return Math.min(model.storm.DOTS, Math.round(k || 0) + 1); }
    },
    draw: {
      ruler: ruler, chargeDots: chargeDots, sweater: sweater, bits: bits, table: table,
      head: head, hair: hair, comb: comb, cloud: cloud, cloudDots: cloudDots, bolt: bolt, rumble: rumble, ground: ground
    }
  };

  /* ---------- the lab ---------- */
  function staticLab(host, ctx) {
    var S = KL.svg, el = S.el, h = KL.ui.h, bi = KL.ui.bi;
    var st = { view: 'paper', rubs: 0, shown: false, combs: 0, storm: 0 };
    var ticked = {};
    /** Tell the lesson about a task only the first time the child really earns it. */
    function tick(id) { if (!ticked[id]) { ticked[id] = true; ctx.done(id); } }
    var bRub, bShow, bComb, bStorm;
    KL.ui.addStyle('s3-static', '.st-lab .wk-seg button{min-height:46px}.st-pane[hidden]{display:none}' +
      '.st-row{display:flex;flex-wrap:wrap;gap:.5rem .8rem;margin-top:.6rem;align-items:center}' +
      '.st-row button{min-height:48px;min-width:48px}.st-note{margin:.3rem 0 0;font-size:.9rem}');
    var wrap = h('div.st-lab');
    host.appendChild(wrap);
    var panes = {}, tabs = {};
    var tabBox = h('div.wk-seg', { role: 'group', 'data-role': 'tabs' });
    var TABS = [
      { id: 'paper', vi: 'Thước và giấy', en: 'Ruler and paper' },
      { id: 'hair', vi: 'Lược và tóc', en: 'Comb and hair' },
      { id: 'storm', vi: 'Mây và sét', en: 'Cloud and lightning' }
    ];
    /** The three benches and their tab buttons exist before any of them is filled in. */
    TABS.forEach(function (t) {
      tabs[t.id] = h('button', { type: 'button', 'data-role': 'tab-' + t.id, 'data-value': t.id, 'aria-pressed': 'false',
        onclick: function () { st.view = t.id; show(); } }, bi({ vi: t.vi, en: t.en }));
      tabBox.appendChild(tabs[t.id]);
      panes[t.id] = h('div.st-pane', { 'data-role': 'pane-' + t.id });
    });

    function btn(role, label, fn) {
      return h('button.wk-btn', { type: 'button', 'data-role': role, onclick: fn }, bi(label));
    }
    function paneSvg(w, hh, alt) {
      var svg = S.create(w, hh, { alt: alt });
      svg.appendChild(el('g'));
      return svg;
    }
    function redraw(svg, markup) {
      S.clear(svg);
      var g = el('g');
      g.innerHTML = markup;
      svg.appendChild(g);
    }
    function out(node, lines) {
      KL.ui.clear(node);
      lines.forEach(function (l) { node.appendChild(bi(l, 'span', 'wk-value')); });
    }
    function msg(node, m) { KL.ui.clear(node).appendChild(bi(m)); }

    /* ---------------- 1) ruler and paper ---------------- */
    var pSvg, pOut, pMsg;
    (function () {
      var pane = panes.paper, R = model.rub;
      pSvg = paneSvg(640, 360, { vi: 'Thước nhựa, áo len và năm mẩu giấy trên bàn', en: 'A plastic ruler, a wool jumper and five paper bits on a table' });
      pOut = h('div.wk-readout', { 'data-role': 'paper-out' });
      pMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'paper-msg' });
      bRub = btn('paper-rub', { vi: 'Cọ thước vào áo len', en: 'Rub the ruler on the jumper' }, function () {
        st.rubs = R.nextRub(st.rubs);
        st.shown = false;
        drawPaper();
        msg(pMsg, { vi: 'Thước đã cọ ' + st.rubs + ' lần. Bấm “Đưa thước lại gần giấy” để xem.', en: 'That is ' + st.rubs + ' rub' + (st.rubs > 1 ? 's' : '') + '. Press “Bring the ruler near the paper” and see.' });
      });
      bShow = btn('paper-show', { vi: 'Đưa thước lại gần giấy', en: 'Bring the ruler near the paper' }, function () {
        st.shown = true;
        drawPaper();
        var w = R.word(st.rubs);
        if (w === 'none') {
          msg(pMsg, { vi: 'Chưa cọ lần nào nên thước không hút giấy. Đây là phép thử để so sánh.', en: 'No rubbing yet, so the ruler cannot lift paper. This is the fair test to compare with.' });
          tick('paper-cold');
        } else if (w === 'weak') {
          msg(pMsg, { vi: 'Mới cọ ' + st.rubs + ' lần, giấy vẫn nằm im. Cọ thêm cho đủ 3 lần con.', en: 'Only ' + st.rubs + ' rub' + (st.rubs > 1 ? 's' : '') + ' so the paper stays flat. Rub up to 3 times.' });
        } else {
          msg(pMsg, { vi: 'Thước nhiễm điện nên ' + R.lifted(st.rubs) + ' mẩu giấy nhảy lên dính thước.', en: 'The charged ruler lifts ' + R.lifted(st.rubs) + ' paper bit' + (R.lifted(st.rubs) > 1 ? 's' : '') + ' up onto it.' });
          tick('rub-paper');
        }
      });
      pane.appendChild(pSvg);
      pane.appendChild(h('div.st-row', null, [bRub, bShow]));
      pane.appendChild(pOut);
      pane.appendChild(pMsg);
      pane.appendChild(h('div.st-row', null, [bi({ vi: 'Số lần cọ thước', en: 'Times the ruler was rubbed' }, 'span', 'wk-label')]));
      pane.appendChild(h('p.st-note', null, bi({ vi: 'Áo len và thước nhựa đều khô. Ngoài trời ẩm, thí nghiệm này khó thành công hơn.', en: 'The jumper and the ruler are dry. On a damp day this test works less well.' })));
    })();

    function drawPaper() {
      var R = model.rub, up = st.shown ? R.lifted(st.rubs) : 0;
      redraw(pSvg,
        model.draw.sweater(120, 215, 1.2) + model.draw.ruler(300, 120, 250, 34, -6) +
        (st.rubs > 0 ? model.draw.chargeDots(425, 137, st.rubs, 30) + '<g class="rub-arrow">' + S.arrow(245, 205, 310, 165, '#9d174d', 6) + '</g>' : '') +
        model.draw.table(40, 620, 300) +
        model.draw.bits(320, 60, up, R.BITS, 172, 262, 40) +
        '<text x="60" y="60" font-size="28" font-weight="800" fill="#1e293b" text-anchor="start">Cọ: ' + st.rubs + ' / ' + R.LIFT + '</text>');
      bRub.disabled = st.rubs >= R.MAX;
      out(pOut, [
        { vi: 'Đã cọ: ' + st.rubs + ' lần', en: 'Rubbed: ' + st.rubs + ' time' + (st.rubs === 1 ? '' : 's') },
        { vi: 'Mẩu giấy nhảy lên: ' + up + ' / ' + R.BITS, en: 'Paper bits lifted: ' + up + ' / ' + R.BITS }
      ]);
      if (!st.shown) msg(pMsg, { vi: 'Bấm “Cọ thước vào áo len”, rồi bấm “Đưa thước lại gần giấy”.', en: 'Press “Rub the ruler on the jumper”, then “Bring the ruler near the paper”.' });
    }

    /* ---------------- 2) comb and hair ---------------- */
    var hSvg, hOut, hMsg;
    (function () {
      var pane = panes.hair, H = model.hair;
      hSvg = paneSvg(640, 360, { vi: 'Đầu bạn nhỏ và chiếc lược nhựa bên cạnh', en: 'A child head with a plastic comb beside it' });
      hOut = h('div.wk-readout', { 'data-role': 'hair-out' });
      hMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'hair-msg' });
      bComb = btn('hair-comb', { vi: 'Chải tóc khô thêm 1 lần', en: 'Comb the dry hair once more' }, function () {
        st.combs = H.nextComb(st.combs);
        drawHair();
        var r = H.risen(st.combs);
        msg(hMsg, r >= 4
          ? { vi: r + ' sợi tóc dựng lên và xoè ra, vì các sợi tóc nhiễm điện giống nhau nên chúng tránh nhau.', en: r + ' strands stand up and spread out: alike charges push apart.' }
          : { vi: 'Mới ' + r + ' sợi dựng lên. Chải thêm lần nữa con.', en: 'Only ' + r + ' strand' + (r === 1 ? '' : 's') + ' stands up. Comb once more.' });
        if (r >= 4) tick('hair-stands');
      });
      pane.appendChild(hSvg);
      pane.appendChild(h('div.st-row', null, [bComb]));
      pane.appendChild(hOut);
      pane.appendChild(hMsg);
      pane.appendChild(h('p.st-note', null, bi({ vi: 'Tóc phải khô thì mới dựng lên. Tóc ướt thì nặng, nhiễm điện chạy đi mất.', en: 'The hair must be dry. Wet hair is heavy and the charge leaks away.' })));
    })();

    function drawHair() {
      var H = model.hair, r = H.risen(st.combs);
      redraw(hSvg,
        model.draw.head(320, 220, 92) +
        model.draw.hair(320, 220, 92, r, H.STRANDS, r >= 4 ? 1.7 : 1.05) +
        model.draw.comb(470, 120, 1.6) +
        (st.combs > 0 ? '<g class="rub-arrow">' + S.arrow(470, 165, 405, 190, '#3730a3', 6) + '</g>' : '') +
        '<text x="60" y="60" font-size="28" font-weight="800" fill="#1e293b" text-anchor="start">Chải: ' + st.combs + ' / ' + H.MAX + '</text>');
      bComb.disabled = st.combs >= H.MAX;
      out(hOut, [
        { vi: 'Đã chải: ' + st.combs + ' lần', en: 'Comb strokes: ' + st.combs },
        { vi: 'Sợi tóc dựng lên: ' + r + ' / ' + H.STRANDS, en: 'Strands standing up: ' + r + ' / ' + H.STRANDS }
      ]);
      if (!st.combs) msg(hMsg, { vi: 'Bấm “Chải tóc khô thêm 1 lần” để xem điều gì xảy ra.', en: 'Press “Comb the dry hair once more” and see what happens.' });
    }

    /* ---------------- 3) cloud and lightning ---------------- */
    var sSvg, sOut, sMsg;
    (function () {
      var pane = panes.storm, T = model.storm;
      sSvg = paneSvg(640, 360, { vi: 'Đám mây trên cao, mặt đất bên dưới và tia chớp giữa hai nơi', en: 'A cloud high up, the ground below and a lightning bolt between them' });
      sOut = h('div.wk-readout', { 'data-role': 'storm-out' });
      sMsg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'storm-msg' });
      bStorm = btn('storm-rub', { vi: 'Gió cọ xát trong mây thêm 1 lần', en: 'Wind rubs inside the cloud once more' }, function () {
        st.storm = T.nextRub(st.storm);
        drawStorm();
        msg(sMsg, T.strikes(st.storm)
          ? { vi: 'Mây đầy tích điện! Tia lửa nhảy xuống đất: tia chớp, và không khí nổ thành tiếng sấm.', en: 'The cloud is full of charge. A spark jumps to the ground: lightning, and the air bursts into thunder.' }
          : { vi: 'Mây có ' + T.charge(st.storm) + ' / ' + T.DOTS + ' dấu tích điện. Cọ thêm cho tới khi đầy con.', en: 'The cloud holds ' + T.charge(st.storm) + ' of ' + T.DOTS + ' charge marks. Keep rubbing until it is full.' });
        if (T.strikes(st.storm)) tick('lightning');
      });
      var bReset = btn('storm-reset', { vi: 'Làm lại đám mây', en: 'Start the cloud again' }, function () {
        st.storm = 0;
        drawStorm();
        msg(sMsg, { vi: 'Mây mới, chưa tích điện. Bấm nút xem từng dấu tích điện lớn dần.', en: 'A fresh cloud with no charge. Press the button and watch the marks grow.' });
      });
      pane.appendChild(sSvg);
      pane.appendChild(h('div.st-row', null, [bStorm, bReset]));
      pane.appendChild(sOut);
      pane.appendChild(sMsg);
      pane.appendChild(h('p.st-note', null, bi({ vi: 'Sấm sét ngoài trời rất nguy hiểm. Thấy chớp thì vào nhà ngay, đừng trú dưới cây.', en: 'Thunder and lightning are truly dangerous. When you see a flash, go indoors; never shelter under a tree.' })));
    })();

    function drawStorm() {
      var T = model.storm, c = T.charge(st.storm), hit = T.strikes(c);
      redraw(sSvg,
        model.draw.cloud(280, 120, 1.5) + model.draw.cloudDots(280, 118, c) +
        (hit ? model.draw.bolt(280, 158, 142) : '') +
        model.draw.rumble(280, 120, T.loud(c)) +
        model.draw.ground(40, 600, 300) +
        '<text x="60" y="60" font-size="28" font-weight="800" fill="#1e293b" text-anchor="start">Tích điện: ' + c + ' / ' + T.DOTS + '</text>');
      bStorm.disabled = hit;
      out(sOut, [
        { vi: 'Số dấu tích điện trong mây: ' + c + ' / ' + T.DOTS, en: 'Charge marks in the cloud: ' + c + ' / ' + T.DOTS },
        { vi: hit ? 'Đã có tia chớp và tiếng sấm' : 'Chưa đủ tích điện để chớp', en: hit ? 'Lightning has flashed' : 'Not enough charge to flash yet' }
      ]);
      if (!st.storm) msg(sMsg, { vi: 'Bấm “Gió cọ xát trong mây thêm 1 lần” cho tới khi mây đầy tích điện.', en: 'Press “Wind rubs inside the cloud once more” until the cloud is full of charge.' });
    }

    function show() {
      TABS.forEach(function (t) {
        panes[t.id].hidden = t.id !== st.view;
        tabs[t.id].setAttribute('aria-pressed', t.id === st.view ? 'true' : 'false');
      });
      if (st.view === 'paper') drawPaper();
      else if (st.view === 'hair') drawHair();
      else drawStorm();
    }
    wrap.appendChild(h('div.wk-controls', null, [h('div.wk-group', null, [bi({ vi: 'Bàn thí nghiệm', en: 'Lab bench' }, 'span', 'wk-label'), tabBox])]));
    TABS.forEach(function (t) { wrap.appendChild(panes[t.id]); });

    show();
    return { destroy: function () {} };
  }
  staticLab.model = model;

  KL.registerWidget('s3-static/static-lab', staticLab);
})(typeof window !== 'undefined' ? window : globalThis);

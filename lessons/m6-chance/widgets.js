/* m6-chance widgets (Toán 6 tập hai, Chương IX Bài 42–43, Kết nối tri thức).
 * "coin-lab": deterministic seeded coin-toss simulator showing experimental probability k/n
 * stabilizing near 0.5 as n grows.
 * Pure model: KL.widgets['m6-chance/coin-lab'].model (no DOM, no Math.random).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var INK = '#1e293b', MUTED = '#64748b', LINE = '#64748b', GRID = '#e2e8f0', PAPER = '#f8fafc';
  var BLUE = '#2563eb', ORANGE = '#ea580c', GREEN = '#16a34a';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r2(v) { return Math.round(v * 100) / 100; }

  /** Deterministic Park–Miller LCG PRNG (no Math.random). */
  function createRng(seed) {
    var s = Math.floor(Number(seed) || 1) % 2147483647;
    if (s <= 0) s += 2147483646;
    return function next() {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  /** Experimental probability k / n (returns 0 when n <= 0). */
  function experimentalP(hits, n) {
    if (!n || n <= 0) return 0;
    var k = Math.max(0, Math.min(n, Number(hits) || 0));
    return k / n;
  }

  /** Simulate n fair coin tosses deterministically from seed. */
  function tossCoins(n, seed) {
    var count = Math.max(0, Math.floor(Number(n) || 0));
    var rng = createRng(seed === undefined ? 20261217 : seed);
    var heads = 0, tails = 0, outcomes = [], series = [];
    for (var i = 1; i <= count; i++) {
      var isHead = rng() < 0.5;
      if (isHead) { heads++; outcomes.push('S'); }
      else { tails++; outcomes.push('N'); }
      if (i <= 10 || i % 5 === 0 || i === count) {
        series.push({ n: i, p: experimentalP(heads, i) });
      }
    }
    return {
      n: count,
      heads: heads,
      tails: tails,
      pHeads: experimentalP(heads, count),
      pTails: experimentalP(tails, count),
      outcomes: outcomes,
      series: series
    };
  }

  /** Check completed tasks from widget state. */
  function tasksDone(state) {
    var s = state || {};
    var total = Number(s.total) || 0;
    return {
      tossed10: total >= 10,
      tossed100: total >= 100
    };
  }

  function fmtDec(v, lang) {
    var s = (Math.round(v * 100) / 100).toFixed(2);
    return lang === 'en' ? s : s.replace('.', ',');
  }

  function biText(x, y, vi, en, o) {
    o = o || {};
    var sz = o.size || 17;
    var enSz = Math.max(15, Math.round(sz * 0.85));
    var anc = o.anchor || 'middle';
    var fill = o.fill || INK;
    var w = o.weight || 700;
    if (!en || en === vi) {
      return '<text x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>';
    }
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r2(x) + '" y="' + r2(y) + '" text-anchor="' + anc + '" font-size="' + sz + '" font-weight="' + w + '" fill="' + fill + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r2(x) + '" y="' + r2(y + Math.round(sz * 1.05)) + '" text-anchor="' + anc + '" font-size="' + enSz + '" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text>' +
      '</g>';
  }

  function renderTrendSvg(series, total) {
    var w = 360, h = 230, x0 = 58, x1 = 342, y0 = 60, y1 = 180;
    var maxN = Math.max(10, total || 10);
    var s = '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg">';
    s += '<rect width="' + w + '" height="' + h + '" rx="14" fill="' + PAPER + '"/>';
    s += biText(180, 24, 'Tỉ số mặt Sấp (k / n)', 'Heads ratio (k / n)', { size: 17, weight: 800 });
    /* Grid 0, 0.5, 1 */
    [0, 0.5, 1].forEach(function (val) {
      var y = r2(y1 - val * (y1 - y0));
      var dash = val === 0.5 ? ' stroke-dasharray="6 4" stroke="' + ORANGE + '"' : ' stroke="' + GRID + '"';
      s += '<line x1="' + x0 + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '"' + dash + ' stroke-width="2"/>';
      var lbl = val === 0.5 ? '0,5' : String(val);
      s += '<text x="' + (x0 - 8) + '" y="' + r2(y + 6) + '" text-anchor="end" font-size="16" font-weight="700" fill="' + (val === 0.5 ? ORANGE : MUTED) + '">' + lbl + '</text>';
    });
    s += '<path d="M' + x0 + ',' + (y0 - 6) + ' V' + y1 + ' H' + x1 + '" fill="none" stroke="' + LINE + '" stroke-width="2.5"/>';
    if (series && series.length > 0) {
      var pts = series.map(function (pt) {
        var px = r2(x0 + (pt.n / maxN) * (x1 - x0));
        var py = r2(y1 - pt.p * (y1 - y0));
        return { x: px, y: py, n: pt.n, p: pt.p };
      });
      var d = pts.map(function (p, i) { return (i === 0 ? 'M' : 'L') + p.x + ',' + p.y; }).join(' ');
      s += '<path class="trend-line" d="' + d + '" fill="none" stroke="' + BLUE + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
      var last = pts[pts.length - 1];
      s += '<circle cx="' + last.x + '" cy="' + last.y + '" r="6" fill="' + GREEN + '" stroke="#fff" stroke-width="2"/>';
    }
    s += biText((x0 + x1) / 2, 206, 'Số lần tung: ' + (total || 0), 'Tosses: ' + (total || 0), { size: 16, fill: MUTED });
    s += '</svg>';
    return s;
  }

  var model = {
    createRng: createRng,
    experimentalP: experimentalP,
    tossCoins: tossCoins,
    tasksDone: tasksDone,
    renderTrendSvg: renderTrendSvg
  };

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('m6-chance-coin',
      '.m6cc-wrap{display:flex;flex-direction:column;gap:.55rem}' +
      '.m6cc-svg svg{display:block;width:100%;max-width:380px}' +
      '.m6cc-stats{display:flex;flex-wrap:wrap;gap:.5rem}' +
      '.m6cc-pill{background:#eff6ff;border:1px solid #bfdbfe;border-radius:10px;padding:.3rem .6rem;font-weight:800;color:#1e3a8a}'
    );

    var seed = 20261217;
    var rng = createRng(seed);
    var state = { total: 0, heads: 0, tails: 0, series: [] };

    var wrap = h('div.m6cc-wrap');
    var svgHost = h('div.m6cc-svg', { 'data-role': 'chart' });
    var stats = h('div.m6cc-stats', { 'data-role': 'stats' });
    var btns = h('div.wk-seg', { 'data-role': 'controls' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    function say(t) { ui.clear(msg).appendChild(bi(t)); }

    function toss(k) {
      for (var i = 0; i < k; i++) {
        state.total++;
        if (rng() < 0.5) state.heads++;
        else state.tails++;
        if (state.total <= 15 || state.total % 5 === 0 || i === k - 1) {
          state.series.push({ n: state.total, p: experimentalP(state.heads, state.total) });
        }
      }
      var done = tasksDone(state);
      if (done.tossed10 && ctx && ctx.done) ctx.done('toss-10');
      if (done.tossed100 && ctx && ctx.done) ctx.done('toss-100');
      draw();
      var p = experimentalP(state.heads, state.total);
      if (state.total >= 100) {
        say({
          vi: 'Sau ' + state.total + ' lần tung, xác suất thực nghiệm mặt Sấp là ' + state.heads + '/' + state.total + ' ≈ ' + fmtDec(p, 'vi') + ', đã bám rất gần đường 0,5!',
          en: 'After ' + state.total + ' tosses, experimental probability of Heads is ' + state.heads + '/' + state.total + ' ≈ ' + fmtDec(p, 'en') + ', settling close to 0.5!'
        });
      } else {
        say({
          vi: 'Đã tung ' + state.total + ' lần (' + state.heads + ' Sấp, ' + state.tails + ' Ngửa). Thử tung thêm lên 100 lần xem đường xanh biến đổi ra sao.',
          en: 'Tossed ' + state.total + ' times (' + state.heads + ' Heads, ' + state.tails + ' Tails). Try reaching 100 tosses to watch the blue curve settle.'
        });
      }
    }

    function reset() {
      seed += 17;
      rng = createRng(seed);
      state = { total: 0, heads: 0, tails: 0, series: [] };
      draw();
      say({ vi: 'Đã đặt lại bộ đếm. Bấm các nút tung đồng xu để quan sát.', en: 'Counter reset. Press the coin-toss buttons to observe.' });
    }

    function draw() {
      svgHost.innerHTML = renderTrendSvg(state.series, state.total);
      var p = experimentalP(state.heads, state.total);
      ui.clear(stats);
      stats.appendChild(h('span.m6cc-pill', null, bi({ vi: 'Tổng n = ' + state.total, en: 'Total n = ' + state.total })));
      stats.appendChild(h('span.m6cc-pill', null, bi({ vi: 'Sấp k = ' + state.heads, en: 'Heads k = ' + state.heads })));
      stats.appendChild(h('span.m6cc-pill', null, bi({
        vi: 'k/n ≈ ' + (state.total ? fmtDec(p, 'vi') : '—'),
        en: 'k/n ≈ ' + (state.total ? fmtDec(p, 'en') : '—')
      })));

      ui.clear(btns);
      btns.appendChild(h('button', { type: 'button', 'data-role': 'toss-1', onclick: function () { toss(1); } }, bi({ vi: 'Tung 1 lần', en: 'Toss 1' })));
      btns.appendChild(h('button', { type: 'button', 'data-role': 'toss-10', onclick: function () { toss(10); } }, bi({ vi: 'Tung 10 lần', en: 'Toss 10' })));
      btns.appendChild(h('button', { type: 'button', 'data-role': 'toss-50', onclick: function () { toss(50); } }, bi({ vi: 'Tung 50 lần', en: 'Toss 50' })));
      btns.appendChild(h('button', { type: 'button', 'data-role': 'reset', onclick: reset }, bi({ vi: 'Làm lại', en: 'Reset' })));
    }

    wrap.appendChild(h('div.wk-label', null, bi({ vi: 'Tung đồng xu nhiều lần và quan sát tỉ số mặt Sấp tiến gần 0,5:', en: 'Toss the coin repeatedly and watch the Heads ratio approach 0.5:' })));
    wrap.appendChild(svgHost);
    wrap.appendChild(stats);
    wrap.appendChild(btns);
    wrap.appendChild(msg);
    host.appendChild(wrap);

    draw();
    say({ vi: 'Bấm Tung 10 lần hoặc Tung 50 lần để bắt đầu thí nghiệm.', en: 'Press Toss 10 or Toss 50 to start the experiment.' });
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = model;
  KL.registerWidget('m6-chance/coin-lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

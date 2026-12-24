/* m5-map-scale widgets: "scale-map" = one straight route drawn on a 10 cm paper sheet (30 px = 1 cm).
 * The child picks one of 3 assumed routes and predicts which of 3 scales (1 : 2 000, 1 : 5 000, 1 : 25 000) fits the sheet and
 * draws it largest. Choosing a scale only lights its button; "Draw it" shows the drawn route and its length in cm.
 * A route is finished when the first try is right; after a wrong try two right tries in a row are needed, and every try has
 * another assumed distance (the right scale differs each time), so pressing the buttons in turn finishes nothing.
 * Pure model: KL.widgets['m5-map-scale/scale-map'].model (no DOM). */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PX_PER_CM = 30;
  var PAPER_CM = 10;
  var X0 = 30;
  var SCALES = [2000, 5000, 25000];
  /* tries = the assumed distances in metres, one after the other; realM = the first one, named in the task */
  var TRIPS = [
    { id: 'park',    realM: 160,  tries: [160, 1800, 350],  vi: 'Nhà → Công viên',    en: 'Home → Park' },
    { id: 'stadium', realM: 400,  tries: [400, 1800, 180],  vi: 'Nhà → Sân vận động', en: 'Home → Stadium' },
    { id: 'museum',  realM: 1500, tries: [1500, 180, 350],  vi: 'Nhà → Bảo tàng',     en: 'Home → Museum' }
  ];

  function groupInt(s) {
    return String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }

  /** Format number with space thousands separator and comma (vi) or dot (en) decimal separator. */
  function fmt(n, sep) {
    var r = Math.round(n * 100) / 100;
    var parts = String(r).split('.');
    return groupInt(parts[0]) + (parts[1] ? sep + parts[1] : '');
  }
  function fmtVi(n) { return fmt(n, ','); }
  function fmtEn(n) { return fmt(n, '.'); }

  function realCm(mapCm, scale) {
    return +(mapCm * scale).toFixed(4);
  }

  function realMeters(mapCm, scale) {
    return +(mapCm * scale / 100).toFixed(4);
  }

  function realKm(mapCm, scale) {
    return +(mapCm * scale / 100000).toFixed(4);
  }

  function mapCmFromMeters(meters, scale) {
    return +(meters * 100 / scale).toFixed(4);
  }

  function scaleDenom(mapCm, meters) {
    return Math.round(meters * 100 / mapCm);
  }

  function fitsPaper(mapCm) {
    return mapCm <= PAPER_CM;
  }

  /** Drawn pixel length inside the 10 cm frame (exact mapCm * 30 when it fits, clamped to 300 when overflowing). */
  function segPx(mapCm) {
    return +(Math.min(mapCm, PAPER_CM) * PX_PER_CM).toFixed(2);
  }

  function tripById(id) {
    for (var i = 0; i < TRIPS.length; i++) if (TRIPS[i].id === id) return TRIPS[i];
    return TRIPS[0];
  }

  /** The scale that fits the sheet and draws the route longest */
  function bestScale(meters) {
    for (var i = 0; i < SCALES.length; i++) if (fitsPaper(mapCmFromMeters(meters, SCALES[i]))) return SCALES[i];
    return null;
  }

  function formatRealDist(meters) {
    var vi = fmtVi(meters) + ' m', en = fmtEn(meters) + ' m';
    if (meters < 1000) return { vi: vi, en: en };
    return { vi: vi + ' (' + fmtVi(meters / 1000) + ' km)', en: en + ' (' + fmtEn(meters / 1000) + ' km)' };
  }

  function num(x, y, text, fill) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-size="23" font-weight="800" fill="' + fill + '">' + text + '</text>';
  }

  /** The sheet as an SVG string. scale = null: an empty sheet and the real distance only. */
  function sheetSvg(meters, scale) {
    var T = KL.svg.t, s = '<rect width="400" height="232" rx="16" fill="#f8fafc"/>', i;
    var cm = scale ? mapCmFromMeters(meters, scale) : null, fits = !scale || fitsPaper(cm);
    s += '<rect class="paper-frame" x="' + X0 + '" y="30" width="' + (PAPER_CM * PX_PER_CM) + '" height="110" rx="6" fill="#ffffff" stroke="' + (fits ? '#475569' : '#b91c1c') + '" stroke-width="2.5"/>';
    for (i = 1; i < PAPER_CM; i++) s += '<line x1="' + (X0 + i * PX_PER_CM) + '" y1="128" x2="' + (X0 + i * PX_PER_CM) + '" y2="140" stroke="#94a3b8" stroke-width="2"/>';
    for (i = 0; i <= PAPER_CM; i += 2) s += num(X0 + i * PX_PER_CM, 170, String(i), '#475569');
    s += num(374, 170, 'cm', '#475569');
    if (!scale) return s + T(180, 200, 'Đường thật: ' + fmtVi(meters) + ' m', 'Real route: ' + fmtEn(meters) + ' m', { size: 23, weight: 800, fill: '#1e293b' });

    if (fits) {
      var xEnd = +(X0 + segPx(cm)).toFixed(2), vi = fmtVi(cm) + ' cm', half = vi.length * 0.55 * 23 / 2 + 8;
      var x = +Math.max(X0 + half, Math.min(X0 + PAPER_CM * PX_PER_CM - half, (X0 + xEnd) / 2)).toFixed(1);
      s += '<line class="map-seg" x1="' + X0 + '" y1="100" x2="' + xEnd + '" y2="100" stroke="#1d4ed8" stroke-width="8"/>';
      s += '<circle cx="' + X0 + '" cy="100" r="7" fill="#15803d"/><circle cx="' + xEnd + '" cy="100" r="7" fill="#1d4ed8"/>';
      s += T(x, 58, vi, fmtEn(cm) + ' cm', { size: 23, weight: 800, fill: '#1d4ed8' });
    } else {
      // the route runs on past the paper edge: no length is written in the picture, because it is not drawn in full
      s += '<line class="over-seg" x1="' + X0 + '" y1="100" x2="362" y2="100" stroke="#b91c1c" stroke-width="8"/>';
      s += '<polygon class="overflow-mark" points="384,100 360,87 360,113" fill="#b91c1c"/>';
      s += '<circle cx="' + X0 + '" cy="100" r="7" fill="#15803d"/>';
      s += T(180, 58, 'Tràn giấy 10 cm!', 'Over the 10 cm sheet!', { size: 23, weight: 800, fill: '#b91c1c' });
    }
    // live graphic scale bar at the bottom (2 blocks of 30 px = 1 cm each)
    s += '<rect class="scale-bar-1" x="30" y="200" width="30" height="12" fill="#1e293b" stroke="#1e293b" stroke-width="1.5"/>';
    s += '<rect class="scale-bar-2" x="60" y="200" width="30" height="12" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>';
    return s + num(210, 214, '1 cm = ' + fmtVi(realMeters(1, scale)) + ' m', '#1e293b');
  }

  var model = {
    PX_PER_CM: PX_PER_CM, PAPER_CM: PAPER_CM, X0: X0, SCALES: SCALES, TRIPS: TRIPS,
    fmtVi: fmtVi, fmtEn: fmtEn,
    realCm: realCm,
    realMeters: realMeters,
    realKm: realKm,
    mapCmFromMeters: mapCmFromMeters,
    scaleDenom: scaleDenom,
    fitsPaper: fitsPaper,
    segPx: segPx,
    tripById: tripById,
    formatRealDist: formatRealDist,
    bestScale: bestScale,
    sheetSvg: sheetSvg
  };

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function scaleMap(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var TASK = { stadium: 't-fit-stadium', museum: 't-fit-museum', park: 't-detail-park' };
    var st = { tripId: 'stadium', scale: null, drawn: false };
    /* for each route: which try, was this try drawn, any wrong try so far, right tries in a row, finished */
    var log = {};
    TRIPS.forEach(function (t) { log[t.id] = { k: 0, used: false, wrong: false, run: 0, done: false }; });

    KL.ui.addStyle('m5-map-scale',
      '.sc5-lab .wk-btn{min-height:46px;font-size:.95rem;font-weight:700}' +
      '.sc5-lab .sc5-row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.35rem;margin:.45rem 0}' +
      '.sc5-lab .wk-btn[aria-pressed="true"]{background:#1d4ed8;color:#fff;border-color:#1d4ed8}' +
      '.sc5-lab .wk-btn[aria-pressed="true"] .en{color:#fff}' +
      '.sc5-lab .wk-btn[aria-disabled="true"]:not([aria-pressed="true"]){opacity:.5;cursor:default}' +
      '.sc5-lab .sc5-go{border-color:#1d4ed8}' +
      '.sc5-lab .wk-value.big{font-size:1.18rem;font-weight:800}'
    );

    function metres() { var t = tripById(st.tripId).tries; return t[log[st.tripId].k % t.length]; }
    /** A route that was already drawn is never asked again: the next try has another distance. */
    function open(id) {
      var r = log[id];
      if (r.used) { r.k++; r.used = false; }
      st.tripId = id; st.scale = null; st.drawn = false;
      paint();
    }

    var svg = S.create(400, 232, {});
    svg.setAttribute('data-role', 'map');

    /* The buttons are built once and only repainted, so the keyboard focus stays where the child is. */
    var trips = TRIPS.map(function (t) {
      return { id: t.id, el: h('button.wk-btn', { type: 'button', 'data-trip': t.id, onclick: function () { open(t.id); } }, [bi({ vi: t.vi, en: t.en })]) };
    });
    var scales = SCALES.map(function (sc) {
      var lbl = '1 : ' + fmtVi(sc);
      return { sc: sc, el: h('button.wk-btn', { type: 'button', 'data-scale': String(sc), onclick: function () { pickScale(sc); } }, [bi({ vi: lbl, en: lbl })]) };
    });
    var drawBtn = h('button.wk-btn.sc5-go', { type: 'button', 'data-role': 'draw', onclick: drawIt }, [bi({ vi: 'Vẽ thử', en: 'Draw it' })]);
    var nextBtn = h('button.wk-btn.sc5-go', { type: 'button', 'data-role': 'next', onclick: function () { open(st.tripId); scales[0].el.focus(); } }, [bi({ vi: 'Đường khác', en: 'Another route' })]);
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    host.appendChild(h('div.sc5-lab', null, [
      h('div', { class: 'sc5-row wk-seg', role: 'group', 'data-role': 'trips' }, trips.map(function (t) { return t.el; })),
      svg,
      h('div', { class: 'sc5-row wk-seg', role: 'group', 'data-role': 'scales' }, scales.map(function (x) { return x.el; })),
      h('div.wk-controls', { 'data-role': 'go' }, [drawBtn, nextBtn]),
      readout, msg
    ]));

    function locked() { return st.drawn && !log[st.tripId].done; }

    function pickScale(sc) {
      if (locked()) return;   // the result stays on screen; the next try has another distance
      st.scale = sc; st.drawn = false;
      paint();
    }

    function drawIt() {
      if (!st.scale || st.drawn) return;
      var r = log[st.tripId], right = st.scale === bestScale(metres());
      st.drawn = true; r.used = true;
      if (!r.done) {
        r.run = right ? r.run + 1 : 0;
        if (!right) r.wrong = true;
        if (right && (!r.wrong || r.run >= 2)) {
          r.done = true;
          if (ctx && ctx.done) ctx.done(TASK[st.tripId]);
        }
      }
      paint();
      nextBtn.focus();
    }

    function say() {
      var r = log[st.tripId], m = metres();
      if (!st.scale) {
        if (r.k === 0) return { vi: 'Đường này dài ' + fmtVi(m) + ' m. Con chọn một tỉ lệ nhé.', en: 'This route is ' + fmtEn(m) + ' m long. Choose a scale.' };
        var more = r.done ? { vi: '', en: '' } : r.run === 1 ? { vi: ' Đúng thêm đường này là xong.', en: ' Get this one right too and you are done.' }
          : { vi: ' Đúng hai đường liền là xong.', en: ' Two right in a row and you are done.' };
        return { vi: 'Giờ thử một đường khác dài ' + fmtVi(m) + ' m.' + more.vi, en: 'Now try another route, ' + fmtEn(m) + ' m long.' + more.en };
      }
      if (!st.drawn) return { vi: 'Con đoán đoạn đường này vẽ ra vừa giấy hay tràn? Bấm **Vẽ thử** để xem.', en: 'Will this route fit the sheet or run off it? Press **Draw it** to see.' };
      var cm = mapCmFromMeters(m, st.scale), best = st.scale === bestScale(m);
      if (best) {
        return r.done
          ? { vi: 'Đúng rồi! Đường vẽ dài ' + fmtVi(cm) + ' cm, vừa giấy và dài nhất. Con có thể thử tỉ lệ khác để so sánh.', en: 'Right! It draws ' + fmtEn(cm) + ' cm long: it fits and is the longest. You may try the other scales to compare.' }
          : { vi: 'Đúng rồi! Đường vẽ dài ' + fmtVi(cm) + ' cm, vừa giấy và dài nhất. Bấm **Đường khác** để thử thêm một đường nữa.', en: 'Right! It draws ' + fmtEn(cm) + ' cm long: it fits and is the longest. Press **Another route** for one more.' };
      }
      var go = r.done ? { vi: '', en: '' } : { vi: ' Bấm **Đường khác** để thử tiếp.', en: ' Press **Another route** to go on.' };
      if (!fitsPaper(cm)) return { vi: 'Đoạn đường cần ' + fmtVi(cm) + ' cm, giấy chỉ có 10 cm. Lần tới con chọn tỉ lệ thu nhỏ mạnh hơn.' + go.vi, en: 'The route needs ' + fmtEn(cm) + ' cm, but the sheet has only 10 cm. Next time pick a scale that shrinks more.' + go.en };
      return { vi: 'Vừa giấy, nhưng chỉ dài ' + fmtVi(cm) + ' cm. Còn tỉ lệ khác vừa giấy mà vẽ dài hơn.' + go.vi, en: 'It fits, but it is only ' + fmtEn(cm) + ' cm long. Another scale fits and draws it longer.' + go.en };
    }

    function paint() {
      var m = metres(), real = formatRealDist(m), cm = st.drawn ? mapCmFromMeters(m, st.scale) : null;
      trips.forEach(function (t) { t.el.setAttribute('aria-pressed', st.tripId === t.id ? 'true' : 'false'); });
      scales.forEach(function (x) {
        x.el.setAttribute('aria-pressed', st.scale === x.sc ? 'true' : 'false');
        x.el.setAttribute('aria-disabled', locked() ? 'true' : 'false');
      });
      drawBtn.hidden = st.drawn; nextBtn.hidden = !st.drawn;
      drawBtn.setAttribute('aria-disabled', st.scale ? 'false' : 'true');

      svg.innerHTML = sheetSvg(m, st.drawn ? st.scale : null);
      svg.setAttribute('aria-label', KL.i18n.plain(!st.drawn
        ? { vi: 'Khung giấy rộng 10 cm còn trống', en: 'An empty map sheet, 10 cm wide' }
        : fitsPaper(cm) ? { vi: 'Đoạn đường vẽ dài ' + fmtVi(cm) + ' cm trong khung giấy 10 cm', en: 'The route drawn ' + fmtEn(cm) + ' cm long on the 10 cm sheet' }
          : { vi: 'Đoạn đường chạy ra ngoài khung giấy 10 cm', en: 'The route runs off the 10 cm sheet' }));

      KL.ui.clear(readout);
      readout.appendChild(bi(st.drawn
        ? { vi: 'Bản đồ: ' + fmtVi(cm) + ' cm · Thật: ' + real.vi, en: 'Map: ' + fmtEn(cm) + ' cm · Real: ' + real.en }
        : { vi: 'Bản đồ: ? cm · Thật: ' + real.vi, en: 'Map: ? cm · Real: ' + real.en }, 'span', 'wk-value big'));
      setBi(msg, say());
    }

    paint();
    return { destroy: function () {} };
  }

  scaleMap.model = model;
  KL.registerWidget('m5-map-scale/scale-map', scaleMap);
})(typeof window !== 'undefined' ? window : globalThis);

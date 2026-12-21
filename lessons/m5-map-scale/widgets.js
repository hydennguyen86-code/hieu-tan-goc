/* m5-map-scale widgets: "scale-map" = interactive neighbourhood map inside a 10 cm paper frame (30 px = 1 cm).
 * Learners switch between 3 map scales (1 : 2 000, 1 : 5 000, 1 : 25 000) and 3 assumed routes to see
 * how map length (cm) changes with scale, when a route overflows the paper, and how the scale bar adapts.
 * Pure model: KL.widgets['m5-map-scale/scale-map'].model (no DOM). */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PX_PER_CM = 30;
  var PAPER_CM = 10;
  var X0 = 50;
  var SCALES = [2000, 5000, 25000];
  var TRIPS = [
    { id: 'park',    realM: 160,  vi: 'Nhà → Công viên',    en: 'Home → Park' },
    { id: 'stadium', realM: 400,  vi: 'Nhà → Sân vận động', en: 'Home → Stadium' },
    { id: 'museum',  realM: 1500, vi: 'Nhà → Bảo tàng',     en: 'Home → Museum' }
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

  function formatRealDist(meters) {
    if (meters >= 1000) {
      var km = meters / 1000;
      return { vi: fmtVi(km) + ' km', en: fmtEn(km) + ' km' };
    }
    return { vi: fmtVi(meters) + ' m', en: fmtEn(meters) + ' m' };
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
    formatRealDist: formatRealDist
  };

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function scaleMap(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { tripId: 'stadium', scale: 2000 };

    KL.ui.addStyle('m5-map-scale',
      '.sc5-lab .wk-btn{min-height:46px;font-size:.95rem;font-weight:700}' +
      '.sc5-row{display:grid;grid-template-columns:repeat(3,1fr);gap:.35rem;margin:.45rem 0}' +
      '.sc5-lab .wk-btn[aria-pressed="true"]{background:#1d4ed8;color:#fff;border-color:#1d4ed8}' +
      '.sc5-lab .wk-value.big{font-size:1.18rem;font-weight:800}'
    );

    var wrap = h('div.sc5-lab');
    host.appendChild(wrap);

    var svg = S.create(400, 250, {
      alt: {
        vi: 'Khung bản đồ rộng 10 cm thể hiện độ dài đoạn đường theo tỉ lệ đã chọn và thước tỉ lệ ở đáy',
        en: 'A 10 cm map sheet showing the route length at the chosen scale and a scale bar at the bottom'
      }
    });
    svg.setAttribute('data-role', 'map');
    wrap.appendChild(svg);

    var scaleRow = h('div.sc5-row', { role: 'group', 'data-role': 'scales' });
    var tripRow = h('div.sc5-row', { role: 'group', 'data-role': 'trips' });
    wrap.appendChild(scaleRow);
    wrap.appendChild(tripRow);

    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(readout);
    wrap.appendChild(msg);

    function paintButtons() {
      KL.ui.clear(scaleRow);
      SCALES.forEach(function (sc) {
        var lbl = '1 : ' + fmtVi(sc);
        scaleRow.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-scale': String(sc),
          'aria-pressed': st.scale === sc ? 'true' : 'false',
          onclick: function () { st.scale = sc; paintButtons(); draw(); }
        }, [bi({ vi: lbl, en: lbl })]));
      });
      KL.ui.clear(tripRow);
      TRIPS.forEach(function (tr) {
        tripRow.appendChild(h('button.wk-btn', {
          type: 'button',
          'data-trip': tr.id,
          'aria-pressed': st.tripId === tr.id ? 'true' : 'false',
          onclick: function () { st.tripId = tr.id; paintButtons(); draw(); }
        }, [bi({ vi: tr.vi, en: tr.en })]));
      });
    }

    function draw() {
      var tr = tripById(st.tripId);
      var cm = mapCmFromMeters(tr.realM, st.scale);
      var fits = fitsPaper(cm);
      var px = segPx(cm);
      var xEnd = +(X0 + px).toFixed(2);
      var realOneCmM = realMeters(1, st.scale);

      var s = '<rect width="400" height="250" rx="16" fill="#f8fafc"/>';
      // 10 cm paper frame
      s += '<rect class="paper-frame" x="' + X0 + '" y="22" width="' + (PAPER_CM * PX_PER_CM) + '" height="130" rx="8" fill="#ffffff" stroke="' + (fits ? '#64748b' : '#dc2626') + '" stroke-width="2.5"/>';
      var i;
      for (i = 0; i <= PAPER_CM; i++) {
        var tx = X0 + i * PX_PER_CM;
        s += '<line x1="' + tx + '" y1="22" x2="' + tx + '" y2="152" stroke="#e2e8f0" stroke-width="1.2"/>';
        if (i % 2 === 0) {
          s += '<text x="' + tx + '" y="176" text-anchor="middle" font-size="22" font-weight="700" fill="#475569">' + i + '</text>';
        }
      }
      s += '<text x="372" y="176" text-anchor="middle" font-size="22" font-weight="700" fill="#475569">cm</text>';

      // route segment drawn to exact pixel scale
      s += '<line class="map-seg" x1="' + X0 + '" y1="106" x2="' + xEnd + '" y2="106" stroke="' + (fits ? '#1d4ed8' : '#dc2626') + '" stroke-width="7" stroke-linecap="round"/>';
      s += '<circle cx="' + X0 + '" cy="106" r="7" fill="#15803d"/>';
      if (fits) {
        s += '<circle cx="' + xEnd + '" cy="106" r="7" fill="#1d4ed8"/>';
      } else {
        // overflow arrow past paper edge
        s += '<polygon class="overflow-mark" points="376,106 356,96 356,116" fill="#dc2626"/>';
        s += S.t(200, 50, 'Tràn giấy 10 cm!', 'Over 10 cm sheet!', { size: 22, weight: 800, fill: '#dc2626' });
      }
      if (fits) {
        var lblX = Math.max(96, Math.min(304, (X0 + xEnd) / 2));
        s += S.t(lblX, 50, fmtVi(cm) + ' cm', fmtEn(cm) + ' cm', { size: 22, weight: 800, fill: '#1d4ed8' });
      }

      // live graphic scale bar at bottom (2 segments of 30 px = 2 cm)
      s += '<rect class="scale-bar-1" x="50" y="212" width="30" height="12" fill="#1e293b" stroke="#1e293b" stroke-width="1.5"/>';
      s += '<rect class="scale-bar-2" x="80" y="212" width="30" height="12" fill="#ffffff" stroke="#1e293b" stroke-width="1.5"/>';
      s += '<text x="234" y="226" text-anchor="middle" font-size="22" font-weight="800" fill="#1e293b">1 cm = ' + fmtVi(realOneCmM) + ' m</text>';

      svg.innerHTML = s;

      var realBi = formatRealDist(tr.realM);
      KL.ui.clear(readout);
      readout.appendChild(bi({
        vi: 'Bản đồ: ' + fmtVi(cm) + ' cm · Thật: ' + realBi.vi,
        en: 'Map: ' + fmtEn(cm) + ' cm · Real: ' + realBi.en
      }, 'span', 'wk-value big'));

      if (!fits) {
        setBi(msg, {
          vi: 'Đoạn đường cần ' + fmtVi(cm) + ' cm nên vượt quá khung giấy 10 cm. Con thử đổi tỉ lệ khác xem sao.',
          en: 'The route needs ' + fmtEn(cm) + ' cm, extending past the 10 cm sheet. Try switching to another scale.'
        });
      } else {
        setBi(msg, {
          vi: 'Ở tỉ lệ 1 : ' + fmtVi(st.scale) + ', đoạn đường vẽ dài ' + fmtVi(cm) + ' cm, nằm gọn trong tờ giấy 10 cm.',
          en: 'At 1 : ' + fmtEn(st.scale) + ', the route draws at ' + fmtEn(cm) + ' cm, fitting neatly inside the 10 cm sheet.'
        });
      }

      if (st.tripId === 'stadium' && st.scale === 5000) ctx.done('t-fit-stadium');
      if (st.tripId === 'museum' && st.scale === 25000) ctx.done('t-fit-museum');
      if (st.tripId === 'park' && st.scale === 2000) ctx.done('t-detail-park');
    }

    paintButtons();
    draw();
    return { destroy: function () {} };
  }

  scaleMap.model = model;
  KL.registerWidget('m5-map-scale/scale-map', scaleMap);
})(typeof window !== 'undefined' ? window : globalThis);

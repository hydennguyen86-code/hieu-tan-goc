/* s4-be-seen/night-road — Con đường ban đêm: chọn đồ mặc và chỗ đứng để tài xế thấy con từ xa.
 * Original code and SVG drawings for Hiểu Tận Gốc (Chương trình GDPT 2018 lớp 4 · Ánh sáng).
 * Distances under low beams: about 25 m / 60 m / 125 m (source note in lesson.js). Under a streetlamp there is no measured figure, so no number is shown.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function T(x, y, vi, en, opts) {
    opts = opts || {};
    var S = KL.svg;
    var fs = opts.size || 21;
    var anchor = opts.anchor || 'middle';
    var weight = opts.weight || 800;
    var fill = opts.fill || '#e2e8f0';
    if (String(vi) === String(en)) {
      return '<text x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>';
    }
    var enFs = Math.max(18, Math.round(fs * 0.86));
    var gap = Math.ceil(fs * 1.15);
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + x + '" y="' + y + '" text-anchor="' + anchor + '" font-size="' + fs + '" font-weight="' + weight + '" fill="' + fill + '">' + S.esc(String(vi)) + '</text>' +
      '<text class="en" x="' + x + '" y="' + (y + gap) + '" text-anchor="' + anchor + '" font-size="' + enFs + '" font-weight="600" fill="' + fill + '" opacity="0.82">' + S.esc(String(en)) + '</text>' +
      '</g>';
  }

  var OUTFITS = [
    { id: 'dark', dist: 25, shirt: '#334155', stroke: '#0f172a', stripe: false,
      vi: 'Áo tối màu', en: 'Dark clothes' },
    { id: 'light', dist: 60, shirt: '#f8fafc', stroke: '#64748b', stripe: false,
      vi: 'Áo sáng màu', en: 'Light clothes' },
    { id: 'reflect', dist: 125, shirt: '#facc15', stroke: '#a16207', stripe: true,
      vi: 'Có dải phản quang', en: 'Reflective strip' }
  ];

  var SPOTS = [
    { id: 'dark', bonus: 0, vi: 'Chỗ tối', en: 'Dark spot' },
    { id: 'lamp', bonus: 0, vi: 'Dưới đèn đường', en: 'Under streetlamp' }
  ];

  var MAX_DIST = 140;
  var MAX_BAR_W = 280;

  function findById(list, id) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return list[0];
  }

  function visibility(outfitId, spotId) {
    var o = findById(OUTFITS, outfitId);
    var s = findById(SPOTS, spotId);
    return o.dist + s.bonus;
  }

  function barWidth(dist) {
    return Math.round((dist / MAX_DIST) * MAX_BAR_W);
  }

  function renderScene(outfitId, spotId) {
    var o = findById(OUTFITS, outfitId);
    var s = findById(SPOTS, spotId);
    var dist = visibility(outfitId, spotId);
    var bw = barWidth(dist);
    var barColor = o.id === 'reflect' ? '#16a34a' : (o.id === 'light' ? '#d97706' : '#dc2626');
    var beamOp = o.id === 'reflect' ? 0.32 : 0.22;

    var out = '<svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg" role="img">';
    out += '<rect width="400" height="280" rx="16" fill="#0f172a"/>';
    // road
    out += '<rect x="0" y="132" width="400" height="46" fill="#334155"/>';
    out += '<line x1="16" y1="155" x2="384" y2="155" stroke="#94a3b8" stroke-width="3" stroke-dasharray="14 12"/>';
    out += '<rect class="sidewalk" x="284" y="132" width="116" height="14" fill="#64748b"/>';   // the child stands on the sidewalk, not on the road
    // streetlamp
    out += '<rect x="348" y="34" width="6" height="98" fill="#64748b"/>';
    out += '<rect x="322" y="34" width="32" height="6" rx="3" fill="#64748b"/>';
    if (s.id === 'lamp') {
      out += '<polygon class="lamp-cone" points="324,40 278,132 372,132" fill="#fef08a" fill-opacity="0.28"/>';
      out += '<circle cx="326" cy="40" r="7" fill="#fef08a"/>';
    } else {
      out += '<circle cx="326" cy="40" r="6" fill="#475569"/>';
    }
    // car at left
    out += '<rect x="24" y="122" width="76" height="28" rx="7" fill="#3b82f6"/>';
    out += '<path d="M36,122 L46,104 L80,104 L92,122 Z" fill="#60a5fa"/>';
    out += '<circle cx="42" cy="150" r="9" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/>';
    out += '<circle cx="84" cy="150" r="9" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/>';
    out += '<circle cx="99" cy="134" r="5" fill="#fef08a"/>';
    // low-beam headlight cone
    out += '<polygon points="102,130 308,94 308,154 102,138" fill="#fef08a" fill-opacity="' + beamOp + '"/>';
    // child standing on sidewalk at right
    out += '<circle cx="322" cy="86" r="10" fill="#fde68a"/>';
    out += '<rect x="311" y="98" width="22" height="28" rx="6" fill="' + o.shirt + '" stroke="' + o.stroke + '" stroke-width="2"/>';
    out += '<line x1="316" y1="126" x2="316" y2="142" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>';
    out += '<line x1="328" y1="126" x2="328" y2="142" stroke="#cbd5e1" stroke-width="4" stroke-linecap="round"/>';
    if (o.stripe) {
      out += '<rect class="reflect-strip" x="312" y="109" width="20" height="6" rx="2" fill="#ffffff" stroke="#fde047" stroke-width="2"/>';
      out += '<line class="ray-back" data-x1="306" data-y1="112" data-x2="112" data-y2="132" x1="306" y1="112" x2="112" y2="132" stroke="#4ade80" stroke-width="3.5" stroke-dasharray="6 5"/>';
    }
    // panel on a light ground so the grey English line stays readable; no number under the streetlamp
    out += '<rect class="panel" x="14" y="186" width="372" height="82" rx="12" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>';
    if (s.id === 'lamp') {
      out += T(200, 222, 'Dễ thấy hơn ở chỗ tối', 'Easier to see than in the dark', { size: 21, weight: 700, fill: '#1e293b' });
    } else {
      out += T(154, 211, 'Xe thấy từ khoảng', 'Driver sees from about', { size: 21, weight: 700, fill: '#1e293b' });
      out += T(340, 224, dist + ' m', dist + ' m', { size: 24, weight: 800, fill: '#0f172a' });
      out += '<rect x="26" y="247" width="' + MAX_BAR_W + '" height="12" rx="6" fill="#cbd5e1"/>';
      out += '<rect class="dist-bar" x="26" y="247" width="' + bw + '" height="12" rx="6" fill="' + barColor + '"/>';
    }
    out += '</svg>';
    return out;
  }

  function setBi(el, bi) {
    while (el.firstChild) el.removeChild(el.firstChild);
    el.appendChild(KL.i18n.node(bi));
  }

  function mount(host, ctx) {
    var state = { outfit: 'light', spot: 'dark', done: {} };
    function markDone(id) {
      if (state.done[id]) return;
      state.done[id] = true;
      ctx.done(id);
    }

    var wrap = document.createElement('div');
    wrap.className = 'w-be-seen';

    var stage = document.createElement('div');
    var info = document.createElement('p');
    info.style.cssText = 'margin:8px 0;font-weight:700;text-align:center;';

    var outfitRow = document.createElement('div');
    outfitRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0;';
    var spotRow = document.createElement('div');
    spotRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0;';

    var outfitBtns = {}, spotBtns = {};

    function update() {
      stage.innerHTML = renderScene(state.outfit, state.spot);
      var d = visibility(state.outfit, state.spot);
      var o = findById(OUTFITS, state.outfit);
      var s = findById(SPOTS, state.spot);
      setBi(info, s.id === 'lamp' ? {
        vi: o.vi + ' · ' + s.vi + ': đèn đường chiếu thêm ánh sáng nên xe dễ thấy hơn ở chỗ tối.',
        en: o.en + ' · ' + s.en + ': the streetlamp adds light, so cars spot you more easily than in the dark.'
      } : {
        vi: o.vi + ' · ' + s.vi + ': xe đèn gần thấy từ khoảng ' + d + ' m.',
        en: o.en + ' · ' + s.en + ': low beams spot you from about ' + d + ' m.'
      });
      OUTFITS.forEach(function (item) {
        outfitBtns[item.id].setAttribute('aria-pressed', String(state.outfit === item.id));
      });
      SPOTS.forEach(function (item) {
        spotBtns[item.id].setAttribute('aria-pressed', String(state.spot === item.id));
      });
      if (state.outfit === 'reflect') markDone('try-reflect');
      if (state.outfit === 'dark' && state.spot === 'dark') markDone('try-dark');
      if (state.spot === 'lamp') markDone('try-lamp');
    }

    OUTFITS.forEach(function (item) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.appendChild(KL.i18n.node({ vi: item.vi, en: item.en }));
      b.addEventListener('click', function () { state.outfit = item.id; update(); });
      outfitBtns[item.id] = b;
      outfitRow.appendChild(b);
    });

    SPOTS.forEach(function (item) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.appendChild(KL.i18n.node({ vi: item.vi, en: item.en }));
      b.addEventListener('click', function () { state.spot = item.id; update(); });
      spotBtns[item.id] = b;
      spotRow.appendChild(b);
    });

    wrap.appendChild(stage);
    wrap.appendChild(info);
    wrap.appendChild(outfitRow);
    wrap.appendChild(spotRow);
    host.appendChild(wrap);
    update();
  }

  mount.model = {
    OUTFITS: OUTFITS,
    SPOTS: SPOTS,
    MAX_DIST: MAX_DIST,
    MAX_BAR_W: MAX_BAR_W,
    visibility: visibility,
    barWidth: barWidth,
    renderScene: renderScene
  };
  KL.registerWidget('s4-be-seen/night-road', mount);
})(typeof window !== 'undefined' ? window : globalThis);

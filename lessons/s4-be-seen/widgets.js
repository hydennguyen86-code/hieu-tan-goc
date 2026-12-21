/* s4-be-seen/night-road — Con đường ban đêm: chọn đồ mặc và chỗ đứng để tài xế thấy con từ xa.
 * Original code and SVG drawings for Hiểu Tận Gốc (CT GDPT 2018 Khoa học 4, Năng lượng: Ánh sáng).
 * Visibility distances under low-beam headlights follow NTF Sweden (25 m / 60 m / 125 m).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;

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

    var out = '<svg viewBox="0 0 400 258" xmlns="http://www.w3.org/2000/svg" role="img">';
    out += '<rect width="400" height="258" rx="16" fill="#0f172a"/>';
    // road
    out += '<rect x="0" y="132" width="400" height="46" fill="#334155"/>';
    out += '<line x1="16" y1="155" x2="384" y2="155" stroke="#94a3b8" stroke-width="3" stroke-dasharray="14 12"/>';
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
      out += '<line x1="306" y1="112" x2="122" y2="126" stroke="#fde047" stroke-width="3" stroke-dasharray="6 5"/>';
    }
    // distance bar panel (proportional width)
    out += '<rect x="14" y="186" width="372" height="60" rx="12" fill="#1e293b" stroke="#475569" stroke-width="2"/>';
    out += '<rect x="26" y="220" width="' + MAX_BAR_W + '" height="14" rx="7" fill="#334155"/>';
    out += '<rect class="dist-bar" x="26" y="220" width="' + bw + '" height="14" rx="7" fill="' + barColor + '"/>';
    out += T(154, 210, 'Xe thấy từ khoảng', 'Driver sees at ~', { size: 21, weight: 700, fill: '#e2e8f0' });
    out += T(346, 224, dist + ' m', dist + ' m', { size: 22, weight: 800, fill: '#fef08a' });
    out += '</svg>';
    return out;
  }

  function setBi(el, bi) {
    while (el.firstChild) el.removeChild(el.firstChild);
    el.appendChild(KL.i18n.node(bi));
  }

  function mount(host, ctx) {
    var state = { outfit: 'dark', spot: 'dark' };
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
      var lampNote = s.id === 'lamp'
        ? { vi: ' (đèn đường giúp thấy rõ hơn, chưa có số đo riêng)', en: ' (streetlamp helps, no measured figure)' }
        : { vi: '', en: '' };
      setBi(info, {
        vi: o.vi + ' · ' + s.vi + ': xe đèn gần thấy từ khoảng ' + d + ' m' + lampNote.vi + '.',
        en: o.en + ' · ' + s.en + ': low beams spot you at ~' + d + ' m' + lampNote.en + '.'
      });
      OUTFITS.forEach(function (item) {
        outfitBtns[item.id].setAttribute('aria-pressed', String(state.outfit === item.id));
      });
      SPOTS.forEach(function (item) {
        spotBtns[item.id].setAttribute('aria-pressed', String(state.spot === item.id));
      });
      if (state.outfit === 'reflect') ctx.done('try-reflect');
      if (state.outfit === 'dark' && state.spot === 'dark') ctx.done('try-dark');
      if (state.spot === 'lamp') ctx.done('try-lamp');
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

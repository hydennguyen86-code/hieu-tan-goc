/* s4-hot-car/sun-car — Ô tô đỗ ngoài nắng: nhiệt độ tăng theo nấc 5 phút, so Đóng kín vs Hé kính và mốc 37 °C.
 * Original code and SVG drawings for Hiểu Tận Gốc (CT GDPT 2018 Khoa học 4, Năng lượng: Nhiệt).
 * Heating curve rounds McLaren, Null & Quinn (2005, Pediatrics) at ~25 °C sunny ambient to integers.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var T = KL.svg.t;
  var arrow = KL.svg.arrow;

  var TIMES = [0, 5, 10, 15, 20, 30];
  var BODY_TEMP = 37;
  var TEMPS = {
    closed:  { 0: 25, 5: 31, 10: 36, 15: 39, 20: 41, 30: 44 },
    cracked: { 0: 25, 5: 30, 10: 35, 15: 38, 20: 40, 30: 43 }
  };

  function tempAt(minutes, mode) {
    var table = TEMPS[mode === 'cracked' ? 'cracked' : 'closed'];
    return table[minutes] != null ? table[minutes] : 25;
  }

  function heatFlow(temp) {
    return temp > BODY_TEMP ? 'in' : 'out';
  }

  function thermHeight(temp) {
    // Scale 15 °C .. 50 °C -> 0 .. 140 px (4 px per °C)
    return Math.max(8, Math.round((temp - 15) * 4));
  }

  function renderScene(minutes, mode) {
    var t = tempAt(minutes, mode);
    var flow = heatFlow(t);
    var h = thermHeight(t);
    var yTop = 186 - h;
    var y37 = 186 - thermHeight(BODY_TEMP);
    var isHot = flow === 'in';
    var cabinFill = isHot ? '#fecaca' : '#e0f2fe';
    var accent = isHot ? '#dc2626' : '#0369a1';

    var s = '<svg viewBox="0 0 400 264" xmlns="http://www.w3.org/2000/svg" role="img">';
    s += '<rect width="400" height="264" rx="16" fill="#fffbeb"/>';
    // Sun
    s += '<circle cx="48" cy="40" r="18" fill="#facc15" stroke="#ea580c" stroke-width="3"/>';
    s += '<line x1="72" y1="54" x2="108" y2="78" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5 4"/>';
    s += '<line x1="60" y1="64" x2="90" y2="96" stroke="#f59e0b" stroke-width="3" stroke-dasharray="5 4"/>';
    // Parked car
    s += '<rect x="26" y="128" width="212" height="58" rx="12" fill="#475569"/>';
    s += '<path d="M52,128 L76,84 L188,84 L214,128 Z" fill="' + cabinFill + '" stroke="#334155" stroke-width="4"/>';
    if (mode === 'cracked') {
      // small gap at top of window
      s += '<rect class="window-gap" x="136" y="88" width="44" height="8" rx="2" fill="#ffffff" stroke="#0369a1" stroke-width="2"/>';
    }
    s += '<circle cx="72" cy="186" r="15" fill="#1e293b" stroke="#cbd5e1" stroke-width="4"/>';
    s += '<circle cx="192" cy="186" r="15" fill="#1e293b" stroke="#cbd5e1" stroke-width="4"/>';
    // Body icon inside car
    s += '<circle cx="132" cy="112" r="11" fill="#fde68a" stroke="#92400e" stroke-width="2"/>';
    s += '<rect x="120" y="124" width="24" height="22" rx="6" fill="#60a5fa"/>';
    // Heat flow arrow inside/around car
    if (isHot) {
      s += arrow(74, 114, 114, 114, '#dc2626');
      s += arrow(190, 114, 150, 114, '#dc2626');
    } else {
      s += arrow(114, 114, 74, 114, '#0369a1');
      s += arrow(150, 114, 190, 114, '#0369a1');
    }
    // Thermometer on right
    s += '<rect x="282" y="34" width="24" height="156" rx="12" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>';
    s += '<rect class="therm-bar" x="286" y="' + yTop + '" width="16" height="' + h + '" rx="6" fill="' + accent + '"/>';
    s += '<circle cx="294" cy="194" r="16" fill="' + accent + '" stroke="#475569" stroke-width="3"/>';
    // 37 C reference line
    s += '<line x1="264" y1="' + y37 + '" x2="322" y2="' + y37 + '" stroke="#dc2626" stroke-width="3" stroke-dasharray="5 3"/>';
    s += T(354, y37 + 6, '37 °C', '37 °C', { size: 21, weight: 800, fill: '#dc2626' });
    s += T(352, 52, t + ' °C', t + ' °C', { size: 22, weight: 800, fill: accent });
    // Status banner at bottom
    s += '<rect x="14" y="214" width="372" height="40" rx="10" fill="' + (isHot ? '#fee2e2' : '#e0f2fe') + '" stroke="' + accent + '" stroke-width="2"/>';
    if (isHot) {
      s += T(200, 240, 'Nhiệt truyền VÀO người!', 'Heat flows INTO body!', { size: 21, weight: 800, fill: '#dc2626' });
    } else {
      s += T(200, 240, 'Nhiệt truyền RA ngoài', 'Heat flows OUT of body', { size: 21, weight: 700, fill: '#0369a1' });
    }
    s += '</svg>';
    return s;
  }

  function setBi(el, bi) {
    while (el.firstChild) el.removeChild(el.firstChild);
    el.appendChild(KL.i18n.node(bi));
  }

  function mount(host, ctx) {
    var state = { minutes: 0, mode: 'closed' };
    var wrap = document.createElement('div');
    wrap.className = 'w-hot-car';

    var stage = document.createElement('div');
    var info = document.createElement('p');
    info.style.cssText = 'margin:8px 0;font-weight:700;text-align:center;';

    var timeRow = document.createElement('div');
    timeRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0;';
    var modeRow = document.createElement('div');
    modeRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:6px 0;';

    var timeBtns = {}, modeBtns = {};

    function update() {
      stage.innerHTML = renderScene(state.minutes, state.mode);
      var t = tempAt(state.minutes, state.mode);
      var mLabel = state.mode === 'cracked'
        ? { vi: 'Hé kính', en: 'Windows cracked' }
        : { vi: 'Đóng kín', en: 'Windows closed' };
      setBi(info, {
        vi: 'Sau ' + state.minutes + ' phút (' + mLabel.vi + '): khoảng ' + t + ' °C (ngoài trời 25 °C).',
        en: 'After ' + state.minutes + ' min (' + mLabel.en + '): ~' + t + ' °C (outside 25 °C).'
      });
      TIMES.forEach(function (m) {
        timeBtns[m].setAttribute('aria-pressed', String(state.minutes === m));
      });
      ['closed', 'cracked'].forEach(function (md) {
        modeBtns[md].setAttribute('aria-pressed', String(state.mode === md));
      });
      if (state.minutes >= 20) ctx.done('reach-20');
      if (state.mode === 'cracked' && state.minutes >= 20) ctx.done('try-cracked');
      if (state.minutes >= 30) ctx.done('reach-30');
    }

    TIMES.forEach(function (m) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.appendChild(KL.i18n.node({ vi: m + ' phút', en: m + ' min' }));
      b.addEventListener('click', function () { state.minutes = m; update(); });
      timeBtns[m] = b;
      timeRow.appendChild(b);
    });

    [
      { id: 'closed', vi: 'Đóng kín kính', en: 'Windows closed' },
      { id: 'cracked', vi: 'Hé kính một chút', en: 'Windows cracked' }
    ].forEach(function (md) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn';
      b.appendChild(KL.i18n.node({ vi: md.vi, en: md.en }));
      b.addEventListener('click', function () { state.mode = md.id; update(); });
      modeBtns[md.id] = b;
      modeRow.appendChild(b);
    });

    wrap.appendChild(stage);
    wrap.appendChild(info);
    wrap.appendChild(timeRow);
    wrap.appendChild(modeRow);
    host.appendChild(wrap);
    update();
  }

  mount.model = {
    TIMES: TIMES,
    BODY_TEMP: BODY_TEMP,
    TEMPS: TEMPS,
    tempAt: tempAt,
    heatFlow: heatFlow,
    thermHeight: thermHeight,
    renderScene: renderScene
  };
  KL.registerWidget('s4-hot-car/sun-car', mount);
})(typeof window !== 'undefined' ? window : globalThis);

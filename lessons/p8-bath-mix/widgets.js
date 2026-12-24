/* p8-bath-mix/widgets.js — Side-view baby bathtub with ladle-pour (0.5 L or 0.1 L) and vertical thermometer scale.
 * Distinct layout from c9-fish-sauce-grade (Rule 61): trapezoid side-view tub, vertical scale thermometer, ladle step buttons.
 * Task 1 (predict-side): predict which side equilibrium leans when mixing 1 L hot + 10 L cold; nothing is shown before.
 * Task 2 (toggle-loss): with hot water in the tub, turn on the heat taken by the tub and compare the two values.
 * Pure model using exact lesson constants (Rules 21, 44, 61, 73, 74, 76).
 */
(function (root) {
  'use strict';
  var KL = root.KL, S = KL.svg;
  var INK = '#334155', RED = '#b91c1c', BLUE = '#1d4ed8', GREEN = '#15803d', GREY = '#475569';

  var T_COLD = 25;
  var T_HOT = 100;
  var V_COLD_DEFAULT = 10;
  var V_HOT_MAX = 2.2;
  var LADLE_STEP = 0.5;
  var SMALL_STEP = 0.1;
  var TUB_LOSS_EQ_L = 1.0;   // assumed: the tub takes as much heat as 1 L of 25 °C water

  function mixTemp(vCold, tCold, vHot, tHot, withLoss) {
    var effCold = vCold + (withLoss ? TUB_LOSS_EQ_L : 0);
    var total = effCold + vHot;
    if (total <= 0) return tCold;
    return (effCold * tCold + vHot * tHot) / total;
  }

  function requiredHot(vCold, tCold, tHot, tTarget) {
    return (vCold * (tTarget - tCold)) / (tHot - tTarget);
  }

  function round1(x) { return Math.round(x * 10) / 10; }
  /** One value in both languages: whole numbers plain, one exact decimal plain, anything rounded with "≈". */
  function degrees(x) {
    var r = round1(x), exact = Math.abs(r - x) < 1e-9, s = Number.isInteger(r) && exact ? String(r) : r.toFixed(1);
    s = (exact ? '' : '≈ ') + s + ' °C';
    return { vi: s.replace('.', ','), en: s };
  }
  function litres(v) { var s = String(round1(v)) + ' L'; return { vi: s.replace('.', ','), en: s }; }
  /** Zone of the rounded temperature: the lesson's target is 37 to 38 °C. */
  function zone(temp) { var r = round1(temp); return r < 37 ? 'cool' : r <= 38 ? 'right' : 'hot'; }

  function temps(s) {
    return { ideal: mixTemp(s.vCold, T_COLD, s.vHot, T_HOT, false), real: mixTemp(s.vCold, T_COLD, s.vHot, T_HOT, true) };
  }
  function shown(s) { return s.withLoss ? temps(s).real : temps(s).ideal; }
  function pour(vHot, delta) { return round1(Math.max(0, Math.min(V_HOT_MAX, vHot + delta))); }

  function tasksDone(s) {
    var out = {};
    if (s.predicted) out['predict-side'] = true;
    if (s.predicted && s.withLoss && s.vHot > 0) out['toggle-loss'] = true;
    return out;
  }

  /* ---------- drawing ---------- */
  var ZONES = {
    cool: { vi: 'Còn mát', en: 'Too cool', fill: BLUE, water: '#bfdbfe' },
    right: { vi: 'Ấm vừa', en: 'Just right', fill: GREEN, water: '#bbf7d0' },
    hot: { vi: 'Hơi nóng', en: 'A bit hot', fill: RED, water: '#fecaca' }
  };
  function label(x, y, vi, en, fill, anchor, size) { return S.t(x, y, vi, en, { size: size || 23, weight: 800, fill: fill, anchor: anchor }); }
  function scaleY(t) { return 210 - (t - 20) * 2; }   // 20 °C at y = 210, 2 px for each degree

  function picture(s) {
    var t = shown(s), z = s.predicted ? ZONES[zone(t)] : null, total = litres(s.vCold + s.vHot), d = degrees(t);
    /* tub: rim y = 116, bottom y = 226; 8 px of water for each litre */
    var top = 226 - 8 * (s.vCold + s.vHot), k = (226 - top) / 110 * 28;
    var out = '<path class="water" d="M' + (48 - k).toFixed(1) + ',' + top.toFixed(1) + ' H' + (212 + k).toFixed(1) + ' L212,226 H48 Z" fill="' + (z ? z.water : '#e2e8f0') + '"/>' +
      '<path class="tub" d="M20,116 L48,226 H212 L240,116" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M62,228 L56,240 M198,228 L204,240" fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"/>' +
      '<path class="ladle" d="M150,78 H186 V88 Q186,100 168,100 Q150,100 150,88 Z" fill="#fee2e2" stroke="' + RED + '" stroke-width="3"/>' +
      '<path d="M186,82 L228,68" fill="none" stroke="' + RED + '" stroke-width="4" stroke-linecap="round"/>';
    if (s.vHot > 0) out += '<line class="stream" x1="158" y1="104" x2="158" y2="' + top.toFixed(1) + '" stroke="#ef4444" stroke-width="3" stroke-dasharray="5 4"/>';
    out += label(130, 30, 'Trong chậu: ' + total.vi, 'In the tub: ' + total.en, '#1e3a8a') +
      (z ? label(130, 268, z.vi, z.en, z.fill) : label(130, 268, 'Đoán trước đã', 'Predict first', GREY));
    /* thermometer: empty until the prediction is right */
    out += '<rect class="glass" x="270" y="36" width="20" height="184" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="2.5"/>' +
      (z ? '<rect class="mercury" x="275" y="' + scaleY(t).toFixed(1) + '" width="10" height="' + (222 - scaleY(t)).toFixed(1) + '" fill="' + z.fill + '"/>' : '') +
      '<circle class="bulb" cx="280" cy="226" r="14" fill="' + (z ? z.fill : '#cbd5e1') + '" stroke="' + INK + '" stroke-width="2.5"/>';
    [100, 60, 37, 25].forEach(function (v) {
      var y = scaleY(v), c = v === 37 ? GREEN : GREY;
      out += '<line class="tick" x1="292" y1="' + y + '" x2="302" y2="' + y + '" stroke="' + c + '" stroke-width="3"/>' + label(308, y + 7, v + ' °C', v + ' °C', c, 'start', 21);
    });
    out += z ? label(310, 268, d.vi, d.en, '#0f172a') : label(310, 268, '? °C', '? °C', GREY);
    return S.card(out, 302).replace('<svg ', '<svg class="kl-svg" ');
  }
  function altText(s) {
    var v = litres(s.vCold + s.vHot), d = degrees(shown(s));
    return s.predicted
      ? { vi: 'Chậu có ' + v.vi + ' nước, nhiệt kế bên cạnh chỉ ' + d.vi + '.', en: 'A tub with ' + v.en + ' of water; the thermometer beside it shows ' + d.en + '.' }
      : { vi: 'Chậu có ' + v.vi + ' nước, nhiệt kế bên cạnh còn trống.', en: 'A tub with ' + v.en + ' of water; the thermometer beside it is still empty.' };
  }

  /* ---------- words ---------- */
  function amounts(s) {
    var c = litres(s.vCold), v = litres(s.vHot);
    return { vi: 'Nước 25 °C: ' + c.vi + ' · Nước 100 °C: ' + v.vi, en: '25 °C water: ' + c.en + ' · 100 °C water: ' + v.en };
  }
  function message(s) {
    if (!s.predicted) {
      return s.chosenSide
        ? { vi: 'Chưa đúng. So lại hai lượng nước: 10 L nước lạnh và 1 L nước nóng. Bên nào nhiều hơn? Đoán lại nhé.', en: 'Not yet. Compare the amounts again: 10 L of cold water and 1 L of hot. Which is more? Predict again.' }
        : { vi: 'Nhiệt kế còn trống. Con đoán trước, rồi mới xem kết quả.', en: 'The thermometer is empty. Predict first, then see the result.' };
    }
    if (!s.vHot) return { vi: 'Chưa có nước nóng: nước trong chậu là 25 °C.', en: 'No hot water yet: the tub water is at 25 °C.' };
    var t = temps(s), i = degrees(t.ideal), r = degrees(t.real);
    if (s.withLoss) return { vi: 'Khi chậu lấy bớt nhiệt: ' + r.vi + '. Khi bỏ qua hao phí: ' + i.vi + '.', en: 'With heat taken by the tub: ' + r.en + '. Ignoring losses: ' + i.en + '.' };
    return {
      vi: (s.fresh ? 'Đúng rồi! ' : '') + 'Bỏ qua hao phí, nước đã khuấy đều: ' + i.vi + '.',
      en: (s.fresh ? 'Right! ' : '') + 'Ignoring losses, after stirring: ' + i.en + '.'
    };
  }

  function bathMixerWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, reported = {};
    var state = { vCold: V_COLD_DEFAULT, vHot: 1, withLoss: false, predicted: false, chosenSide: null, fresh: false };

    var scene = h('div', { role: 'img', 'data-role': 'scene' });
    var amount = h('p.wk-value', { 'data-role': 'amounts' });
    var msg = h('p.wk-msg', { 'aria-live': 'polite', 'data-role': 'message' });

    function act(change) {
      state.fresh = false;
      change();
      draw();
      Object.keys(tasksDone(state)).forEach(function (id) {
        if (!reported[id]) { reported[id] = true; if (ctx && ctx.done) ctx.done(id); }
      });
    }
    function btn(attrs, text, onclick) {
      return h('button.wk-btn', Object.assign({ type: 'button', onclick: onclick }, attrs), [bi(text)]);
    }
    function seg(name, btns) { return h('div.wk-seg', { role: 'group', 'aria-label': KL.i18n.plain(name) }, btns); }

    var sides = [
      { id: 'cold', vi: 'Gần 25 °C', en: 'Closer to 25 °C' },
      { id: 'mid', vi: 'Chính giữa', en: 'Halfway' },
      { id: 'hot', vi: 'Gần 100 °C', en: 'Closer to 100 °C' }
    ];
    var predBtns = sides.map(function (o) {
      return btn({ 'data-pred-side': o.id, 'aria-pressed': 'false' }, { vi: o.vi, en: o.en }, function () {
        if (state.predicted) return;   // the right prediction stays
        act(function () { state.chosenSide = o.id; state.predicted = state.fresh = model.check('predict-side', o.id); });
      });
    });
    function step(delta) { return function () { act(function () { state.vHot = pour(state.vHot, delta); }); }; }
    var pourBtns = [
      btn({ 'data-ladle': 'add' }, { vi: 'Rót thêm 0,5 L', en: 'Pour 0.5 L more' }, step(LADLE_STEP)),
      btn({ 'data-ladle': 'add-small' }, { vi: 'Rót thêm 0,1 L', en: 'Pour 0.1 L more' }, step(SMALL_STEP)),
      btn({ 'data-ladle': 'sub' }, { vi: 'Bớt 0,5 L', en: 'Take back 0.5 L' }, step(-LADLE_STEP)),
      btn({ 'data-ladle': 'reset' }, { vi: 'Về 0 L', en: 'Back to 0 L' }, function () { act(function () { state.vHot = 0; }); })
    ];
    var lossBtn = btn({ 'data-toggle-loss': '1', 'aria-pressed': 'false' }, { vi: 'Tính cả nhiệt chậu lấy đi', en: 'Include heat taken by the tub' },
      function () { act(function () { state.withLoss = !state.withLoss; }); });

    function lock(b, on) { if (on) { b.setAttribute('disabled', ''); b.style.opacity = '.5'; } else { b.removeAttribute('disabled'); b.style.opacity = ''; } }
    function draw() {
      scene.innerHTML = picture(state);
      scene.setAttribute('aria-label', KL.i18n.plain(altText(state)));
      predBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', sides[i].id === state.chosenSide ? 'true' : 'false');
        lock(b, state.predicted && sides[i].id !== state.chosenSide);
      });
      pourBtns.concat(lossBtn).forEach(function (b) { lock(b, !state.predicted); });
      lossBtn.setAttribute('aria-pressed', state.withLoss ? 'true' : 'false');
      KL.ui.clear(amount); amount.appendChild(bi(amounts(state)));
      KL.ui.clear(msg); msg.appendChild(bi(message(state)));
    }

    host.appendChild(h('p.wk-label', null, [bi({
      vi: '1) Trộn 10 L nước 25 °C với 1 L nước 100 °C. Nhiệt độ chung gần bên nào?',
      en: '1) Mix 10 L of 25 °C water with 1 L of 100 °C water. Which side is the final temperature nearer?'
    })]));
    host.appendChild(seg({ vi: 'Dự đoán', en: 'Prediction' }, predBtns));
    host.appendChild(scene);
    host.appendChild(amount);
    host.appendChild(msg);
    host.appendChild(h('p.wk-label', null, [bi({ vi: '2) Đoán đúng rồi thì đổi lượng nước nóng và bật hao phí.', en: '2) After a right prediction, change the hot water and switch on the loss.' })]));
    host.appendChild(h('div.wk-controls', null, [seg({ vi: 'Hao phí nhiệt', en: 'Heat loss' }, [lossBtn])].concat(pourBtns)));
    host.appendChild(h('p.wk-label', { 'data-role': 'hint' }, [bi({
      vi: 'Đây là mô phỏng: ngoài đời chỉ người lớn rót nước nóng và đo bằng nhiệt kế trước khi cho bé vào. Giả sử chậu lấy nhiệt như 1 L nước 25 °C.',
      en: 'This is a simulation: in real life only an adult pours hot water and checks with a thermometer before the baby gets in. Assume the tub takes as much heat as 1 L of 25 °C water.'
    })]));
    draw();
  }

  var model = {
    T_COLD: T_COLD, T_HOT: T_HOT, V_COLD_DEFAULT: V_COLD_DEFAULT, V_HOT_MAX: V_HOT_MAX, LADLE_STEP: LADLE_STEP, SMALL_STEP: SMALL_STEP, TUB_LOSS_EQ_L: TUB_LOSS_EQ_L,
    mixTemp: mixTemp, requiredHot: requiredHot, degrees: degrees, zone: zone, pour: pour, picture: picture, message: message, tasksDone: tasksDone, scaleY: scaleY,
    check: function (task, val) {
      if (task === 'predict-side') return val === 'cold';
      if (task === 'toggle-loss') return Boolean(tasksDone(val)['toggle-loss']);
      return false;
    }
  };

  bathMixerWidget.model = model;
  KL.registerWidget('p8-bath-mix/bath-mixer', bathMixerWidget);
})(typeof window !== 'undefined' ? window : globalThis);

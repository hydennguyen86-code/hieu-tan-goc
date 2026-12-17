(function (root) {
  'use strict';
  var KL = root.KL;
  var ui = KL.ui;

  var PAPER = '#f8fafc';
  var INK = '#1e293b';
  var MUTED = '#64748b';
  var BLUE = '#2563eb';
  var GREEN = '#16a34a';
  var RED = '#dc2626';
  var ORANGE = '#ea580c';

  function round2(n) {
    return Math.round(n * 100) / 100;
  }

  function twoNumbers(S, P) {
    var disc = S * S - 4 * P;
    if (disc < -1e-9) {
      return { exists: false, disc: round2(disc), roots: [] };
    }
    var safeDisc = disc < 0 ? 0 : disc;
    var rootDisc = Math.sqrt(safeDisc);
    var u1 = round2((S - rootDisc) / 2);
    var u2 = round2((S + rootDisc) / 2);
    return {
      exists: true,
      disc: round2(safeDisc),
      roots: [u1, u2]
    };
  }

  var model = {
    twoNumbers: twoNumbers
  };

  function fmt(n) {
    return String(round2(n)).replace('.', ',');
  }

  function buildSvg(S, P, res) {
    var statusColor = res.exists ? GREEN : RED;
    var statusVi = res.exists
      ? 'Có nghiệm: u₁ = ' + fmt(res.roots[0]) + '; u₂ = ' + fmt(res.roots[1])
      : 'Vô nghiệm vì S² − 4P < 0';
    var statusEn = res.exists
      ? 'Exists: u₁ = ' + res.roots[0] + ', u₂ = ' + res.roots[1]
      : 'No real numbers since S² − 4P < 0';

    var eqStr = 'u² ' + (S >= 0 ? '− ' + fmt(S) : '+ ' + fmt(-S)) + 'u ' + (P >= 0 ? '+ ' + fmt(P) : '− ' + fmt(-P)) + ' = 0';

    return '<svg viewBox="0 0 360 190" width="100%" role="img" aria-label="Tìm hai số khi biết tổng S và tích P">' +
      '<rect width="360" height="190" rx="10" fill="' + PAPER + '"/>' +
      '<rect x="16" y="16" width="156" height="52" rx="8" fill="#eff6ff" stroke="' + BLUE + '" stroke-width="1.5"/>' +
      '<rect x="188" y="16" width="156" height="52" rx="8" fill="#fff7ed" stroke="' + ORANGE + '" stroke-width="1.5"/>' +
      '<g class="bi-svg">' +
      '<text class="vi" x="94" y="48" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">Tổng S = ' + fmt(S) + '</text>' +
      '<text class="en en-swap" x="94" y="48" text-anchor="middle" font-size="16" font-weight="700" fill="' + BLUE + '">Sum S = ' + S + '</text>' +
      '<text class="vi" x="266" y="48" text-anchor="middle" font-size="16" font-weight="700" fill="' + ORANGE + '">Tích P = ' + fmt(P) + '</text>' +
      '<text class="en en-swap" x="266" y="48" text-anchor="middle" font-size="16" font-weight="700" fill="' + ORANGE + '">Product P = ' + P + '</text>' +
      '</g>' +
      '<text x="180" y="98" text-anchor="middle" font-size="16" font-weight="700" fill="' + INK + '">' + eqStr + '</text>' +
      '<text x="180" y="124" text-anchor="middle" font-size="15" font-weight="700" fill="' + statusColor + '">Δ = S² − 4P = ' + fmt(res.disc) + '</text>' +
      '<rect x="16" y="138" width="328" height="38" rx="8" fill="' + (res.exists ? '#f0fdf4' : '#fef2f2') + '" stroke="' + statusColor + '" stroke-width="1.5"/>' +
      '<g class="bi-svg">' +
      '<text class="vi" x="180" y="163" text-anchor="middle" font-size="15" font-weight="700" fill="' + statusColor + '">' + statusVi + '</text>' +
      '<text class="en en-swap" x="180" y="163" text-anchor="middle" font-size="15" font-weight="700" fill="' + statusColor + '">' + statusEn + '</text>' +
      '</g></svg>';
  }

  function mount(el, ctx) {
    ui.addStyle('m9-vt-style', [
      '.m9vt-wrap{display:flex;flex-direction:column;gap:10px}',
      '.m9vt-ctrl{display:flex;flex-direction:column;gap:8px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:10px 12px}',
      '.m9vt-row{display:flex;align-items:center;gap:10px;font-size:15px;font-weight:600;color:#1e293b}',
      '.m9vt-row input[type=range]{flex:1;accent-color:#2563eb}',
      '.m9vt-presets{display:flex;flex-wrap:wrap;gap:6px}',
      '.m9vt-btn{border:1px solid #cbd5e1;background:#fff;color:#1e293b;border-radius:8px;padding:5px 10px;font-size:14px;font-weight:600;cursor:pointer}'
    ].join(''));

    var state = { S: 7, P: 12 };
    var wrap = ui.h('div.m9vt-wrap');
    var ctrl = ui.h('div.m9vt-ctrl');
    var sRow = ui.h('div.m9vt-row');
    var pRow = ui.h('div.m9vt-row');
    var sLabel = ui.h('span', { style: 'min-width:96px' });
    var pLabel = ui.h('span', { style: 'min-width:96px' });
    var sInput = ui.h('input', { type: 'range', min: -10, max: 10, step: 1, value: 7 });
    var pInput = ui.h('input', { type: 'range', min: -12, max: 25, step: 1, value: 12 });
    var presets = ui.h('div.m9vt-presets');
    var svgHost = ui.h('div');

    function update(S, P) {
      state.S = S;
      state.P = P;
      sInput.value = S;
      pInput.value = P;
      var res = twoNumbers(S, P);
      if (ctx && ctx.done) {
        if (!res.exists) ctx.done('find-no-solution');
        if (res.exists && res.disc === 0) ctx.done('find-double');
        if (res.exists && res.disc > 0 && (S !== 7 || P !== 12)) ctx.done('find-pair');
      }
      render(res);
    }

    sInput.oninput = function () { update(Number(sInput.value), state.P); };
    pInput.oninput = function () { update(state.S, Number(pInput.value)); };

    var presetList = [
      { label: 'S = 7, P = 12', S: 7, P: 12 },
      { label: 'S = 6, P = 9 (Δ = 0)', S: 6, P: 9 },
      { label: 'S = 4, P = 10 (Δ < 0)', S: 4, P: 10 },
      { label: 'S = −5, P = 6', S: -5, P: 6 }
    ];
    presetList.forEach(function (pr) {
      presets.appendChild(ui.h('button.m9vt-btn', {
        type: 'button',
        onclick: function () { update(pr.S, pr.P); }
      }, pr.label));
    });

    function render(res) {
      ui.clear(sLabel);
      sLabel.appendChild(ui.bi({ vi: 'Tổng S = ' + fmt(state.S), en: 'Sum S = ' + state.S }, 'span'));
      ui.clear(pLabel);
      pLabel.appendChild(ui.bi({ vi: 'Tích P = ' + fmt(state.P), en: 'Prod P = ' + state.P }, 'span'));
      svgHost.innerHTML = buildSvg(state.S, state.P, res);
    }

    sRow.appendChild(sLabel);
    sRow.appendChild(sInput);
    pRow.appendChild(pLabel);
    pRow.appendChild(pInput);
    ctrl.appendChild(sRow);
    ctrl.appendChild(pRow);
    ctrl.appendChild(presets);
    wrap.appendChild(ctrl);
    wrap.appendChild(svgHost);
    el.appendChild(wrap);
    render(twoNumbers(state.S, state.P));
  }

  mount.model = model;
  KL.registerWidget('m9-vieta/two-numbers', mount);
})(typeof window !== 'undefined' ? window : globalThis);

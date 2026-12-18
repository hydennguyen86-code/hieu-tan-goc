/* =========================================================================
   m9-sample-space/widgets.js
   Widget: m9-sample-space/two-dice (Bảng không gian mẫu hai xúc xắc 6×6)
   ========================================================================= */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL) return;

  function gcd(a, b) {
    a = Math.abs(Math.round(a));
    b = Math.abs(Math.round(b));
    while (b !== 0) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a || 1;
  }

  function prob(favourable, total) {
    if (!Number.isFinite(favourable) || !Number.isFinite(total) || total <= 0 || favourable < 0 || favourable > total) {
      return { valid: false, num: 0, den: 0, simNum: 0, simDen: 1, value: 0, percent: 0 };
    }
    var g = gcd(favourable, total);
    var simNum = favourable / g;
    var simDen = total / g;
    var val = favourable / total;
    return {
      valid: true,
      num: favourable,
      den: total,
      simNum: simNum,
      simDen: simDen,
      value: Math.round(val * 10000) / 10000,
      percent: Math.round(val * 1000) / 10
    };
  }

  var EVENTS = [
    {
      id: 'sum7',
      label: { vi: 'Tổng hai mặt bằng 7', en: 'Sum of two faces is 7' },
      test: function (a, b) { return a + b === 7; }
    },
    {
      id: 'sum5',
      label: { vi: 'Tổng hai mặt bằng 5', en: 'Sum of two faces is 5' },
      test: function (a, b) { return a + b === 5; }
    },
    {
      id: 'sumGe10',
      label: { vi: 'Tổng hai mặt từ 10 trở lên', en: 'Sum is at least 10' },
      test: function (a, b) { return a + b >= 10; }
    },
    {
      id: 'doubles',
      label: { vi: 'Hai mặt cùng số chấm', en: 'Both dice show the same face' },
      test: function (a, b) { return a === b; }
    },
    {
      id: 'bothEven',
      label: { vi: 'Cả hai mặt đều chẵn', en: 'Both faces are even' },
      test: function (a, b) { return a % 2 === 0 && b % 2 === 0; }
    },
    {
      id: 'prod6',
      label: { vi: 'Tích hai mặt bằng 6', en: 'Product of two faces is 6' },
      test: function (a, b) { return a * b === 6; }
    }
  ];

  function evaluateTwoDice(eventId) {
    var ev = EVENTS[0];
    for (var i = 0; i < EVENTS.length; i++) {
      if (EVENTS[i].id === eventId) { ev = EVENTS[i]; break; }
    }
    var cells = [];
    var fav = 0;
    for (var r = 1; r <= 6; r++) {
      for (var c = 1; c <= 6; c++) {
        var hit = ev.test(r, c);
        if (hit) fav++;
        cells.push({ r: r, c: c, hit: hit });
      }
    }
    return {
      event: ev,
      cells: cells,
      favourable: fav,
      total: 36,
      prob: prob(fav, 36)
    };
  }

  function renderGridSvg(evalRes) {
    var W = 360, H = 280;
    var left = 56, top = 46, cellW = 46, cellH = 34;
    var parts = [];
    parts.push('<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" aria-label="Bảng 6x6 không gian mẫu hai xúc xắc">');
    parts.push('<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="10" fill="#f8fafc" stroke="#e2e8f0"/>');
    parts.push('<g class="bi-svg"><text class="vi" x="194" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">Xúc xắc 2</text><text class="en en-swap" x="194" y="22" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b">Die 2</text></g>');
    parts.push('<text x="20" y="155" text-anchor="middle" font-size="15" font-weight="700" fill="#1e293b" transform="rotate(-90 20 155)">XX 1</text>');
    for (var i = 1; i <= 6; i++) {
      var hx = left + (i - 1) * cellW + cellW / 2;
      var hy = top + (i - 1) * cellH + cellH / 2 + 5;
      parts.push('<text x="' + hx + '" y="' + (top - 8) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#2563eb">' + i + '</text>');
      parts.push('<text x="' + (left - 14) + '" y="' + hy + '" text-anchor="middle" font-size="15" font-weight="700" fill="#2563eb">' + i + '</text>');
    }
    for (var k = 0; k < evalRes.cells.length; k++) {
      var cell = evalRes.cells[k];
      var x = left + (cell.c - 1) * cellW;
      var y = top + (cell.r - 1) * cellH;
      var fill = cell.hit ? '#dbeafe' : '#ffffff';
      var stroke = cell.hit ? '#2563eb' : '#cbd5e1';
      var txtFill = cell.hit ? '#1d4ed8' : '#64748b';
      var fw = cell.hit ? '700' : '400';
      parts.push('<rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="' + (cellW - 2) + '" height="' + (cellH - 2) + '" rx="4" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (cell.hit ? 1.8 : 1) + '"/>');
      parts.push('<text x="' + (x + cellW / 2) + '" y="' + (y + cellH / 2 + 5) + '" text-anchor="middle" font-size="15" font-weight="' + fw + '" fill="' + txtFill + '">' + cell.r + ',' + cell.c + '</text>');
    }
    parts.push('</svg>');
    return parts.join('');
  }

  function mount(container, ctx) {
    var ui = KL.ui;
    var activeId = EVENTS[0].id;

    var wrap = ui.h('div', { class: 'kl-widget kl-widget--two-dice' });
    var btnRow = ui.h('div', { class: 'kl-widget-controls', style: 'display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;' });
    var buttons = [];

    var svgHost = ui.h('div', { class: 'kl-widget-svg', style: 'max-width:380px;margin:0 auto 10px;' });
    var readout = ui.h('div', { class: 'kl-widget-readout', style: 'padding:10px 12px;border-radius:8px;background:#f1f5f9;font-size:14px;line-height:1.5;' });

    function update() {
      var res = evaluateTwoDice(activeId);
      svgHost.innerHTML = renderGridSvg(res);
      readout.innerHTML = '';
      var p = res.prob;
      var line1 = ui.h('div', {}, [
        ui.bi({ vi: 'Biến cố: ', en: 'Event: ' }, 'span'),
        ui.h('strong', {}, [ui.bi(res.event.label, 'span')])
      ]);
      var line2 = ui.h('div', {}, [
        ui.bi({
          vi: 'Kết quả thuận lợi: n(A) = ' + res.favourable + ' / n(Ω) = 36  ⇒  P(A) = ' + p.num + '/' + p.den + ' = ' + p.simNum + '/' + p.simDen + ' (≈ ' + p.percent + '%)',
          en: 'Favourable outcomes: n(A) = ' + res.favourable + ' / n(Ω) = 36  ⇒  P(A) = ' + p.num + '/' + p.den + ' = ' + p.simNum + '/' + p.simDen + ' (≈ ' + p.percent + '%)'
        }, 'span')
      ]);
      readout.appendChild(line1);
      readout.appendChild(line2);
      for (var i = 0; i < buttons.length; i++) {
        var isAct = buttons[i].id === activeId;
        buttons[i].el.style.background = isAct ? '#2563eb' : '#ffffff';
        buttons[i].el.style.color = isAct ? '#ffffff' : '#1e293b';
        buttons[i].el.style.borderColor = isAct ? '#2563eb' : '#cbd5e1';
      }
    }

    for (var i = 0; i < EVENTS.length; i++) {
      (function (ev) {
        var b = ui.h('button', {
          type: 'button',
          class: 'kl-btn kl-btn--sm',
          style: 'padding:6px 10px;border-radius:6px;border:1px solid #cbd5e1;cursor:pointer;font-size:13px;'
        }, [ui.bi(ev.label, 'span')]);
        b.addEventListener('click', function () {
          activeId = ev.id;
          update();
          if (ctx && ctx.done) ctx.done(ev.id === 'sum7' ? 'pick-sum7' : 'pick-other');
        });
        buttons.push({ id: ev.id, el: b });
        btnRow.appendChild(b);
      })(EVENTS[i]);
    }

    wrap.appendChild(btnRow);
    wrap.appendChild(svgHost);
    wrap.appendChild(readout);
    container.appendChild(wrap);
    update();
    return { destroy: function () { ui.clear(container); } };
  }

  mount.model = {
    prob: prob,
    gcd: gcd,
    evaluateTwoDice: evaluateTwoDice,
    EVENTS: EVENTS
  };
  KL.registerWidget('m9-sample-space/two-dice', mount);
})(typeof window !== 'undefined' ? window : globalThis);

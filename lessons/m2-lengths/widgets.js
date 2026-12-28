/* [Gemini] m2-lengths widgets (grade 2, Toán 2 · Độ dài).
 * "m2-lengths/ruler": two tabs.
 *   1. Đo thước (Ruler): shift a 7 cm green crayon left/right along a 0..12 cm ruler until its left end aligns with 0,
 *      then tap "Đọc số đo" (Read length) -> completes 'align-zero'.
 *   2. Ghép 1 m (Build 1 m): pick a guess (5, 10, or 100) for how many 1 dm strips make 1 m (no pre-selected answer),
 *      then tap "Xem kết quả" (Check) to see 10 equal 1 dm strips forming 1 m -> completes 'build-meter'.
 * Buttons are built once and never destroyed on redraw, preserving keyboard focus.
 * Every button tap calls KL.speak.say with the new message in an aria-live region.
 * Pure model exposed at KL.widgets['m2-lengths/ruler'].model.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var UNIT_CM = { cm: 1, dm: 10, m: 100, km: 100000 };

  var model = {
    W: 400,
    H: 222,
    RULER_MAX: 12,
    CRAYON_LEN: 7,
    INIT_START: 3,
    STRIP_COUNT: 10,
    GUESSES: [5, 10, 100],
    toCm: function (value, unit) {
      var k = UNIT_CM[unit];
      if (!k) throw new Error('Unknown unit: ' + unit);
      return value * k;
    },
    measure: function (start, end) {
      return Math.max(0, end - start);
    },
    compare: function (a, unitA, b, unitB) {
      var ca = model.toCm(a, unitA);
      var cb = model.toCm(b, unitB);
      return ca < cb ? -1 : ca > cb ? 1 : 0;
    },
    clampStart: function (start) {
      var maxStart = model.RULER_MAX - model.CRAYON_LEN;
      return Math.max(0, Math.min(maxStart, start));
    }
  };

  function rulerSvg(start, len, maxCm, readDone) {
    var x0 = 26, step = 29; // 12 * 29 = 348 -> x0..374 inside 400
    var yRuler = 122, hRuler = 56;
    var out = '<rect width="400" height="222" rx="14" fill="#f8fafc"/>';
    // Ruler body
    out += '<rect x="' + (x0 - 16) + '" y="' + yRuler + '" width="' + (maxCm * step + 32).toFixed(1) + '" height="' + hRuler + '" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/>';
    // Ticks & labels
    for (var i = 0; i <= maxCm; i++) {
      var tx = x0 + i * step;
      var big = i % 2 === 0;
      var th = big ? 22 : 13;
      out += '<line x1="' + tx.toFixed(1) + '" y1="' + yRuler + '" x2="' + tx.toFixed(1) + '" y2="' + (yRuler + th) + '" stroke="#78350f" stroke-width="' + (big ? 2.5 : 1.6) + '"/>';
      if (big) {
        out += '<text x="' + tx.toFixed(1) + '" y="' + (yRuler + 46) + '" text-anchor="middle" font-size="24" font-weight="800" fill="#1e293b">' + i + '</text>';
      }
    }
    // 1 dm bracket (0 to 10 cm)
    out += '<path d="M' + x0 + ',' + (yRuler + hRuler + 6) + ' V' + (yRuler + hRuler + 14) + ' H' + (x0 + 10 * step).toFixed(1) + ' V' + (yRuler + hRuler + 6) + '" fill="none" stroke="#0369a1" stroke-width="2.5"/>';
    out += '<text x="' + (x0 + 5 * step).toFixed(1) + '" y="' + (yRuler + hRuler + 37) + '" text-anchor="middle" font-size="24" font-weight="800" fill="#0369a1">1 dm = 10 cm</text>';

    // Crayon object (exact proportional length = len * step)
    var cx = x0 + start * step;
    var cw = len * step;
    var cy = 62, ch = 36;
    out += '<g class="obj-crayon" data-start="' + start + '" data-end="' + (start + len) + '" data-len="' + len + '">';
    out += '<rect x="' + cx.toFixed(1) + '" y="' + cy + '" width="' + (cw - 16).toFixed(1) + '" height="' + ch + '" rx="4" fill="#22c55e" stroke="#14532d" stroke-width="2.5"/>';
    out += '<polygon points="' + (cx + cw - 16).toFixed(1) + ',' + cy + ' ' + (cx + cw).toFixed(1) + ',' + (cy + ch / 2) + ' ' + (cx + cw - 16).toFixed(1) + ',' + (cy + ch) + '" fill="#16a34a" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round"/>';
    out += '</g>';
    // Dashed guide lines from crayon ends to ruler
    out += '<line x1="' + cx.toFixed(1) + '" y1="' + (cy + ch) + '" x2="' + cx.toFixed(1) + '" y2="' + yRuler + '" stroke="' + (start === 0 ? '#15803d' : '#dc2626') + '" stroke-width="2" stroke-dasharray="4 3"/>';
    out += '<line x1="' + (cx + cw).toFixed(1) + '" y1="' + (cy + ch) + '" x2="' + (cx + cw).toFixed(1) + '" y2="' + yRuler + '" stroke="#0369a1" stroke-width="2" stroke-dasharray="4 3"/>';
    if (readDone) {
      out += '<text x="' + (cx + cw / 2).toFixed(1) + '" y="42" text-anchor="middle" font-size="24" font-weight="800" fill="#15803d">' + len + ' cm</text>';
    }
    return out;
  }

  function meterSvg(revealed) {
    var x0 = 25, wTotal = 350, segW = wTotal / 10;
    var out = '<rect width="400" height="222" rx="14" fill="#f8fafc"/>';
    // 1 m bar on top
    out += '<rect x="' + x0 + '" y="46" width="' + wTotal + '" height="34" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>';
    out += '<text x="200" y="70" text-anchor="middle" font-size="22" font-weight="800" fill="#1e3a8a">1 m</text>';
    if (revealed) {
      for (var i = 0; i < 10; i++) {
        var sx = x0 + i * segW;
        out += '<g class="obj-dm"><rect x="' + sx.toFixed(1) + '" y="106" width="' + (segW - 2).toFixed(1) + '" height="38" rx="4" fill="' + (i % 2 === 0 ? '#fde68a' : '#fcd34d') + '" stroke="#b45309" stroke-width="2"/>' +
          '<text x="' + (sx + segW / 2 - 1).toFixed(1) + '" y="133" text-anchor="middle" font-size="22" font-weight="800" fill="#78350f">' + (i + 1) + '</text></g>';
      }
      out += '<text x="200" y="180" text-anchor="middle" font-size="24" font-weight="800" fill="#15803d">10 dm = 1 m</text>';
    } else {
      out += '<rect x="' + x0 + '" y="106" width="' + (segW - 2).toFixed(1) + '" height="38" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="2"/>';
      out += '<text x="' + (x0 + segW / 2 + 6).toFixed(1) + '" y="174" text-anchor="middle" font-size="24" font-weight="800" fill="#78350f">1 dm</text>';
      out += '<rect x="' + (x0 + segW + 4).toFixed(1) + '" y="106" width="' + (wTotal - segW - 4).toFixed(1) + '" height="38" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>';
      out += '<text x="218" y="133" text-anchor="middle" font-size="24" font-weight="800" fill="#334155">?</text>';
      out += '<text x="236" y="182" text-anchor="middle" font-size="26" font-weight="800" fill="#334155">? dm = 1 m</text>';
    }
    return out;
  }

  function rulerWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, S = KL.svg;
    KL.ui.addStyle('m2-lengths', '.rl{display:flex;flex-direction:column;gap:.7rem}.rl svg{width:100%;height:auto;display:block}' +
      '.rl-row{display:flex;flex-wrap:wrap;gap:.5rem;justify-content:center;align-items:center}.rl .wk-btn{min-height:56px;min-width:56px;font-size:1.05rem;font-weight:800;padding:.5rem .9rem}' +
      '.rl .wk-btn[aria-pressed="true"]{background:var(--primary);color:#fff;border-color:var(--primary)}');

    var st = { tab: 'ruler', start: model.INIT_START, readDone: false, guess: null, revealed: false };
    var wrap = h('div.rl');
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'rl-msg' });
    function say(x) {
      KL.ui.clear(msg).appendChild(bi(x));
      if (KL.speak && KL.speak.say) KL.speak.say(x);
    }

    var svg = S.create(model.W, model.H, { alt: { vi: 'Thước chia xăng-ti-mét và thanh đề-xi-mét', en: 'Centimetre ruler and decimetre strips' } });
    svg.setAttribute('data-role', 'rl-board');

    function btn(label, role, fn, extra) {
      var b = h('button.wk-btn', Object.assign({ type: 'button', 'data-role': role }, extra || {}), typeof label === 'string' ? h('span', { text: label }) : bi(label));
      b.addEventListener('click', fn);
      return b;
    }

    var tabRuler = btn({ vi: 'Đo thước', en: 'Ruler' }, 'tab-ruler', function () {
      st.tab = 'ruler';
      draw();
      say({ vi: 'Dịch bút sáp về vạch 0 rồi bấm Đọc số đo nhé.', en: 'Slide the crayon to 0, then tap Read length.' });
    });
    var tabMeter = btn({ vi: 'Ghép 1 m', en: 'Build 1 m' }, 'tab-meter', function () {
      st.tab = 'meter';
      draw();
      say({ vi: 'Đoán xem cần mấy đoạn 1 dm để ghép thành 1 m.', en: 'Guess how many 1 dm strips make 1 m.' });
    });

    var leftBtn = btn({ vi: 'Sang trái', en: 'Move left' }, 'shift-left', function () {
      var next = model.clampStart(st.start - 1);
      st.start = next;
      st.readDone = false;
      draw();
      say({ vi: 'Đầu trái ở vạch ' + st.start + ' cm.', en: 'Left end is at ' + st.start + ' cm.' });
    });
    var rightBtn = btn({ vi: 'Sang phải', en: 'Move right' }, 'shift-right', function () {
      var next = model.clampStart(st.start + 1);
      st.start = next;
      st.readDone = false;
      draw();
      say({ vi: 'Đầu trái ở vạch ' + st.start + ' cm.', en: 'Left end is at ' + st.start + ' cm.' });
    });
    var readBtn = btn({ vi: 'Đọc số đo', en: 'Read length' }, 'read-len', function () {
      if (st.start !== 0) {
        st.readDone = false;
        draw();
        say({ vi: 'Đầu bút chưa chạm vạch 0. Con dịch sang trái về vạch 0 nhé.', en: 'The left end is not at 0 yet. Move it left to 0.' });
        return;
      }
      st.readDone = true;
      draw();
      say({ vi: 'Đúng rồi! Đầu bút ở vạch 0, bút sáp dài 7 cm.', en: 'Right! Starting at 0, the crayon is 7 cm long.' });
      ctx.done('align-zero');
    });

    var guessBtns = model.GUESSES.map(function (g) {
      return btn({ vi: g + ' đoạn', en: g + ' strips' }, 'guess-' + g, function () {
        st.guess = g;
        st.revealed = false;
        draw();
        say({ vi: 'Con đoán ' + g + ' đoạn 1 dm. Bấm Xem kết quả nhé.', en: 'You guessed ' + g + ' strips. Now tap Check.' });
      }, { 'data-guess': String(g) });
    });
    var checkBtn = btn({ vi: 'Xem kết quả', en: 'Check' }, 'check-meter', function () {
      if (st.guess === null) {
        say({ vi: 'Con chọn một số dự đoán trước rồi bấm Xem kết quả nhé.', en: 'Pick a guess first, then tap Check.' });
        return;
      }
      st.revealed = true;
      draw();
      if (st.guess === model.STRIP_COUNT) {
        say({ vi: 'Đúng rồi! Cần đúng 10 đoạn 1 dm để ghép thành 1 m.', en: 'Spot on! 10 strips of 1 dm make 1 m.' });
      } else {
        say({ vi: 'Xem hình nhé: cần đúng 10 đoạn 1 dm để ghép thành 1 m.', en: 'Look at the bar: it takes 10 strips of 1 dm to make 1 m.' });
      }
      ctx.done('build-meter');
    });

    var rulerRow = h('div.rl-row', null, [leftBtn, rightBtn, readBtn]);
    var meterRow = h('div.rl-row', null, guessBtns.concat([checkBtn]));

    function draw() {
      if (st.tab === 'ruler') {
        svg.innerHTML = rulerSvg(st.start, model.CRAYON_LEN, model.RULER_MAX, st.readDone);
        svg.setAttribute('data-start', String(st.start));
        svg.setAttribute('data-len', String(model.CRAYON_LEN));
      } else {
        svg.innerHTML = meterSvg(st.revealed);
        svg.setAttribute('data-revealed', st.revealed ? '1' : '0');
      }
      tabRuler.setAttribute('aria-pressed', st.tab === 'ruler' ? 'true' : 'false');
      tabMeter.setAttribute('aria-pressed', st.tab === 'meter' ? 'true' : 'false');
      guessBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', b.getAttribute('data-guess') === String(st.guess) ? 'true' : 'false');
      });
      rulerRow.hidden = st.tab !== 'ruler';
      meterRow.hidden = st.tab !== 'meter';
    }

    wrap.appendChild(h('div.rl-row', null, [tabRuler, tabMeter]));
    wrap.appendChild(svg);
    wrap.appendChild(rulerRow);
    wrap.appendChild(meterRow);
    wrap.appendChild(msg);
    host.appendChild(wrap);
    draw();
    msg.appendChild(bi({ vi: 'Dịch bút sáp về vạch 0 rồi bấm Đọc số đo nhé.', en: 'Slide the crayon to 0, then tap Read length.' }));   // shown, not spoken, on opening
    return { destroy: function () {} };
  }

  rulerWidget.model = model;
  KL.registerWidget('m2-lengths/ruler', rulerWidget);
})(typeof window !== 'undefined' ? window : globalThis);

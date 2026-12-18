/* s3-climate-temps/zone-thermo - Interactive 3-zone Earth & Celsius thermometer explorer.
 * Rule 19 & 20 safe: lowercase onclick, ctx.done, array children in h(), class: not className:, no .children.forEach.
 * Natural numbers only (no negative temperatures).
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PLACES = {
    hot:  { id: 'hot',  zone: 'tropical',  temp: 32, vi: 'Nơi A — Đới nóng (xích đạo)', en: 'Place A — Tropical (equator)', color: '#dc2626' },
    mild: { id: 'mild', zone: 'temperate', temp: 18, vi: 'Nơi B — Đới ôn hoà (giữa)',    en: 'Place B — Temperate (middle)', color: '#15803d' },
    cold: { id: 'cold', zone: 'polar',     temp: 6,  vi: 'Nơi C — Đới lạnh (mùa hè)',    en: 'Place C — Polar (summer)',     color: '#1d4ed8' }
  };

  function zoneOf(place) {
    var p = PLACES[place];
    return p ? p.zone : '';
  }

  function tempOf(place) {
    var p = PLACES[place];
    return p ? p.temp : 0;
  }

  function diff(a, b) {
    var ta = typeof a === 'string' ? tempOf(a) : Number(a);
    var tb = typeof b === 'string' ? tempOf(b) : Number(b);
    return Math.abs(ta - tb);
  }

  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'order') {
      return String(answer) === 'hot-mild-cold';
    }
    if (task.kind === 'diff') {
      return Number(answer) === diff(task.a, task.b);
    }
    return false;
  }

  var model = {
    PLACES: PLACES,
    zoneOf: zoneOf,
    tempOf: tempOf,
    diff: diff,
    check: check
  };

  function widget(host, ctx) {
    var ui = KL.ui;
    ui.addStyle('s3ct-style',
      '.s3ct-box{display:grid;gap:12px}.s3ct-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s3ct-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.s3ct-btn.on{background:#1d4ed8;color:#fff;border-color:#1d4ed8}' +
      '.s3ct-card{padding:10px 12px;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1}' +
      '.s3ct-bar{height:26px;border-radius:13px;background:#e2e8f0;border:1.5px solid #94a3b8;overflow:hidden}' +
      '.s3ct-ok{color:#15803d;font-weight:700}.s3ct-no{color:#dc2626;font-weight:700}');

    var selected = 'mild';
    var rootEl = ui.h('div', { class: 's3ct-box' });
    var placeRow = ui.h('div', { class: 's3ct-row' });
    var placeBtns = [];

    ['hot', 'mild', 'cold'].forEach(function (k) {
      var p = PLACES[k];
      var b = ui.h('button', {
        class: 's3ct-btn', type: 'button', 'data-place': k,
        onclick: function () {
          selected = k;
          if (k === 'hot') ctx.done('visit-hot');
          if (k === 'cold') ctx.done('visit-cold');
          render();
        }
      }, [ui.bi({ vi: p.vi, en: p.en })]);
      placeBtns.push({ id: k, el: b });
      placeRow.appendChild(b);
    });

    var thermoBar = ui.h('div', { class: 's3ct-bar' });
    var readout = ui.h('div', { class: 's3ct-card' });

    /* Check 1: hottest to coldest */
    var q1Row = ui.h('div', { class: 's3ct-row' });
    var q1Msg = ui.h('div');
    [
      ['hot-mild-cold', { vi: 'Đới nóng → Ôn hoà → Đới lạnh', en: 'Tropical → Temperate → Polar' }],
      ['cold-mild-hot', { vi: 'Đới lạnh → Ôn hoà → Đới nóng', en: 'Polar → Temperate → Tropical' }]
    ].forEach(function (it) {
      var b = ui.h('button', {
        class: 's3ct-btn', type: 'button', 'data-order': it[0],
        onclick: function () {
          var ok = check({ kind: 'order' }, it[0]);
          ui.clear(q1Msg);
          if (ok) {
            ctx.done('check-order');
            q1Msg.appendChild(ui.bi({ vi: 'Đúng! 32 °C > 18 °C > 6 °C.', en: 'Right! 32 °C > 18 °C > 6 °C.' }, 'span', 's3ct-ok'));
          } else {
            q1Msg.appendChild(ui.bi({ vi: 'Đề hỏi từ NÓNG đến LẠNH (cao xuống thấp).', en: 'Order from HOTTEST to COLDEST.' }, 'span', 's3ct-no'));
          }
        }
      }, [ui.bi(it[1])]);
      q1Row.appendChild(b);
    });

    /* Check 2: diff(hot, cold) = 26 */
    var q2Row = ui.h('div', { class: 's3ct-row' });
    var q2Msg = ui.h('div');
    [26, 38, 14].forEach(function (val) {
      var b = ui.h('button', {
        class: 's3ct-btn', type: 'button', 'data-diff': String(val),
        onclick: function () {
          var ok = check({ kind: 'diff', a: 'hot', b: 'cold' }, val);
          ui.clear(q2Msg);
          if (ok) {
            ctx.done('check-diff');
            q2Msg.appendChild(ui.bi({ vi: 'Chuẩn! 32 − 6 = 26 °C.', en: 'Exact! 32 − 6 = 26 °C.' }, 'span', 's3ct-ok'));
          } else {
            q2Msg.appendChild(ui.bi({ vi: 'Lấy 32 trừ 6 nhé.', en: 'Subtract 6 from 32.' }, 'span', 's3ct-no'));
          }
        }
      }, [val + ' °C']);
      q2Row.appendChild(b);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chọn một nơi trên Trái Đất (giả sử ngày mùa hè):', en: '1. Pick a place on Earth (assumed summer day):' }, 'div'));
    rootEl.appendChild(placeRow);
    rootEl.appendChild(thermoBar);
    rootEl.appendChild(readout);
    rootEl.appendChild(ui.bi({ vi: '2. Xếp ba đới từ NÓNG đến LẠNH:', en: '2. Order the three zones from HOTTEST to COLDEST:' }, 'div'));
    rootEl.appendChild(q1Row);
    rootEl.appendChild(q1Msg);
    rootEl.appendChild(ui.bi({ vi: '3. Đới nóng (32 °C) nóng hơn đới lạnh (6 °C) mấy °C?', en: '3. How many °C hotter is 32 °C than 6 °C?' }, 'div'));
    rootEl.appendChild(q2Row);
    rootEl.appendChild(q2Msg);
    host.appendChild(rootEl);

    function render() {
      placeBtns.forEach(function (it) { it.el.className = 's3ct-btn' + (it.id === selected ? ' on' : ''); });
      var p = PLACES[selected];
      var pct = Math.round((p.temp / 40) * 100);
      ui.clear(thermoBar);
      thermoBar.appendChild(ui.h('div', {
        style: 'height:100%;background:' + p.color + ';color:#fff;font-weight:700;font-size:13px;display:flex;align-items:center;justify-content:flex-end;padding-right:8px;width:' + pct + '%'
      }, [p.temp + ' °C']));
      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: p.vi + ' → Nhiệt kế chỉ: ' + p.temp + ' °C (giả sử).',
        en: p.en + ' → Thermometer reads: ' + p.temp + ' °C (assumed).'
      }, 'strong'));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('s3-climate-temps/zone-thermo', widget);
})(typeof window !== 'undefined' ? window : globalThis);

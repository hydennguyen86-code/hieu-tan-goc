/* m4-century widgets: "century-ruler" = interactive century timeline (centuries XVIII to XXI, years 1701..2100).
 * Pure model: KL.widgets['m4-century/century-ruler'].model (no DOM).
 * Ruler layout in viewBox 400x220: four equal century bands of width 88 px from x = 24 to x = 376 (0.88 px per year). */
(function (root) {
  'use strict';
  var KL = root.KL;

  var VIEW_MIN = 1701, VIEW_MAX = 2100;
  var X0 = 24, BAND_W = 88;
  var BANDS = [
    { c: 18, roman: 'XVIII', start: 1701, end: 1800, fill: '#fef3c7', stroke: '#b45309', active: '#fde68a' },
    { c: 19, roman: 'XIX',   start: 1801, end: 1900, fill: '#e0f2fe', stroke: '#0369a1', active: '#bae6fd' },
    { c: 20, roman: 'XX',    start: 1901, end: 2000, fill: '#dcfce7', stroke: '#15803d', active: '#bbf7d0' },
    { c: 21, roman: 'XXI',   start: 2001, end: 2100, fill: '#f3e8ff', stroke: '#7c3aed', active: '#e9d5ff' }
  ];

  var ROMAN_TABLE = [
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']
  ];

  /** Convert positive integer (1..39) to Roman numerals: 14 -> 'XIV', 21 -> 'XXI'. */
  function toRoman(n) {
    if (typeof n !== 'number' || !isFinite(n) || n < 1 || n > 39 || Math.floor(n) !== n) {
      throw new Error('m4-century: out of range for toRoman: ' + n);
    }
    var rem = n, out = '', i;
    for (i = 0; i < ROMAN_TABLE.length; i++) {
      while (rem >= ROMAN_TABLE[i][0]) {
        out += ROMAN_TABLE[i][1];
        rem -= ROMAN_TABLE[i][0];
      }
    }
    return out;
  }

  /** Century number for any positive year >= 1: 1..100 -> 1, 1900 -> 19, 1901 -> 20, 2001 -> 21. */
  function centuryOf(year) {
    if (typeof year !== 'number' || !isFinite(year) || year < 1 || Math.floor(year) !== year) {
      throw new Error('m4-century: invalid year: ' + year);
    }
    return Math.floor((year - 1) / 100) + 1;
  }

  function isRoundHundred(year) {
    return typeof year === 'number' && year >= 100 && year % 100 === 0;
  }

  function centuryRange(c) {
    return { start: (c - 1) * 100 + 1, end: c * 100 };
  }

  function yearsBetween(y1, y2) {
    return Math.abs(y2 - y1);
  }

  function clampView(year) {
    return Math.max(VIEW_MIN, Math.min(VIEW_MAX, Math.round(year)));
  }

  function stepYear(year, delta) {
    return clampView(year + delta);
  }

  /** X coordinate of year (1701..2100) along the ruler [24..376], strictly proportional to year. */
  function markerX(year) {
    return +(X0 + ((clampView(year) - 1700) / 400) * (BAND_W * 4)).toFixed(1);
  }

  var model = {
    VIEW_MIN: VIEW_MIN, VIEW_MAX: VIEW_MAX, X0: X0, BAND_W: BAND_W, BANDS: BANDS,
    toRoman: toRoman,
    centuryOf: centuryOf,
    isRoundHundred: isRoundHundred,
    centuryRange: centuryRange,
    yearsBetween: yearsBetween,
    clampView: clampView,
    stepYear: stepYear,
    markerX: markerX
  };

  function setBi(el, bi) {
    el.textContent = '';
    el.appendChild(KL.i18n.node(bi));
  }

  function centuryRuler(host, ctx) {
    var S = KL.svg, h = KL.ui.h, bi = KL.ui.bi;
    var st = { year: 1898 };

    KL.ui.addStyle('m4-century',
      '.ct4-lab .wk-btn{min-height:48px;font-size:1rem;font-weight:700}' +
      '.ct4-btns{display:grid;grid-template-columns:repeat(4,1fr);gap:.4rem;margin:.6rem 0}' +
      '.ct4-lab .wk-value.big{font-size:1.2rem;font-weight:800}'
    );

    var wrap = h('div.ct4-lab');
    host.appendChild(wrap);

    var svg = S.create(400, 220, {
      alt: {
        vi: 'Thước thế kỉ từ năm 1701 đến năm 2100 chia thành bốn ô XVIII, XIX, XX, XXI và mũi tên chỉ mốc năm đang chọn',
        en: 'A century ruler from 1701 to 2100 divided into four bands XVIII, XIX, XX, XXI with a marker at the chosen year'
      }
    });
    svg.setAttribute('data-role', 'ruler');
    wrap.appendChild(svg);

    var btnRow = h('div.ct4-btns', { role: 'group', 'data-role': 'controls' });
    [-100, -1, 1, 100].forEach(function (d) {
      var lbl = (d > 0 ? '+' : '−') + Math.abs(d);
      btnRow.appendChild(h('button.wk-btn', {
        type: 'button',
        'data-delta': String(d),
        'aria-label': KL.i18n.plain({
          vi: (d > 0 ? 'Tăng thêm ' : 'Lùi lại ') + Math.abs(d) + ' năm',
          en: (d > 0 ? 'Add ' : 'Subtract ') + Math.abs(d) + ' years'
        }),
        onclick: function () {
          st.year = stepYear(st.year, d);
          draw();
        }
      }, [bi({ vi: lbl, en: lbl })]));
    });
    wrap.appendChild(btnRow);

    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    wrap.appendChild(readout);
    wrap.appendChild(msg);

    function draw() {
      var y = st.year, c = centuryOf(y), rom = toRoman(c), rng = centuryRange(c), mx = markerX(y);
      var s = '<rect width="400" height="220" rx="16" fill="#f8fafc"/>';
      var i, b, x;
      for (i = 0; i < BANDS.length; i++) {
        b = BANDS[i];
        x = X0 + i * BAND_W;
        var isOn = b.c === c;
        s += '<rect class="cent-band' + (isOn ? ' active' : '') + '" data-c="' + b.c + '" x="' + x + '" y="96" width="' + BAND_W + '" height="66" rx="6" fill="' + (isOn ? b.active : b.fill) + '" stroke="' + b.stroke + '" stroke-width="' + (isOn ? 3.5 : 1.5) + '"/>';
        s += '<text x="' + (x + BAND_W / 2) + '" y="138" text-anchor="middle" font-size="22" font-weight="800" fill="' + b.stroke + '">' + b.roman + '</text>';
      }
      var ticks = [1700, 1800, 1900, 2000, 2100];
      for (i = 0; i < ticks.length; i++) {
        x = X0 + i * BAND_W;
        s += '<line x1="' + x + '" y1="162" x2="' + x + '" y2="174" stroke="#475569" stroke-width="2.5"/>';
        var anc = i === 0 ? 'start' : i === ticks.length - 1 ? 'end' : 'middle';
        s += '<text x="' + x + '" y="200" text-anchor="' + anc + '" font-size="22" font-weight="700" fill="#334155">' + ticks[i] + '</text>';
      }
      var pillX = Math.max(66, Math.min(334, mx));
      s += '<line class="year-pin" x1="' + mx + '" y1="54" x2="' + mx + '" y2="96" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>';
      s += '<polygon points="' + mx + ',98 ' + (mx - 8) + ',84 ' + (mx + 8) + ',84" fill="#dc2626"/>';
      s += '<rect x="' + (pillX - 54) + '" y="14" width="108" height="40" rx="10" fill="#dc2626"/>';
      s += '<text x="' + pillX + '" y="42" text-anchor="middle" font-size="24" font-weight="800" fill="#ffffff">' + y + '</text>';
      svg.innerHTML = s;

      KL.ui.clear(readout);
      readout.appendChild(bi({ vi: 'Năm ' + y + ' → Thế kỉ ' + rom, en: 'Year ' + y + ' → Century ' + rom }, 'span', 'wk-value big'));
      readout.appendChild(bi({ vi: '(' + rng.start + ' – ' + rng.end + ')', en: '(' + rng.start + ' – ' + rng.end + ')' }, 'span', 'wk-value'));

      if (isRoundHundred(y)) {
        setBi(msg, {
          vi: 'Năm tròn trăm ' + y + ' là năm cuối cùng của thế kỉ ' + rom + '. Thêm 1 năm nữa mới sang thế kỉ tiếp theo.',
          en: 'Round-hundred year ' + y + ' is the last year of Century ' + rom + '. One more year starts the next century.'
        });
      } else if (y % 100 === 1) {
        setBi(msg, {
          vi: 'Năm ' + y + ' là năm mở đầu của thế kỉ ' + rom + ' (gồm đúng 100 năm từ ' + rng.start + ' đến ' + rng.end + ').',
          en: 'Year ' + y + ' is the very first year of Century ' + rom + ' (100 years from ' + rng.start + ' to ' + rng.end + ').'
        });
      } else {
        setBi(msg, {
          vi: 'Năm ' + y + ' nằm trong dải ' + rng.start + '–' + rng.end + ', nên thuộc thế kỉ ' + rom + '.',
          en: 'Year ' + y + ' lies in ' + rng.start + '–' + rng.end + ', so it belongs to Century ' + rom + '.'
        });
      }

      if (y === 1900) ctx.done('t-round');
      if (y === 1901) ctx.done('t-cross');
      if (y === 2001) ctx.done('t-jump');
    }

    draw();
    return { destroy: function () {} };
  }

  centuryRuler.model = model;
  KL.registerWidget('m4-century/century-ruler', centuryRuler);
})(typeof window !== 'undefined' ? window : globalThis);

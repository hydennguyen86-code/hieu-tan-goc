/* b6-biodiversity/compare-habitats — two places: which has more kinds of plants, and why? The numbers of species appear after the guess.
 * Pure model (no DOM): habitat(name) returns the place with rain, temp, species, level, climate, or null.
 * Numbers (opened on 2026-12-25; rounded; plants with stems, roots and vessels, "vascular"):
 * - Sahara: most of it gets under 20 mm a year, most above 25 °C, about 2,800 species, 9.2 million km² (https://en.wikipedia.org/wiki/Sahara).
 * - Amazon: about 9 feet (2,700 mm) of rain, at least 40,000 plant species, 5.5 million km² (https://en.wikipedia.org/wiki/Amazon_rainforest);
 *   25 °C is the mean of Brazil (the list of temperatures below).
 * - Arctic tundra: 150–250 mm a year, −40 to 18 °C, below 0 °C on average for 6–10 months (https://science.nasa.gov/kids/earth/mission-biomes/biotundra),
 *   about 2,218 species (https://www.arcticbiodiversity.is/the-report/chapters/plants). −12 °C is the yearly mean of one station in northern Alaska
 *   (−12.7 °C, seen in a search result for https://people.ohio.edu/dyer/TPE/tpe_3e/climate_systems/tundra_1.html, page not opened).
 * - Iceland: about 490 species growing wild (https://www.natt.is/en/flora-funga/flora/vascular-plants). Sri Lanka: 3,210 flowering plants and
 *   about 350 ferns (https://en.wikipedia.org/wiki/Wildlife_of_Sri_Lanka). Borneo: about 15,000 flowering plants, 748,000 km²
 *   (https://en.wikipedia.org/wiki/Borneo). Saudi Arabia: about 3,500 plants (https://en.wikipedia.org/wiki/Wildlife_of_Saudi_Arabia).
 * - Rain and temperature of these four (Borneo: Malaysia and Brunei): https://en.wikipedia.org/wiki/List_of_countries_by_average_annual_precipitation
 *   and https://en.wikipedia.org/wiki/List_of_countries_by_average_yearly_temperature (World Bank).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function r1(v) { return Math.round(v * 10) / 10; }

  /* A label: Vietnamese 23, English 18 under it; the same text in both languages is written once. */
  function T(x, y, vi, en, o) {
    o = o || {};
    var at = '" text-anchor="' + (o.anchor || 'middle') + '" font-size="';
    if (!en || en === vi) return '<text x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>';
    return '<g class="bi-svg">' +
      '<text class="vi" x="' + r1(x) + '" y="' + r1(y) + at + '23" font-weight="700" fill="' + (o.fill || INK) + '">' + esc(vi) + '</text>' +
      '<text class="en" x="' + r1(x) + '" y="' + r1(y + 25) + at + '18" font-weight="600" fill="' + MUTED + '">' + esc(en) + '</text></g>';
  }
  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function box(x, y, w, h, fill, stroke, rx) { return '<rect x="' + r1(x) + '" y="' + r1(y) + '" width="' + r1(w) + '" height="' + r1(h) + '" rx="' + (rx || 0) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="2.5"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function blob(d, fill, stroke, w) { return '<path d="' + d + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2.5) + '" stroke-linejoin="round"' : '') + '/>'; }
  function at(x, y, k) { return function (a, b) { return r1(x + a * k) + ' ' + r1(y + b * k); }; }
  function seg(x1, y1, x2, y2, col, w) { return curve('M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2), col || LINE, w || 3); }
  /* Foot of the trunk at x, y. */
  function tree(x, y, k, fruit) {
    return box(x - 6 * k, y - 44 * k, 12 * k, 44 * k, '#92400e', LINE, 2) + dot(x - 20 * k, y - 58 * k, 22 * k, '#4ade80', GREEN, 2) + dot(x + 20 * k, y - 58 * k, 22 * k, '#4ade80', GREEN, 2) + dot(x, y - 74 * k, 25 * k, '#4ade80', GREEN, 2) + (fruit ? dot(x - 22 * k, y - 56 * k, 5 * k, RED) + dot(x + 6 * k, y - 80 * k, 5 * k, RED) + dot(x + 24 * k, y - 54 * k, 5 * k, RED) : '');
  }
  function rays(x, y, a, b, n, col) { var d = ''; for (var i = 0; i < n; i++) { var t = i * 2 * Math.PI / n; d += 'M ' + r1(x + a * Math.cos(t)) + ' ' + r1(y + a * Math.sin(t)) + ' L ' + r1(x + b * Math.cos(t)) + ' ' + r1(y + b * Math.sin(t)) + ' '; } return curve(d, col || '#f59e0b', 3); }
  function sun(x, y, r) { return rays(x, y, r * 1.3, r * 1.75, 8) + dot(x, y, r, '#fde047', '#d97706', 2); }
  function leafAt(x, y, k, turn, col) { return '<g transform="translate(' + r1(x) + ' ' + r1(y) + ') rotate(' + (turn || 0) + ') scale(' + k + ')">' + blob('M 0 0 Q 12 -14 32 0 Q 12 14 0 0 Z', col || '#4ade80', GREEN, 2) + curve('M 0 0 L 24 0', GREEN, 1.5) + '</g>'; }
  function daisy(x, y, k, col) { var s = seg(x, y, x, y - 26 * k, GREEN, 3 * k) + leafAt(x, y - 8 * k, 0.4 * k, -25), i; for (i = 0; i < 6; i++) s += dot(x + 8 * k * Math.cos(i * Math.PI / 3), y - 32 * k + 8 * k * Math.sin(i * Math.PI / 3), 5 * k, col || '#ffffff', '#64748b', 1); return s + dot(x, y - 32 * k, 5 * k, '#facc15', '#a16207', 1); }
  function fern(x, y, k) { var d = 'M ' + r1(x) + ' ' + r1(y) + ' L ' + r1(x) + ' ' + r1(y - 40 * k), i, w; for (i = 1; i < 6; i++) { w = (18 - i * 2.4) * k; d += ' M ' + r1(x - w) + ' ' + r1(y - (i * 7 + 5) * k) + ' L ' + r1(x) + ' ' + r1(y - i * 7 * k) + ' L ' + r1(x + w) + ' ' + r1(y - (i * 7 + 5) * k); } return curve(d, '#0f766e', 3 * k); }
  function rain(x, y, n, k) { var d = '', i; for (i = 0; i < n; i++) d += 'M ' + r1(x + i * 20 * k) + ' ' + r1(y + (i % 2) * 10 * k) + ' l ' + r1(-4 * k) + ' ' + r1(12 * k) + ' '; return curve(d, '#0284c7', 2.5); }
  function cloud(x, y, k) { return dot(x - 18 * k, y, 12 * k, '#cbd5e1') + dot(x, y - 7 * k, 16 * k, '#cbd5e1') + dot(x + 19 * k, y, 12 * k, '#cbd5e1') + box(x - 20 * k, y - 2 * k, 40 * k, 14 * k, '#cbd5e1', null, 6); }
  function palm(x, y, k) { var p = at(x, y, k); return curve('M ' + p(0, 0) + ' Q ' + p(4, -30) + ' ' + p(0, -56), '#92400e', 5 * k) + leafAt(x, y - 56 * k, 0.9 * k, -20, '#16a34a') + leafAt(x, y - 56 * k, 0.9 * k, 25, '#16a34a') + leafAt(x, y - 56 * k, 0.9 * k, 200, '#16a34a') + leafAt(x, y - 56 * k, 0.9 * k, 155, '#16a34a') + leafAt(x, y - 56 * k, 0.8 * k, -90, '#16a34a'); }
  function panel(x, y, w, h, fill) { return box(x, y, w, h, fill, '#94a3b8', 10); }
  function sahara(x, y) { return panel(x, y, 188, 124, '#fef9c3') + blob('M ' + (x + 2) + ' ' + (y + 96) + ' Q ' + (x + 50) + ' ' + (y + 58) + ' ' + (x + 104) + ' ' + (y + 90) + ' Q ' + (x + 146) + ' ' + (y + 70) + ' ' + (x + 186) + ' ' + (y + 92) + ' V ' + (y + 114) + ' Q ' + (x + 186) + ' ' + (y + 122) + ' ' + (x + 178) + ' ' + (y + 122) + ' H ' + (x + 10) + ' Q ' + (x + 2) + ' ' + (y + 122) + ' ' + (x + 2) + ' ' + (y + 114) + ' Z', '#fbbf24', '#d97706', 2) + sun(x + 150, y + 30, 13); }
  function jungle(x, y) {
    return panel(x, y, 188, 124, '#dcfce7') + cloud(x + 60, y + 22, 0.9) + cloud(x + 136, y + 20, 0.8) + rain(x + 34, y + 36, 7, 1) + tree(x + 44, y + 116, 0.74) + tree(x + 146, y + 116, 0.8, true) + palm(x + 96, y + 116, 1) + fern(x + 72, y + 116, 0.7) + fern(x + 118, y + 116, 0.7) + daisy(x + 18, y + 117, 0.6, '#f9a8d4') + daisy(x + 174, y + 117, 0.6, '#fde047');
  }
  function snowland(x, y) { return panel(x, y, 188, 124, '#e0f2fe') + blob('M ' + (x + 12) + ' ' + (y + 90) + ' L ' + (x + 54) + ' ' + (y + 34) + ' L ' + (x + 92) + ' ' + (y + 90) + ' Z', '#94a3b8', LINE, 2) + blob('M ' + (x + 39) + ' ' + (y + 54) + ' L ' + (x + 54) + ' ' + (y + 34) + ' L ' + (x + 68) + ' ' + (y + 54) + ' L ' + (x + 56) + ' ' + (y + 49) + ' Z', '#ffffff', LINE, 1.5) + box(x + 2, y + 90, 184, 31, '#f8fafc', null, 8) + seg(x + 2, y + 90, x + 186, y + 90, '#94a3b8', 2) + curve('M ' + (x + 118) + ' ' + (y + 104) + ' l -6 -12 m 6 12 v -14 m 0 14 l 6 -12 M ' + (x + 150) + ' ' + (y + 110) + ' l -6 -12 m 6 12 v -14 m 0 14 l 6 -12', '#65a30d', 2.5) + dot(x + 126, y + 26, 2.5, '#ffffff', '#64748b', 1) + dot(x + 150, y + 44, 2.5, '#ffffff', '#64748b', 1) + dot(x + 104, y + 48, 2.5, '#ffffff', '#64748b', 1) + dot(x + 170, y + 24, 2.5, '#ffffff', '#64748b', 1); }
  function island(x, y, warm) {
    var s = panel(x, y, 188, 124, '#e0f2fe') + box(x + 2, y + 88, 184, 33, '#38bdf8', null, 8) + blob('M ' + (x + 24) + ' ' + (y + 100) + ' Q ' + (x + 94) + ' ' + (y + (warm ? 62 : 74)) + ' ' + (x + 166) + ' ' + (y + 100) + ' Z', warm ? '#4ade80' : '#a8a29e', LINE, 2);
    s += cloud(x + 50, y + 22, 0.85) + rain(x + 28, y + 34, 3, 1);
    if (warm) return s + sun(x + 156, y + 28, 11) + tree(x + 68, y + 90, 0.6) + tree(x + 122, y + 90, 0.6, true) + palm(x + 96, y + 84, 0.7);
    return s + blob('M ' + (x + 70) + ' ' + (y + 88) + ' L ' + (x + 104) + ' ' + (y + 42) + ' L ' + (x + 138) + ' ' + (y + 90) + ' Z', '#78716c', LINE, 2) + blob('M ' + (x + 91) + ' ' + (y + 60) + ' L ' + (x + 104) + ' ' + (y + 42) + ' L ' + (x + 117) + ' ' + (y + 60) + ' L ' + (x + 105) + ' ' + (y + 55) + ' Z', '#ffffff', LINE, 1.5) + curve('M ' + (x + 50) + ' ' + (y + 92) + ' l -4 -9 m 4 9 v -11 m 0 11 l 5 -9', '#4d7c0f', 2.5);
  }
  function dunes(x, y) { return sahara(x, y) + palm(x + 60, y + 104, 0.75); }
  function place(id, vi, en, rainText, temp, species, level, climateVi, climateEn, draw) { return { id: id, name: { vi: vi, en: en }, rain: rainText, temp: temp, species: species, level: level, climate: { vi: climateVi, en: climateEn }, draw: draw }; }
  var HABITATS = {
    desert: place('desert', 'Sahara', 'Sahara', '< 20 mm', '25 °C', 2800, 'low', 'Hoang mạc nóng, gần như không có mưa.', 'A hot desert with hardly any rain.', sahara),
    rainforest: place('rainforest', 'A-ma-dôn', 'Amazon', '2700 mm', '25 °C', 40000, 'high', 'Rừng mưa ấm quanh năm, mưa rất nhiều.', 'A rainforest, warm all year with a lot of rain.', jungle),
    tundra: place('tundra', 'Vùng Bắc Cực', 'The Arctic', '200 mm', '−12 °C', 2200, 'low', 'Đồng lạnh gần cực, đất đóng băng, ít mưa và tuyết.', 'Cold plains near the pole: frozen ground, little rain or snow.', snowland),
    iceland: place('iceland', 'Ai-xơ-len', 'Iceland', '1900 mm', '2 °C', 490, 'low', 'Đảo lạnh ở phía bắc, mưa và tuyết nhiều.', 'A cold northern island with much rain and snow.', function (x, y) { return island(x, y, false); }),
    srilanka: place('srilanka', 'Xri Lan-ca', 'Sri Lanka', '1700 mm', '27 °C', 3500, 'high', 'Đảo ấm quanh năm, mưa nhiều.', 'An island, warm all year with much rain.', function (x, y) { return island(x, y, true); }),
    borneo: place('borneo', 'Bo-nê-ô', 'Borneo', '2700 mm', '27 °C', 15000, 'high', 'Đảo rừng mưa ở Đông Nam Á.', 'A rainforest island in Southeast Asia.', jungle),
    arabia: place('arabia', 'Ả Rập Xê Út', 'Saudi Arabia', '60 mm', '26 °C', 3500, 'low', 'Phần lớn là hoang mạc nóng.', 'Mostly hot desert.', dunes)
  };
  function pair(id, left, right, more, why, start, vi, en, noteVi, noteEn) { return { id: id, left: left, right: right, more: more, why: why, start: start, clue: { vi: vi, en: en }, note: { vi: noteVi, en: noteEn } }; }
  var PAIRS = {
    'desert-rainforest': pair('desert-rainforest', 'desert', 'rainforest', 'right', 'water', 1, 'Hai nơi đều rất rộng.', 'Both places are very large.',
      'Cùng nóng như nhau, chỉ khác lượng mưa.', 'Equally hot; only the rain differs.'),
    'desert-tundra': pair('desert-tundra', 'desert', 'tundra', 'same', 'each', 0, 'Hai nơi đều rất rộng.', 'Both places are very large.',
      'Sahara thiếu nước, Bắc Cực thiếu hơi ấm, nên cả hai đều ít loài.', 'The Sahara lacks water and the Arctic lacks warmth, so both have few species.'),
    'iceland-srilanka': pair('iceland-srilanka', 'iceland', 'srilanka', 'right', 'cold', 2, 'Hai hòn đảo đều mưa nhiều. Ai-xơ-len rộng hơn.', 'Both islands get much rain. Iceland is larger.',
      'Cùng mưa nhiều, chỉ khác độ ấm. Đảo rộng hơn lại ít loài hơn.', 'Both are wet; only the warmth differs. The larger island has fewer species.'),
    'borneo-arabia': pair('borneo-arabia', 'borneo', 'arabia', 'left', 'water', 0, 'Bo-nê-ô chỉ rộng bằng khoảng một phần ba Ả Rập Xê Út.', 'Borneo is only about one third the size of Saudi Arabia.',
      'Nơi nhỏ hơn vẫn có nhiều loài hơn hẳn, vì có đủ nước.', 'The smaller place still has far more species, because it has enough water.')
  };
  var ORDER = Object.keys(PAIRS), MORES = ['left', 'right', 'same'], WHYS = ['water', 'cold', 'each'];
  var SAME = { vi: 'Gần bằng nhau', en: 'About the same' };
  var WHY_TEXT = { water: { vi: 'Có nơi thiếu nước', en: 'One place lacks water' }, cold: { vi: 'Có nơi quá lạnh', en: 'One place is too cold' }, each: { vi: 'Mỗi nơi thiếu một thứ', en: 'Each place lacks something' } };
  function habitat(name) { return Object.prototype.hasOwnProperty.call(HABITATS, name) ? HABITATS[name] : null; }

  /* First predictions only. rec[key]: 'right', 'missed' (closed) or nothing (open).
   * A right answer on an open case opens the missed ones again. When everything left has been missed, all of it opens
   * again, except the case just seen (if there is another one), so a pupil is never stuck. */
  function createTrack(keys) {
    var rec = {};
    return {
      state: function (k) { return rec[k] || 'open'; },
      answer: function (k, ok) {
        if (rec[k]) return 'closed';
        rec[k] = ok ? 'right' : 'missed';
        var left = keys.filter(function (x) { return rec[x] !== 'right'; });
        if (ok) { left.forEach(function (x) { delete rec[x]; }); return 'right'; }
        if (!left.every(function (x) { return rec[x]; })) return 'missed';
        left.forEach(function (x) { if (x !== k || left.length === 1) delete rec[x]; });
        return 'reopened';
      }
    };
  }
  /* Place of the right button among n: never where the last press was, nor where a steady rhythm (0, 1, 2 ... or 2, 1, 0 ...) goes next. */
  function spot(hist, n, start) {
    if (!hist.length) return start % n;
    var last = hist[hist.length - 1], step = hist.length > 1 ? last - hist[hist.length - 2] : 0, next = ((last + step) % n + n) % n, free = [];
    for (var i = 0; i < n; i++) if (i !== last && i !== next) free.push(i);
    return free[start % free.length];
  }
  function lineUp(keys, right, at) { var rest = keys.filter(function (k) { return k !== right; }); rest.splice(at, 0, right); return rest; }
  function group(n, sep) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, sep); }
  function drop(x, y) { return blob('M ' + x + ' ' + (y - 13) + ' Q ' + (x + 13) + ' ' + (y + 3) + ' ' + x + ' ' + (y + 9) + ' Q ' + (x - 13) + ' ' + (y + 3) + ' ' + x + ' ' + (y - 13) + ' Z', '#38bdf8', '#0369a1', 2); }
  function thermo(x, y) { return box(x - 4, y - 14, 8, 20, '#ffffff', LINE, 4) + dot(x, y + 7, 7, '#ef4444', LINE, 2) + seg(x, y - 4, x, y + 6, '#ef4444', 4); }
  /* Two pictures with rain and temperature of one year; the last line, plant species, only after the guess. */
  function renderSvg(key, revealed) {
    var p = PAIRS[key], s = '';
    [HABITATS[p.left], HABITATS[p.right]].forEach(function (d, i) {
      var x = i ? 204 : 8;
      s += d.draw(x, 8) + T(x + 94, 158, d.name.vi, d.name.en) + drop(x + 26, 208) + T(x + 48, 216, d.rain, d.rain, { anchor: 'start' }) + thermo(x + 26, 244) + T(x + 48, 252, d.temp, d.temp, { anchor: 'start' });
      if (revealed) s += '<rect class="species" x="' + x + '" y="272" width="188" height="66" rx="8" fill="#dcfce7" stroke="' + GREEN + '" stroke-width="2"/>' + T(x + 94, 298, group(d.species, ' ') + ' loài', group(d.species, ',') + ' species');
    });
    return svgWrap(revealed ? 346 : 268, s);
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('b6-bd-pairs',
      '.b6bd-wrap{display:flex;flex-direction:column;gap:.55rem}.b6bd-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.b6bd-wrap .wk-seg button{min-height:44px;min-width:44px}.b6bd-wrap .wk-seg button[aria-pressed="true"]{background:#dbeafe;color:#0f172a;border-color:#1d4ed8}');
    var track = createTrack(ORDER), right = 0, cur = ORDER[0], shown = false, more = null, why = null;
    var svgHost = h('div.b6bd-svg', { 'data-role': 'picture' }), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    var caseRow = h('div.wk-seg'), caseBtns = {}, marks = {}, clueBox = h('div.wk-label', { 'data-role': 'clue' });
    function say(vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); }

    ORDER.forEach(function (k, i) {
      marks[k] = h('span', { 'aria-hidden': 'true' });
      caseBtns[k] = h('button', { type: 'button', 'data-role': 'case-' + k, onclick: function () { select(k); } }, [bi({ vi: 'Cặp ' + (i + 1), en: 'Pair ' + (i + 1) }), marks[k]]);
      caseRow.appendChild(caseBtns[k]);
    });
    /* A row of answers that changes its order for every pair. */
    function answers(keys, role, press) {
      var row = h('div.wk-seg'), btns = {}, hist = [], order = [];
      keys.forEach(function (w) { btns[w] = h('button', { type: 'button', 'data-role': role + w, onclick: function () { hist.push(order.indexOf(w)); press(w); } }); });
      return {
        row: row,
        arrange: function (ok, start, text) { order = lineUp(keys, ok, spot(hist, keys.length, start)); ui.clear(row); order.forEach(function (w) { ui.clear(btns[w]).appendChild(bi(text(w))); row.appendChild(btns[w]); }); },
        mark: function (w) { order.forEach(function (x) { btns[x].setAttribute('aria-pressed', String(x === w)); }); }
      };
    }
    var mores = answers(MORES, 'more-', function (w) {
      if (closed()) return again();
      more = w; draw();
      say('Giờ con chọn lí do.', 'Now choose the reason.');
    });
    var whys = answers(WHYS, 'why-', function (w) {
      if (closed()) return again();
      if (!more) return say('Con trả lời câu ở bước 2 trước đã.', 'First answer the question in step 2.');
      check(w);
    });
    function closed() { return shown || track.state(cur) !== 'open'; }
    function again() { say('Kết quả của cặp này đã hiện nên lần này không tính. Con chọn cặp khác nhé.', 'The result of this pair has already been shown, so this does not count. Pick another pair.'); }
    function draw() {
      svgHost.innerHTML = renderSvg(cur, shown);
      ORDER.forEach(function (k) {
        caseBtns[k].setAttribute('aria-pressed', String(k === cur));
        marks[k].textContent = track.state(k) === 'right' ? ' ✓' : track.state(k) === 'missed' ? ' ✗' : '';
      });
      mores.mark(more); whys.mark(why);
    }
    function select(k) {
      var p = PAIRS[k]; cur = k; more = why = null; shown = track.state(k) !== 'open';
      ui.clear(clueBox).appendChild(bi(p.clue));
      mores.arrange(p.more, p.start, function (w) { return w === 'same' ? SAME : HABITATS[p[w]].name; });
      whys.arrange(p.why, p.start + 1, function (w) { return WHY_TEXT[w]; }); draw();
      if (track.state(k) === 'missed') say('Cặp này con đã xem kết quả. Con làm đúng một cặp mới trước, rồi nó mở lại.', 'You have seen this result. Get a new pair right first; then this one opens again.');
      else if (shown) say('Cặp này con đã làm đúng rồi. Con thử cặp khác nhé.', 'You already got this one right. Try another pair.');
      else say('Con so từng hàng: lượng mưa, rồi nhiệt độ.', 'Compare line by line: the rain, then the temperature.');
    }
    function check(w) {
      var p = PAIRS[cur], out = track.answer(cur, more === p.more && w === p.why);
      why = w; shown = true;
      if (out === 'right') {
        right++;
        if (right >= 2) ctx.done('compare-both');
        if (right === ORDER.length) ctx.done('spot-water-role');
        say('Đúng ngay lần đầu cả hai câu! ' + p.note.vi + ' Con đã đúng ' + right + ' cặp.', 'Both right the first time! ' + p.note.en + ' Pairs right so far: ' + right + '.');
      } else if (out === 'missed') say('Chưa khớp. ' + p.note.vi + ' Con làm đúng một cặp mới, rồi cặp này mở lại.', 'Not a match. ' + p.note.en + ' Get a new pair right, then this one opens again.');
      else say('Chưa khớp. ' + p.note.vi + ' Các cặp chưa đúng đã mở lại.', 'Not a match. ' + p.note.en + ' The pairs you missed are open again.');
      draw();
    }

    host.appendChild(h('div.b6bd-wrap', null, [
      h('div.wk-label', null, bi({ vi: 'Bước 1. Chọn một cặp:', en: 'Step 1. Pick a pair:' })), caseRow, clueBox, svgHost,
      h('div.wk-label', null, bi({ vi: 'Bước 2. Nơi nào có nhiều loài cây hơn?', en: 'Step 2. Which place has more kinds of plants?' })), mores.row,
      h('div.wk-label', null, bi({ vi: 'Bước 3. Vì sao?', en: 'Step 3. Why?' })), whys.row, msg,
      h('div.wk-label', null, bi({ vi: 'Mưa và nhiệt độ là trung bình một năm. Các con số đã làm tròn.', en: 'Rain and temperature are averages for a year. All numbers are rounded.' }))]));
    select(cur);
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { HABITATS: HABITATS, PAIRS: PAIRS, ORDER: ORDER, WHY_TEXT: WHY_TEXT, habitat: habitat, renderSvg: renderSvg, createTrack: createTrack, spot: spot };
  KL.registerWidget('b6-biodiversity/compare-habitats', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* p6-sun-solar-system/planet-order — put the eight planets in order by reading clues: distance (AU), length of the year, or the neighbours.
 * Pure model (no DOM): planetOrder(), checkOrder(ids) -> { exact, correctCount }.
 * The distances are shown only after the order is right. A wrong check tells how many places were right, then deals a new order with new clues,
 * so places cannot be found one by one.
 * Distances and years: https://nssdc.gsfc.nasa.gov/planetary/factsheet/ and planet_table_ratio.html next to it, rounded (opened 2026-12-25).
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', MUTED = '#475569', PAPER = '#f8fafc', LINE = '#334155';
  var BLUE = '#1d4ed8', GREEN = '#15803d', RUST = '#b45309', RED = '#b91c1c';

  function r1(v) { return Math.round(v * 10) / 10; }

  function svgWrap(h, body) {
    return '<svg viewBox="0 0 400 ' + h + '" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="' + h + '" rx="14" fill="' + PAPER + '"/>' + body + '</svg>';
  }
  function dot(x, y, r, fill, stroke, w) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 1.5) + '"' : '') + '/>'; }
  function oval(x, y, rx, ry, fill, stroke, w) { return '<ellipse cx="' + r1(x) + '" cy="' + r1(y) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + (w || 2) + '"' : '') + '/>'; }
  function curve(d, stroke, w) { return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function seg(x1, y1, x2, y2, col, w) { return curve('M ' + r1(x1) + ' ' + r1(y1) + ' L ' + r1(x2) + ' ' + r1(y2), col || LINE, w || 3); }
  function saturn(x, y, r) { return dot(x, y, r, '#fcd9a0', '#a16207', 2) + oval(x, y, r * 1.8, r * 0.45, 'none', '#a16207', 3); }
  var BODY = { mercury: [6, '#a8a29e'], venus: [9, '#fde68a'], earth: [10, '#38bdf8'], mars: [8, '#f87171'], jupiter: [18, '#fdba74'], saturn: [12, '#fcd9a0'], uranus: [12, '#a5f3fc'], neptune: [12, '#6366f1'] };
  /* Sizes only show small and large; they are not to scale. */
  function planet(id, x, y) { var b = BODY[id]; return '<g data-planet="' + id + '">' + (id === 'saturn' ? saturn(x, y, b[0]) : dot(x, y, b[0], b[1], LINE, 1.5) + (id === 'jupiter' ? seg(x - 16, y - 6, x + 16, y - 6, '#b45309', 2.5) + seg(x - 16, y + 6, x + 16, y + 6, '#b45309', 2.5) : '')) + '</g>'; }
  function pl(id, vi, en, au, days) { return { id: id, name: { vi: vi, en: en }, au: au, days: days }; }
  var PLANETS = [
    pl('mercury', 'Thuỷ tinh', 'Mercury', 0.4, 88), pl('venus', 'Kim tinh', 'Venus', 0.7, 225), pl('earth', 'Trái Đất', 'Earth', 1, 365), pl('mars', 'Hoả tinh', 'Mars', 1.5, 687),
    pl('jupiter', 'Mộc tinh', 'Jupiter', 5.2, 4331), pl('saturn', 'Thổ tinh', 'Saturn', 9.6, 10747), pl('uranus', 'Thiên Vương tinh', 'Uranus', 19.2, 30589), pl('neptune', 'Hải Vương tinh', 'Neptune', 30, 59800)
  ];
  var BY_ID = {};
  PLANETS.forEach(function (p) { BY_ID[p.id] = p; });
  function auText(id) { var t = String(BY_ID[id].au); return { vi: t.replace('.', ',') + ' AU', en: t + ' AU' }; }
  /* Clue kinds: a = distance, y = year, b = between two planets. */
  function clue(id, kind) {
    var p = BY_ID[id], i = PLANETS.indexOf(p), n, u;
    if (kind === 'a') { n = auText(id); return { vi: 'Cách Mặt Trời ' + n.vi, en: n.en + ' from the Sun' }; }
    if (kind === 'b') return { vi: 'Ở giữa ' + PLANETS[i - 1].name.vi + ' và ' + PLANETS[i + 1].name.vi, en: 'Between ' + PLANETS[i - 1].name.en + ' and ' + PLANETS[i + 1].name.en };
    u = p.days > 1000; n = u ? Math.round(p.days / 365.25) : p.days;
    return { vi: 'Một năm dài ' + n + (u ? ' năm Trái Đất' : ' ngày'), en: 'Its year lasts ' + n + (u ? ' Earth years' : ' days') };
  }
  /* Clues are listed from Mercury to Neptune; every two neighbours can be told apart by one kind of clue. */
  var ROUNDS = [
    { start: ['venus', 'earth', 'mercury', 'saturn', 'mars', 'jupiter', 'neptune', 'uranus'], clues: 'yyyabaaa' },
    { start: ['neptune', 'mars', 'mercury', 'uranus', 'venus', 'saturn', 'earth', 'jupiter'], clues: 'abayyyyy' },
    { start: ['jupiter', 'venus', 'uranus', 'earth', 'neptune', 'mercury', 'saturn', 'mars'], clues: 'aayyybaa' }
  ];
  /* The Earth is known to everybody: 1 AU and 365 days, so it links the two kinds of clues. */
  var EARTH = { vi: 'Cách Mặt Trời 1 AU, một năm dài 365 ngày', en: '1 AU from the Sun, its year lasts 365 days' };
  function clueOf(round, id) { return id === 'earth' ? EARTH : clue(id, ROUNDS[round].clues.charAt(PLANETS.indexOf(BY_ID[id]))); }

  function planetOrder() { return PLANETS.slice(); }
  function checkOrder(ids) {
    var n = 0;
    if (Array.isArray(ids) && ids.length === PLANETS.length) PLANETS.forEach(function (p, i) { if (ids[i] === p.id) n++; });
    return { exact: n === PLANETS.length, correctCount: n };
  }
  /* The planets in the order the child has chosen. No words, no numbers, not to scale. */
  function renderSvg(ids) {
    var s = '<path d="M 4 10 A 42 42 0 0 1 4 78 Z" fill="#fde047" stroke="#d97706" stroke-width="2"/>' + seg(40, 44, 396, 44, '#cbd5e1', 2);
    ids.forEach(function (id, i) { s += planet(id, 64 + i * 43, 44); });
    return svgWrap(88, s);
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-ss-line',
      '.p6ss-wrap{display:flex;flex-direction:column;gap:.5rem}.p6ss-svg svg{display:block;width:100%;max-width:400px;margin:0 auto}' +
      '.p6ss-list{display:flex;flex-direction:column;gap:.35rem}.p6ss-row{display:flex;align-items:center;gap:.4rem;padding:.3rem .5rem;border:1.5px solid #cbd5e1;border-radius:10px;background:#fff;color:#0f172a}' +
      '.p6ss-row.p6ss-ok{border-color:#15803d;background:#f0fdf4}.p6ss-info{flex:1;min-width:0}.p6ss-name{font-weight:700}.p6ss-clue{font-size:.92rem;color:#334155}' +
      '.p6ss-btn{min-width:44px;min-height:44px;border:1.5px solid #64748b;border-radius:10px;background:#f8fafc;color:#0f172a;font:inherit;font-weight:700;cursor:pointer}' +
      '.p6ss-btn[aria-disabled="true"]{opacity:.45;cursor:default}.p6ss-check{background:#dbeafe;color:#0f172a;border-color:#1d4ed8;padding:.4rem 1rem;align-self:center}');
    var round = 0, cur = ROUNDS[0].start.slice(), solved = false, rows = [];
    var svgHost = h('div.p6ss-svg', { 'data-role': 'picture' }), list = h('div.p6ss-list'), msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });
    function say(vi, en) { ui.clear(msg).appendChild(bi({ vi: vi, en: en })); }

    function arrowBtn(i, step) {
      var up = step < 0;
      return h('button.p6ss-btn', { type: 'button', 'data-role': (up ? 'up-' : 'down-') + (i + 1), onclick: function () { move(i, step); } }, up ? '▲' : '▼');
    }
    cur.forEach(function (_, i) {
      var r = { name: h('div.p6ss-name'), clue: h('div.p6ss-clue'), up: arrowBtn(i, -1), down: arrowBtn(i, 1) };
      r.box = h('div.p6ss-row', { 'data-role': 'row-' + (i + 1) }, [h('div.p6ss-info', null, [r.name, r.clue]), r.up, r.down]);
      rows.push(r); list.appendChild(r.box);
    });
    var checkBtn = h('button.p6ss-btn.p6ss-check', { type: 'button', 'data-role': 'check', onclick: check }, bi({ vi: 'Kiểm tra thứ tự', en: 'Check the order' }));

    function draw() {
      svgHost.innerHTML = renderSvg(cur);
      rows.forEach(function (r, i) {
        var p = BY_ID[cur[i]], c = solved ? auText(p.id) : clueOf(round, p.id);
        ui.clear(r.name).appendChild(bi({ vi: (i + 1) + '. ' + p.name.vi, en: (i + 1) + '. ' + p.name.en }));
        ui.clear(r.clue).appendChild(bi(solved ? { vi: 'Cách Mặt Trời ' + c.vi, en: c.en + ' from the Sun' } : c));
        r.up.setAttribute('aria-label', KL.i18n.plain({ vi: 'Đưa ' + p.name.vi + ' lên', en: 'Move ' + p.name.en + ' up' }));
        r.down.setAttribute('aria-label', KL.i18n.plain({ vi: 'Đưa ' + p.name.vi + ' xuống', en: 'Move ' + p.name.en + ' down' }));
        r.up.setAttribute('aria-disabled', String(solved || i === 0)); r.down.setAttribute('aria-disabled', String(solved || i === cur.length - 1));
        if (solved) r.box.setAttribute('class', 'p6ss-row p6ss-ok');
      });
      checkBtn.setAttribute('aria-disabled', String(solved));
    }
    /* The focus goes with the planet, so the same key moves it on. */
    function move(i, step) {
      var j = i + step, keep = cur[i], to;
      if (solved || j < 0 || j >= cur.length) return;
      cur[i] = cur[j]; cur[j] = keep; ctx.done('try-move'); draw();
      to = step < 0 ? rows[j].up : rows[j].down; if (to.focus) to.focus();
      say(BY_ID[keep].name.vi + ' giờ ở chỗ số ' + (j + 1) + '.', BY_ID[keep].name.en + ' is now in place ' + (j + 1) + '.');
    }
    function check() {
      var r;
      if (solved) return;
      r = checkOrder(cur);
      if (r.exact) { solved = true; ctx.done('solve-order'); say('Đúng cả 8 hành tinh! Con xem khoảng cách thật của từng hành tinh nhé.', 'All 8 planets are right! Now look at the real distance of each one.'); }
      else {
        round = (round + 1) % ROUNDS.length; cur = ROUNDS[round].start.slice();
        say('Vừa rồi đúng ' + r.correctCount + ' chỗ trong 8. Đây là lượt mới với manh mối mới. Con so từng đôi cạnh nhau nhé.', 'You had ' + r.correctCount + ' of 8 places right. Here is a new round with new clues. Compare neighbours two by two.');
      }
      draw();
    }

    host.appendChild(h('div.p6ss-wrap', null, [
      h('div.wk-label', null, bi({ vi: 'Chỗ số 1 gần Mặt Trời nhất. Hình không theo tỉ lệ.', en: 'Place 1 is nearest to the Sun. The picture is not to scale.' })), svgHost, list, checkBtn, msg]));
    draw(); say('Con bấm ▲ hoặc ▼ để đổi chỗ, rồi bấm kiểm tra.', 'Press ▲ or ▼ to move a planet, then press check.');
    return { destroy: function () { ui.clear(host); } };
  }

  mount.model = { PLANETS: PLANETS, ROUNDS: ROUNDS, planetOrder: planetOrder, checkOrder: checkOrder, clueOf: clueOf, renderSvg: renderSvg };
  KL.registerWidget('p6-sun-solar-system/planet-order', mount);
})(typeof window !== 'undefined' ? window : globalThis);

/* b8-uv-index/widgets.js - Hourly UV graph and the shadow of a person 1.6 m tall.
 * Part 1: predict from the graph which hour has the shortest shadow. Part 2: choose full protection for the hour with the highest UV.
 * Only the first choice of a day counts. A wrong choice is explained; the child then goes on to another assumed day.
 * The shadow is always on the side away from the sun: sun at the left before noon, at the right after noon. The ray passes over the head.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Three assumed clear days: hour, UV, shadow length in metres */
  var DAYS = [
    [[8, 2, 2.4], [10, 6, 1.0], [12, 10, 0.4], [14, 6, 1.0], [16, 2, 2.4]],
    [[9, 5, 1.6], [11, 9, 0.5], [13, 8, 0.6], [15, 3, 1.8], [17, 1, 4.5]],
    [[7, 1, 4.8], [9, 3, 1.7], [11, 7, 0.8], [13, 9, 0.6], [16, 2, 2.6]]
  ].map(function (day) { return day.map(function (d) { return { hour: d[0], uv: d[1], shadowM: d[2] }; }); });

  /* Three ways to dress for each day. 'shade-full' is the complete one; the others miss what `miss` says. */
  var FULL = { id: 'shade-full', vi: 'Bóng râm, áo dài, mũ, kính, kem', en: 'Shade, long sleeves, hat, sunglasses, sunscreen' };
  var COVERS = [
    [{ id: 'none', vi: 'Đứng ngoài nắng, mũ, kính, kem', en: 'Out in the sun, hat, sunglasses, sunscreen', miss: ['chưa có bóng râm và tay còn để trần', 'there is no shade and the arms are bare'] }, FULL,
      { id: 'cap-only', vi: 'Bóng râm, áo ba lỗ, uống nước', en: 'Shade, sleeveless top, drinking water', miss: ['tay, mặt và mắt chưa được che', 'arms, face and eyes are not covered'] }],
    [{ id: 'cap-only', vi: 'Bóng râm, áo dài, mũ rộng vành', en: 'Shade, long sleeves, wide-brimmed hat', miss: ['mắt chưa có kính và chỗ da hở chưa có kem', 'the eyes have no sunglasses and bare skin has no sunscreen'] },
      { id: 'none', vi: 'Đứng ngoài nắng, áo dài, mũ, kem', en: 'Out in the sun, long sleeves, hat, sunscreen', miss: ['chưa có bóng râm và mắt chưa có kính', 'there is no shade and no sunglasses'] }, FULL],
    [FULL, { id: 'cap-only', vi: 'Bóng râm, áo ba lỗ, kính, kem', en: 'Shade, sleeveless top, sunglasses, sunscreen', miss: ['tay để trần và đầu chưa có mũ', 'the arms are bare and there is no hat'] },
      { id: 'none', vi: 'Đứng ngoài nắng, áo dài, kính', en: 'Out in the sun, long sleeves, sunglasses', miss: ['chưa có bóng râm và chưa có mũ', 'there is no shade and no hat'] }]
  ];
  /* The five UV levels of the WHO guide (2002) */
  var BANDS = [{ id: 'low', max: 2, color: '#4ade80' }, { id: 'mod', max: 5, color: '#fde047' }, { id: 'high', max: 7, color: '#fb923c' }, { id: 'vhigh', max: 10, color: '#ef4444' }, { id: 'ext', max: Infinity, color: '#a855f7' }];
  var PERSON_M = 1.6, PERSON_PX = 60, BASE = 366, REACH = 60, LETTER = ['A', 'B', 'C'];

  function edge(day, key, sign) { return DAYS[day].reduce(function (a, b) { return (b[key] - a[key]) * sign > 0 ? b : a; }); }
  var model = {
    DAYS: DAYS, COVERS: COVERS, PERSON_M: PERSON_M, PERSON_PX: PERSON_PX,
    at: function (day, hour) { return DAYS[day].filter(function (d) { return d.hour === Number(hour); })[0]; },
    bandOf: function (uv) { return BANDS.filter(function (b) { return uv <= b.max; })[0]; },
    shortestShadowHour: function (day) { return edge(day || 0, 'shadowM', -1).hour; },
    peakHour: function (day) { return edge(day || 0, 'uv', 1).hour; },
    xOf: function (hour) { return 74 + (hour - 7) * 30; },
    yOf: function (uv) { return 176 - uv * 11; },
    /** Sun, person and end of the shadow in the picture, all on one straight ray over the head */
    scene: function (d) {
      var side = d.hour <= 12 ? 1 : -1, x = side === 1 ? 110 : 290, L = d.shadowM * PERSON_PX / PERSON_M, r = Math.sqrt(L * L + PERSON_PX * PERSON_PX);
      return { x: x, base: BASE, end: x + side * L, sunX: x - side * L / r * REACH, sunY: BASE - PERSON_PX - PERSON_PX / r * REACH };
    }
  };
  function clock(h) { return (h < 10 ? '0' : '') + h + ':00'; }
  function comma(m) { return m.toFixed(1).replace('.', ','); }

  function stroke(d, color, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (extra ? ' ' + extra : '') + '/>'; }
  function person(x) {
    return '<g transform="translate(' + x + ',' + BASE + ')"><circle cx="0" cy="-53" r="7" fill="#fcd9b6" stroke="#9a3412" stroke-width="1.5"/><rect x="-7" y="-45" width="14" height="25" rx="4" fill="#2563eb"/>' + stroke('M-4,-20V-3M4,-20V-3', '#334155', 5) + '</g>';
  }
  function graph(day, picked, coloured) {
    var t = KL.svg.t, s = '';
    [3, 6, 9].forEach(function (v) { s += stroke('M54,' + model.yOf(v) + 'H392', '#cbd5e1', 2) + t(46, model.yOf(v) + 7, String(v), String(v), { size: 21, weight: 800, fill: '#334155', anchor: 'end' }); });
    s += stroke('M54,56V' + model.yOf(0) + 'H392', '#334155', 2.5) + stroke('M' + DAYS[day].map(function (d) { return model.xOf(d.hour) + ',' + model.yOf(d.uv); }).join('L'), '#334155', 4);
    DAYS[day].forEach(function (d) {
      var on = picked === d.hour;
      s += '<circle cx="' + model.xOf(d.hour) + '" cy="' + model.yOf(d.uv) + '" r="' + (on ? 10 : 7) + '" fill="' + (coloured ? model.bandOf(d.uv).color : on ? '#1d4ed8' : '#64748b') + '" stroke="' + (coloured ? '#0f172a' : '#ffffff') + '" stroke-width="2" data-point="' + d.hour + '"/>' +
        t(model.xOf(d.hour), 204, d.hour + 'h', d.hour + 'h', { size: 21, weight: 800, fill: '#0f172a' });
    });
    return s + t(224, 24, 'Chỉ số UV ngày ' + LETTER[day] + ' (giả sử)', 'UV Index, day ' + LETTER[day] + ' (assumed)', { size: 23, weight: 800, fill: '#6d28d9' });
  }
  function shadowScene(d) {
    var t = KL.svg.t, s = stroke('M10,' + BASE + 'H390', '#94a3b8', 3), p, i, a;
    if (!d) return s + person(200) + t(200, 394, 'Bóng dài bao nhiêu?', 'How long is the shadow?', { size: 23, weight: 800, fill: '#0f172a' });
    p = model.scene(d);
    s += stroke('M' + p.sunX.toFixed(1) + ',' + p.sunY.toFixed(1) + 'L' + p.end.toFixed(1) + ',' + BASE, '#f59e0b', 2.5, 'stroke-dasharray="6 6"');
    s += '<g transform="translate(' + p.sunX.toFixed(1) + ',' + p.sunY.toFixed(1) + ')" data-sun="' + p.sunX.toFixed(2) + ',' + p.sunY.toFixed(2) + '">';
    for (i = 0; i < 8; i++) { a = i * Math.PI / 4; s += stroke('M' + (14 * Math.cos(a)).toFixed(1) + ',' + (14 * Math.sin(a)).toFixed(1) + 'L' + (19 * Math.cos(a)).toFixed(1) + ',' + (19 * Math.sin(a)).toFixed(1), '#f59e0b', 3); }
    s += '<circle cx="0" cy="0" r="11" fill="#facc15" stroke="#d97706" stroke-width="2"/></g>' + stroke('M' + p.x + ',' + BASE + 'L' + p.end.toFixed(1) + ',' + BASE, '#475569', 9, 'data-shadow="' + p.x + ',' + p.end.toFixed(2) + '"') + person(p.x);
    return s + t(200, 394, d.hour + 'h: bóng ' + comma(d.shadowM) + ' m', d.hour + 'h: shadow ' + d.shadowM.toFixed(1) + ' m', { size: 23, weight: 800, fill: '#0f172a' });
  }

  function uvShadowWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg, h = ui.h;
    var view = 'shadow', parts = { shadow: { day: 0, hour: null, state: 'open' }, cover: { day: 0, choice: null, state: 'open' } };
    var NAMES = { shadow: ['Bóng ngắn nhất', 'Shortest shadow'], cover: ['Cách che chắn', 'Protection'] };
    var viewBtns = {};

    function group(role, label, labelEn, kids) {
      return h('div.wk-group', null, [ui.bi({ vi: label, en: labelEn }, 'span', 'wk-label'), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label + ' / ' + labelEn }, kids)]);
    }
    function say(vi, en) { ui.clear(msg).appendChild(ui.bi({ vi: vi, en: en }, 'span')); }

    var viewRow = group('view', 'Phần', 'Part', ['shadow', 'cover'].map(function (v) {
      return (viewBtns[v] = h('button', { type: 'button', 'data-value': v, 'aria-pressed': 'false', onclick: function () { view = v; intro(); render(); } }, ui.bi({ vi: NAMES[v][0], en: NAMES[v][1] })));
    }));
    var pic = S.create(400, 426, { maxWidth: 520, alt: { vi: 'Đồ thị chỉ số UV theo giờ và bóng của một người cao 1,6 m', en: 'Hourly UV Index graph and the shadow of a person 1.6 m tall' } });
    pic.setAttribute('data-role', 'picture');
    var choices = h('div', { 'data-role': 'choices' });
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    var nextPane = h('div', { 'data-role': 'next-pane' }, h('button.wk-btn', { type: 'button', 'data-role': 'next-day', onclick: nextDay }, ui.bi({ vi: 'Ngày khác', en: 'Another day' })));
    var readout = h('div.wk-readout', { 'data-role': 'readout' });
    var safety = ui.bi({ vi: 'So bóng dưới đất, không nhìn lên Mặt Trời.', en: 'Compare shadows on the ground; never look up at the Sun.' }, 'p', 'wk-label');
    var btns = {}, shown = '';

    function intro() {
      var p = parts[view];
      if (p.state === 'done') say(view === 'shadow' ? 'Phần này đã xong. Bấm từng giờ để xem bóng.' : 'Phần này đã xong.', view === 'shadow' ? 'This part is done. Press an hour to see its shadow.' : 'This part is done.');
      else if (p.state === 'wrong') say('Ngày này đã chọn rồi. Bấm “Ngày khác” để thử lại.', 'You have already chosen for this day. Press “Another day” to try again.');
      else if (view === 'shadow') say('Đọc đồ thị rồi đoán: giờ nào bóng ngắn nhất?', 'Read the graph, then predict: which hour has the shortest shadow?');
      else say('Lớp phải ra sân vào giờ UV cao nhất của ngày này. Che chắn thế nào cho đủ?', 'The class must go out at the hour with the highest UV on this day. Which protection is complete?');
    }
    function solve(p, task) { p.state = 'done'; if (ctx && ctx.done) ctx.done(task); }

    function pickHour(hr) {
      var p = parts.shadow, d = model.at(p.day, hr), vi = hr + ' giờ: UV ' + d.uv + ', bóng ' + comma(d.shadowM) + ' m', en = clock(hr) + ': UV ' + d.uv + ', shadow ' + d.shadowM.toFixed(1) + ' m';
      p.hour = hr;
      if (p.state === 'done') say(vi + '.', en + '.');
      else if (p.state === 'wrong') say(vi + '. Bấm “Ngày khác” để thử lại.', en + '. Press “Another day” to try again.');
      else if (hr === model.shortestShadowHour(p.day)) { solve(p, 'pick-shadow-warn'); say('Khớp dự đoán! ' + vi + ', ngắn nhất trong ngày.', 'As predicted! ' + en + ', the shortest of the day.'); }
      else {
        p.state = 'wrong';
        say('Khác dự đoán. ' + vi + ', chưa phải ngắn nhất. Bấm các giờ khác để so, rồi bấm “Ngày khác” để thử lại.', 'Not as predicted. ' + en + ', not the shortest. Press other hours to compare, then press “Another day” to try again.');
      }
      render();
    }
    function pickCover(id) {
      var p = parts.cover, c = COVERS[p.day].filter(function (x) { return x.id === id; })[0];
      if (p.state !== 'open') { intro(); return; }
      p.choice = id;
      if (!c.miss) { solve(p, 'pick-cover'); say('Đúng! Bóng râm che từ trên, áo dài che tay, mũ và kính che mặt và mắt. Kem dùng cho chỗ da còn hở.', 'Right! Shade covers from above, sleeves cover the arms, hat and sunglasses cover face and eyes. Sunscreen is for skin still bare.'); }
      else { p.state = 'wrong'; say('Chưa đủ: ' + c.miss[0] + '. Bấm “Ngày khác” để thử lại.', 'Not complete: ' + c.miss[1] + '. Press “Another day” to try again.'); }
      render();
    }
    function nextDay() {
      var p = parts[view];
      if (p.state !== 'wrong') return;
      p.day = (p.day + 1) % DAYS.length; p.hour = null; p.choice = null; p.state = 'open';
      intro(); render();
      var first = btns[Object.keys(btns)[0]]; if (first.focus) first.focus();   // the pressed button is hidden now
    }
    /* the buttons are built again only when the part or the day changes, so the keyboard focus stays */
    function build() {
      var key = view + parts[view].day;
      if (key === shown) return;
      shown = key; btns = {}; ui.clear(choices);
      if (view === 'shadow') choices.appendChild(group('hours', 'Chọn giờ', 'Choose an hour', DAYS[parts.shadow.day].map(function (d) {
        return (btns[d.hour] = h('button', { type: 'button', 'data-hour': String(d.hour), 'aria-pressed': 'false', onclick: function () { pickHour(d.hour); } }, ui.bi({ vi: d.hour + ' giờ', en: clock(d.hour) })));
      })));
      else choices.appendChild(group('covers', 'Chọn cách che', 'Choose protection', COVERS[parts.cover.day].map(function (c) {
        return (btns[c.id] = h('button', { type: 'button', 'data-cover': c.id, 'aria-pressed': 'false', onclick: function () { pickCover(c.id); } }, ui.bi({ vi: c.vi, en: c.en })));
      })));
    }
    function result(name) {
      var p = parts[name], done = p.state === 'done', hr = done && name === 'shadow' ? model.shortestShadowHour(p.day) : null;
      return name === 'shadow' ? ui.bi({ vi: 'Bóng ngắn nhất: ' + (done ? hr + ' giờ' : '?'), en: 'Shortest shadow: ' + (done ? clock(hr) : '?') }, 'span', 'wk-value')
        : ui.bi({ vi: 'Che chắn: ' + (done ? 'đủ' : '?'), en: 'Protection: ' + (done ? 'complete' : '?') }, 'span', 'wk-value');
    }
    function render() {
      var p = parts[view], all = parts.shadow.state === 'done' && parts.cover.state === 'done', two = view === 'shadow';
      build();
      pic.setAttribute('viewBox', '0 0 400 ' + (two ? 426 : 216));
      pic.innerHTML = graph(p.day, two ? p.hour : null, all) + (two ? shadowScene(p.hour === null ? null : model.at(p.day, p.hour)) : '');
      if (two) DAYS[p.day].forEach(function (d) {   // the same choice by touching the graph; keyboard users have the buttons below
        pic.appendChild(S.el('rect', { x: model.xOf(d.hour) - 24, y: 58, width: 48, height: 152, fill: '#ffffff', 'fill-opacity': 0, 'data-hit': String(d.hour), style: 'cursor:pointer', onclick: function () { pickHour(d.hour); } }));
      });
      Object.keys(viewBtns).forEach(function (v) { viewBtns[v].setAttribute('aria-pressed', v === view ? 'true' : 'false'); });
      Object.keys(btns).forEach(function (k) { btns[k].setAttribute('aria-pressed', String(two ? p.hour : p.choice) === k ? 'true' : 'false'); });
      nextPane.hidden = p.state !== 'wrong';
      ui.clear(readout).appendChild(result('shadow'));
      readout.appendChild(result('cover'));
    }

    [h('div.wk-controls', null, viewRow), pic, h('div.wk-controls', null, choices), msg, nextPane, readout, safety].forEach(function (n) { host.appendChild(n); });
    intro(); render();
  }

  uvShadowWidget.model = model;
  KL.registerWidget('b8-uv-index/uv-shadow-lab', uvShadowWidget);
})(typeof window !== 'undefined' ? window : globalThis);

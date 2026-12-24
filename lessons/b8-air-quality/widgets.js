/* b8-air-quality/widgets.js - Hourly VN_AQI chart: choose the cleanest hour, then the dirtiest hour and its band.
 * The time axis is to scale (same distance for every hour), as question b8aq-a3 asks of any chart.
 * Only the first choice of a day counts. A wrong choice is explained; the child then goes on to another assumed day.
 * Nothing tells the result before the choice; the colours of the bands appear when both parts are done.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  /* Three assumed days, measured at the same hours */
  var HOURS = [7, 10, 13, 15, 18, 21];
  var DAYS = [[165, 135, 85, 70, 155, 180], [162, 118, 72, 93, 215, 172], [135, 64, 82, 98, 122, 108]].map(function (list) {
    return list.map(function (v, i) { return { hour: HOURS[i], aqi: v }; });
  });
  /* Decision 1459/QĐ-TCMT, table 1: top value, name and RGB colour of each band */
  var LEVELS = [
    { id: 'good', max: 50, range: '0–50', vi: 'Tốt', en: 'Good', color: '#00e400' },
    { id: 'mod', max: 100, range: '51–100', vi: 'Trung bình', en: 'Moderate', color: '#ffff00' },
    { id: 'poor', max: 150, range: '101–150', vi: 'Kém', en: 'Poor', color: '#ff7e00' },
    { id: 'bad', max: 200, range: '151–200', vi: 'Xấu', en: 'Bad', color: '#ff0000' },
    { id: 'vbad', max: 300, range: '201–300', vi: 'Rất xấu', en: 'Very bad', color: '#8f3f97' },
    { id: 'haz', max: 500, range: '301–500', vi: 'Nguy hại', en: 'Hazardous', color: '#7e0023' }
  ];
  var BASE = 284;

  function edge(day, sign) { return DAYS[day].reduce(function (a, b) { return (b.aqi - a.aqi) * sign > 0 ? b : a; }); }
  var model = {
    DAYS: DAYS, HOURS: HOURS, LEVELS: LEVELS,
    levelOf: function (aqi) { return LEVELS.filter(function (l) { return aqi <= l.max; })[0]; },
    at: function (day, hour) { return DAYS[day].filter(function (d) { return d.hour === Number(hour); })[0]; },
    bestHour: function (day) { return edge(day || 0, -1).hour; },
    peakHour: function (day) { return edge(day || 0, 1).hour; },
    xOf: function (hour) { return +(68 + (hour - 7) * 21.4).toFixed(1); },
    yOf: function (aqi) { return BASE - aqi; }
  };
  var LETTER = ['A', 'B', 'C'];
  function clock(h) { return (h < 10 ? '0' : '') + h + ':00'; }

  /** The chart as markup. picked = chosen hour or null; coloured = points take the official band colours. */
  function chart(day, picked, coloured) {
    var t = KL.svg.t, s = '';
    [50, 100, 150, 200].forEach(function (v) {
      s += '<path d="M54,' + model.yOf(v) + 'H392" stroke="#cbd5e1" stroke-width="2" fill="none"/>' + t(48, model.yOf(v) + 7, String(v), String(v), { size: 21, weight: 800, fill: '#334155', anchor: 'end' });
    });
    s += '<path d="M54,56V' + BASE + 'H392" stroke="#334155" stroke-width="2.5" fill="none"/>' +
      '<path d="M' + DAYS[day].map(function (d) { return model.xOf(d.hour) + ',' + model.yOf(d.aqi); }).join('L') + '" stroke="#334155" stroke-width="4" fill="none" stroke-linejoin="round"/>';
    DAYS[day].forEach(function (d) {
      var on = picked === d.hour, col = coloured ? model.levelOf(d.aqi).color : on ? '#1d4ed8' : '#64748b';
      s += '<circle cx="' + model.xOf(d.hour) + '" cy="' + model.yOf(d.aqi) + '" r="' + (on ? 10 : 7) + '" fill="' + col + '" stroke="' + (coloured ? '#0f172a' : '#ffffff') + '" stroke-width="2" data-point="' + d.hour + '"/>' +
        t(model.xOf(d.hour), 310, d.hour + 'h', d.hour + 'h', { size: 21, weight: 800, fill: '#0f172a' });
    });
    return s + t(224, 24, 'VN_AQI ngày ' + LETTER[day] + ' (giả sử)', 'VN_AQI, day ' + LETTER[day] + ' (assumed)', { size: 23, weight: 800, fill: '#1d4ed8' });
  }

  function aqiDayWidget(host, ctx) {
    var ui = KL.ui, S = KL.svg, h = ui.h;
    var view = 'run', parts = { run: { day: 0, hour: null, state: 'open' }, peak: { day: 0, hour: null, level: null, state: 'open' } };
    var NAMES = { run: ['Giờ chạy', 'Running hour'], peak: ['Giờ cao nhất', 'Highest hour'] };
    var viewBtns = {}, hourBtns = {}, levelBtns = {};

    function group(role, label, labelEn, kids) {
      return h('div.wk-group', null, [ui.bi({ vi: label, en: labelEn }, 'span', 'wk-label'), h('div.wk-seg', { role: 'group', 'data-role': role, 'aria-label': label + ' / ' + labelEn }, kids)]);
    }
    function say(vi, en) { ui.clear(msg).appendChild(ui.bi({ vi: vi, en: en }, 'span')); }

    var viewRow = group('view', 'Phần', 'Part', ['run', 'peak'].map(function (v) {
      return (viewBtns[v] = h('button', { type: 'button', 'data-value': v, 'aria-pressed': 'false', onclick: function () { view = v; intro(); render(); } }, ui.bi({ vi: NAMES[v][0], en: NAMES[v][1] })));
    }));
    var pic = S.create(400, 322, { maxWidth: 520, alt: { vi: 'Biểu đồ VN_AQI theo giờ, trục giờ đúng tỉ lệ', en: 'Hourly VN_AQI chart, time axis to scale' } });
    pic.setAttribute('data-role', 'picture');
    var hourRow = group('hours', 'Chọn giờ', 'Choose an hour', HOURS.map(function (hr) {
      return (hourBtns[hr] = h('button', { type: 'button', 'data-hour': String(hr), 'aria-pressed': 'false', onclick: function () { pickHour(hr); } }, ui.bi({ vi: hr + ' giờ', en: clock(hr) })));
    }));
    var levelPane = h('div', { 'data-role': 'level-pane' }, group('levels', 'Giờ đó thuộc mức nào?', 'Which band is that hour in?', LEVELS.map(function (l) {
      return (levelBtns[l.id] = h('button', { type: 'button', 'data-level': l.id, 'aria-pressed': 'false', onclick: function () { pickLevel(l.id); } }, ui.bi({ vi: l.range + ' ' + l.vi, en: l.range + ' ' + l.en })));
    })));
    var msg = h('div.wk-msg', { 'data-role': 'msg', role: 'status', 'aria-live': 'polite' });
    var nextPane = h('div', { 'data-role': 'next-pane' }, h('button.wk-btn', { type: 'button', 'data-role': 'next-day', onclick: nextDay }, ui.bi({ vi: 'Ngày khác', en: 'Another day' })));
    var readout = h('div.wk-readout', { 'data-role': 'readout' });

    function intro() {
      var p = parts[view];
      if (p.state !== 'open') return again(p);
      if (view === 'run') say('Giờ nào VN_AQI thấp nhất? Đọc biểu đồ rồi chọn.', 'Which hour has the lowest VN_AQI? Read the chart, then choose.');
      else say('Giờ nào VN_AQI cao nhất? Chọn giờ, rồi chọn mức.', 'Which hour has the highest VN_AQI? Choose the hour, then its band.');
    }
    /* a part already answered: solved, or waiting for another day */
    function again(p) {
      if (p.state === 'done') say('Phần này đã xong. Bấm từng giờ để xem số đo.', 'This part is done. Press an hour to see its reading.');
      else say('Ngày này đã chọn rồi. Bấm “Ngày khác” để thử lại.', 'You have already chosen for this day. Press “Another day” to try again.');
    }
    function reading(d, p) {
      var wait = p.state === 'wrong';
      say(d.hour + ' giờ: VN_AQI ' + d.aqi + '.' + (wait ? ' Bấm “Ngày khác” để thử lại.' : ''), clock(d.hour) + ': VN_AQI ' + d.aqi + '.' + (wait ? ' Press “Another day” to try again.' : ''));
    }
    function solve(p, task) { p.state = 'done'; if (ctx && ctx.done) ctx.done(task); }

    function pickHour(hr) {
      var p = parts[view], d = model.at(p.day, hr);
      p.hour = hr;
      if (p.state !== 'open') reading(d, p);
      else if (view === 'peak') say('Đã chọn ' + hr + ' giờ. Giờ đó thuộc mức nào?', 'You chose ' + clock(hr) + '. Which band is it in?');
      else if (hr === model.bestHour(p.day)) {
        solve(p, 'pick-run');
        say('Đúng! ' + hr + ' giờ có VN_AQI ' + d.aqi + ', thấp nhất trong các giờ đã đo. Bạn nào hay ho, khó thở thì vẫn chạy nhẹ và để ý sức khoẻ.',
          'Right! At ' + clock(hr) + ' VN_AQI is ' + d.aqi + ', the lowest of the measured hours. Anyone who often coughs or gets breathless should still go easy and watch how they feel.');
      } else {
        p.state = 'wrong';
        say('Con chọn ' + hr + ' giờ, VN_AQI ' + d.aqi + '. Có giờ thấp hơn. Xem lại biểu đồ, rồi bấm “Ngày khác” để thử với số liệu mới.',
          'You chose ' + clock(hr) + ', VN_AQI ' + d.aqi + '. Another hour was lower. Look at the chart again, then press “Another day” for new data.');
      }
      render();
    }

    function pickLevel(id) {
      var p = parts.peak, d, l;
      if (p.state !== 'open') { again(p); return; }
      if (p.hour === null) { say('Chọn giờ trước, rồi mới chọn mức.', 'Choose the hour first, then its band.'); return; }
      p.level = id; d = model.at(p.day, p.hour); l = LEVELS.filter(function (x) { return x.id === id; })[0];
      if (p.hour !== model.peakHour(p.day)) {
        p.state = 'wrong';
        say('Con chọn ' + p.hour + ' giờ, VN_AQI ' + d.aqi + '. Có giờ cao hơn. Bấm “Ngày khác” để thử lại.', 'You chose ' + clock(p.hour) + ', VN_AQI ' + d.aqi + '. Another hour was higher. Press “Another day” to try again.');
      } else if (l !== model.levelOf(d.aqi)) {
        p.state = 'wrong';
        say('Đúng giờ cao nhất: ' + p.hour + ' giờ, VN_AQI ' + d.aqi + '. Nhưng ' + d.aqi + ' không nằm trong ' + l.range + '. Bấm “Ngày khác” để thử lại.',
          'That is the highest hour: ' + clock(p.hour) + ', VN_AQI ' + d.aqi + '. But ' + d.aqi + ' is not in ' + l.range + '. Press “Another day” to try again.');
      } else {
        solve(p, 'pick-peak');
        say('Đúng! ' + p.hour + ' giờ có VN_AQI ' + d.aqi + ', cao nhất trong ngày. Số này nằm trong ' + l.range + ': mức ' + l.vi + '.',
          'Right! At ' + clock(p.hour) + ' VN_AQI is ' + d.aqi + ', the highest of the day. It lies in ' + l.range + ': ' + l.en + '.');
      }
      render();
    }

    function nextDay() {
      var p = parts[view];
      if (p.state !== 'wrong') return;
      p.day = (p.day + 1) % DAYS.length; p.hour = null; p.level = null; p.state = 'open';
      intro(); render();
      if (hourBtns[HOURS[0]].focus) hourBtns[HOURS[0]].focus();   // the pressed button is hidden now
    }

    function result(name) {
      var p = parts[name], vi = '?', en = '?';
      if (p.state === 'done') {
        var d = model.at(p.day, name === 'run' ? model.bestHour(p.day) : model.peakHour(p.day)), l = model.levelOf(d.aqi);
        vi = d.hour + ' giờ, ' + d.aqi + (name === 'peak' ? ', ' + l.vi : ''); en = clock(d.hour) + ', ' + d.aqi + (name === 'peak' ? ', ' + l.en : '');
      }
      return ui.bi({ vi: (name === 'run' ? 'Thấp nhất: ' : 'Cao nhất: ') + vi, en: (name === 'run' ? 'Lowest: ' : 'Highest: ') + en }, 'span', 'wk-value');
    }

    function render() {
      var p = parts[view], all = parts.run.state === 'done' && parts.peak.state === 'done';
      pic.innerHTML = chart(p.day, p.hour, all);
      HOURS.forEach(function (hr) {   // the same choice by touching the chart; keyboard users have the buttons below
        pic.appendChild(S.el('rect', { x: model.xOf(hr) - 21, y: 58, width: 42, height: 260, fill: '#ffffff', 'fill-opacity': 0, 'data-hit': String(hr), style: 'cursor:pointer', onclick: function () { pickHour(hr); } }));
        hourBtns[hr].setAttribute('aria-pressed', p.hour === hr ? 'true' : 'false');
      });
      Object.keys(viewBtns).forEach(function (v) { viewBtns[v].setAttribute('aria-pressed', v === view ? 'true' : 'false'); });
      Object.keys(levelBtns).forEach(function (id) { levelBtns[id].setAttribute('aria-pressed', parts.peak.level === id ? 'true' : 'false'); });
      levelPane.hidden = view !== 'peak';
      nextPane.hidden = p.state !== 'wrong';
      ui.clear(readout).appendChild(result('run'));
      readout.appendChild(result('peak'));
    }

    [h('div.wk-controls', null, viewRow), pic, h('div.wk-controls', null, hourRow), levelPane, msg, nextPane, readout].forEach(function (n) { host.appendChild(n); });
    intro(); render();
  }

  aqiDayWidget.model = model;
  aqiDayWidget.chart = chart;
  KL.registerWidget('b8-air-quality/aqi-day-lab', aqiDayWidget);
})(typeof window !== 'undefined' ? window : globalThis);

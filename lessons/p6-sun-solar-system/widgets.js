/* p6-sun-solar-system/planet-order — Xếp 8 hành tinh từ gần đến xa Mặt Trời (KHTN 6, Bài 54)
 * Pure model: planetOrder(), checkOrder(ids)
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var PLANETS = [
    { id: 'mercury', name: { vi: 'Thuỷ tinh', en: 'Mercury' }, au: '0,39 AU', zone: 'inner' },
    { id: 'venus',   name: { vi: 'Kim tinh', en: 'Venus' },   au: '0,72 AU', zone: 'inner' },
    { id: 'earth',   name: { vi: 'Trái Đất', en: 'Earth' },   au: '1 AU',    zone: 'inner' },
    { id: 'mars',    name: { vi: 'Hoả tinh', en: 'Mars' },    au: '1,52 AU', zone: 'inner' },
    { id: 'jupiter', name: { vi: 'Mộc tinh', en: 'Jupiter' }, au: '5,20 AU', zone: 'outer' },
    { id: 'saturn',  name: { vi: 'Thổ tinh', en: 'Saturn' },  au: '9,54 AU', zone: 'outer' },
    { id: 'uranus',  name: { vi: 'Thiên Vương tinh', en: 'Uranus' },  au: '19,2 AU',  zone: 'outer' },
    { id: 'neptune', name: { vi: 'Hải Vương tinh', en: 'Neptune' }, au: '30,07 AU', zone: 'outer' }
  ];

  var BY_ID = {};
  PLANETS.forEach(function (p) { BY_ID[p.id] = p; });

  function planetOrder() {
    return PLANETS.map(function (p) { return p; });
  }

  function checkOrder(ids) {
    if (!Array.isArray(ids) || ids.length !== PLANETS.length) {
      return { exact: false, correctCount: 0 };
    }
    var ok = 0;
    for (var i = 0; i < PLANETS.length; i++) {
      if (ids[i] === PLANETS[i].id) ok++;
    }
    return { exact: ok === PLANETS.length, correctCount: ok };
  }

  function mount(host, ctx) {
    var ui = KL.ui, h = ui.h, bi = ui.bi;
    ui.addStyle('p6-ss-order',
      '.p6ss-wrap{display:flex;flex-direction:column;gap:10px;font-family:inherit}' +
      '.p6ss-list{display:flex;flex-direction:column;gap:6px}' +
      '.p6ss-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:10px;border:1.5px solid #cbd5e1;background:#fff}' +
      '.p6ss-row.ok{border-color:#16a34a;background:#f0fdf4}' +
      '.p6ss-row.bad{border-color:#ea580c;background:#fff7ed}' +
      '.p6ss-ctrl{display:flex;gap:4px}' +
      '.p6ss-btn{padding:4px 9px;border-radius:7px;border:1.5px solid #94a3b8;background:#f8fafc;cursor:pointer;font-weight:700}' +
      '.p6ss-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.p6ss-msg{padding:10px 12px;border-radius:10px;background:#eff6ff;border:1.5px solid #2563eb;font-weight:700}'
    );

    var cur = ['venus', 'mercury', 'earth', 'mars', 'saturn', 'jupiter', 'uranus', 'neptune'];
    var checked = false;
    var moves = 0;

    var wrap = h('div.p6ss-wrap');
    var listBox = h('div.p6ss-list');
    var bar = h('div.p6ss-bar');
    var msgBox = h('div');
    wrap.appendChild(listBox);
    wrap.appendChild(bar);
    wrap.appendChild(msgBox);
    host.appendChild(wrap);

    function swap(i, j) {
      if (j < 0 || j >= cur.length) return;
      var tmp = cur[i];
      cur[i] = cur[j];
      cur[j] = tmp;
      moves++;
      checked = false;
      if (moves >= 1 && ctx && ctx.completeTask) ctx.completeTask('try-move');
      var r = checkOrder(cur);
      if (r.exact && ctx && ctx.completeTask) ctx.completeTask('solve-order');
      draw();
    }

    function doCheck() {
      checked = true;
      var r = checkOrder(cur);
      if (ctx && ctx.completeTask) ctx.completeTask('try-move');
      if (r.exact && ctx && ctx.completeTask) ctx.completeTask('solve-order');
      draw();
    }

    function doSolve() {
      cur = PLANETS.map(function (p) { return p.id; });
      checked = true;
      if (ctx && ctx.completeTask) {
        ctx.completeTask('try-move');
        ctx.completeTask('solve-order');
      }
      draw();
    }

    function draw() {
      ui.clear(listBox);
      cur.forEach(function (id, idx) {
        var p = BY_ID[id];
        var isRight = PLANETS[idx].id === id;
        var cls = 'p6ss-row' + (checked ? (isRight ? ' ok' : ' bad') : '');
        var row = h('div.' + cls);
        row.appendChild(h('div', { style: 'font-weight:700' },
          bi({ vi: (idx + 1) + '. ' + p.name.vi + ' (' + p.au + ')', en: (idx + 1) + '. ' + p.name.en + ' (' + p.au + ')' }, 'span')));
        var ctrl = h('div.p6ss-ctrl');
        ctrl.appendChild(h('button.p6ss-btn', {
          type: 'button',
          onClick: function () { swap(idx, idx - 1); }
        }, bi({ vi: 'Lên', en: 'Up' }, 'span')));
        ctrl.appendChild(h('button.p6ss-btn', {
          type: 'button',
          onClick: function () { swap(idx, idx + 1); }
        }, bi({ vi: 'Xuống', en: 'Down' }, 'span')));
        row.appendChild(ctrl);
        listBox.appendChild(row);
      });

      ui.clear(bar);
      bar.appendChild(h('button.p6ss-btn', {
        type: 'button',
        onClick: doCheck
      }, bi({ vi: 'Kiểm tra thứ tự', en: 'Check order' }, 'span')));
      bar.appendChild(h('button.p6ss-btn', {
        type: 'button',
        onClick: doSolve
      }, bi({ vi: 'Xem thứ tự chuẩn', en: 'Show exact order' }, 'span')));

      ui.clear(msgBox);
      if (checked) {
        var r = checkOrder(cur);
        msgBox.appendChild(h('div.p6ss-msg', {},
          bi(r.exact
            ? { vi: 'Chính xác cả 8/8 hành tinh từ gần đến xa Mặt Trời!', en: 'All 8/8 planets are in exact order from the Sun!' }
            : { vi: 'Đang đúng ' + r.correctCount + '/8 vị trí — hãy đổi chỗ các hành tinh tô cam!', en: r.correctCount + '/8 in place—swap the orange rows!' },
            'span')));
      }
    }

    draw();
  }

  mount.model = {
    PLANETS: PLANETS,
    planetOrder: planetOrder,
    checkOrder: checkOrder
  };

  KL.registerWidget('p6-sun-solar-system/planet-order', mount);
})(typeof window !== 'undefined' ? window : globalThis);

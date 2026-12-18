/* s3-pet-food/pet-scale - Interactive pet food gram calculator & bag remainder visualizer.
 * Assumed daily rations: cat 80 g/day, rabbit 120 g hay/day; 1 kg = 1000 g.
 * Rule 19, 20, 21 safe: lowercase onclick, ctx.done, array children in h(), class: not className:,
 * SVG font-size >= 18 in viewBox 380x210, decimal comma in VI.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var DIET = {
    cat: { meat: true, fish: true, hay: false, chocolate: false, salty: false },
    rabbit: { hay: true, greens: true, carrotTreat: true, meat: false, chocolate: false },
    chicken: { grain: true, greens: true, insects: true, chocolate: false }
  };

  function weekGrams(perDay) {
    return Number(perDay) * 7;
  }

  function daysFromBag(bagG, perDay) {
    var p = Number(perDay);
    if (!(p > 0)) return 0;
    return Math.floor(Number(bagG) / p);
  }

  function eats(animal, food) {
    var d = DIET[animal];
    return Boolean(d && d[food]);
  }

  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'week') {
      return Number(answer) === weekGrams(task.perDay);
    }
    if (task.kind === 'safe') {
      return Boolean(answer) === eats(task.animal, task.food);
    }
    return false;
  }

  var model = {
    weekGrams: weekGrams,
    daysFromBag: daysFromBag,
    eats: eats,
    check: check
  };

  function widget(host, ctx) {
    var ui = KL.ui;
    var S = KL.svg;
    ui.addStyle('s3pf-style',
      '.s3pf-box{display:grid;gap:12px}.s3pf-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.s3pf-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.s3pf-btn.on{background:#c2410c;color:#fff;border-color:#c2410c}' +
      '.s3pf-card{padding:10px 12px;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1}' +
      '.s3pf-ok{color:#15803d;font-weight:700}.s3pf-no{color:#dc2626;font-weight:700}');

    var perDay = 80, days = 7, bagG = 1000;
    var rootEl = ui.h('div', { class: 's3pf-box' });

    var gRow = ui.h('div', { class: 's3pf-row' });
    var gBtns = [];
    [50, 80, 100, 120].forEach(function (g) {
      var b = ui.h('button', {
        class: 's3pf-btn', type: 'button', 'data-g': String(g),
        onclick: function () {
          perDay = g;
          update();
        }
      }, [g + ' g']);
      gBtns.push({ g: g, el: b });
      gRow.appendChild(b);
    });

    var dRow = ui.h('div', { class: 's3pf-row' });
    var dBtns = [];
    [1, 5, 7].forEach(function (d) {
      var b = ui.h('button', {
        class: 's3pf-btn', type: 'button', 'data-days': String(d),
        onclick: function () {
          days = d;
          update();
        }
      }, [ui.bi({ vi: d + ' ngày', en: d + (d === 1 ? ' day' : ' days') })]);
      dBtns.push({ d: d, el: b });
      dRow.appendChild(b);
    });

    var svgHost = ui.h('div');
    var readout = ui.h('div', { class: 's3pf-card' });

    /* Task 3: Cat 80 g/day for 7 days = 560 g */
    var q1Row = ui.h('div', { class: 's3pf-row' });
    var q1Msg = ui.h('div');
    [560, 87, 640].forEach(function (val) {
      var b = ui.h('button', {
        class: 's3pf-btn', type: 'button', 'data-q1': String(val),
        onclick: function () {
          var ok = check({ kind: 'week', perDay: 80 }, val);
          ui.clear(q1Msg);
          if (ok) {
            ctx.done('check-week');
            q1Msg.appendChild(ui.bi({ vi: 'Đúng! 80 × 7 = 560 g.', en: 'Right! 80 × 7 = 560 g.' }, 'span', 's3pf-ok'));
          } else {
            q1Msg.appendChild(ui.bi({ vi: 'Nhân 80 g với 7 ngày: 80 × 7 = 560 g.', en: 'Multiply 80 g by 7 days: 80 × 7 = 560 g.' }, 'span', 's3pf-no'));
          }
        }
      }, [val + ' g']);
      q1Row.appendChild(b);
    });

    /* Task 4: Safe food check - chocolate for cat? -> No */
    var q2Row = ui.h('div', { class: 's3pf-row' });
    var q2Msg = ui.h('div');
    [
      [false, 'no', { vi: 'Không, sô-cô-la có hại cho mèo', en: 'No, chocolate harms cats' }],
      [true, 'yes', { vi: 'Có, mèo ăn được mọi đồ ngọt', en: 'Yes, cats eat any sweets' }]
    ].forEach(function (it) {
      var b = ui.h('button', {
        class: 's3pf-btn', type: 'button', 'data-q2': it[1],
        onclick: function () {
          var ok = check({ kind: 'safe', animal: 'cat', food: 'chocolate' }, it[0]);
          ui.clear(q2Msg);
          if (ok) {
            ctx.done('check-safe');
            q2Msg.appendChild(ui.bi({ vi: 'Chuẩn! Không cho thú cưng ăn sô-cô-la hay đồ mặn của người.', en: 'Exact! Never feed pets chocolate or salty human food.' }, 'span', 's3pf-ok'));
          } else {
            q2Msg.appendChild(ui.bi({ vi: 'Sô-cô-la chứa chất gây hại cho mèo và chó.', en: 'Chocolate contains substances harmful to cats and dogs.' }, 'span', 's3pf-no'));
          }
        }
      }, [ui.bi(it[2])]);
      q2Row.appendChild(b);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chọn lượng thức ăn mỗi ngày (giả sử):', en: '1. Pick daily food amount (assumed):' }, 'div'));
    rootEl.appendChild(gRow);
    rootEl.appendChild(ui.bi({ vi: '2. Chọn số ngày ăn:', en: '2. Pick number of days:' }, 'div'));
    rootEl.appendChild(dRow);
    rootEl.appendChild(svgHost);
    rootEl.appendChild(readout);
    rootEl.appendChild(ui.bi({ vi: '3. Mèo ăn 80 g/ngày. Trong 1 tuần (7 ngày) cần bao nhiêu gam?', en: '3. A cat eats 80 g/day. How many grams for 1 week (7 days)?' }, 'div'));
    rootEl.appendChild(q1Row);
    rootEl.appendChild(q1Msg);
    rootEl.appendChild(ui.bi({ vi: '4. Có nên cho mèo ăn sô-cô-la của người không?', en: '4. Should you feed a cat human chocolate?' }, 'div'));
    rootEl.appendChild(q2Row);
    rootEl.appendChild(q2Msg);
    host.appendChild(rootEl);

    function drawSvg() {
      ui.clear(svgHost);
      var used = perDay * days;
      var left = Math.max(0, bagG - used);
      var leftH = Math.round((left / bagG) * 116);
      var svg = S.create(380, 210, { alt: { vi: 'Túi 1 kg (1 000 g): đã dùng ' + used + ' g, còn ' + left + ' g.', en: '1 kg (1000 g) bag: used ' + used + ' g, left ' + left + ' g.' } });
      svg.appendChild(S.el('rect', { x: 0, y: 0, width: 380, height: 210, rx: 14, fill: '#f8fafc', stroke: '#cbd5e1', 'stroke-width': 2 }));
      /* 1 kg Bag on left */
      svg.appendChild(S.el('rect', { x: 34, y: 50, width: 108, height: 120, rx: 12, fill: '#fff', stroke: '#c2410c', 'stroke-width': 2.5 }));
      if (leftH > 0) {
        svg.appendChild(S.el('rect', { x: 36, y: 168 - leftH, width: 104, height: leftH, rx: 8, fill: '#fed7aa' }));
      }
      svg.appendChild(S.el('text', { x: 88, y: 36, 'text-anchor': 'middle', 'font-size': 19, 'font-weight': 800, fill: '#c2410c', text: '1 kg = 1 000 g' }));
      svg.appendChild(S.el('text', { x: 88, y: 118, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#1e293b', text: left + ' g' }));
      /* Bowl on right */
      svg.appendChild(S.el('path', { d: 'M210,126 L346,126 L332,166 L224,166 Z', fill: '#dbeafe', stroke: '#1d4ed8', 'stroke-width': 2.5 }));
      svg.appendChild(S.el('text', { x: 278, y: 84, 'text-anchor': 'middle', 'font-size': 24, 'font-weight': 800, fill: '#1d4ed8', text: used + ' g' }));
      svg.appendChild(S.el('text', { x: 278, y: 112, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 700, fill: '#334155', text: perDay + ' × ' + days }));
      svgHost.appendChild(svg);
    }

    function update() {
      if (perDay === 80 && days === 7) ctx.done('try-cat-week');
      if (perDay === 120 && days === 7) ctx.done('try-rabbit-week');
      render();
    }

    function render() {
      gBtns.forEach(function (it) { it.el.className = 's3pf-btn' + (it.g === perDay ? ' on' : ''); });
      dBtns.forEach(function (it) { it.el.className = 's3pf-btn' + (it.d === days ? ' on' : ''); });
      drawSvg();
      var used = perDay * days;
      var left = bagG - used;
      var fullDays = daysFromBag(bagG, perDay);
      ui.clear(readout);
      readout.appendChild(ui.bi({
        vi: perDay + ' g × ' + days + ' ngày = ' + used + ' g. Túi 1 kg (1 000 g) còn ' + left + ' g (đủ ăn tròn ' + fullDays + ' ngày).',
        en: perDay + ' g × ' + days + ' days = ' + used + ' g. A 1 kg (1000 g) bag has ' + left + ' g left (lasts ' + fullDays + ' full days).'
      }, 'strong'));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('s3-pet-food/pet-scale', widget);
})(typeof window !== 'undefined' ? window : globalThis);

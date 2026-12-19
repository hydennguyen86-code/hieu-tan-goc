/* b7-seed-germination/seed-lab - Deterministic mung-bean germination & event classification lab.
 * Rule 19 safe: never calls .children.forEach / .childNodes.forEach / .children.pop.
 * No Math.random(): fixed assumed experimental counts (giả sử) out of 20 seeds per cup.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  var TOTAL = 20;
  var CUPS = {
    moist:   { id: 'moist',   sprouted: 18, total: TOTAL, event: 'random',     vi: 'Cốc A: Đủ ẩm, thoáng, 28 °C', en: 'Cup A: Moist, airy, 28 °C' },
    dry:     { id: 'dry',     sprouted: 0,  total: TOTAL, event: 'random',     vi: 'Cốc B: Khô, không tưới',      en: 'Cup B: Dry, no water' },
    flooded: { id: 'flooded', sprouted: 2,  total: TOTAL, event: 'random',     vi: 'Cốc C: Ngập nước hoàn toàn',  en: 'Cup C: Fully submerged' },
    cold:    { id: 'cold',    sprouted: 3,  total: TOTAL, event: 'random',     vi: 'Cốc D: Ẩm trong tủ lạnh 4 °C', en: 'Cup D: Moist in 4 °C fridge' },
    boiled:  { id: 'boiled',  sprouted: 0,  total: TOTAL, event: 'impossible', vi: 'Cốc E: Hạt đã luộc chín',     en: 'Cup E: Boiled seeds' }
  };

  function sprouted(condition) {
    var c = CUPS[condition];
    return c ? c.sprouted : 0;
  }

  function ratio(cup) {
    var c = typeof cup === 'string' ? CUPS[cup] : cup;
    if (!c || !c.total) return 0;
    return Math.round((c.sprouted / c.total) * 100) / 100;
  }

  function eventType(cup) {
    if (cup === 'lte20') return 'certain';
    var c = typeof cup === 'string' ? CUPS[cup] : cup;
    return c ? c.event : 'random';
  }

  function check(task, answer) {
    if (!task) return false;
    if (task.kind === 'rank') {
      return String(answer) === 'moist';
    }
    if (task.kind === 'eventType') {
      return String(answer) === eventType(task.cup);
    }
    if (task.kind === 'ratioPct') {
      return Number(answer) === Math.round(ratio(task.cup) * 100);
    }
    return false;
  }

  var model = {
    TOTAL: TOTAL,
    CUPS: CUPS,
    sprouted: sprouted,
    ratio: ratio,
    eventType: eventType,
    check: check
  };

  function widget(host, api) {
    var ui = KL.ui;
    ui.addStyle('b7sg-style',
      '.b7sg-box{display:grid;gap:12px}.b7sg-row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}' +
      '.b7sg-btn{padding:8px 12px;border-radius:10px;border:2px solid #cbd5e1;background:#fff;font-weight:700;cursor:pointer}' +
      '.b7sg-btn.on{background:#15803d;color:#fff;border-color:#15803d}' +
      '.b7sg-card{padding:10px 12px;border-radius:12px;background:#f8fafc;border:1.5px solid #cbd5e1}' +
      '.b7sg-ok{color:#15803d;font-weight:700}.b7sg-no{color:#dc2626;font-weight:700}');

    var selected = 'moist';
    var rootEl = ui.h('div.b7sg-box');
    var cupRow = ui.h('div.b7sg-row');
    var cupBtns = [];

    ['moist', 'dry', 'flooded', 'cold', 'boiled'].forEach(function (key) {
      var c = CUPS[key];
      var b = ui.h('button.b7sg-btn', {
        type: 'button', 'data-cup': key,
        onclick: function () {
          selected = key;
          if (key === 'moist') api.done('test-moist');
          if (key === 'flooded') api.done('test-flood');
          render();
        }
      }, ui.bi({ vi: c.vi, en: c.en }));
      cupBtns.push({ id: key, el: b });
      cupRow.appendChild(b);
    });

    var infoCard = ui.h('div.b7sg-card');

    /* Check 1: highest experimental ratio */
    var rankRow = ui.h('div.b7sg-row');
    var rankMsg = ui.h('div');
    [
      ['moist', { vi: 'Cốc A (Đủ ẩm)', en: 'Cup A (Moist)' }],
      ['flooded', { vi: 'Cốc C (Ngập nước)', en: 'Cup C (Flooded)' }],
      ['cold', { vi: 'Cốc D (Tủ lạnh)', en: 'Cup D (Cold)' }]
    ].forEach(function (it) {
      var b = ui.h('button.b7sg-btn', {
        type: 'button', 'data-rank': it[0],
        onclick: function () {
          var ok = check({ kind: 'rank' }, it[0]);
          ui.clear(rankMsg);
          if (ok) {
            api.done('check-rank');
            rankMsg.appendChild(ui.bi({ vi: 'Đúng! Cốc A (18/20 = 90%) cao nhất vì có đủ ẩm, ô-xi và ấm.', en: 'Right! Cup A (18/20 = 90%) is highest.' }, 'span', 'b7sg-ok'));
          } else {
            rankMsg.appendChild(ui.bi({ vi: 'Chưa đúng, thử so lại tỉ lệ thực nghiệm các cốc.', en: 'Try again: compare each cup\'s ratio.' }, 'span', 'b7sg-no'));
          }
        }
      }, ui.bi(it[1]));
      rankRow.appendChild(b);
    });

    /* Check 2: classify boiled seed event */
    var evRow = ui.h('div.b7sg-row');
    var evMsg = ui.h('div');
    [
      ['certain', { vi: 'Biến cố chắc chắn', en: 'Certain event' }],
      ['random', { vi: 'Biến cố ngẫu nhiên', en: 'Random event' }],
      ['impossible', { vi: 'Biến cố không thể', en: 'Impossible event' }]
    ].forEach(function (it) {
      var b = ui.h('button.b7sg-btn', {
        type: 'button', 'data-ev': it[0],
        onclick: function () {
          var ok = check({ kind: 'eventType', cup: 'boiled' }, it[0]);
          ui.clear(evMsg);
          if (ok) {
            api.done('check-event');
            evMsg.appendChild(ui.bi({ vi: 'Chuẩn! Hạt luộc chín đã chết phôi nên là biến cố không thể.', en: 'Exact! A boiled seed has a dead embryo, so it is impossible.' }, 'span', 'b7sg-ok'));
          } else {
            evMsg.appendChild(ui.bi({ vi: 'Nghĩ lại: phôi hạt luộc chín đã chết, có bao giờ nảy mầm được không?', en: 'Think: can a boiled seed with a dead embryo ever sprout?' }, 'span', 'b7sg-no'));
          }
        }
      }, ui.bi(it[1]));
      evRow.appendChild(b);
    });

    rootEl.appendChild(ui.bi({ vi: '1. Chọn điều kiện cốc (mỗi cốc gieo 20 hạt, số giả sử sau 3 ngày):', en: '1. Pick a cup condition (20 seeds each, assumed counts after 3 days):' }, 'div'));
    rootEl.appendChild(cupRow);
    rootEl.appendChild(infoCard);
    rootEl.appendChild(ui.bi({ vi: '2. Cốc nào có tỉ lệ thực nghiệm nảy mầm cao nhất?', en: '2. Which cup has the highest experimental sprouting ratio?' }, 'div'));
    rootEl.appendChild(rankRow);
    rootEl.appendChild(rankMsg);
    rootEl.appendChild(ui.bi({ vi: '3. Biến cố "Hạt ở Cốc E (đã luộc chín) nảy mầm" thuộc loại nào?', en: '3. What type of event is "A seed in Cup E (boiled) sprouts"?' }, 'div'));
    rootEl.appendChild(evRow);
    rootEl.appendChild(evMsg);
    host.appendChild(rootEl);

    function render() {
      cupBtns.forEach(function (it) {
        it.el.className = 'b7sg-btn' + (it.id === selected ? ' on' : '');
      });
      var c = CUPS[selected];
      var pct = Math.round(ratio(c) * 100);
      var evVi = c.event === 'impossible' ? 'Biến cố không thể (phôi chết)' : 'Biến cố ngẫu nhiên';
      var evEn = c.event === 'impossible' ? 'Impossible event (dead embryo)' : 'Random event';
      ui.clear(infoCard);
      infoCard.appendChild(ui.bi({
        vi: c.vi + ' → Nảy mầm (giả sử): ' + c.sprouted + '/' + c.total + ' (' + pct + '%) · ' + evVi + '.',
        en: c.en + ' → Sprouted (assumed): ' + c.sprouted + '/' + c.total + ' (' + pct + '%) · ' + evEn + '.'
      }, 'strong'));
    }

    render();
  }

  widget.model = model;
  KL.registerWidget('b7-seed-germination/seed-lab', widget);
})(typeof window !== 'undefined' ? window : globalThis);

/* Widget: s3-family-relatives/family-tree — Sơ đồ họ hàng nội, ngoại (TN&XH 3 · Bài 1) */
(function (root) {
  'use strict';
  var KL = root.KL;

  var CARDS = [
    { id: 'ong-noi', side: 'paternal', vi: 'Ông nội (bố của bố)', en: 'Paternal grandfather (dad’s dad)' },
    { id: 'ba-noi', side: 'paternal', vi: 'Bà nội (mẹ của bố)', en: 'Paternal grandmother (dad’s mom)' },
    { id: 'co', side: 'paternal', vi: 'Cô (em gái của bố)', en: 'Aunt Co (dad’s younger sister)' },
    { id: 'chu', side: 'paternal', vi: 'Chú (em trai của bố)', en: 'Uncle Chu (dad’s younger brother)' },
    { id: 'ong-ngoai', side: 'maternal', vi: 'Ông ngoại (bố của mẹ)', en: 'Maternal grandfather (mom’s dad)' },
    { id: 'ba-ngoai', side: 'maternal', vi: 'Bà ngoại (mẹ của mẹ)', en: 'Maternal grandmother (mom’s mom)' },
    { id: 'di', side: 'maternal', vi: 'Dì (em gái của mẹ)', en: 'Aunt Di (mom’s younger sister)' },
    { id: 'cau', side: 'maternal', vi: 'Cậu (em trai của mẹ)', en: 'Uncle Cau (mom’s younger brother)' }
  ];

  var TASKS = [
    { id: 't-paternal', text: { vi: 'Xếp đủ 4 thẻ họ nội (bên bố)', en: 'Sort all 4 dad’s-side relative cards' } },
    { id: 't-maternal', text: { vi: 'Xếp đủ 4 thẻ họ ngoại (bên mẹ)', en: 'Sort all 4 mom’s-side relative cards' } },
    { id: 't-all', text: { vi: 'Hoàn thành cả sơ đồ họ hàng không nhầm thẻ nào', en: 'Complete the whole chart with zero mistakes' } }
  ];

  function cards() {
    return CARDS.map(function (c) { return { id: c.id, side: c.side, vi: c.vi, en: c.en }; });
  }

  function side(id) {
    var f = CARDS.find(function (c) { return c.id === id; });
    return f ? f.side : null;
  }

  function check(placement) {
    placement = placement || {};
    var right = 0, wrong = [];
    CARDS.forEach(function (c) {
      if (placement[c.id] === c.side) right++;
      else if (placement[c.id]) wrong.push(c.id);
    });
    return { right: right, total: CARDS.length, wrong: wrong, allCorrect: right === CARDS.length && wrong.length === 0 };
  }

  function tasksDone(placement) {
    placement = placement || {};
    var done = {};
    var patOk = CARDS.filter(function (c) { return c.side === 'paternal'; }).every(function (c) { return placement[c.id] === 'paternal'; });
    var matOk = CARDS.filter(function (c) { return c.side === 'maternal'; }).every(function (c) { return placement[c.id] === 'maternal'; });
    if (patOk) done['t-paternal'] = true;
    if (matOk) done['t-maternal'] = true;
    if (patOk && matOk) done['t-all'] = true;
    return done;
  }

  var model = { TASKS: TASKS, cards: cards, side: side, check: check, tasksDone: tasksDone };

  function widget(container, ctx) {
    var placement = {};

    function render() {
      var res = check(placement);
      if (ctx && ctx.onTask) {
        var done = tasksDone(placement);
        Object.keys(done).forEach(function (tid) { ctx.onTask(tid); });
      }
      var rows = CARDS.map(function (c) {
        var cur = placement[c.id];
        var isRight = cur === c.side;
        var badge = !cur ? '' : (isRight ? ' ✓' : ' ✗');
        var border = !cur ? '#cbd5e1' : (isRight ? '#16a34a' : '#dc2626');
        return '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;border:2px solid ' + border + ';background:#fff;margin-bottom:6px;">' +
          '<div><div style="font-weight:700;color:#0f172a;">' + c.vi + badge + '</div><div style="font-size:12px;color:#475569;">' + c.en + '</div></div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button data-id="' + c.id + '" data-side="paternal" style="padding:5px 9px;border-radius:7px;border:1px solid #2563eb;background:' + (cur === 'paternal' ? '#dbeafe' : '#f8fafc') + ';font-weight:700;cursor:pointer;">Họ nội</button>' +
            '<button data-id="' + c.id + '" data-side="maternal" style="padding:5px 9px;border-radius:7px;border:1px solid #059669;background:' + (cur === 'maternal' ? '#dcfce7' : '#f8fafc') + ';font-weight:700;cursor:pointer;">Họ ngoại</button>' +
          '</div></div>';
      }).join('');

      container.innerHTML =
        '<div style="font-family:system-ui,sans-serif;max-width:460px;margin:0 auto;">' +
          '<div style="margin-bottom:8px;font-weight:700;color:#1e293b;">Đúng: ' + res.right + '/' + res.total + ' thẻ</div>' +
          rows +
        '</div>';

      container.querySelectorAll('button[data-id]').forEach(function (btn) {
        btn.onclick = function () {
          placement[btn.getAttribute('data-id')] = btn.getAttribute('data-side');
          render();
        };
      });
    }
    render();
  }

  widget.model = model;
  KL.registerWidget('s3-family-relatives/family-tree', widget);
})(typeof window !== 'undefined' ? window : globalThis);

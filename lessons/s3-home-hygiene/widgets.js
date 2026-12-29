/* s3-home-hygiene widgets (TNXH 3 · Bài 3, Vệ sinh xung quanh nhà): "s3-home-hygiene/yard-clean".
 * "Dọn sân": 6 items in a Vietnamese yard; tap an item, then tap the right action
 * (úp ngược đổ nước, thùng hữu cơ, thùng tái chế, thùng rác khác).
 * Tasks ticked via ctx.done: clear-water, sort-organic, clean-all.
 * Pure model: KL.widgets['s3-home-hygiene/yard-clean'].model. Shared SVG helpers: .draw.
 */
(function (root) {
  'use strict';
  var KL = root.KL;
  var INK = '#1e293b', GREEN = '#15803d', BLUE = '#0284c7', AMBER = '#d97706', SLATE = '#475569';

  function q(vi, en) { return { vi: vi, en: en }; }

  var ACTIONS = [
    { id: 'overturn', color: '#0284c7', bg: '#e0f2fe', label: q('Đổ nước, úp ngược', 'Empty & overturn') },
    { id: 'organic',  color: '#15803d', bg: '#dcfce7', label: q('Thùng hữu cơ', 'Organic bin') },
    { id: 'recycle',  color: '#d97706', bg: '#fef3c7', label: q('Thùng tái chế', 'Recycle bin') },
    { id: 'other',    color: '#475569', bg: '#f1f5f9', label: q('Thùng rác khác', 'General rubbish') }
  ];

  var ITEMS = [
    { id: 'bucket', action: 'overturn', label: q('Xô đọng nước mưa', 'Rainwater bucket'),
      why: q('Đổ hết nước và úp ngược xô để muỗi không đẻ trứng thành lăng quăng.', 'Empty and overturn the bucket so mosquitoes cannot lay eggs.') },
    { id: 'tire', action: 'overturn', label: q('Lốp xe cũ có nước', 'Wet old tyre'),
      why: q('Đổ nước đọng và cất khô lốp cũ, không cho muỗi trú và sinh sản.', 'Drain standing water and keep old tyres dry to stop mosquitoes.') },
    { id: 'peel', action: 'organic', label: q('Vỏ chuối thừa', 'Banana peel'),
      why: q('Vỏ trái cây dễ phân huỷ nên bỏ vào thùng rác hữu cơ.', 'Fruit peels decay naturally and belong in the organic bin.') },
    { id: 'leaves', action: 'organic', label: q('Lá khô rụng', 'Dry fallen leaves'),
      why: q('Lá cây rụng là rác hữu cơ, có thể ủ làm phân bón cây.', 'Fallen leaves are organic waste and can be composted.') },
    { id: 'bottle', action: 'recycle', label: q('Chai nhựa rỗng khô', 'Dry plastic bottle'),
      why: q('Chai nhựa rỗng, sạch bỏ thùng tái chế để làm đồ dùng mới.', 'Clean empty plastic bottles go in the recycle bin for reuse.') },
    { id: 'wrapper', action: 'other', label: q('Vỏ kẹo dính dầu', 'Greasy candy wrapper'),
      why: q('Bao bì dính bẩn khó tái chế và khó phân huỷ nên bỏ thùng rác khác.', 'Dirty wrappers cannot be recycled or composted, so use general rubbish.') }
  ];

  var BY_ITEM = {};
  ITEMS.forEach(function (it) { BY_ITEM[it.id] = it; });
  var BY_ACT = {};
  ACTIONS.forEach(function (a) { BY_ACT[a.id] = a; });

  var TASK_REQ = {
    'clear-water': ['bucket', 'tire'],
    'sort-organic': ['peel', 'leaves'],
    'clean-all': ITEMS.map(function (it) { return it.id; })
  };

  var model = {
    ITEMS: ITEMS,
    ACTIONS: ACTIONS,
    TASKS: Object.keys(TASK_REQ),
    TASK_REQ: TASK_REQ,
    items: function () { return ITEMS.map(function (it) { return it.id; }); },
    actions: function () { return ACTIONS.map(function (a) { return a.id; }); },
    infoOf: function (id) { return BY_ITEM[id] || null; },
    rightAction: function (id) { return BY_ITEM[id] ? BY_ITEM[id].action : null; },
    score: function (choices) {
      var map = choices || {};
      var right = 0, wrongIds = [];
      ITEMS.forEach(function (it) {
        if (map[it.id] === it.action) right++;
        else if (map[it.id]) wrongIds.push(it.id);
      });
      return { right: right, total: ITEMS.length, wrongIds: wrongIds };
    },
    tasksDone: function (choices) {
      var map = choices || {};
      return model.TASKS.filter(function (t) {
        return TASK_REQ[t].every(function (id) { return map[id] === BY_ITEM[id].action; });
      });
    }
  };

  /* ---------- drawing kit ---------- */
  function g(x, y, s, inner, cls) {
    return '<g' + (cls ? ' class="' + cls + '"' : '') + ' transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>';
  }
  function bucketIcon() {
    return '<path d="M-24,-18 L24,-18 L18,26 L-18,26 Z" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3" stroke-linejoin="round"/>' +
      '<ellipse cx="0" cy="-18" rx="24" ry="7" fill="#38bdf8" stroke="#1d4ed8" stroke-width="2.5"/>' +
      '<path d="M-22,-18 Q0,-38 22,-18" fill="none" stroke="#475569" stroke-width="3"/>';
  }
  function tireIcon() {
    return '<circle cx="0" cy="4" r="28" fill="#334155" stroke="#0f172a" stroke-width="3"/>' +
      '<circle cx="0" cy="4" r="14" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.5"/>' +
      '<path d="M-12,6 Q0,14 12,6 A14,14 0 0,1 -12,6 Z" fill="#38bdf8"/>';
  }
  function peelIcon() {
    return '<path d="M-26,18 Q-10,-22 10,-22 Q0,2 26,18 Q4,8 -26,18 Z" fill="#fde047" stroke="#ca8a04" stroke-width="3" stroke-linejoin="round"/>' +
      '<rect x="6" y="-28" width="8" height="8" rx="2" fill="#78350f"/>';
  }
  function leavesIcon() {
    return '<path d="M-30,14 Q-16,-18 6,-6 Q-4,16 -30,14 Z" fill="#f59e0b" stroke="#b45309" stroke-width="2.5"/>' +
      '<path d="M-4,20 Q12,-14 32,-4 Q20,22 -4,20 Z" fill="#d97706" stroke="#92400e" stroke-width="2.5"/>';
  }
  function bottleIcon() {
    return '<rect x="-7" y="-30" width="14" height="9" rx="2" fill="#0284c7"/>' +
      '<path d="M-7,-21 L-16,-8 L-16,26 Q-16,30 -10,30 L10,30 Q16,30 16,26 L16,-8 L7,-21 Z" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
      '<rect x="-15" y="2" width="30" height="12" fill="#38bdf8" opacity="0.6"/>';
  }
  function wrapperIcon() {
    return '<polygon points="-32,-12 -18,0 -32,12" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/>' +
      '<polygon points="32,-12 18,0 32,12" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/>' +
      '<rect x="-18" y="-14" width="36" height="28" rx="6" fill="#fbcfe8" stroke="#be185d" stroke-width="2.5"/>' +
      '<circle cx="-4" cy="2" r="5" fill="#92400e" opacity="0.5"/>';
  }
  function trashBin(x, y, fill, stroke) {
    return g(x, y, 1,
      '<rect x="-32" y="-32" width="64" height="10" rx="4" fill="' + stroke + '"/>' +
      '<rect x="-12" y="-40" width="24" height="8" rx="3" fill="' + stroke + '"/>' +
      '<path d="M-28,-22 L28,-22 L22,36 L-22,36 Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<line x1="-10" y1="-10" x2="-8" y2="24" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="0" y1="-10" x2="0" y2="24" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="10" y1="-10" x2="8" y2="24" stroke="#fff" stroke-width="3" stroke-linecap="round"/>', 'trash-bin');
  }
  function mosquitoIcon(x, y, s) {
    return g(x, y, s || 1,
      '<ellipse cx="0" cy="4" rx="14" ry="5" fill="#334155"/>' +
      '<circle cx="-15" cy="2" r="5" fill="#1e293b"/>' +
      '<line x1="-20" y1="2" x2="-30" y2="6" stroke="#1e293b" stroke-width="2"/>' +
      '<ellipse cx="2" cy="-8" rx="14" ry="6" transform="rotate(-20 2 -8)" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>' +
      '<path d="M-6,8 L-12,20 M2,8 L4,22 M10,8 L16,20" stroke="#1e293b" stroke-width="2" stroke-linecap="round"/>');
  }

  var ICONS = {
    bucket: bucketIcon, tire: tireIcon, peel: peelIcon,
    leaves: leavesIcon, bottle: bottleIcon, wrapper: wrapperIcon
  };

  function yardCleanWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('s3-home-hygiene',
      '.hh{display:flex;flex-direction:column;gap:.65rem}' +
      '.hh-bar{display:flex;justify-content:space-between;align-items:center;padding:.45rem .7rem;border-radius:12px;background:#f0fdf4;border:2px solid #86efac;font-weight:800;font-size:1.05rem}' +
      '.hh-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:.5rem}' +
      '.hh-item{display:flex;flex-direction:column;align-items:center;gap:.2rem;padding:.35rem;min-height:60px;border:3px solid var(--line);border-radius:14px;background:#fff;cursor:pointer;font-weight:800;font-size:.96rem;line-height:1.25}' +
      '.hh-item svg{width:100%;max-width:110px;height:auto;display:block}' +
      '.hh-item[data-picked="1"]{border-color:#2563eb;background:#eff6ff;box-shadow:0 0 0 3px #bfdbfe}' +
      '.hh-item[data-state="ok"]{border-color:#16a34a;background:#f0fdf4}' +
      '.hh-item[data-state="bad"]{border-color:#dc2626;background:#fef2f2}' +
      '.hh-acts{display:grid;grid-template-columns:repeat(2,1fr);gap:.45rem}' +
      '.hh-act{min-height:48px;padding:.45rem .55rem;border:3px solid var(--line);border-radius:12px;background:#fff;cursor:pointer;font-weight:800;font-size:.96rem}' +
      '.hh .wk-btn{min-height:48px;font-size:1rem}');

    var choices = {};
    var picked = null;
    var wrap = h('div.hh', { 'data-role': 'hh-board' });
    var counter = h('div.hh-bar', { 'data-role': 'hh-counter' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'hh-msg' });
    var itemBtns = {};

    function say(b) { KL.ui.clear(msg).appendChild(bi(b)); if (KL.speak && KL.speak.say) KL.speak.say(b); }

    var grid = h('div.hh-grid', { 'data-role': 'hh-grid' }, ITEMS.map(function (it) {
      var b = h('button.hh-item', { type: 'button', 'data-item': it.id, 'data-role': 'item-' + it.id });
      b.innerHTML = '<svg viewBox="0 0 110 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        g(55, 42, 0.9, ICONS[it.id]()) + '</svg>';
      b.appendChild(bi(it.label));
      b.addEventListener('click', function () {
        picked = it.id;
        draw();
        say(q('Đã chọn "' + it.label.vi + '". Con hãy bấm cách xử lí đúng bên dưới.',
          'Picked "' + it.label.en + '". Now tap the right action below.'));
      });
      itemBtns[it.id] = b;
      return b;
    }));

    var actBar = h('div.hh-acts', { 'data-role': 'hh-actions' }, ACTIONS.map(function (a) {
      var b = h('button.hh-act', { type: 'button', 'data-act': a.id, 'data-role': 'act-' + a.id,
        style: 'border-color:' + a.color + ';background:' + a.bg }, bi(a.label));
      b.addEventListener('click', function () { applyAction(a.id); });
      return b;
    }));

    var reset = h('button.wk-btn', { type: 'button', 'data-role': 'reset' }, bi(q('Dọn lại từ đầu', 'Start again')));
    reset.addEventListener('click', function () { choices = {}; picked = null; KL.ui.clear(msg); draw(); });

    function draw() {
      var sc = model.score(choices);
      KL.ui.clear(counter).appendChild(bi(q('Đã dọn đúng: ' + sc.right + ' / ' + sc.total + ' vật',
        'Cleaned correctly: ' + sc.right + ' / ' + sc.total + ' items')));
      ITEMS.forEach(function (it) {
        var b = itemBtns[it.id];
        if (picked === it.id) b.setAttribute('data-picked', '1');
        else b.removeAttribute('data-picked');
        if (!choices[it.id]) b.removeAttribute('data-state');
        else b.setAttribute('data-state', choices[it.id] === it.action ? 'ok' : 'bad');
      });
      wrap.setAttribute('data-right', String(sc.right));
    }

    function applyAction(actId) {
      if (!picked) {
        say(q('Con hãy bấm chọn một đồ vật trong sân trước nhé.', 'Tap an item in the yard first.'));
        return;
      }
      var it = BY_ITEM[picked];
      choices[picked] = actId;
      if (actId === it.action) {
        say(it.why);
        picked = null;
      } else {
        say(q('Chưa hợp lí! Hãy nghĩ xem "' + it.label.vi + '" có nước đọng hay thuộc loại rác nào.',
          'Not quite! Think if "' + it.label.en + '" holds water or what kind of rubbish it is.'));
      }
      draw();
      var done = model.tasksDone(choices);
      done.forEach(function (t) { ctx.done(t); });
      if (done.indexOf('clean-all') >= 0) {
        say(q('Tuyệt vời! Sân nhà đã sạch bóng và không còn nước đọng cho muỗi đẻ trứng.',
          'Awesome! The yard is clean with no standing water for mosquitoes.'));
      }
    }

    wrap.appendChild(counter);
    wrap.appendChild(grid);
    wrap.appendChild(actBar);
    wrap.appendChild(msg);
    wrap.appendChild(reset);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }

  yardCleanWidget.model = model;
  yardCleanWidget.draw = {
    g: g, bucketIcon: bucketIcon, tireIcon: tireIcon, peelIcon: peelIcon,
    leavesIcon: leavesIcon, bottleIcon: bottleIcon, wrapperIcon: wrapperIcon,
    trashBin: trashBin, mosquitoIcon: mosquitoIcon
  };
  KL.registerWidget('s3-home-hygiene/yard-clean', yardCleanWidget);
})(typeof window !== 'undefined' ? window : globalThis);

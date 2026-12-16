/* s3-local-production widgets (TNXH 3 · Bài 9–10, Hoạt động sản xuất): "s3-local-production/where-from".
 * "Đồ vật này từ đâu?": 9 everyday items (3 agri, 3 craft, 3 industry).
 * Tap a card, then tap one of the 3 production groups; widget checks and explains why.
 * Tasks ticked via ctx.done: sort-agri, sort-craft, sort-all.
 * Pure model: KL.widgets['s3-local-production/where-from'].model. Shared SVG helpers: .draw.
 */
(function (root) {
  'use strict';
  var KL = root.KL;

  function q(vi, en) { return { vi: vi, en: en }; }

  var GROUPS = [
    { id: 'agri',     color: '#15803d', bg: '#dcfce7', label: q('Nông nghiệp', 'Farming') },
    { id: 'craft',    color: '#b45309', bg: '#fef3c7', label: q('Thủ công', 'Handicraft') },
    { id: 'industry', color: '#1d4ed8', bg: '#dbeafe', label: q('Công nghiệp', 'Industry') }
  ];

  var CARDS = [
    { id: 'rice', group: 'agri', label: q('Hạt gạo', 'Rice grains'),
      why: q('Hạt gạo đến từ cây lúa do bác nông dân trồng ngoài đồng (nông nghiệp).', 'Rice comes from paddy plants grown by farmers in fields (farming).') },
    { id: 'greens', group: 'agri', label: q('Rau cải xanh', 'Leafy greens'),
      why: q('Rau xanh được trồng trọt chăm sóc ngoài vườn hoặc ruộng (nông nghiệp).', 'Leafy greens are grown and tended in gardens or fields (farming).') },
    { id: 'fish', group: 'agri', label: q('Cá tươi', 'Fresh fish'),
      why: q('Cá tôm do ngư dân đánh bắt hoặc nuôi trong ao hồ (nông nghiệp - thuỷ sản).', 'Fish are caught or raised in ponds and rivers (farming & fisheries).') },
    { id: 'basket', group: 'craft', label: q('Rổ tre đan', 'Bamboo basket'),
      why: q('Rổ tre do người thợ chẻ nan và đan bằng đôi tay khéo léo (thủ công).', 'Bamboo baskets are split and woven by skilled hands (handicraft).') },
    { id: 'vase', group: 'craft', label: q('Bình gốm nặn tay', 'Hand-shaped pottery'),
      why: q('Bình gốm được nặn từ đất sét trên bàn xoay rồi nung chín (thủ công).', 'Pottery is shaped from clay on a wheel and fired (handicraft).') },
    { id: 'hat', group: 'craft', label: q('Nón lá', 'Conical leaf hat'),
      why: q('Nón lá được chằm từng mũi kim bằng tay từ lá cọ và vành tre (thủ công).', 'Conical hats are hand-stitched from palm leaves and bamboo (handicraft).') },
    { id: 'notebook', group: 'industry', label: q('Quyển vở học sinh', 'School notebook'),
      why: q('Vở giấy được sản xuất hàng loạt bằng máy móc trong nhà máy (công nghiệp).', 'Notebooks are mass-produced by machines in factories (industry).') },
    { id: 'bike', group: 'industry', label: q('Xe đạp', 'Bicycle'),
      why: q('Xe đạp được lắp ráp từ khung kim loại bằng dây chuyền nhà máy (công nghiệp).', 'Bicycles are built from metal parts on factory lines (industry).') },
    { id: 'fan', group: 'industry', label: q('Quạt điện', 'Electric fan'),
      why: q('Quạt điện có động cơ, cánh nhựa chế tạo bằng máy trong nhà máy (công nghiệp).', 'Electric fans have motors and parts made by factory machines (industry).') }
  ];

  var BY_CARD = {};
  CARDS.forEach(function (c) { BY_CARD[c.id] = c; });

  var TASK_REQ = {
    'sort-agri': ['rice', 'greens', 'fish'],
    'sort-craft': ['basket', 'vase', 'hat'],
    'sort-all': CARDS.map(function (c) { return c.id; })
  };

  var model = {
    CARDS: CARDS,
    GROUPS: GROUPS,
    TASKS: Object.keys(TASK_REQ),
    TASK_REQ: TASK_REQ,
    cards: function () { return CARDS.map(function (c) { return c.id; }); },
    groups: function () { return GROUPS.map(function (g) { return g.id; }); },
    groupOf: function (id) { return BY_CARD[id] ? BY_CARD[id].group : null; },
    infoOf: function (id) { return BY_CARD[id] || null; },
    check: function (placement) {
      var map = placement || {};
      var right = 0, wrongIds = [];
      CARDS.forEach(function (c) {
        if (map[c.id] === c.group) right++;
        else if (map[c.id]) wrongIds.push(c.id);
      });
      return { right: right, total: CARDS.length, wrongIds: wrongIds };
    },
    tasksDone: function (placement) {
      var map = placement || {};
      return model.TASKS.filter(function (t) {
        return TASK_REQ[t].every(function (id) { return map[id] === BY_CARD[id].group; });
      });
    }
  };

  /* ---------- drawing kit ---------- */
  function g(x, y, s, inner, cls) {
    return '<g' + (cls ? ' class="' + cls + '"' : '') + ' transform="translate(' + x + ' ' + y + ') scale(' + (s || 1) + ')">' + inner + '</g>';
  }
  function riceIcon() {
    return '<path d="M-24,4 Q0,-22 24,4 Z" fill="#fff" stroke="#cbd5e1" stroke-width="2.5"/>' +
      '<path d="M-28,4 L28,4 Q24,26 0,26 Q-24,26 -28,4 Z" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.5"/>' +
      '<line x1="6" y1="-16" x2="26" y2="-28" stroke="#92400e" stroke-width="3" stroke-linecap="round"/>';
  }
  function greensIcon() {
    return '<path d="M0,26 Q-26,6 -16,-18 Q0,-6 0,26 Z" fill="#4ade80" stroke="#15803d" stroke-width="2.5"/>' +
      '<path d="M0,26 Q26,6 16,-18 Q0,-6 0,26 Z" fill="#22c55e" stroke="#15803d" stroke-width="2.5"/>' +
      '<path d="M0,26 Q-12,-4 0,-26 Q12,-4 0,26 Z" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>';
  }
  function fishIcon() {
    return '<polygon points="18,0 34,-14 34,14" fill="#38bdf8" stroke="#0284c7" stroke-width="2.5"/>' +
      '<ellipse cx="-4" cy="0" rx="26" ry="14" fill="#7dd3fc" stroke="#0284c7" stroke-width="2.5"/>' +
      '<circle cx="-18" cy="-3" r="3" fill="#0f172a"/>';
  }
  function basketIcon() {
    return '<path d="M-28,-8 L28,-8 L22,22 L-22,22 Z" fill="#fde68a" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>' +
      '<line x1="-24" y1="2" x2="24" y2="2" stroke="#b45309" stroke-width="2"/>' +
      '<line x1="-22" y1="12" x2="22" y2="12" stroke="#b45309" stroke-width="2"/>' +
      '<line x1="-10" y1="-8" x2="-8" y2="22" stroke="#b45309" stroke-width="2"/>' +
      '<line x1="10" y1="-8" x2="8" y2="22" stroke="#b45309" stroke-width="2"/>';
  }
  function vaseIcon() {
    return '<path d="M-10,-26 L10,-26 L8,-14 Q24,-4 18,22 L-18,22 Q-24,-4 -8,-14 Z" fill="#fdba74" stroke="#9a3412" stroke-width="3" stroke-linejoin="round"/>' +
      '<line x1="-17" y1="4" x2="17" y2="4" stroke="#9a3412" stroke-width="2.5"/>';
  }
  function hatIcon() {
    return '<polygon points="0,-24 32,18 -32,18" fill="#fef08a" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>' +
      '<line x1="-16" y1="-2" x2="16" y2="-2" stroke="#ca8a04" stroke-width="2"/>' +
      '<line x1="-24" y1="8" x2="24" y2="8" stroke="#ca8a04" stroke-width="2"/>';
  }
  function notebookIcon() {
    return '<rect x="-22" y="-24" width="44" height="50" rx="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="3"/>' +
      '<rect x="-12" y="-12" width="24" height="14" rx="2" fill="#fff"/>' +
      '<line x1="-16" y1="-24" x2="-16" y2="26" stroke="#1d4ed8" stroke-width="3"/>';
  }
  function bikeIcon() {
    return '<circle cx="-18" cy="12" r="13" fill="none" stroke="#1e293b" stroke-width="3.5"/>' +
      '<circle cx="18" cy="12" r="13" fill="none" stroke="#1e293b" stroke-width="3.5"/>' +
      '<path d="M-18,12 L-2,-6 L18,12 M-2,-6 L-12,-14 M18,12 L10,-12 L18,-14" fill="none" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function fanIcon() {
    return '<circle cx="0" cy="-6" r="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="3"/>' +
      '<circle cx="0" cy="-6" r="5" fill="#0284c7"/>' +
      '<line x1="0" y1="14" x2="0" y2="26" stroke="#475569" stroke-width="5"/>' +
      '<rect x="-16" y="24" width="32" height="6" rx="3" fill="#475569"/>';
  }

  var ICONS = {
    rice: riceIcon, greens: greensIcon, fish: fishIcon,
    basket: basketIcon, vase: vaseIcon, hat: hatIcon,
    notebook: notebookIcon, bike: bikeIcon, fan: fanIcon
  };

  function whereFromWidget(host, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi;
    KL.ui.addStyle('s3-local-production',
      '.lp{display:flex;flex-direction:column;gap:.65rem}' +
      '.lp-bar{display:flex;justify-content:space-between;align-items:center;padding:.45rem .7rem;border-radius:12px;background:#eff6ff;border:2px solid #93c5fd;font-weight:800;font-size:1.05rem}' +
      '.lp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.45rem}' +
      '.lp-card{display:flex;flex-direction:column;align-items:center;gap:.15rem;padding:.3rem;min-height:60px;border:3px solid var(--line);border-radius:12px;background:#fff;cursor:pointer;font-weight:800;font-size:.92rem;line-height:1.2}' +
      '.lp-card svg{width:100%;max-width:86px;height:auto;display:block}' +
      '.lp-card[data-picked="1"]{border-color:#2563eb;background:#eff6ff;box-shadow:0 0 0 3px #bfdbfe}' +
      '.lp-card[data-state="ok"]{border-color:#16a34a;background:#f0fdf4}' +
      '.lp-card[data-state="bad"]{border-color:#dc2626;background:#fef2f2}' +
      '.lp-groups{display:grid;grid-template-columns:repeat(3,1fr);gap:.45rem}' +
      '.lp-grp{min-height:50px;padding:.45rem .4rem;border:3px solid var(--line);border-radius:12px;cursor:pointer;font-weight:800;font-size:.95rem}' +
      '.lp .wk-btn{min-height:48px;font-size:1rem}');

    var placement = {};
    var picked = null;
    var wrap = h('div.lp', { 'data-role': 'lp-board' });
    var counter = h('div.lp-bar', { 'data-role': 'lp-counter' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'lp-msg' });
    var cardBtns = {};

    function say(b) { KL.ui.clear(msg).appendChild(bi(b)); if (KL.speak && KL.speak.say) KL.speak.say(b); }

    var grid = h('div.lp-grid', { 'data-role': 'lp-grid' }, CARDS.map(function (c) {
      var b = h('button.lp-card', { type: 'button', 'data-card': c.id, 'data-role': 'card-' + c.id });
      b.innerHTML = '<svg viewBox="0 0 90 72" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
        g(45, 38, 0.85, ICONS[c.id]()) + '</svg>';
      b.appendChild(bi(c.label));
      b.addEventListener('click', function () {
        picked = c.id;
        draw();
        say(q('Đã chọn "' + c.label.vi + '". Con hãy bấm nhóm sản xuất đúng bên dưới.',
          'Picked "' + c.label.en + '". Now tap the right production group below.'));
      });
      cardBtns[c.id] = b;
      return b;
    }));

    var grpBar = h('div.lp-groups', { 'data-role': 'lp-groups' }, GROUPS.map(function (gr) {
      var b = h('button.lp-grp', { type: 'button', 'data-group': gr.id, 'data-role': 'group-' + gr.id,
        style: 'border-color:' + gr.color + ';background:' + gr.bg }, bi(gr.label));
      b.addEventListener('click', function () { placeIn(gr.id); });
      return b;
    }));

    var reset = h('button.wk-btn', { type: 'button', 'data-role': 'reset' }, bi(q('Xếp lại từ đầu', 'Sort again')));
    reset.addEventListener('click', function () { placement = {}; picked = null; KL.ui.clear(msg); draw(); });

    function draw() {
      var res = model.check(placement);
      KL.ui.clear(counter).appendChild(bi(q('Đã xếp đúng: ' + res.right + ' / ' + res.total + ' đồ vật',
        'Sorted correctly: ' + res.right + ' / ' + res.total + ' items')));
      CARDS.forEach(function (c) {
        var b = cardBtns[c.id];
        if (picked === c.id) b.setAttribute('data-picked', '1');
        else b.removeAttribute('data-picked');
        if (!placement[c.id]) b.removeAttribute('data-state');
        else b.setAttribute('data-state', placement[c.id] === c.group ? 'ok' : 'bad');
      });
      wrap.setAttribute('data-right', String(res.right));
    }

    function placeIn(grpId) {
      if (!picked) {
        say(q('Con hãy bấm chọn một thẻ đồ vật ở trên trước nhé.', 'Tap an item card above first.'));
        return;
      }
      var c = BY_CARD[picked];
      placement[picked] = grpId;
      if (grpId === c.group) {
        say(c.why);
        picked = null;
      } else {
        say(q('Chưa đúng nhóm! Hãy nghĩ xem "' + c.label.vi + '" được trồng nuôi, làm tay hay làm bằng máy nhà máy.',
          'Try another group! Think if "' + c.label.en + '" is farmed, handmade, or factory-made.'));
      }
      draw();
      var done = model.tasksDone(placement);
      done.forEach(function (t) { ctx.done(t); });
      if (done.indexOf('sort-all') >= 0) {
        say(q('Giỏi quá! Con đã xếp đúng cả 9 đồ vật vào ba nhóm nông nghiệp, thủ công và công nghiệp.',
          'Great job! You sorted all 9 items into farming, handicraft, and industry.'));
      }
    }

    wrap.appendChild(counter);
    wrap.appendChild(grid);
    wrap.appendChild(grpBar);
    wrap.appendChild(msg);
    wrap.appendChild(reset);
    host.appendChild(wrap);
    draw();
    return { destroy: function () {} };
  }

  whereFromWidget.model = model;
  whereFromWidget.draw = {
    g: g, riceIcon: riceIcon, greensIcon: greensIcon, fishIcon: fishIcon,
    basketIcon: basketIcon, vaseIcon: vaseIcon, hatIcon: hatIcon,
    notebookIcon: notebookIcon, bikeIcon: bikeIcon, fanIcon: fanIcon
  };
  KL.registerWidget('s3-local-production/where-from', whereFromWidget);
})(typeof window !== 'undefined' ? window : globalThis);

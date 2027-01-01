/* b8-giant-catfish/lab — two predict-first games on Mekong giant catfish population */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function q(vi, en) { return { vi: vi, en: en }; }

  var NEED = 4;

  var GAMES = [
    {
      id: 'trend',
      task: 'b8tr-t1',
      name: q('Sau nhiều năm, cá trưởng thành ít hơn hay nhiều hơn?', 'After many years, fewer or more adult fish?'),
      rule: q(
        'Mẫu giả sử: khúc sông đang cân bằng, mỗi năm số cá lớn mất đi bằng số cá non vừa trưởng thành. Mỗi câu đổi một việc; con đoán số cá trưởng thành sau nhiều năm.',
        'Assumed river stretch: yearly adult losses equal newly matured fish. Each case changes one thing; guess adult numbers after many years.'
      ),
      choices: [
        q('Ít hơn', 'Fewer'),
        q('Gần như vẫn thế', 'Much the same'),
        q('Nhiều hơn', 'More')
      ],
      cases: [
        {
          id: 't1',
          label: q('Sơn ghe', 'Paint boat'),
          ask: q(
            'Giả sử người ta sơn lại chiếc ghe dùng để đếm cá từ màu xanh sang màu trắng, mọi việc trên sông giữ nguyên.',
            'Suppose the counting boat is repainted from blue to white while everything else on the river stays unchanged.'
          ),
          answer: 1,
          why: q(
            'Màu sơn chiếc ghe không làm đổi số cá lớn mất đi hay số cá non trưởng thành, nên đàn cá gần như vẫn thế.',
            'Boat paint does not change adult losses or young fish maturing, so adult numbers stay much the same.'
          ),
          kind: 'paint'
        },
        {
          id: 't2',
          label: q('Thêm lưới', 'More nets'),
          ask: q(
            'Giả sử trên khúc sông đó có thêm nhiều tay lưới mắt to giăng chắn ngang luồng cá lớn đi qua.',
            'Suppose many more large-mesh nets are strung across the channel where adult fish swim.'
          ),
          answer: 0,
          why: q(
            'Số cá lớn bị bắt tăng lên vượt số cá non kịp trưởng thành thay thế, nên sau nhiều năm cá trưởng thành ít hơn.',
            'More adults are lost than young fish can mature to replace, so after many years there are fewer adults.'
          ),
          kind: 'nets'
        },
        {
          id: 't3',
          label: q('Bắt cá non', 'Catch young'),
          ask: q(
            'Giả sử người ta bắt luôn cả những con cá tra dầu đang lớn nhưng chưa tới tuổi sinh sản.',
            'Suppose growing catfish that have not yet reached spawning age are also caught.'
          ),
          answer: 0,
          why: q(
            'Cá non bị bắt trước khi kịp trưởng thành làm nguồn bổ sung hụt mạnh, nên cá trưởng thành sau nhiều năm ít hơn.',
            'Catching immature fish cuts off new recruits before they can spawn, leaving fewer adults after many years.'
          ),
          kind: 'young'
        },
        {
          id: 't4',
          label: q('Gỡ lưới mùa đẻ', 'Lift nets'),
          ask: q(
            'Giả sử cả xóm cùng gỡ bớt lưới lớn trong suốt mùa cá lên bãi sinh sản.',
            'Suppose the whole village lifts large nets during the spawning season.'
          ),
          answer: 2,
          why: q(
            'Ít cá bố mẹ bị mất trong mùa đẻ giúp thêm cá con lớn lên và bổ sung vào nhóm trưởng thành, nên sau nhiều năm nhiều hơn.',
            'Fewer breeding adults are lost during spawning, letting more recruits mature so adult numbers rise over the years.'
          ),
          kind: 'lift'
        },
        {
          id: 't5',
          label: q('Thả cá lớn', 'Release big'),
          ask: q(
            'Giả sử mọi con cá tra dầu lớn lỡ mắc lưới đều được giữ trong nước, gỡ nhẹ và thả lại ngay.',
            'Suppose every large catfish caught by accident is kept in water, untangled gently, and released right away.'
          ),
          answer: 2,
          why: q(
            'Số cá lớn mất đi giảm xuống thấp hơn số cá non kịp trưởng thành mỗi năm, nên đàn cá trưởng thành nhiều hơn.',
            'Adult losses drop below the yearly count of newly matured fish, so adult numbers grow over time.'
          ),
          kind: 'release'
        },
        {
          id: 't6',
          label: q('Đổi tên bến', 'Rename pier'),
          ask: q(
            'Giả sử tấm bảng ở bến đò ven sông được thay tên mới, còn dòng nước và việc đánh bắt không đổi.',
            'Suppose the sign at the riverside ferry pier gets a new name while the river and fishing stay the same.'
          ),
          answer: 1,
          why: q(
            'Đổi tên bến đò không làm đổi mức mất đi hay bổ sung cá trưởng thành, nên kích thước đàn gần như vẫn thế.',
            'Renaming a ferry pier changes neither losses nor new recruits, so adult numbers stay much the same.'
          ),
          kind: 'sign'
        }
      ]
    },
    {
      id: 'level',
      task: 'b8tr-t2',
      name: q('Gọi là gì cho đúng?', 'What is the right ecological term?'),
      rule: q(
        'Đọc từng mô tả sinh vật trong tự nhiên rồi đoán đó là quần thể, quần xã hay một cá thể.',
        'Read each natural scene and decide whether it describes a population, a community, or a single individual.'
      ),
      choices: [
        q('Quần thể', 'Population'),
        q('Quần xã', 'Community'),
        q('Một cá thể', 'One individual')
      ],
      cases: [
        {
          id: 'l1',
          label: q('Đàn tra dầu', 'Catfish group'),
          ask: q(
            'Các con cá tra dầu cùng sống và sinh sản ở một vùng sông chung.',
            'All the Mekong giant catfish living and breeding together in one stretch of river.'
          ),
          answer: 0,
          why: q(
            'Tập hợp các cá thể cùng một loài sống chung trong một khoảng không gian xác định gọi là quần thể.',
            'A group of individuals of the same species living in one shared area is a population.'
          ),
          kind: 'pop_fish'
        },
        {
          id: 'l2',
          label: q('Một con cá', 'One catfish'),
          ask: q(
            'Một con cá tra dầu đơn lẻ đang bơi trong hồ nuôi của trạm bảo tồn.',
            'One single Mekong giant catfish swimming in a conservation pond.'
          ),
          answer: 2,
          why: q(
            'Chỉ có đúng một sinh vật riêng lẻ nên đó là một cá thể, chưa tạo thành quần thể.',
            'There is only one single living organism, so it is one individual rather than a population.'
          ),
          kind: 'one_fish'
        },
        {
          id: 'l3',
          label: q('Một cây tràm', 'One cajuput'),
          ask: q(
            'Một cây tràm đứng riêng lẻ ngay đầu xóm ven bờ kênh.',
            'One lone cajuput tree standing at the edge of the village canal.'
          ),
          answer: 2,
          why: q(
            'Một cây riêng lẻ là một cá thể thực vật, không phải tập hợp nhiều cá thể hay nhiều loài.',
            'A single tree is one individual plant, not a group of individuals or multiple species.'
          ),
          kind: 'one_tree'
        },
        {
          id: 'l4',
          label: q('Cả cái hồ', 'Whole pond'),
          ask: q(
            'Mọi loài sinh vật như cá, tôm, ốc, rong và tảo cùng sống trong một cái hồ.',
            'All living species—fish, shrimp, snails, weeds, and algae—living together in one lake.'
          ),
          answer: 1,
          why: q(
            'Tập hợp nhiều quần thể thuộc nhiều loài khác nhau cùng sống trong một nơi gọi là quần xã.',
            'Many populations of different species living together in one habitat form a community.'
          ),
          kind: 'comm_pond'
        },
        {
          id: 'l5',
          label: q('Cả khu rừng', 'Whole forest'),
          ask: q(
            'Mọi loài cây gỗ, thú rừng, chim, côn trùng và nấm của một khu rừng.',
            'All species of trees, mammals, birds, insects, and fungi living in a forest.'
          ),
          answer: 1,
          why: q(
            'Nhiều loài thực vật, động vật và nấm cùng sống và gắn bó trong khu rừng tạo thành một quần xã.',
            'Many plant, animal, and fungus species living together in the forest make up a community.'
          ),
          kind: 'comm_forest'
        },
        {
          id: 'l6',
          label: q('Bầy sếu', 'Crane flock'),
          ask: q(
            'Bầy sếu đầu đỏ cùng kiếm ăn và sinh sống trên một vùng đồng cỏ ngập nước.',
            'A flock of sarus cranes feeding and living together on one wetland grassland.'
          ),
          answer: 0,
          why: q(
            'Nhiều cá thể cùng loài sếu đầu đỏ sống chung tại một vùng đồng cỏ hợp thành một quần thể.',
            'Many individuals of the same crane species living in one wetland area form a population.'
          ),
          kind: 'pop_crane'
        }
      ]
    }
  ];

  function drawFish(cx, cy, s) {
    var g = '';
    /* Tail fin */
    g += '<polygon points="' + (cx - 26 * s) + ',' + cy + ' ' + (cx - 40 * s) + ',' + (cy - 11 * s) + ' ' + (cx - 35 * s) + ',' + cy + ' ' + (cx - 40 * s) + ',' + (cy + 11 * s) + '" fill="#64748b"/>';
    /* Dorsal fin */
    g += '<polygon points="' + (cx - 4 * s) + ',' + (cy - 11 * s) + ' ' + (cx + 8 * s) + ',' + (cy - 11 * s) + ' ' + (cx + 1 * s) + ',' + (cy - 22 * s) + '" fill="#64748b"/>';
    /* Long thick grey body */
    g += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + (30 * s) + '" ry="' + (12 * s) + '" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>';
    /* White belly */
    g += '<path d="M ' + (cx - 20 * s) + ' ' + (cy + 3 * s) + ' Q ' + cx + ' ' + (cy + 13 * s) + ' ' + (cx + 24 * s) + ' ' + (cy + 3 * s) + ' Z" fill="#f8fafc"/>';
    /* Eye low below mouth corner, no teeth, no barbels */
    g += '<line x1="' + (cx + 22 * s) + '" y1="' + (cy - 1 * s) + '" x2="' + (cx + 29 * s) + '" y2="' + (cy - 1 * s) + '" stroke="#334155" stroke-width="1.4"/>';
    g += '<circle cx="' + (cx + 20 * s) + '" cy="' + (cy + 3 * s) + '" r="' + Math.max(1.5, 2.1 * s) + '" fill="#0f172a"/>';
    return g;
  }

  function drawScene(c) {
    var k = c.kind;
    var g = '<rect x="14" y="14" width="176" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    if (k === 'paint' || k === 'nets' || k === 'young' || k === 'lift' || k === 'release' || k === 'sign') {
      /* Light blue river strip */
      g += '<rect x="20" y="64" width="164" height="86" rx="6" fill="#e0f2fe"/>';
      g += drawFish(102, 114, 1.15);
      if (k === 'paint') {
        g += '<polygon points="44,64 148,64 136,46 56,46" fill="#ffffff" stroke="#334155" stroke-width="2"/>';
        g += '<rect x="86" y="28" width="22" height="14" rx="3" fill="#38bdf8" stroke="#0369a1" stroke-width="1.5"/>';
      } else if (k === 'nets') {
        g += '<rect x="136" y="64" width="38" height="86" fill="none" stroke="#334155" stroke-width="2"/>';
        g += '<line x1="148" y1="64" x2="148" y2="150" stroke="#475569" stroke-width="1.5"/>';
        g += '<line x1="162" y1="64" x2="162" y2="150" stroke="#475569" stroke-width="1.5"/>';
        g += '<line x1="136" y1="86" x2="174" y2="86" stroke="#475569" stroke-width="1.5"/>';
        g += '<line x1="136" y1="108" x2="174" y2="108" stroke="#475569" stroke-width="1.5"/>';
        g += '<line x1="136" y1="130" x2="174" y2="130" stroke="#475569" stroke-width="1.5"/>';
      } else if (k === 'young') {
        g += drawFish(64, 86, 0.55);
        g += drawFish(134, 86, 0.55);
        g += '<rect x="40" y="68" width="120" height="34" fill="none" stroke="#334155" stroke-width="1.8" stroke-dasharray="4 3"/>';
      } else if (k === 'lift') {
        g += '<rect x="128" y="26" width="42" height="30" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="3 3"/>';
        g += '<line x1="149" y1="62" x2="149" y2="42" stroke="#16a34a" stroke-width="3"/>';
        g += '<polygon points="149,38 143,46 155,46" fill="#16a34a"/>';
      } else if (k === 'release') {
        g += '<line x1="136" y1="114" x2="168" y2="114" stroke="#16a34a" stroke-width="3.5"/>';
        g += '<polygon points="172,114 164,108 164,120" fill="#16a34a"/>';
      } else if (k === 'sign') {
        g += '<line x1="98" y1="64" x2="98" y2="30" stroke="#78350f" stroke-width="3"/>';
        g += '<rect x="66" y="24" width="64" height="20" rx="4" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>';
      }
    } else if (k === 'pop_fish') {
      g += '<rect x="20" y="34" width="164" height="114" rx="8" fill="#e0f2fe"/>';
      g += drawFish(82, 68, 0.85);
      g += drawFish(132, 96, 0.85);
      g += drawFish(78, 124, 0.7);
    } else if (k === 'one_fish') {
      g += '<rect x="20" y="34" width="164" height="114" rx="8" fill="#e0f2fe"/>';
      g += drawFish(102, 92, 1.25);
    } else if (k === 'one_tree') {
      g += '<rect x="20" y="128" width="164" height="22" rx="4" fill="#d6b88c"/>';
      g += '<rect x="94" y="84" width="16" height="46" rx="3" fill="#78350f"/>';
      g += '<circle cx="102" cy="64" r="30" fill="#22c55e" stroke="#15803d" stroke-width="2"/>';
    } else if (k === 'comm_pond') {
      g += '<rect x="20" y="34" width="164" height="114" rx="8" fill="#e0f2fe"/>';
      g += '<ellipse cx="52" cy="136" rx="22" ry="9" fill="#92400e"/>';
      g += '<path d="M 42 132 Q 38 112 46 104 M 54 132 Q 58 110 52 102 M 64 132 Q 68 114 62 108" stroke="#16a34a" stroke-width="3" fill="none"/>';
      g += drawFish(120, 74, 0.8);
      g += '<circle cx="136" cy="126" r="9" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>';
      g += '<ellipse cx="78" cy="96" rx="10" ry="5" fill="#fb7185"/>';
    } else if (k === 'comm_forest') {
      g += '<rect x="20" y="128" width="164" height="22" rx="4" fill="#bbf7d0"/>';
      g += '<rect x="44" y="88" width="12" height="42" fill="#78350f"/>';
      g += '<circle cx="50" cy="70" r="22" fill="#16a34a"/>';
      g += '<rect x="136" y="84" width="12" height="46" fill="#78350f"/>';
      g += '<circle cx="142" cy="66" r="24" fill="#22c55e"/>';
      g += '<ellipse cx="96" cy="116" rx="14" ry="8" fill="#b45309"/>';
      g += '<circle cx="108" cy="108" r="6" fill="#b45309"/>';
      g += '<path d="M 80 50 Q 86 42 92 50 Q 98 42 104 50" stroke="#0284c7" stroke-width="2.5" fill="none"/>';
      g += '<path d="M 118 128 L 118 120 M 112 120 Q 118 110 124 120 Z" fill="#ef4444" stroke="#991b1b" stroke-width="1.5"/>';
    } else if (k === 'pop_crane') {
      g += '<rect x="20" y="114" width="164" height="36" rx="4" fill="#bbf7d0"/>';
      [56, 102, 146].forEach(function (x) {
        g += '<line x1="' + x + '" y1="96" x2="' + x + '" y2="120" stroke="#334155" stroke-width="2"/>';
        g += '<ellipse cx="' + x + '" cy="90" rx="12" ry="7" fill="#cbd5e1" stroke="#475569" stroke-width="1.5"/>';
        g += '<line x1="' + (x + 8) + '" y1="86" x2="' + (x + 12) + '" y2="70" stroke="#cbd5e1" stroke-width="3"/>';
        g += '<circle cx="' + (x + 13) + '" cy="67" r="4" fill="#dc2626"/>';
      });
    }
    return g;
  }

  function draw(gi, ci, shown) {
    var g = GAMES[gi];
    var c = g.cases[ci];
    var t = KL.svg.t;
    var body = '<rect width="400" height="232" rx="14" fill="#f1f5f9"/>';
    body += drawScene(c);
    body += KL.svg.arrow(194, 88, 214, 88, '#0284c7', 4);
    if (!shown) {
      body += '<rect x="218" y="14" width="168" height="148" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 4"/>';
      body += t(302, 98, '?', '?', { size: 38, weight: 800, fill: '#dc2626' });
    } else {
      var shortVi, shortEn;
      if (gi === 0) {
        shortVi = c.answer === 0 ? 'Ít hơn' : (c.answer === 1 ? 'Vẫn thế' : 'Nhiều hơn');
        shortEn = c.answer === 0 ? 'Fewer' : (c.answer === 1 ? 'Same' : 'More');
        body += '<rect class="found" x="218" y="14" width="168" height="148" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>';
        var cnt = c.answer === 0 ? 1 : (c.answer === 1 ? 2 : 3);
        for (var j = 0; j < cnt; j++) {
          body += drawFish(302, 42 + j * 24, 0.72);
        }
        body += t(302, 128, shortVi, shortEn, { size: 22, weight: 700, fill: '#14532d' });
      } else {
        shortVi = c.answer === 0 ? 'Quần thể' : (c.answer === 1 ? 'Quần xã' : 'Cá thể');
        shortEn = c.answer === 0 ? 'Population' : (c.answer === 1 ? 'Community' : 'Individual');
        body += '<rect class="found" x="218" y="14" width="168" height="148" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>';
        body += '<text x="302" y="64" text-anchor="middle" font-size="30" font-weight="800" fill="#15803d">' + 'ABC'[c.answer] + '</text>';
        body += t(302, 114, shortVi, shortEn, { size: 22, weight: 700, fill: '#14532d' });
      }
    }
    body += t(200, 192, c.label.vi, c.label.en, { size: 22, weight: 700, fill: '#0f172a' });
    return body;
  }

  function mount(host, ctx) {
    var h = KL.ui.h;
    var bi = KL.ui.bi;
    var clear = KL.ui.clear;

    var gi = 0;
    var ci = 0;
    var won = GAMES.map(function () { return {}; });
    var lock = GAMES.map(function () { return {}; });
    var seen = GAMES.map(function () { return {}; });
    var done = GAMES.map(function () { return false; });
    var msg = null;

    var modeRow = h('div.wk-seg', { 'data-role': 'mode' });
    var caseRow = h('div.wk-seg', { 'data-role': 'case' });
    var ruleEl = h('div.wk-readout', { 'data-role': 'rule' });
    var askEl = h('div.wk-readout', { 'data-role': 'ask' });
    var pic = KL.svg.create(400, 232, {
      alt: q('Hình tình huống đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var pickRow = h('div.wk-seg', { 'data-role': 'pick' });
    var outEl = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    var modeBtns = GAMES.map(function (g, i) {
      var b = h('button', {
        type: 'button',
        'data-value': String(i),
        onclick: function () {
          gi = i;
          ci = 0;
          msg = null;
          render();
        }
      }, bi(g.name));
      modeRow.appendChild(b);
      return b;
    });

    var caseBtns = [0, 1, 2, 3, 4, 5].map(function (i) {
      var b = h('button', {
        type: 'button',
        'data-value': String(i),
        onclick: function () {
          ci = i;
          msg = null;
          render();
        }
      }, String(i + 1));
      caseRow.appendChild(b);
      return b;
    });

    var pickBtns = [0, 1, 2].map(function (p) {
      var b = h('button', {
        type: 'button',
        'data-value': String(p),
        onclick: function () {
          choose(p);
        }
      }, '');
      pickRow.appendChild(b);
      return b;
    });

    function unlocked(gIdx) {
      var g = GAMES[gIdx];
      return g.cases.some(function (c) { return !won[gIdx][c.id] && !lock[gIdx][c.id]; });
    }

    function unlockAll(gIdx) {
      var keys = Object.keys(lock[gIdx]);
      lock[gIdx] = {};
      keys.forEach(function (k) { delete seen[gIdx][k]; });
      return keys.length > 0;
    }

    function choose(p) {
      var g = GAMES[gi];
      var c = g.cases[ci];
      var id = c.id;
      if (seen[gi][id]) {
        msg = q(
          'Câu này đã hiện kết quả. Con chọn câu khác để đoán lần đầu.',
          'This case already shows its result. Pick another case for a first guess.'
        );
        render();
        return;
      }
      if (lock[gi][id]) {
        msg = q(
          'Câu này đang khoá tạm. Con đoán đúng một câu khác để mở lại.',
          'This case is paused. Get another case right to reopen it.'
        );
        render();
        return;
      }
      seen[gi][id] = true;
      if (p === c.answer) {
        won[gi][id] = true;
        var reopened = unlockAll(gi);
        var count = Object.keys(won[gi]).length;
        if (count >= NEED && !done[gi]) {
          done[gi] = true;
          ctx.done(g.task);
        }
        msg = q(
          (reopened ? 'Đúng ngay lần đầu; các câu trước đã mở lại. ' : 'Đúng ngay lần đầu. ') + c.why.vi,
          (reopened ? 'Right on the first try; paused cases reopened. ' : 'Right on the first try. ') + c.why.en
        );
      } else {
        lock[gi][id] = true;
        var allBlocked = !unlocked(gi);
        if (allBlocked) {
          unlockAll(gi);
          seen[gi] = {};
          Object.keys(won[gi]).forEach(function (k) { seen[gi][k] = true; });
          msg = q(
            'Chưa đúng. Các câu sai đã mở lại, con bấm thử lại nhé. ' + c.why.vi,
            'Not quite. Missed cases have reopened; try again. ' + c.why.en
          );
        } else {
          msg = q('Chưa đúng. ' + c.why.vi, 'Not quite. ' + c.why.en);
        }
      }
      render();
    }

    function render() {
      var g = GAMES[gi];
      var c = g.cases[ci];
      modeBtns.forEach(function (b, i) {
        b.setAttribute('aria-pressed', String(i === gi));
        b.setAttribute('data-mark', done[i] ? 'ok' : '');
      });
      caseBtns.forEach(function (b, i) {
        var cc = g.cases[i];
        clear(b);
        b.appendChild(bi(cc.label));
        b.setAttribute('aria-pressed', String(i === ci));
        var mk = won[gi][cc.id] ? 'ok' : (lock[gi][cc.id] ? 'lock' : '');
        b.setAttribute('data-mark', mk);
      });
      pickBtns.forEach(function (b, p) {
        clear(b);
        b.appendChild(bi(g.choices[p]));
        b.setAttribute('aria-pressed', 'false');
        b.setAttribute('data-mark', '');
      });
      clear(ruleEl);
      ruleEl.appendChild(bi(g.rule));
      clear(askEl);
      askEl.appendChild(bi(c.ask));
      pic.innerHTML = draw(gi, ci, !!seen[gi][c.id]);
      clear(outEl);
      if (msg) {
        outEl.appendChild(bi(msg));
      } else {
        outEl.appendChild(bi(q(
          'Con chọn một đáp án bên trên để xem kết quả.',
          'Pick an answer above to reveal the result.'
        )));
      }
    }

    clear(host);
    host.appendChild(modeRow);
    host.appendChild(caseRow);
    host.appendChild(ruleEl);
    host.appendChild(askEl);
    host.appendChild(pic);
    host.appendChild(pickRow);
    host.appendChild(outEl);
    render();
  }

  mount.model = { GAMES: GAMES, NEED: NEED, draw: draw };
  KL.registerWidget('b8-giant-catfish/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

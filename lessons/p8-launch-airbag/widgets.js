/* p8-launch-airbag/lab — two predict-first games on ship-launching air bags */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function q(vi, en) { return { vi: vi, en: en }; }

  var NEED = 4;

  var GAMES = [
    {
      id: 'flatten',
      task: 'p8pb-t1',
      name: q('Mỗi túi bẹp ít hơn hay nhiều hơn?', 'Does each bag flatten less or more?'),
      rule: q(
        'Mẫu giả sử: 10 túi giống nhau, bơm vừa mức, đỡ sà lan 600 tấn nằm yên. Mỗi câu đổi một việc; con đoán mỗi túi sẽ bẹp ra sao.',
        'Assumed setup: 10 equal bags, moderately inflated, holding a 600-tonne barge at rest. Each case changes one thing; guess how each bag flattens.'
      ),
      choices: [
        q('Bẹp ít hơn', 'Flattens less'),
        q('Gần như vẫn thế', 'Much the same'),
        q('Bẹp nhiều hơn', 'Flattens more')
      ],
      cases: [
        {
          id: 'f1',
          label: q('Sơn màu', 'Repaint'),
          ask: q(
            'Giả sử thợ sơn lại thành sà lan từ màu xám sang màu xanh, còn nặng và hơi trong 10 túi vẫn như cũ.',
            'Suppose workers repaint the barge sides from grey to blue while its weight and the air in all 10 bags stay unchanged.'
          ),
          answer: 1,
          why: q(
            'Màu sơn không làm đổi trọng lượng sà lan hay áp suất khí trong túi, nên độ bẹp và diện tích chạm gần như vẫn thế.',
            'Paint colour does not change the barge weight or air pressure inside, so flattening and contact area stay much the same.'
          ),
          kind: 'paint'
        },
        {
          id: 'f2',
          label: q('Dỡ máy', 'Unload'),
          ask: q(
            'Giả sử cần cẩu dỡ bớt 200 tấn máy móc xuống khỏi sà lan, còn lượng hơi trong 10 túi vẫn giữ nguyên.',
            'Suppose a crane lifts 200 tonnes of machinery off the barge while the air inside all 10 bags stays the same.'
          ),
          answer: 0,
          why: q(
            'Trọng lượng đè xuống giảm, mỗi túi chỉ cần diện tích chạm nhỏ hơn nên túi phồng tròn lại và bẹp ít hơn.',
            'Weight pushing down drops, so each bag needs less contact area and stays rounder, flattening less.'
          ),
          kind: 'unload'
        },
        {
          id: 'f3',
          label: q('Bơm thêm', 'Pump more'),
          ask: q(
            'Giả sử thợ bơm thêm hơi vào cả 10 túi nhưng vẫn trong mức cho phép, còn sà lan vẫn nặng 600 tấn.',
            'Suppose workers pump more air into all 10 bags within safe limits while the barge still weighs 600 tonnes.'
          ),
          answer: 0,
          why: q(
            'Áp suất khí trong túi tăng lên; để tạo cùng lực nâng, mỗi túi cần diện tích chạm hẹp hơn nên bẹp ít hơn.',
            'Air pressure rises; to make the same lifting force, each bag needs less contact area, so it flattens less.'
          ),
          kind: 'pump'
        },
        {
          id: 'f4',
          label: q('Chất hàng', 'Add cargo'),
          ask: q(
            'Giả sử xưởng chất thêm 100 tấn hàng lên sà lan, còn lượng hơi trong cả 10 túi vẫn như cũ.',
            'Suppose the yard loads 100 more tonnes of cargo onto the barge while the air in all 10 bags stays unchanged.'
          ),
          answer: 2,
          why: q(
            'Trọng lượng đè xuống tăng; mỗi túi phải bẹp nhiều hơn để mở rộng diện tích chạm cho đủ lực nâng.',
            'Weight increases, so each bag flattens more to widen its contact area and supply enough lifting force.'
          ),
          kind: 'load'
        },
        {
          id: 'f5',
          label: q('Xả bớt hơi', 'Let air out'),
          ask: q(
            'Giả sử thợ xả bớt một ít hơi trong cả 10 túi, còn chiếc sà lan 600 tấn vẫn nằm yên bên trên.',
            'Suppose workers let a little air out of all 10 bags while the 600-tonne barge stays resting on top.'
          ),
          answer: 2,
          why: q(
            'Áp suất khí trong túi giảm; muốn giữ đủ lực nâng sà lan, túi phải bẹp nhiều hơn để tăng diện tích chạm.',
            'Air pressure inside drops; to keep lifting the barge, each bag flattens more to widen its contact area.'
          ),
          kind: 'deflate'
        },
        {
          id: 'f6',
          label: q('Cắm cờ', 'Small flag'),
          ask: q(
            'Giả sử thợ cắm thêm một lá cờ vải nhỏ ở mũi sà lan, còn hàng hoá và hơi trong túi không đổi.',
            'Suppose workers put a small cloth flag on the barge bow while cargo and bag air pressure stay unchanged.'
          ),
          answer: 1,
          why: q(
            'Lá cờ nhẹ không đáng kể so với sà lan 600 tấn, nên trọng lượng và độ bẹp mỗi túi gần như vẫn thế.',
            'A tiny cloth flag adds negligible weight next to 600 tonnes, so flattening stays much the same.'
          ),
          kind: 'flag'
        }
      ]
    },
    {
      id: 'support',
      task: 'p8pb-t2',
      name: q('Cái gì đang đỡ vật?', 'What is holding the object up?'),
      rule: q(
        'Xem từng cảnh đời thường rồi đoán vật bên trên đang được đỡ chủ yếu nhờ khí nén, nước hay vật rắn.',
        'Look at each everyday scene and guess whether the object is held up mainly by compressed air, water, or a solid support.'
      ),
      choices: [
        q('Khí nén', 'Compressed air'),
        q('Nước', 'Water'),
        q('Vật rắn', 'Solid support')
      ],
      cases: [
        {
          id: 's1',
          label: q('Bánh xe', 'Car tyre'),
          ask: q(
            'Chiếc xe hơi đang đậu yên trên mặt đường phẳng nhờ bốn chiếc lốp cao su bơm căng hơi.',
            'A car sits still on a flat road resting on four rubber tyres pumped full of air.'
          ),
          answer: 0,
          why: q(
            'Khí nén bên trong lốp cao su ép ra thành lốp và tạo phần chạm rộng đỡ sức nặng của xe.',
            'Compressed air inside the tyres pushes outward and holds up the car across the flat contact patch.'
          ),
          kind: 'tyre'
        },
        {
          id: 's2',
          label: q('Khối gỗ kê', 'Wood blocks'),
          ask: q(
            'Chiếc tàu thép đang nằm cố định trên bến cạn, đáy tàu đặt trực tiếp lên hàng khối gỗ đặc.',
            'A steel hull sits still on a dry slipway with its flat bottom resting directly on solid wooden blocks.'
          ),
          answer: 2,
          why: q(
            'Các khối gỗ đặc là vật rắn trực tiếp chịu trọng lượng đáy tàu khi tàu chưa đặt lên túi hơi.',
            'Solid wooden blocks directly carry the hull weight on dry land before air bags are used.'
          ),
          kind: 'blocks'
        },
        {
          id: 's3',
          label: q('Chân bàn', 'Table legs'),
          ask: q(
            'Mặt bàn gỗ đặt chồng sách nặng nằm vững trên sàn nhà nhờ bốn chân gỗ thẳng đứng.',
            'A wooden tabletop holding a stack of books stands steady on the floor on four straight wooden legs.'
          ),
          answer: 2,
          why: q(
            'Bốn chân bàn bằng gỗ là vật rắn truyền lực ép từ mặt bàn và chồng sách xuống sàn.',
            'The four wooden legs are solid supports carrying the tabletop and books down to the floor.'
          ),
          kind: 'table'
        },
        {
          id: 's4',
          label: q('Sà lan nổi', 'Floating barge'),
          ask: q(
            'Sau khi xuống khỏi bến dốc, chiếc sà lan thép nổi bồng bềnh giữa dòng sông mà không chạm đáy.',
            'After leaving the slipway, the steel barge floats freely in mid-river without touching the riverbed.'
          ),
          answer: 1,
          why: q(
            'Khi đã xuống sông, chính lực đẩy của nước sông đỡ trọng lượng của chiếc sà lan đang nổi.',
            'Once in the river, upward push from the river water holds up the floating barge.'
          ),
          kind: 'riverbarge'
        },
        {
          id: 's5',
          label: q('Bè gỗ hồ', 'Log raft'),
          ask: q(
            'Một chiếc bè ghép từ các thân gỗ đặc đang trôi nhẹ trên mặt hồ nước sâu.',
            'A raft tied from solid tree logs floats gently across a deep lake.'
          ),
          answer: 1,
          why: q(
            'Nước hồ nâng chiếc bè gỗ nổi trên mặt nước mà không cần mặt đất hay gối hơi phía dưới.',
            'Lake water holds the wooden raft afloat without solid ground or air cushions underneath.'
          ),
          kind: 'raft'
        },
        {
          id: 's6',
          label: q('Nệm hơi', 'Air mattress'),
          ask: q(
            'Người cắm trại nằm êm trên tấm nệm nhựa đã bơm kín đầy không khí bên trong.',
            'A camper lies comfortably on a sealed plastic mattress pumped full of air.'
          ),
          answer: 0,
          why: q(
            'Khí nén trong tấm nệm trải đều lực nâng trên diện tích tiếp xúc rộng để đỡ người nằm.',
            'Compressed air inside the mattress spreads lifting force over a wide contact area to support the camper.'
          ),
          kind: 'mattress'
        }
      ]
    }
  ];

  function drawScene(c) {
    var k = c.kind;
    var g = '<rect x="14" y="14" width="176" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    if (k === 'paint' || k === 'unload' || k === 'pump' || k === 'load' || k === 'deflate' || k === 'flag') {
      /* Barge (dark grey, slanted bow) + 2 bags (thick black border, light blue fill) + light brown slipway */
      var hullFill = k === 'paint' ? '#2563eb' : '#475569';
      g += '<rect x="20" y="138" width="164" height="16" rx="3" fill="#d6b88c"/>';
      g += '<polygon points="34,76 150,76 168,94 34,94" fill="' + hullFill + '" stroke="#1e293b" stroke-width="2"/>';
      g += '<ellipse cx="68" cy="116" rx="22" ry="16" fill="#bae6fd" stroke="#0f172a" stroke-width="3"/>';
      g += '<ellipse cx="132" cy="116" rx="22" ry="16" fill="#bae6fd" stroke="#0f172a" stroke-width="3"/>';
      g += '<line x1="54" y1="98" x2="82" y2="98" stroke="#dc2626" stroke-width="3.5"/>';
      g += '<line x1="118" y1="98" x2="146" y2="98" stroke="#dc2626" stroke-width="3.5"/>';
      if (k === 'unload') {
        g += '<rect x="82" y="34" width="28" height="22" rx="3" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>';
        g += '<line x1="96" y1="70" x2="96" y2="58" stroke="#16a34a" stroke-width="3.5"/>';
        g += '<polygon points="96,54 90,63 102,63" fill="#16a34a"/>';
      } else if (k === 'load') {
        g += '<rect x="78" y="48" width="36" height="26" rx="3" fill="#f97316" stroke="#9a3412" stroke-width="2"/>';
        g += '<line x1="96" y1="24" x2="96" y2="44" stroke="#dc2626" stroke-width="3.5"/>';
        g += '<polygon points="96,48 90,39 102,39" fill="#dc2626"/>';
      } else if (k === 'pump') {
        g += '<line x1="28" y1="116" x2="44" y2="116" stroke="#0284c7" stroke-width="3.5"/>';
        g += '<polygon points="46,116 38,111 38,121" fill="#0284c7"/>';
      } else if (k === 'deflate') {
        g += '<line x1="44" y1="116" x2="26" y2="116" stroke="#dc2626" stroke-width="3.5"/>';
        g += '<polygon points="24,116 32,111 32,121" fill="#dc2626"/>';
      } else if (k === 'flag') {
        g += '<line x1="150" y1="76" x2="150" y2="44" stroke="#1e293b" stroke-width="2.5"/>';
        g += '<polygon points="150,44 174,52 150,60" fill="#ef4444"/>';
      } else if (k === 'paint') {
        g += '<rect x="86" y="40" width="24" height="20" rx="3" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>';
      }
    } else if (k === 'tyre') {
      g += '<rect x="20" y="132" width="164" height="16" rx="3" fill="#cbd5e1"/>';
      g += '<rect x="34" y="64" width="136" height="36" rx="8" fill="#64748b" stroke="#1e293b" stroke-width="2"/>';
      g += '<circle cx="64" cy="112" r="20" fill="#1e293b"/>';
      g += '<circle cx="64" cy="112" r="9" fill="#e2e8f0"/>';
      g += '<circle cx="140" cy="112" r="20" fill="#1e293b"/>';
      g += '<circle cx="140" cy="112" r="9" fill="#e2e8f0"/>';
    } else if (k === 'blocks') {
      g += '<rect x="20" y="136" width="164" height="16" rx="3" fill="#d6b88c"/>';
      g += '<polygon points="34,68 152,68 168,88 34,88" fill="#475569" stroke="#1e293b" stroke-width="2"/>';
      g += '<rect x="50" y="88" width="28" height="48" rx="3" fill="#b45309" stroke="#78350f" stroke-width="2"/>';
      g += '<rect x="116" y="88" width="28" height="48" rx="3" fill="#b45309" stroke="#78350f" stroke-width="2"/>';
    } else if (k === 'table') {
      g += '<rect x="20" y="138" width="164" height="12" rx="3" fill="#cbd5e1"/>';
      g += '<rect x="42" y="74" width="120" height="12" rx="3" fill="#b45309" stroke="#78350f" stroke-width="2"/>';
      g += '<rect x="52" y="86" width="10" height="52" fill="#92400e"/>';
      g += '<rect x="142" y="86" width="10" height="52" fill="#92400e"/>';
      g += '<rect x="78" y="54" width="48" height="20" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/>';
    } else if (k === 'riverbarge') {
      g += '<rect x="20" y="102" width="164" height="48" rx="4" fill="#bae6fd"/>';
      g += '<polygon points="36,80 150,80 166,106 36,106" fill="#475569" stroke="#1e293b" stroke-width="2"/>';
    } else if (k === 'raft') {
      g += '<rect x="20" y="102" width="164" height="48" rx="4" fill="#bae6fd"/>';
      [54, 78, 102, 126, 150].forEach(function (cx) {
        g += '<circle cx="' + cx + '" cy="98" r="11" fill="#a16207" stroke="#713f12" stroke-width="2"/>';
      });
    } else if (k === 'mattress') {
      g += '<rect x="20" y="134" width="164" height="14" rx="3" fill="#cbd5e1"/>';
      g += '<rect x="34" y="104" width="136" height="30" rx="14" fill="#bae6fd" stroke="#0f172a" stroke-width="2.5"/>';
      g += '<rect x="54" y="88" width="96" height="14" rx="6" fill="#64748b"/>';
      g += '<circle cx="156" cy="92" r="9" fill="#64748b"/>';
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
        shortVi = c.answer === 0 ? 'Bẹp ít' : (c.answer === 1 ? 'Vẫn thế' : 'Bẹp nhiều');
        shortEn = c.answer === 0 ? 'Less flat' : (c.answer === 1 ? 'Same' : 'More flat');
        body += '<rect class="found" x="218" y="14" width="168" height="148" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>';
        var rx = c.answer === 0 ? 22 : (c.answer === 1 ? 28 : 38);
        var ry = c.answer === 0 ? 22 : (c.answer === 1 ? 16 : 11);
        body += '<ellipse class="badge" data-ans="' + c.answer + '" cx="302" cy="64" rx="' + rx + '" ry="' + ry + '" fill="#bae6fd" stroke="#0f172a" stroke-width="3"/>';
        body += '<line x1="' + (302 - rx + 6) + '" y1="' + (64 - ry) + '" x2="' + (302 + rx - 6) + '" y2="' + (64 - ry) + '" stroke="#dc2626" stroke-width="3.5"/>';
        body += t(302, 120, shortVi, shortEn, { size: 22, weight: 700, fill: '#14532d' });
      } else {
        shortVi = c.answer === 0 ? 'Khí nén' : (c.answer === 1 ? 'Nước' : 'Vật rắn');
        shortEn = c.answer === 0 ? 'Air' : (c.answer === 1 ? 'Water' : 'Solid');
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
  KL.registerWidget('p8-launch-airbag/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

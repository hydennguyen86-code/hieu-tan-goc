/* p8-hydrofoil/lab — two predict-first games on hydrofoil lift and what holds an object up */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function q(vi, en) { return { vi: vi, en: en }; }

  var NEED = 4;

  var GAMES = [
    {
      id: 'ride',
      task: 'p8nh-t1',
      name: q('Thân tàu nhô thấp hơn hay cao hơn?', 'Does the hull ride lower or higher?'),
      rule: q(
        'Mẫu giả sử: tàu đang chạy vừa phải, thân mới nhô lên một phần. Mỗi câu đổi đúng một việc; con đoán thân tàu sẽ nhô thấp hơn hay cao hơn.',
        'Assumed setup: the boat is cruising steadily with the hull partly lifted. Each case changes one thing; guess whether the hull rides lower or higher.'
      ),
      choices: [
        q('Thấp hơn', 'Lower'),
        q('Gần như vẫn thế', 'Much the same'),
        q('Cao hơn', 'Higher')
      ],
      cases: [
        {
          id: 'r1',
          label: q('Sơn lại tên tàu', 'Repaint name'),
          ask: q(
            'Giả sử thợ sơn lại tên tàu trên mạn bằng màu mới, tốc độ và cánh vẫn giữ nguyên.',
            'Suppose workers repaint the boat name on the hull in a new colour while speed and wings stay unchanged.'
          ),
          answer: 1,
          why: q(
            'Màu sơn tên tàu không làm đổi lực nâng của cánh, nên thân tàu nhô gần như vẫn thế.',
            'Paint colour does not change wing lift, so the hull rides much the same.'
          ),
          kind: 'paint'
        },
        {
          id: 'r2',
          label: q('Giảm ga chạy chậm', 'Slow down'),
          ask: q(
            'Giả sử người lái giảm ga để tàu chạy chậm lại rõ rệt so với mức ban đầu.',
            'Suppose the driver eases the throttle so the boat runs noticeably slower than before.'
          ),
          answer: 0,
          why: q(
            'Chạy chậm thì lực nâng của cánh nhỏ đi, thân tàu chìm nhiều hơn nên nhô thấp hơn.',
            'Slower speed shrinks wing lift, so the hull sinks deeper and rides lower.'
          ),
          kind: 'slow'
        },
        {
          id: 'r3',
          label: q('Cánh nhỏ hơn nhiều', 'Smaller wings'),
          ask: q(
            'Giả sử giữ nguyên tốc độ nhưng thay bộ cánh dưới bụng bằng cánh nhỏ hơn nhiều.',
            'Suppose speed stays the same, but the underwater wings are swapped for much smaller ones.'
          ),
          answer: 0,
          why: q(
            'Cánh nhỏ gạt ít nước hơn nên lực nâng nhỏ đi, thân tàu nhô thấp hơn.',
            'Smaller wings push less water down, so lift drops and the hull rides lower.'
          ),
          kind: 'small_wing'
        },
        {
          id: 'r4',
          label: q('Tăng ga chạy nhanh', 'Speed up'),
          ask: q(
            'Giả sử người lái tăng ga để tàu chạy nhanh hơn rõ rệt so với mức ban đầu.',
            'Suppose the driver pushes the throttle so the boat runs noticeably faster than before.'
          ),
          answer: 2,
          why: q(
            'Chạy nhanh hơn làm lực nâng của cánh lớn hơn, đẩy thân tàu nhô cao hơn.',
            'Higher speed grows wing lift, pushing the hull higher out of the water.'
          ),
          kind: 'fast'
        },
        {
          id: 'r5',
          label: q('Cánh to hơn chút', 'Larger wings'),
          ask: q(
            'Giả sử giữ nguyên tốc độ nhưng thay bộ cánh dưới bụng bằng cánh to hơn một chút.',
            'Suppose speed stays the same, but the underwater wings are swapped for slightly larger ones.'
          ),
          answer: 2,
          why: q(
            'Cánh to hơn gạt được nhiều nước hơn nên lực nâng lớn hơn, thân tàu nhô cao hơn.',
            'Larger wings push more water down, increasing lift so the hull rides higher.'
          ),
          kind: 'big_wing'
        },
        {
          id: 'r6',
          label: q('Treo thêm lá cờ', 'Add tiny flag'),
          ask: q(
            'Giả sử cột thêm một lá cờ vải rất nhỏ ở mũi tàu, còn tốc độ và cánh vẫn y cũ.',
            'Suppose a tiny cloth flag is tied to the bow while speed and underwater wings stay unchanged.'
          ),
          answer: 1,
          why: q(
            'Lá cờ nhỏ không làm đổi lực nâng của cánh, nên thân tàu nhô gần như vẫn thế.',
            'A tiny flag does not change wing lift, so the hull rides much the same.'
          ),
          kind: 'flag'
        }
      ]
    },
    {
      id: 'support',
      task: 'p8nh-t2',
      name: q('Cái gì đang đỡ nó?', 'What is holding it up?'),
      rule: q(
        'Xem từng vật dưới đây rồi đoán xem lực nào đang giữ cho vật không rơi hay chìm xuống.',
        'Look at each object below and decide what force is keeping it from sinking or falling.'
      ),
      choices: [
        q('Lực đẩy Archimedes của nước', 'Archimedes\' buoyant force'),
        q('Lực nâng của cánh đang chạy trong nước', 'Lift from wings moving in water'),
        q('Mặt cứng bên dưới', 'Solid support underneath')
      ],
      cases: [
        {
          id: 's1',
          label: q('Tàu đậu ở bến', 'Boat at pier'),
          ask: q(
            'Chiếc tàu cánh ngầm đang nằm đậu yên sát bến, động cơ đã tắt.',
            'A hydrofoil boat sits still at the pier with its engine switched off.'
          ),
          answer: 0,
          why: q(
            'Lúc đậu yên cánh không tạo lực nâng; thân tàu nổi nhờ lực đẩy Archimedes của nước.',
            'At rest the wings create no lift; the hull floats thanks to Archimedes\' buoyant force.'
          ),
          kind: 'docked'
        },
        {
          id: 's2',
          label: q('Tàu trên giá xưởng', 'Boat on cradle'),
          ask: q(
            'Chiếc tàu được kéo hẳn lên cạn, đặt yên trên khung giá đỡ bằng thép trong xưởng.',
            'The boat has been hauled onto dry land and rests on a steel cradle in the yard.'
          ),
          answer: 2,
          why: q(
            'Tàu nằm trên cạn không tiếp xúc nước, đang được mặt cứng của giá đỡ thép nâng giữ.',
            'On dry land with no water, the solid steel cradle underneath holds the boat up.'
          ),
          kind: 'cradle'
        },
        {
          id: 's3',
          label: q('Ghế trên sàn bến', 'Bench on pier'),
          ask: q(
            'Chiếc ghế gỗ dành cho khách chờ tàu đặt yên trên mặt sàn bê tông của bến.',
            'A wooden waiting bench sits still on the concrete floor of the pier.'
          ),
          answer: 2,
          why: q(
            'Chiếc ghế nằm yên trên cạn nhờ mặt cứng của sàn bê tông bên dưới đỡ lấy.',
            'The bench stays put on land because the solid concrete pier floor supports it.'
          ),
          kind: 'bench'
        },
        {
          id: 's4',
          label: q('Tàu lướt nhanh', 'Cruising fast'),
          ask: q(
            'Tàu đang chạy nhanh ngoài sông, cả thân tàu đã nhô hẳn lên khỏi mặt nước, chỉ còn cánh ngập nước.',
            'The boat speeds along the river with its whole hull above water and only its wings submerged.'
          ),
          answer: 1,
          why: q(
            'Thân tàu đã rời khỏi nước nên lực nâng của cánh đang chạy trong nước đỡ toàn bộ tàu.',
            'With the hull out of the water, lift from the moving underwater wings supports the whole boat.'
          ),
          kind: 'skimming'
        },
        {
          id: 's5',
          label: q('Ván lướt có cánh', 'Winged board'),
          ask: q(
            'Tấm ván lướt gắn cánh ngầm đang chạy nhanh, mặt ván đã nhô hẳn lên trên mặt nước.',
            'A surfboard with an underwater wing moves fast, lifting the board clear above the water.'
          ),
          answer: 1,
          why: q(
            'Tấm ván đã rời mặt nước, đang được lực nâng của chiếc cánh chạy nhanh trong nước đỡ lên.',
            'The board has left the surface and is held up by lift from the underwater wing moving through water.'
          ),
          kind: 'board'
        },
        {
          id: 's6',
          label: q('Phao tròn trên hồ', 'Ring on lake'),
          ask: q(
            'Chiếc phao tròn màu cam đang nổi bồng bềnh yên ả trên mặt nước hồ phẳng lặng.',
            'An orange swim ring floats calmly on the surface of a still lake.'
          ),
          answer: 0,
          why: q(
            'Phao nằm yên một phần chìm trong nước nên được lực đẩy Archimedes của nước đỡ nổi.',
            'The ring sits partly in still water, supported by Archimedes\' buoyant force.'
          ),
          kind: 'ring'
        }
      ]
    }
  ];

  function drawBoat(x, hullY, wingW, extras) {
    var g = '';
    /* Struts */
    g += '<line x1="' + (x + 26) + '" y1="' + (hullY + 18) + '" x2="' + (x + 26) + '" y2="' + (hullY + 40) + '" stroke="#64748b" stroke-width="3.5"/>';
    g += '<line x1="' + (x + 76) + '" y1="' + (hullY + 18) + '" x2="' + (x + 76) + '" y2="' + (hullY + 40) + '" stroke="#64748b" stroke-width="3.5"/>';
    /* Underwater orange wing */
    var wx = x + 51 - wingW / 2;
    g += '<rect x="' + wx + '" y="' + (hullY + 38) + '" width="' + wingW + '" height="7" rx="3" fill="#ea580c" stroke="#9a3412" stroke-width="1"/>';
    /* White hull, dark grey stroke, bow right */
    g += '<path d="M ' + x + ' ' + hullY + ' L ' + (x + 92) + ' ' + hullY + ' L ' + (x + 110) + ' ' + (hullY + 8) + ' L ' + (x + 94) + ' ' + (hullY + 20) + ' L ' + (x + 8) + ' ' + (hullY + 20) + ' Z" fill="#ffffff" stroke="#334155" stroke-width="2"/>';
    /* Cabin */
    g += '<rect x="' + (x + 22) + '" y="' + (hullY - 12) + '" width="48" height="12" rx="3" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>';
    if (extras === 'paint') {
      g += '<rect x="' + (x + 36) + '" y="' + (hullY + 6) + '" width="36" height="6" rx="2" fill="#2563eb"/>';
    } else if (extras === 'flag') {
      g += '<line x1="' + (x + 94) + '" y1="' + hullY + '" x2="' + (x + 94) + '" y2="' + (hullY - 18) + '" stroke="#334155" stroke-width="2"/>';
      g += '<polygon points="' + (x + 94) + ',' + (hullY - 18) + ' ' + (x + 108) + ',' + (hullY - 13) + ' ' + (x + 94) + ',' + (hullY - 8) + '" fill="#dc2626"/>';
    } else if (extras === 'fast') {
      g += '<line x1="' + (x - 16) + '" y1="' + (hullY + 6) + '" x2="' + (x - 4) + '" y2="' + (hullY + 6) + '" stroke="#0369a1" stroke-width="2.5"/>';
      g += '<line x1="' + (x - 20) + '" y1="' + (hullY + 14) + '" x2="' + (x - 6) + '" y2="' + (hullY + 14) + '" stroke="#0369a1" stroke-width="2.5"/>';
    } else if (extras === 'slow') {
      g += '<line x1="' + (x - 10) + '" y1="' + (hullY + 10) + '" x2="' + (x - 4) + '" y2="' + (hullY + 10) + '" stroke="#94a3b8" stroke-width="2"/>';
    }
    return g;
  }

  function drawScene(c) {
    var k = c.kind;
    var g = '<rect x="14" y="14" width="176" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    if (k === 'paint' || k === 'slow' || k === 'small_wing' || k === 'fast' || k === 'big_wing' || k === 'flag') {
      /* Water */
      g += '<rect x="16" y="102" width="172" height="58" rx="6" fill="#bae6fd"/>';
      g += '<line x1="16" y1="102" x2="188" y2="102" stroke="#0369a1" stroke-width="2.5"/>';
      var ww = k === 'small_wing' ? 40 : (k === 'big_wing' ? 92 : 68);
      g += drawBoat(46, 86, ww, k);
    } else if (k === 'docked') {
      g += '<rect x="16" y="96" width="172" height="64" rx="6" fill="#bae6fd"/>';
      g += '<line x1="16" y1="96" x2="188" y2="96" stroke="#0369a1" stroke-width="2.5"/>';
      g += drawBoat(46, 84, 66, '');
    } else if (k === 'cradle') {
      g += '<rect x="16" y="132" width="172" height="28" rx="4" fill="#cbd5e1"/>';
      g += '<line x1="16" y1="132" x2="188" y2="132" stroke="#475569" stroke-width="2.5"/>';
      g += '<rect x="64" y="114" width="12" height="18" fill="#475569"/>';
      g += '<rect x="128" y="114" width="12" height="18" fill="#475569"/>';
      g += drawBoat(46, 74, 66, '');
    } else if (k === 'bench') {
      g += '<rect x="16" y="128" width="172" height="32" rx="4" fill="#cbd5e1"/>';
      g += '<line x1="16" y1="128" x2="188" y2="128" stroke="#475569" stroke-width="2.5"/>';
      g += '<rect x="52" y="88" width="100" height="12" rx="3" fill="#b45309" stroke="#78350f" stroke-width="2"/>';
      g += '<rect x="62" y="100" width="10" height="28" fill="#78350f"/>';
      g += '<rect x="132" y="100" width="10" height="28" fill="#78350f"/>';
    } else if (k === 'skimming') {
      g += '<rect x="16" y="106" width="172" height="54" rx="6" fill="#bae6fd"/>';
      g += '<line x1="16" y1="106" x2="188" y2="106" stroke="#0369a1" stroke-width="2.5"/>';
      g += drawBoat(46, 74, 72, 'fast');
    } else if (k === 'board') {
      g += '<rect x="16" y="106" width="172" height="54" rx="6" fill="#bae6fd"/>';
      g += '<line x1="16" y1="106" x2="188" y2="106" stroke="#0369a1" stroke-width="2.5"/>';
      g += '<line x1="102" y1="88" x2="102" y2="126" stroke="#64748b" stroke-width="4"/>';
      g += '<rect x="74" y="124" width="56" height="7" rx="3" fill="#ea580c"/>';
      g += '<rect x="60" y="80" width="84" height="9" rx="4" fill="#ffffff" stroke="#334155" stroke-width="2"/>';
    } else if (k === 'ring') {
      g += '<rect x="16" y="98" width="172" height="62" rx="6" fill="#bae6fd"/>';
      g += '<line x1="16" y1="98" x2="188" y2="98" stroke="#0369a1" stroke-width="2.5"/>';
      g += '<ellipse cx="102" cy="98" rx="42" ry="16" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/>';
      g += '<ellipse cx="102" cy="98" rx="18" ry="6" fill="#bae6fd" stroke="#c2410c" stroke-width="1.5"/>';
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
        shortVi = c.answer === 0 ? 'Thấp hơn' : (c.answer === 1 ? 'Vẫn thế' : 'Cao hơn');
        shortEn = c.answer === 0 ? 'Lower' : (c.answer === 1 ? 'Same' : 'Higher');
        body += '<rect class="found" x="218" y="14" width="168" height="148" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>';
        var yPos = c.answer === 0 ? 78 : (c.answer === 1 ? 62 : 44);
        body += '<line x1="234" y1="86" x2="370" y2="86" stroke="#0369a1" stroke-width="2"/>';
        body += '<rect x="268" y="' + yPos + '" width="68" height="14" rx="4" fill="#ffffff" stroke="#334155" stroke-width="2"/>';
        body += t(302, 122, shortVi, shortEn, { size: 22, weight: 700, fill: '#14532d' });
      } else {
        shortVi = c.answer === 0 ? 'Archimedes' : (c.answer === 1 ? 'Cánh nâng' : 'Mặt cứng');
        shortEn = c.answer === 0 ? 'Buoyancy' : (c.answer === 1 ? 'Wing lift' : 'Solid base');
        body += '<rect class="found" x="218" y="14" width="168" height="148" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>';
        var col = c.answer === 0 ? '#0369a1' : (c.answer === 1 ? '#ea580c' : '#475569');
        body += KL.svg.arrow(302, 84, 302, 36, col, 5);
        body += t(302, 118, shortVi, shortEn, { size: 22, weight: 700, fill: '#14532d' });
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
  KL.registerWidget('p8-hydrofoil/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

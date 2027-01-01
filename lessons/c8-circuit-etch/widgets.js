/* c8-circuit-etch/lab — two predict-first games on copper etching rate and substance types */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function q(vi, en) { return { vi: vi, en: en }; }

  var NEED = 4;

  var GAMES = [
    {
      id: 'rate',
      task: 'c8qh-t1',
      name: q('Phần đồng hở tan chậm hơn hay nhanh hơn?', 'Does the exposed copper dissolve slower or faster?'),
      rule: q(
        'Mẫu giả sử: máy của xưởng lắc nhẹ tấm mạch trong khay dung dịch mới. Mỗi câu đổi đúng một việc; con đoán tốc độ tan của phần đồng hở.',
        'Assumed setup: a workshop machine gently rocks the board in a tray of fresh solution. Each case changes one thing; guess how fast the exposed copper dissolves.'
      ),
      choices: [
        q('Chậm hơn', 'Slower'),
        q('Gần như vẫn thế', 'Much the same'),
        q('Nhanh hơn', 'Faster')
      ],
      cases: [
        {
          id: 'r1',
          label: q('Đổi màu khay', 'Tray colour'),
          ask: q(
            'Giả sử xưởng đổi sang khay nhựa màu khác có cùng cỡ, còn dung dịch và nhịp lắc giữ nguyên.',
            'Suppose the workshop swaps to a same-size plastic tray of another colour while solution and rocking stay unchanged.'
          ),
          answer: 1,
          why: q(
            'Màu vỏ khay không làm đổi lượng FeCl₃ chạm vào mặt đồng mỗi giây, nên tốc độ tan gần như vẫn thế.',
            'Tray colour does not change how much FeCl₃ meets the copper each second, so the rate stays much the same.'
          ),
          kind: 'tray_color'
        },
        {
          id: 'r2',
          label: q('Tắt máy lắc', 'Stop rocking'),
          ask: q(
            'Giả sử thợ tắt máy lắc để tấm mạch nằm yên hoàn toàn dưới đáy khay dung dịch.',
            'Suppose the worker turns off the rocker so the board lies completely still in the tray.'
          ),
          answer: 0,
          why: q(
            'Không lắc thì FeCl₃ mới khó dồn tới mặt đồng thay phần đã phản ứng, nên đồng tan chậm hơn.',
            'Without rocking, fresh FeCl₃ reaches the copper surface more slowly, so the copper dissolves slower.'
          ),
          kind: 'still'
        },
        {
          id: 'r3',
          label: q('Pha loãng', 'Dilute'),
          ask: q(
            'Giả sử xưởng đổ thêm thật nhiều nước vào khay làm dung dịch FeCl₃ loãng đi hẳn.',
            'Suppose the workshop pours lots of extra water into the tray, making the FeCl₃ solution much weaker.'
          ),
          answer: 0,
          why: q(
            'Dung dịch loãng có ít FeCl₃ chạm vào mặt đồng trong cùng thời gian, nên phần đồng hở tan chậm hơn.',
            'A weaker solution brings fewer FeCl₃ particles to the copper surface each second, so dissolving is slower.'
          ),
          kind: 'dilute'
        },
        {
          id: 'r4',
          label: q('Lắc mạnh hơn', 'Rock faster'),
          ask: q(
            'Giả sử xưởng chỉnh máy lắc đều và mạnh hơn để dòng dung dịch quét liên tục qua mặt đồng.',
            'Suppose the workshop sets the machine to rock steadily and faster so solution sweeps across the copper.'
          ),
          answer: 2,
          why: q(
            'Lắc mạnh liên tục đẩy FeCl₃ mới tới chạm mặt đồng nhiều hơn, nên phần đồng hở tan nhanh hơn.',
            'Faster rocking keeps bringing fresh FeCl₃ into contact with the copper, so it dissolves faster.'
          ),
          kind: 'shake'
        },
        {
          id: 'r5',
          label: q('Phun tia', 'Spray jets'),
          ask: q(
            'Giả sử máy trong buồng kín phun dung dịch FeCl₃ thành tia đều vào mặt tấm mạch.',
            'Suppose a closed machine sprays steady jets of FeCl₃ solution onto the board surface.'
          ),
          answer: 2,
          why: q(
            'Tia phun liên tục thay lớp dung dịch sát mặt đồng bằng FeCl₃ mới, nên phần đồng hở tan nhanh hơn.',
            'Spraying continuously refreshes FeCl₃ right against the copper, so the exposed copper dissolves faster.'
          ),
          kind: 'spray'
        },
        {
          id: 'r6',
          label: q('Dán nhãn tên', 'Name label'),
          ask: q(
            'Giả sử xưởng dán thêm miếng giấy ghi tên xưởng ở mặt ngoài thành khay nhựa.',
            'Suppose the workshop sticks a paper name label on the outside wall of the plastic tray.'
          ),
          answer: 1,
          why: q(
            'Nhãn dán ngoài thành khay không làm đổi cách FeCl₃ tiếp xúc mặt đồng, nên tốc độ tan gần như vẫn thế.',
            'An outside label changes nothing about how FeCl₃ contacts the copper, so the rate stays much the same.'
          ),
          kind: 'label'
        }
      ]
    },
    {
      id: 'group',
      task: 'c8qh-t2',
      name: q('Chất này thuộc nhóm nào?', 'Which group does this substance belong to?'),
      rule: q(
        'Xem từng chất xuất hiện quanh xưởng mạch rồi đoán đó là muối, kim loại hay không thuộc hai nhóm ấy.',
        'Look at each substance around the circuit workshop and decide if it is a salt, a metal, or neither.'
      ),
      choices: [
        q('Muối', 'Salt'),
        q('Kim loại', 'Metal'),
        q('Không thuộc hai nhóm ấy', 'Neither')
      ],
      cases: [
        {
          id: 'g1',
          label: q('FeCl₃ khay', 'Tray FeCl₃'),
          ask: q(
            'Chất FeCl₃ (iron(III) chloride) hoà tan trong khay dùng để làm tan phần đồng thừa.',
            'FeCl₃ (iron(III) chloride) dissolved in the tray used to remove extra copper.'
          ),
          answer: 0,
          why: q(
            'FeCl₃ tạo từ kim loại sắt và gốc chloride, là một muối tan trong nước.',
            'FeCl₃ combines iron with chloride and is a water-soluble salt.'
          ),
          kind: 'fecl3'
        },
        {
          id: 'g2',
          label: q('Nước H₂O', 'Water H₂O'),
          ask: q(
            'Nước sạch H₂O dùng để tráng rửa tấm mạch sau khi lấy ra khỏi khay.',
            'Clean water H₂O used to rinse the circuit board after it leaves the tray.'
          ),
          answer: 2,
          why: q(
            'Nước H₂O gồm hydrogen và oxygen; nó không phải kim loại cũng không phải muối.',
            'Water H₂O is made of hydrogen and oxygen; it is neither a metal nor a salt.'
          ),
          kind: 'h2o'
        },
        {
          id: 'g3',
          label: q('Khí O₂', 'Oxygen O₂'),
          ask: q(
            'Khí oxygen O₂ có sẵn trong không khí quanh phòng xưởng.',
            'Oxygen gas O₂ present in the air around the workshop.'
          ),
          answer: 2,
          why: q(
            'Oxygen O₂ là khí phi kim, không thuộc nhóm kim loại hay nhóm muối.',
            'Oxygen O₂ is a non-metal gas, so it belongs to neither metals nor salts.'
          ),
          kind: 'o2'
        },
        {
          id: 'g4',
          label: q('Đồng Cu', 'Copper Cu'),
          ask: q(
            'Lớp đồng Cu mỏng màu cam nâu phủ trên bề mặt tấm nền mạch điện.',
            'The thin orange-brown layer of copper Cu coating the circuit board base.'
          ),
          answer: 1,
          why: q(
            'Đồng Cu là đơn chất kim loại dẫn điện tốt, dùng làm các đường dẫn mạch.',
            'Copper Cu is a metal element that conducts electricity well for the tracks.'
          ),
          kind: 'cu'
        },
        {
          id: 'g5',
          label: q('Vụn sắt Fe', 'Scrap Fe'),
          ask: q(
            'Những mảnh vụn sắt Fe cho vào bồn nước thải để đẩy đồng ra khỏi dung dịch.',
            'Pieces of scrap iron Fe added to wastewater tanks to recover copper.'
          ),
          answer: 1,
          why: q(
            'Sắt Fe là đơn chất kim loại, có thể đẩy đồng ra khỏi dung dịch muối đồng.',
            'Iron Fe is a metal element that can displace copper from a copper salt solution.'
          ),
          kind: 'fe'
        },
        {
          id: 'g6',
          label: q('Muối CuCl₂', 'Salt CuCl₂'),
          ask: q(
            'Chất CuCl₂ sinh ra và tan trong nước thải sau khi phần đồng hở phản ứng.',
            'CuCl₂ formed and dissolved in the wastewater after exposed copper reacts.'
          ),
          answer: 0,
          why: q(
            'CuCl₂ tạo từ kim loại đồng và gốc chloride, là muối đồng tan trong nước.',
            'CuCl₂ combines copper with chloride and is a dissolved copper salt.'
          ),
          kind: 'cucl2'
        }
      ]
    }
  ];

  function drawTray(k) {
    var trayStroke = k === 'tray_color' ? '#2563eb' : '#64748b';
    var trayFill = k === 'tray_color' ? '#dbeafe' : '#cbd5e1';
    var liqFill = k === 'dilute' ? '#fef9c3' : '#fde68a';
    var g = '';
    g += '<rect x="30" y="64" width="144" height="72" rx="8" fill="' + trayFill + '" stroke="' + trayStroke + '" stroke-width="3"/>';
    g += '<rect x="36" y="76" width="132" height="54" rx="4" fill="' + liqFill + '"/>';
    /* Board cross-section: light green base, orange-brown copper, dark blue ink */
    g += '<rect x="52" y="110" width="100" height="12" fill="#86efac" stroke="#15803d" stroke-width="1"/>';
    g += '<rect x="52" y="103" width="100" height="7" fill="#d97706"/>';
    g += '<rect x="66" y="99" width="22" height="4" fill="#1e3a8a"/>';
    g += '<rect x="114" y="99" width="22" height="4" fill="#1e3a8a"/>';
    if (k === 'shake') {
      g += '<line x1="22" y1="98" x2="30" y2="98" stroke="#0284c7" stroke-width="3"/>';
      g += '<line x1="174" y1="98" x2="182" y2="98" stroke="#0284c7" stroke-width="3"/>';
      g += '<path d="M 54 88 Q 78 80 102 88 Q 126 96 150 88" stroke="#b45309" stroke-width="2.5" fill="none"/>';
    } else if (k === 'spray') {
      [70, 102, 134].forEach(function (x) {
        g += '<line x1="' + x + '" y1="30" x2="' + x + '" y2="72" stroke="#d97706" stroke-width="2.5" stroke-dasharray="4 3"/>';
      });
      g += '<rect x="54" y="22" width="96" height="10" rx="4" fill="#475569"/>';
    } else if (k === 'dilute') {
      g += '<path d="M 102 26 Q 112 42 102 50 Q 92 42 102 26 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.5"/>';
    } else if (k === 'label') {
      g += '<rect x="74" y="122" width="56" height="14" rx="2" fill="#ffffff" stroke="#475569" stroke-width="1.5"/>';
    }
    return g;
  }

  function drawScene(c) {
    var k = c.kind;
    var g = '<rect x="14" y="14" width="176" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>';
    if (k === 'tray_color' || k === 'still' || k === 'dilute' || k === 'shake' || k === 'spray' || k === 'label') {
      g += drawTray(k);
    } else if (k === 'fecl3') {
      g += '<rect x="44" y="42" width="116" height="96" rx="10" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>';
      g += '<rect x="52" y="66" width="100" height="64" rx="6" fill="#fde68a"/>';
    } else if (k === 'h2o') {
      g += '<path d="M 102 32 Q 134 78 102 128 Q 70 78 102 32 Z" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>';
    } else if (k === 'o2') {
      g += '<circle cx="80" cy="88" r="24" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
      g += '<circle cx="124" cy="88" r="24" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>';
    } else if (k === 'cu') {
      g += '<rect x="34" y="90" width="136" height="28" rx="4" fill="#86efac" stroke="#15803d" stroke-width="2"/>';
      g += '<rect x="34" y="72" width="136" height="18" rx="3" fill="#d97706" stroke="#92400e" stroke-width="2"/>';
    } else if (k === 'fe') {
      g += '<polygon points="48,116 84,82 108,116" fill="#64748b" stroke="#334155" stroke-width="2"/>';
      g += '<polygon points="94,116 126,76 156,116" fill="#94a3b8" stroke="#334155" stroke-width="2"/>';
    } else if (k === 'cucl2') {
      g += '<rect x="44" y="42" width="116" height="96" rx="10" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>';
      g += '<rect x="52" y="66" width="100" height="64" rx="6" fill="#a7f3d0"/>';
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
        shortVi = c.answer === 0 ? 'Chậm hơn' : (c.answer === 1 ? 'Vẫn thế' : 'Nhanh hơn');
        shortEn = c.answer === 0 ? 'Slower' : (c.answer === 1 ? 'Same' : 'Faster');
        body += '<rect class="found" x="218" y="14" width="168" height="148" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>';
        var bars = c.answer === 0 ? 1 : (c.answer === 1 ? 2 : 3);
        for (var j = 0; j < bars; j++) {
          body += '<rect x="' + (254 + j * 34) + '" y="' + (68 - j * 14) + '" width="24" height="' + (24 + j * 14) + '" rx="4" fill="#16a34a"/>';
        }
        body += t(302, 122, shortVi, shortEn, { size: 22, weight: 700, fill: '#14532d' });
      } else {
        shortVi = c.answer === 0 ? 'Muối' : (c.answer === 1 ? 'Kim loại' : 'Nhóm khác');
        shortEn = c.answer === 0 ? 'Salt' : (c.answer === 1 ? 'Metal' : 'Neither');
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
  KL.registerWidget('c8-circuit-etch/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

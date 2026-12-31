/* Widget: p8-fuel-gauge/lab — Phòng thử kim xăng (hai trò đoán trước) */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (lít|km|cm|m)(?![a-zà-ỹ])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (L|km|cm|m)(?![a-z])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }

  function marks(ids) {
    var ok = {}, lock = {};
    return {
      ok: ok, lock: lock,
      count: function () { return Object.keys(ok).length; },
      guess: function (id, right) {
        var out = { reopened: false, freed: false };
        if (ok[id] || lock[id]) return out;
        if (right) {
          ok[id] = true; out.freed = Object.keys(lock).length > 0;
          Object.keys(lock).forEach(function (k) { delete lock[k]; });
        } else {
          lock[id] = true;
          if (ids.every(function (k) { return ok[k] || lock[k]; })) {
            out.reopened = true;
            Object.keys(lock).forEach(function (k) { delete lock[k]; });
          }
        }
        return out;
      }
    };
  }

  var INK = '#0f172a', LINE = '#334155', SLATE = '#64748b',
    RED = '#dc2626', BLUE = '#2563eb', GREEN = '#15803d', AMBER = '#ea580c',
    FUEL = '#fef08a';

  function rect(x, y, w, h0, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h0 + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.8) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw) {
    return '<path d="' + d + '" fill="none" stroke="' + stroke + '" stroke-width="' + (sw || 2) + '" stroke-linecap="round"/>';
  }
  function checkMark(x, y) {
    return '<path d="M' + (x - 8) + ',' + y + ' L' + (x - 2) + ',' + (y + 7) + ' L' + (x + 9) + ',' + (y - 7) + '" fill="none" stroke="' + GREEN + '" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function crossMark(x, y) {
    return '<path d="M' + (x - 7) + ',' + (y - 7) + ' L' + (x + 7) + ',' + (y + 7) + ' M' + (x + 7) + ',' + (y - 7) + ' L' + (x - 7) + ',' + (y + 7) + '" fill="none" stroke="' + RED + '" stroke-width="3.6" stroke-linecap="round"/>';
  }

  /* Half-circle fuel dial: angleDeg from -65 (E) to +65 (F) */
  function fuelDial(cx, cy, r, angleDeg) {
    var rad = (angleDeg - 90) * Math.PI / 180;
    var nx = Math.round(cx + (r - 12) * Math.cos(rad));
    var ny = Math.round(cy + (r - 12) * Math.sin(rad));
    return '<path d="M' + (cx - r) + ',' + cy + ' A' + r + ',' + r + ' 0 0,1 ' + (cx + r) + ',' + cy + ' Z" fill="#ffffff" stroke="' + LINE + '" stroke-width="2.2"/>' +
      '<line x1="' + cx + '" y1="' + cy + '" x2="' + nx + '" y2="' + ny + '" stroke="' + RED + '" stroke-width="3.2" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="' + INK + '"/>' +
      KL.svg.t(cx - r + 14, cy + 20, 'E', 'E', { size: 22, weight: 800, fill: RED }) +
      KL.svg.t(cx + r - 14, cy + 20, 'F', 'F', { size: 22, weight: 800, fill: GREEN });
  }

  function tankPic(kind) {
    var border = kind === 'paint' ? RED : LINE;
    var s = rect(34, 48, 132, 98, '#ffffff', border, 3.2, 10) +
      rect(36, 98, 128, 46, FUEL, null, 0, 0) +
      '<ellipse cx="78" cy="98" rx="16" ry="10" fill="#ffffff" stroke="' + SLATE + '" stroke-width="2"/>' +
      path('M94,98 L138,76', INK, 2.5) +
      path('M134,62 L144,68 L134,74 L144,80 L134,86', AMBER, 2.4) +
      '<circle cx="138" cy="76" r="4.2" fill="' + RED + '"/>';
    if (kind === 'add1' || kind === 'add15') {
      s += rect(84, 16, 32, 24, '#e2e8f0', LINE, 1.8, 4) +
        path('M100,40 V86', AMBER, 3.2);
    } else if (kind === 'drive') {
      s += path('M26,32 H166', BLUE, 2.8) +
        '<polygon points="166,26 178,32 166,38" fill="' + BLUE + '"/>';
    } else if (kind === 'leak') {
      s += path('M100,146 V164', AMBER, 3) +
        '<circle cx="100" cy="166" r="4" fill="' + AMBER + '"/>';
    } else if (kind === 'bulb') {
      s += '<circle cx="100" cy="28" r="13" fill="#fef9c3" stroke="' + AMBER + '" stroke-width="2"/>';
    } else if (kind === 'paint') {
      s += rect(82, 18, 36, 18, RED, LINE, 1.6, 4);
    }
    return s;
  }

  function miniIcon(cx, cy, kind) {
    if (kind === 'slosh') {
      return path('M' + (cx - 12) + ',' + cy + ' Q' + (cx - 6) + ',' + (cy - 7) + ' ' + cx + ',' + cy + ' Q' + (cx + 6) + ',' + (cy + 7) + ' ' + (cx + 12) + ',' + cy, AMBER, 2.6);
    }
    if (kind === 'open') {
      return path('M' + (cx - 12) + ',' + cy + ' H' + (cx - 4) + ' M' + (cx + 4) + ',' + cy + ' H' + (cx + 12), BLUE, 2.6) +
        path('M' + (cx - 4) + ',' + cy + ' L' + (cx + 4) + ',' + (cy - 8), INK, 2.2);
    }
    if (kind === 'smell') {
      return path('M' + (cx - 6) + ',' + (cy + 8) + ' Q' + (cx - 10) + ',' + cy + ' ' + (cx - 6) + ',' + (cy - 8) + ' M' + (cx + 4) + ',' + (cy + 8) + ' Q' + cx + ',' + cy + ' ' + (cx + 4) + ',' + (cy - 8), RED, 2.4);
    }
    if (kind === 'reserve') {
      return rect(cx - 11, cy - 8, 22, 16, '#ffffff', LINE, 1.6, 3) + rect(cx - 9, cy + 1, 18, 6, FUEL, null, 0, 0);
    }
    if (kind === 'slow' || kind === 'dirty') {
      return '<path d="M' + (cx - 11) + ',' + (cy + 6) + ' A11,11 0 0,1 ' + (cx + 11) + ',' + (cy + 6) + '" fill="#ffffff" stroke="' + LINE + '" stroke-width="1.6"/>' +
        path('M' + cx + ',' + (cy + 6) + ' L' + (cx + 5) + ',' + (cy - 3), RED, 2.2);
    }
    return rect(cx - 10, cy - 8, 20, 16, '#e2e8f0', LINE, 1.4, 3);
  }

  var CMP_OPTS = [q('Cao hơn', 'Higher'), q('Gần như vẫn thế', 'Almost the same'), q('Thấp hơn', 'Lower')];
  var CMP_SHORT = [q('Cao hơn', 'Higher'), q('Vẫn thế', 'Same'), q('Thấp hơn', 'Lower')];

  function g1(id, kind, tagVi, tagEn, answer, ask, why) {
    return {
      id: id, game: 'cmp', kind: kind, tag: q(tagVi, tagEn),
      opts: CMP_OPTS, answer: answer, ask: ask, why: why
    };
  }
  var CMP_CASES = [
    g1('c1', 'add1', 'Thêm 1 lít', 'Add 1 L', 0,
      q('Giả sử đổ thêm 1 lít xăng vào bình mẫu đang còn 2 lít. Kim chỉ cao hơn, gần như vẫn thế, hay thấp hơn?',
        'Suppose 1 L of fuel is added to the baseline tank holding 2 L. Does the needle read higher, almost the same, or lower?'),
      q('Giả sử bình lên 3 lít: mặt xăng cao hơn nâng phao lên.', 'Supposed tank reaches 3 L: higher fuel lifts the float.')),
    g1('c2', 'drive', 'Chạy 50 km', 'Ride 50 km', 2,
      q('Giả sử chạy thêm 50 km mà không đổ xăng vào bình mẫu. Kim chỉ cao hơn, gần như vẫn thế, hay thấp hơn?',
        'Suppose the bike rides 50 km without refilling the baseline tank. Higher, almost the same, or lower?'),
      q('Giả sử xăng giảm còn ~1 lít: mực xăng tụt kéo phao xuống.', 'Supposed fuel drops to ~1 L: lower fuel lowers the float.')),
    g1('c3', 'leak', 'Rò nửa lít', 'Half-L leak', 2,
      q('Giả sử để qua đêm, ống xăng bị rò mất nửa lít khỏi bình mẫu. Kim chỉ cao hơn, gần như vẫn thế, hay thấp hơn?',
        'Suppose a hose leaks half a liter overnight from the baseline tank. Higher, almost the same, or lower?'),
      q('Giả sử chỉ còn 1,5 lít: mực xăng thấp hơn làm kim hạ xuống.', 'Supposed only 1.5 L remain: lower level drops the needle.')),
    g1('c4', 'bulb', 'Thay đèn xe', 'New bulb', 1,
      q('Giả sử thợ thay bóng đèn trước mới, bình xăng mẫu vẫn còn nguyên 2 lít. Kim chỉ cao hơn, vẫn thế, hay thấp hơn?',
        'Suppose a new headlight bulb is fitted while the baseline tank keeps 2 L. Higher, same, or lower?'),
      q('Giả sử vẫn ở mức 2 lít: thay đèn trước không đổi mực xăng.', 'Supposed still at 2 L: changing a bulb does not change fuel level.')),
    g1('c5', 'paint', 'Sơn vỏ bình', 'Paint tank', 1,
      q('Giả sử sơn lại vỏ ngoài bình xăng từ xanh sang đỏ, xăng bên trong giữ nguyên. Kim chỉ cao hơn, vẫn thế, hay thấp hơn?',
        'Suppose the outer tank is painted from blue to red with fuel unchanged. Higher, same, or lower?'),
      q('Giả sử vẫn mức giữa: màu sơn bên ngoài không làm phao lên xuống.', 'Supposed still halfway: outside paint does not move the float.')),
    g1('c6', 'add15', 'Thêm 1,5 lít', 'Add 1.5 L', 0,
      q('Giả sử bạn của ba đổ giùm thêm 1,5 lít xăng vào bình mẫu. Kim chỉ cao hơn, gần như vẫn thế, hay thấp hơn?',
        'Suppose a friend pours 1.5 L more fuel into the baseline tank. Higher, almost the same, or lower?'),
      q('Giả sử bình lên 3,5 lít: phao nổi cao gần tới vạch F.', 'Supposed tank reaches 3.5 L: float rises close to mark F.'))
  ];

  var OPT_ABC = [q('Ý A', 'Option A'), q('Ý B', 'Option B'), q('Ý C', 'Option C')];
  function g2(id, rows, answer, ask, why) {
    return { id: id, game: 'clue', rows: rows, opts: OPT_ABC, answer: answer, ask: ask, why: why };
  }
  var CLUE_CASES = [
    g2('s1', [
      ['other', 'Kim bị gãy trục', 'Broken needle'],
      ['slosh', 'Xăng sóng sánh', 'Sloshing fuel'],
      ['other', 'Bình bị thủng', 'Tank has leak']
    ], 1,
      q('Xe chạy qua đoạn ổ gà thì kim xăng cứ rung rung qua lại. Dấu này nói gì?',
        'When the bike hits potholes, the fuel needle jiggles back and forth. What does this clue say?'),
      q('Xăng trong bình sóng sánh lên xuống làm phao nhấp nhô theo.', 'Fuel sloshes inside the tank, bobbing the float up and down.')),
    g2('s2', [
      ['other', 'Xăng vừa chảy hết', 'Fuel drained out'],
      ['other', 'Phao tự chìm đáy', 'Float sank down'],
      ['open', 'Mạch hở, tắt dòng', 'Open circuit']
    ], 2,
      q('Vừa tắt máy rút chìa khoá ra, kim xăng liền nằm về vạch E dù bình còn đầy. Dấu này nói gì?',
        'Switching off and pulling the key drops the needle to E even with a full tank. What does this clue say?'),
      q('Tắt chìa khoá làm mạch hở, không còn dòng điện chạy lên đồng hồ.', 'Turning off the key opens the circuit, stopping current to the dial.')),
    g2('s3', [
      ['other', 'Xe vừa mới rửa', 'Bike just washed'],
      ['other', 'Kim xăng mới thay', 'New fuel dial'],
      ['smell', 'Xăng rò, tránh lửa', 'Leak, avoid fire']
    ], 2,
      q('Đứng gần xe đang tắt máy mà ngửi thấy mùi xăng rất nồng. Dấu này nói gì?',
        'Standing near a parked bike you smell strong gasoline fumes. What does this clue say?'),
      q('Xăng đang bay hơi hay rò ra, phải tránh xa lửa và báo người lớn ngay.', 'Fuel is evaporating or leaking; stay away from flames and tell an adult.')),
    g2('s4', [
      ['reserve', 'Còn phần dự trữ', 'Reserve fuel left'],
      ['other', 'Xe chạy không xăng', 'Runs without fuel'],
      ['other', 'Kim bị gắn ngược', 'Dial fitted wrong']
    ], 0,
      q('Kim đã chạm vạch đỏ gần chữ E mà xe vẫn chạy thêm được một đoạn tới cây xăng. Dấu này nói gì?',
        'The needle hits the red zone near E yet the vehicle still drives a stretch to a station. What does this clue say?'),
      q('Bình thường chừa sẵn một phần xăng dự trữ để người lái kịp ghé trạm.', 'Tanks usually leave a small reserve so the driver can reach a station.')),
    g2('s5', [
      ['slow', 'Kim chậm đỡ rung', 'Slow dial steadies'],
      ['other', 'Xăng chảy rất chậm', 'Fuel flows slowly'],
      ['other', 'Phao ngấm ướt dần', 'Float soaks slow']
    ], 0,
      q('Đổ xăng xong bật chìa khoá, kim đi lên từ từ chứ không nhảy vọt một cái. Dấu này nói gì?',
        'After refilling and turning the key, the needle climbs slowly instead of jumping. What does this clue say?'),
      q('Đồng hồ được làm cho kim đi chậm lại để khỏi rung lắc mạnh khi xe chạy.', 'The dial is built to move slowly so the needle does not bounce wildly.')),
    g2('s6', [
      ['other', 'Xăng chia hai tầng', 'Fuel in two layers'],
      ['dirty', 'Dải dây bị dơ', 'Dirty wire strip'],
      ['other', 'Bình bị móp ngoài', 'Tank dented outside']
    ], 1,
      q('Kim xăng cứ đi tới đúng một khoảng giữa là nhảy cóc vọt qua chỗ đó. Dấu này nói gì?',
        'Every time the needle reaches one middle spot, it skips right past it. What does this clue say?'),
      q('Chỗ đó trên dải dây cản điện bị dơ nên con trượt không chạm điện tốt.', 'That spot on the wire strip is dirty so the slider makes poor contact.'))
  ];

  var GAMES = [
    {
      id: 'cmp', task: 'p8kx-t1',
      name: q('Kim chỉ cao hơn hay thấp hơn?', 'Does the needle read higher or lower?'),
      rule: q('Mỗi ca giả sử đổi đúng một thứ so với xe mẫu (bình 4 lít đang còn 2 lít, kim ở giữa). Đoán kim cao hơn, vẫn thế, hay thấp hơn.',
        'Each supposed case changes one thing from the baseline bike (4 L tank with 2 L left, needle halfway). Predict higher, same, or lower.'),
      cases: CMP_CASES
    },
    {
      id: 'clue', task: 'p8kx-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc từng dấu hiệu quanh kim xăng và xe rồi chọn một trong ba ý A, B, C.',
        'Read each clue about the fuel gauge and bike, then pick Option A, B, or C.'),
      cases: CLUE_CASES
    }
  ];

  var NEED = 4;

  function drawCompare(c, done) {
    var s = '<rect width="400" height="256" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="208" y="10" width="184" height="162" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    s += tankPic(c.kind) + path('M200,14 V170', '#cbd5e1', 2);
    if (!done) {
      s += rect(244, 38, 112, 114, '#ffffff', SLATE, 2.2, 10, ' stroke-dasharray="6 4"') +
        KL.svg.t(300, 108, '?', '?', { size: 36, weight: 800, fill: RED });
    } else {
      var ang = c.answer === 0 ? 45 : c.answer === 1 ? 0 : -45;
      s += '<g class="found">' + fuelDial(300, 114, 62, ang) + '</g>';
    }
    s += KL.svg.t(100, 204, c.tag.vi, c.tag.en, { size: 22, weight: 700, fill: INK });
    if (!done) {
      s += KL.svg.t(300, 204, 'Kim chỉ sao?', 'Dial reads?', { size: 22, weight: 700, fill: BLUE });
    } else {
      var sh = CMP_SHORT[c.answer];
      var col = c.answer === 0 ? GREEN : c.answer === 1 ? BLUE : RED;
      s += '<g class="found">' + KL.svg.t(300, 204, sh.vi, sh.en, { size: 22, weight: 800, fill: col }) + '</g>';
    }
    return s;
  }

  function drawClue(c, done) {
    var s = '<rect width="400" height="280" rx="16" fill="#f1f5f9"/>';
    if (done) {
      s += '<rect class="best" x="6" y="' + (8 + 88 * c.answer) + '" width="388" height="88" rx="12" fill="#dcfce7" stroke="#16a34a" stroke-width="3"/>';
    }
    c.rows.forEach(function (row, i) {
      var yc = 52 + 88 * i;
      var col = done && i === c.answer ? GREEN : INK;
      s += KL.svg.t(22, yc + 8, 'ABC'[i], 'ABC'[i], { size: 22, weight: 800, fill: INK }) +
        miniIcon(56, yc, row[0]) +
        KL.svg.t(220, yc - 5, row[1], row[2], { size: 22, weight: 700, fill: col });
    });
    if (done) {
      s += '<g class="found">' + c.rows.map(function (_, i) {
        var yc = 52 + 88 * i;
        return i === c.answer ? checkMark(372, yc) : crossMark(372, yc);
      }).join('') + '</g>';
    }
    return s;
  }

  function draw(c, done) { return c.game === 'cmp' ? drawCompare(c, done) : drawClue(c, done); }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-fuel-gauge-w', '.p8kx .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8kx .wk-seg{flex-wrap:wrap}.p8kx .wk-seg button{min-height:46px;min-width:48px}.p8kx .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8kx'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) {
        return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) };
      });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [
        h('span.wk-label', null, [bi(label)]),
        h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))
      ]);
    }

    var pic = KL.svg.create(400, 280, {
      alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.')
    });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1],
      function (i) { return { pressed: st.game === i, label: GAMES[i].name }; },
      function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5],
      function (i) {
        var b = book[st.game], id = GAMES[st.game].cases[i].id;
        var m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '';
        var t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
        return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
      },
      function (i) {
        var g = st.game, id = GAMES[g].cases[i].id;
        st.at[g] = i;
        st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
      }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2],
      function (i) {
        var s = st.shown[st.game];
        return { pressed: !!s && s.pick === i, label: now().opts[i] };
      },
      function (i) {
        var g = st.game, c = now();
        if (st.shown[g]) { st.shown[g].late = true; return; }
        var right = i === c.answer;
        st.shown[g] = { id: c.id, pick: i, right: right, res: book[g].guess(c.id, right) };
        if (book[g].count() >= NEED) ctx.done(GAMES[g].task);
      }));
    wrap.appendChild(msg);

    function note() {
      var g = st.game, s = st.shown[g], n = book[g].count(), c = now();
      if (!s) return q('Đã đúng ' + n + ' trên ' + NEED + ' câu cần có.', 'Right so far: ' + n + ' of the ' + NEED + ' you need.');
      if (s.late) return q('Câu này đã hiện kết quả. Con chọn một câu khác nhé.', 'This one already shows its result. Pick another one.');
      if (s.old) return book[g].ok[s.id] ? join(q('Câu này con đã đoán đúng. ', 'You got this one right. '), c.why) : join(c.why, AGAIN);
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why),
        s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      var c = now();
      pic.setAttribute('viewBox', c.game === 'cmp' ? '0 0 400 256' : '0 0 400 280');
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(c.ask));
      pic.innerHTML = draw(c, !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('p8-fuel-gauge/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

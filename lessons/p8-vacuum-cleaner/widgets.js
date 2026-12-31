/* Widget: p8-vacuum-cleaner/lab — hai trò đoán trước rồi mới thấy kết quả. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    SLATE = '#475569', LINE = '#334155', BODY = '#e2e8f0', FLOOR = '#cbd5e1',
    AIR = '#3b82f6', DUST = '#92400e', AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (câu|lần|gang|cm|m|giây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (cases?|times?|cm|m|seconds?)(?![a-z²³])/g, '$1\u00a0$2');
  }
  function q(vi, en) { return { vi: nbVi(vi), en: nbEn(en) }; }
  function lab(x, y, vi, en, fill, size) {
    return KL.svg.t(x, y, nbVi(vi), nbEn(en), { size: size || 22, weight: 700, fill: fill || INK });
  }
  function rect(x, y, w, h, fill, stroke, sw, rx, extra) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' +
      (rx ? ' rx="' + rx + '"' : '') + ' fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.6) + '"' : '') + (extra || '') + '/>';
  }
  function path(d, stroke, sw, extra) {
    return '<path d="' + d + '" fill="none" stroke="' + (stroke || LINE) + '" stroke-width="' + (sw || 2) + '"' + (extra || '') + '/>';
  }
  function dot(cx, cy, r, fill, stroke, sw) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' +
      (stroke ? ' stroke="' + stroke + '" stroke-width="' + (sw || 1.3) + '"' : '') + '/>';
  }
  function arrow(x1, y1, x2, y2, col, w) {
    return KL.svg.arrow(x1, y1, x2, y2, col || AIR, w || 3.5);
  }

  /* Cross-section vacuum from LEFT to RIGHT: nozzle -> hose -> bin -> filter -> fan/motor -> exhaust */
  function vacScene(opts) {
    opts = opts || {};
    var s = rect(14, 14, 372, 150, '#f8fafc', LINE, 1.6, 8);
    s += rect(15, 144, 370, 19, FLOOR, null);
    var ny = opts.lifted ? 104 : 134;
    /* nozzle & hose on left */
    s += rect(28, ny, 28, 10, '#64748b', INK, 1.4, 2);
    s += path('M42,' + ny + ' Q44,82 108,82 H138', '#64748b', 10);
    s += path('M42,' + ny + ' Q44,82 108,82 H138', '#f1f5f9', 6);
    /* main body: bin (138..224), filter (224..234), fan/motor (234..322), exhaust (322..342) */
    s += rect(138, 46, 186, 86, BODY, INK, 1.8, 12);
    if (opts.openLid) {
      s += path('M148,46 L184,32', INK, 2.6);
      s += rect(148, 42, 34, 8, '#f8fafc', null);
    }
    /* dust bin interior + dust before filter */
    s += rect(144, 54, 78, 70, '#ffffff', SLATE, 1.2, 6);
    for (var d = 0; d < 6; d++) s += dot(154 + (d % 3) * 18, 104 + Math.floor(d / 3) * 11, 2.6, DUST, null);
    /* sparse air dots inside bin (never empty) */
    s += dot(160, 72, 2.2, AIR, null) + dot(196, 68, 2.2, AIR, null) + dot(182, 86, 2.2, AIR, null);
    /* dense outside air dots */
    [[24, 56], [34, 68], [26, 82], [68, 56], [84, 64], [74, 122], [92, 128]].forEach(function (p) {
      s += dot(p[0], p[1], 2.2, AIR, null);
    });
    /* filter (thick diagonal hatch) */
    var fCol = opts.cleanFilter ? '#ffffff' : '#94a3b8';
    s += rect(224, 54, 10, 70, fCol, INK, 1.6, 2);
    for (var fy = 60; fy <= 116; fy += 10) s += path('M224,' + fy + ' L234,' + (fy - 6), INK, 1.2);
    /* fan & motor (ALWAYS right of filter) */
    s += rect(252, 66, 52, 46, '#cbd5e1', INK, 1.5, 6);
    s += path('M244,60 V118', INK, 3.2) + dot(244, 89, 5, AMBER, INK, 1.2);
    /* exhaust on right */
    s += rect(324, 70, 14, 38, '#64748b', INK, 1.4, 3);
    if (opts.cloth) s += rect(328, 62, 20, 54, '#fca5a5', RED, 1.6, 6);
    if (opts.star) s += '<polygon points="278,34 281,42 289,42 283,47 285,55 278,50 271,55 273,47 267,42 275,42" fill="' + AMBER + '" stroke="' + INK + '" stroke-width="1"/>';
    if (opts.plug) s += path('M298,132 Q316,144 352,138', INK, 2) + rect(350, 126, 20, 16, '#ffffff', INK, 1.4, 3);
    if (opts.curtain) s += rect(22, 24, 12, 114, '#fde68a', AMBER, 1.6, 2);
    if (opts.ribbon) s += path('M64,98 Q56,118 46,128', RED, 3);
    if (opts.plate) s += rect(26, opts.plateDrop ? 138 : ny + 10, 32, 5, '#60a5fa', BLUE, 1.4, 1);
    if (opts.crumbs) {
      s += dot(32, 142, 2.6, DUST, null) + dot(42, 142, 2.6, DUST, null) + dot(52, 142, 2.6, DUST, null);
    }
    if (opts.warmOut) {
      s += arrow(342, 80, 376, 80, RED, 3.2) + arrow(342, 98, 376, 98, RED, 3.2);
    }
    /* airflow arrows LEFT -> RIGHT */
    if (opts.flow === 'strong') {
      s += arrow(22, 128, 36, 128, AIR, 3.6) + arrow(104, 82, 134, 82, AIR, 3.6) + arrow(340, 89, 378, 89, AIR, 3.6);
    } else if (opts.flow === 'mid') {
      s += arrow(106, 82, 132, 82, AIR, 2.8) + arrow(340, 89, 372, 89, AIR, 2.8);
    } else if (opts.flow === 'weak') {
      s += arrow(110, 82, 126, 82, SLATE, 2.2) + arrow(340, 89, 356, 89, SLATE, 2.2);
    }
    return s;
  }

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

  var G1_PICKS = [
    q('Mạnh hơn', 'Stronger'),
    q('Gần như vẫn thế', 'About the same'),
    q('Yếu hơn', 'Weaker')
  ];

  var GAMES = [
    {
      id: 'g1',
      task: 'p8hb-t1',
      name: q('Gió ở đầu hút mạnh hơn hay yếu hơn?', 'Is the airflow at the nozzle stronger or weaker?'),
      rule: q('Máy mẫu giả sử: quạt mức vừa, thùng đầy nửa, lọc hơi bám bụi, ống lành. Mỗi ca đổi một thứ.', 'Supposed baseline vacuum: medium fan, half-full bin, slightly dusty filter, intact hose. Each case changes one thing.'),
      cases: [
        {
          id: 'g1-1', opts: G1_PICKS, answer: 2,
          ask: q('Giả sử nắp thùng bụi của máy mẫu đậy hở một khe to.', 'Suppose the dust bin lid of the baseline vacuum is left ajar with a wide gap.'),
          why: q('Không khí ngoài lọt thẳng vào khe nắp nên chênh lệch áp suất ở đầu hút giảm mạnh.', 'Outside air leaks straight through the lid gap, dropping the pressure difference at the nozzle.'),
          draw: function (rev) {
            return vacScene({ openLid: true, flow: rev ? 'weak' : null });
          }
        },
        {
          id: 'g1-2', opts: G1_PICKS, answer: 0,
          ask: q('Giả sử chỉnh quạt của máy mẫu lên mức quay cao nhất.', 'Suppose the fan of the baseline vacuum is turned up to its highest speed.'),
          why: q('Quạt đẩy nhiều không khí ra cửa xả hơn nên áp suất trong máy hạ thấp hơn, gió vào mạnh hơn.', 'The faster fan pushes more air out the exhaust, lowering inner pressure so more air rushes in.'),
          draw: function (rev) {
            return vacScene({ flow: rev ? 'strong' : null });
          }
        },
        {
          id: 'g1-3', opts: G1_PICKS, answer: 0,
          ask: q('Giả sử lắp một tấm lọc mới tinh vào máy mẫu.', 'Suppose a brand-new clean filter is fitted into the baseline vacuum.'),
          why: q('Tấm lọc mới thông thoáng hơn nên không khí chạy xuyên qua máy nhanh hơn hẳn.', 'A brand-new filter lets air pass through far more freely, boosting airflow.'),
          draw: function (rev) {
            return vacScene({ cleanFilter: true, flow: rev ? 'strong' : null });
          }
        },
        {
          id: 'g1-4', opts: G1_PICKS, answer: 1,
          ask: q('Giả sử dán thêm một hình ngôi sao lên vỏ nhựa bên ngoài máy mẫu.', 'Suppose a star sticker is stuck onto the outer plastic shell of the baseline vacuum.'),
          why: q('Miếng dán trên vỏ không đổi tốc độ quạt hay đường đi của luồng không khí bên trong.', 'A sticker on the outer shell does not alter fan speed or the air path inside.'),
          draw: function (rev) {
            return vacScene({ star: true, flow: rev ? 'mid' : null });
          }
        },
        {
          id: 'g1-5', opts: G1_PICKS, answer: 1,
          ask: q('Giả sử rút phích rồi cắm máy mẫu sang ổ điện khác có cùng điện áp.', 'Suppose the baseline vacuum is moved to another wall socket with the same voltage.'),
          why: q('Cùng điện áp thì động cơ và cánh quạt quay như cũ nên luồng gió ở đầu hút vẫn thế.', 'At the same voltage the motor and fan run identically, keeping nozzle airflow the same.'),
          draw: function (rev) {
            return vacScene({ plug: true, flow: rev ? 'mid' : null });
          }
        },
        {
          id: 'g1-6', opts: G1_PICKS, answer: 2,
          ask: q('Giả sử cửa xả phía sau máy mẫu bị một chiếc khăn trùm kín gần hết.', 'Suppose a cloth covers nearly all of the exhaust vent at the back of the baseline vacuum.'),
          why: q('Không khí khó thoát ra cửa xả nên quạt không hạ thấp áp suất trong thùng được nhiều.', 'Blocking the exhaust traps air inside, so the fan cannot drop bin pressure as much.'),
          draw: function (rev) {
            return vacScene({ cloth: true, flow: rev ? 'weak' : null });
          }
        }
      ]
    },
    {
      id: 'g2',
      task: 'p8hb-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu quanh chiếc máy hút bụi rồi đoán xem dấu đó cho biết điều gì.', 'Read the clue around the vacuum cleaner and guess what it tells you.'),
      cases: [
        {
          id: 'g2-1', answer: 1,
          ask: q('Đưa tay ra sau cửa xả của máy đang chạy thấy luồng gió ấm thổi đều ra ngoài.', 'Holding a hand behind the running exhaust feels a steady stream of warm air blowing out.'),
          opts: [
            q('Máy đang tự đốt bụi thành khí nóng rồi đẩy ra sau', 'The machine burns dust into hot gas and blows it out'),
            q('Không khí đi qua máy ra cửa xả và mang nhiệt động cơ', 'Air flows through to the exhaust, carrying motor heat'),
            q('Gió phòng đang chạy ngược từ phía sau vào cửa xả', 'Room air is flowing backward from behind into the vent')
          ],
          why: q('Không khí chạy từ đầu hút xuyên qua máy ra cửa xả, đi qua động cơ nên mang theo hơi ấm.', 'Air travels from the nozzle through the machine to the exhaust, warming as it cools the motor.'),
          draw: function (rev) {
            return vacScene({ warmOut: rev, flow: rev ? 'mid' : null });
          }
        },
        {
          id: 'g2-2', answer: 2,
          ask: q('Đầu ống lỡ chạm tấm rèm vải mỏng thì rèm dính chặt vào miệng ống ngay.', 'When the nozzle touches a thin curtain, the fabric sticks tightly onto the mouth.'),
          opts: [
            q('Nhựa đầu ống có sẵn lớp keo hút riêng loại vải mỏng', 'The plastic nozzle has glue that grabs thin fabric'),
            q('Cánh quạt nằm ngay miệng ống đã kẹp lấy mép vải rèm', 'Fan blades sit right at the nozzle and pinch the cloth'),
            q('Không khí ngoài phòng có áp suất lớn hơn ép rèm vào ống', 'Higher-pressure room air presses the curtain onto the mouth')
          ],
          why: q('Áp suất trong ống thấp hơn ngoài phòng nên không khí trong phòng ép chặt tấm rèm vào miệng ống.', 'Lower pressure inside the hose lets higher-pressure room air press the curtain tightly against it.'),
          draw: function (rev) {
            return vacScene({ curtain: true, flow: rev ? 'weak' : null });
          }
        },
        {
          id: 'g2-3', answer: 2,
          ask: q('Mở kiểm tra thấy mặt trước tấm lọc xám đen bụi, còn mặt sau hướng về quạt vẫn trắng.', 'Inspecting the filter shows the front side grey with dust while the fan-facing back stays white.'),
          opts: [
            q('Cánh quạt nằm trước tấm lọc đã thổi ngược bụi ra trước', 'The fan sits ahead of the filter and blew dust forward'),
            q('Không khí không hề đi qua được tấm lọc nên phía sau sạch', 'No air crosses the filter at all, keeping the back clean'),
            q('Tấm lọc đã giữ hạt bụi ở phía trước và cho không khí qua', 'The filter trapped dust on the front while letting air pass')
          ],
          why: q('Luồng gió mang bụi tới mặt trước tấm lọc; bụi mắc lại, còn không khí sạch đi tiếp sang quạt.', 'Airflow brings dust to the front of the filter; dust stays there while clean air continues to the fan.'),
          draw: function (rev) {
            return vacScene({ flow: rev ? 'mid' : null });
          }
        },
        {
          id: 'g2-4', answer: 0,
          ask: q('Treo một dải giấy nhẹ gần miệng ống đang bật thì dải giấy ngả hẳn về phía ống.', 'A light paper strip held near the running nozzle bends sharply toward the mouth.'),
          opts: [
            q('Luồng không khí ngoài phòng đang chạy về phía miệng ống', 'Room air is flowing inward toward the nozzle mouth'),
            q('Đầu ống mang điện mạnh nên kéo nghiêng dải giấy lại gần', 'Strong static on the nozzle pulls the paper strip sideways'),
            q('Trọng lượng dải giấy nhẹ hơn không khí nên tự nghiêng vào', 'The paper is lighter than air so it tilts toward the pipe')
          ],
          why: q('Không khí ngoài phòng đang ùa vào vùng áp suất thấp trong ống nên đẩy dải giấy ngả theo.', 'Room air rushing into the lower-pressure hose pushes the light paper strip toward the mouth.'),
          draw: function (rev) {
            return vacScene({ ribbon: true, flow: rev ? 'strong' : null });
          }
        },
        {
          id: 'g2-5', answer: 0,
          ask: q('Nhấc đầu hút lên cao một gang cách mặt sàn thì mấy vụn bánh bên dưới nằm yên.', 'Lifting the nozzle a hand-span above the floor leaves the crumbs below sitting still.'),
          opts: [
            q('Không khí vào từ mọi phía nên luồng gió sát sàn đã yếu', 'Air enters from all sides, so airflow along the floor is weak'),
            q('Quạt tự ngừng quay ngay khi đầu hút rời khỏi mặt sàn', 'The fan switches off whenever the nozzle leaves the floor'),
            q('Vụn bánh trên sàn nặng lên đột ngột khi không có đầu hút đè', 'Crumbs suddenly grow heavier once the nozzle moves away')
          ],
          why: q('Khi nhấc cao, không khí tới từ mọi hướng nên chỗ sát sàn không còn luồng gió nhanh để cuốn bụi.', 'High off the floor, air arrives from all directions, leaving floor-level air too slow to lift crumbs.'),
          draw: function (rev) {
            return vacScene({ lifted: true, crumbs: true, flow: rev ? 'mid' : null });
          }
        },
        {
          id: 'g2-6', answer: 1,
          ask: q('Tắt công tắc máy một lúc thì tấm nhựa đang bịt miệng ống tự buông rơi xuống sàn.', 'A moment after switching off the vacuum, a plastic sheet sealing the mouth drops to the floor.'),
          opts: [
            q('Quạt quay ngược chiều đẩy mạnh tấm nhựa bật ra ngoài', 'The fan spins backward and shoots the sheet away'),
            q('Áp suất trong ống và ngoài phòng đã trở lại bằng nhau', 'Pressure inside the hose and outside room air equalised'),
            q('Tấm nhựa nóng lên nên trơn hơn và trượt khỏi miệng ống', 'The plastic warmed up, grew slippery, and slid off')
          ],
          why: q('Quạt dừng thì không khí cân bằng lại hai bên, không còn chênh lệch áp suất để ép tấm nhựa nữa.', 'Once the fan stops, air equalises on both sides, removing the pressure difference holding the sheet.'),
          draw: function (rev) {
            return vacScene({ plate: true, plateDrop: rev, flow: null });
          }
        }
      ]
    }
  ];

  var NEED = 4;

  function drawPicture(gi, c, done) {
    var inner = '<rect width="400" height="248" rx="16" fill="#f1f5f9"/>' + c.draw(done);
    if (done) {
      var badge = gi === 0 ? G1_PICKS[c.answer] : q('Đã xem dấu hiệu', 'Clue checked');
      var col = gi === 0 ? (c.answer === 0 ? GREEN : (c.answer === 2 ? RED : SLATE)) : BLUE;
      inner += '<g class="found">' +
        rect(36, 174, 328, 60, '#ffffff', col, 2, 10,
          gi === 0 ? ' class="badge" data-ans="' + c.answer + '"' : '') +
        lab(200, 200, badge.vi, badge.en, col, 22) +
        '</g>';
    } else {
      inner += lab(200, 200, 'Đoán trước rồi xem', 'Guess first to see', SLATE, 22);
    }
    return inner;
  }

  var AGAIN = q(' Con đoán đúng một câu mới rồi hãy quay lại câu này.', ' Get a new one right, then come back to this one.');
  var REOPEN = q(' Các câu còn lại đã mở lại, con bấm vào một câu để thử tiếp.', ' The remaining ones are open again. Press one to go on.');
  var FREED = q(' Câu đoán sai lúc trước đã mở lại.', ' The ones you missed are open again.');
  function join(a, b) { return b ? q(a.vi + b.vi, a.en + b.en) : a; }

  function mount(container, ctx) {
    var h = KL.ui.h, bi = KL.ui.bi, clear = KL.ui.clear;
    KL.ui.addStyle('p8-vacuum-cleaner-w', '.p8hb .kl-svg{max-width:460px;display:block;margin:.6rem auto}.p8hb .wk-seg{flex-wrap:wrap}.p8hb .wk-seg button{min-height:46px;min-width:48px}.p8hb .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.p8hb'), redraw = [];
    container.appendChild(wrap);

    function seg(role, label, values, look, press) {
      var btns = values.map(function (v) { return { v: v, was: '', el: h('button', { type: 'button', 'data-value': String(v), onclick: function () { press(v); render(); } }) }; });
      redraw.push(function () {
        btns.forEach(function (b) {
          var o = look(b.v), key = o.label.vi + '|' + o.label.en;
          b.el.setAttribute('aria-pressed', o.pressed ? 'true' : 'false');
          b.el.setAttribute('data-mark', o.mark || '');
          if (b.was !== key) { clear(b.el).appendChild(bi(o.label)); b.was = key; }
        });
      });
      return h('div.wk-group', null, [h('span.wk-label', null, [bi(label)]), h('div.wk-seg', { role: 'group', 'data-role': role }, btns.map(function (b) { return b.el; }))]);
    }

    var pic = KL.svg.create(400, 248, { alt: q('Hình của câu đang chọn. Kết quả chỉ hiện sau khi con đoán.', 'Picture for the chosen case. The result shows only after the guess.') });
    pic.setAttribute('data-role', 'picture');
    var rule = h('div.wk-readout', { 'data-role': 'rule' });
    var say = h('div.wk-readout', { 'data-role': 'ask' });
    var msg = h('div.wk-msg', { 'aria-live': 'polite', 'data-role': 'msg' });

    wrap.appendChild(seg('mode', q('Con chọn trò nào?', 'Which game?'), [0, 1], function (i) { return { pressed: st.game === i, label: GAMES[i].name }; }, function (i) { st.game = i; }));
    wrap.appendChild(seg('case', q('Câu số', 'Case'), [0, 1, 2, 3, 4, 5], function (i) {
      var b = book[st.game], id = GAMES[st.game].cases[i].id, m = b.ok[id] ? 'ok' : b.lock[id] ? 'lock' : '', t = String(i + 1) + (m === 'ok' ? ' ✓' : m ? ' ✗' : '');
      return { pressed: st.at[st.game] === i, mark: m, label: q(t, t) };
    }, function (i) {
      var g = st.game, id = GAMES[g].cases[i].id;
      st.at[g] = i;
      st.shown[g] = book[g].ok[id] || book[g].lock[id] ? { id: id, old: true } : null;
    }));
    wrap.appendChild(rule);
    wrap.appendChild(say);
    wrap.appendChild(pic);
    wrap.appendChild(seg('pick', q('Con đoán', 'Your guess'), [0, 1, 2], function (i) {
      var s = st.shown[st.game];
      return { pressed: !!s && s.pick === i, label: now().opts[i] };
    }, function (i) {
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
      return join(join(s.right ? q('Đúng. ', 'Right. ') : q('Chưa đúng. ', 'Not yet. '), c.why), s.right ? (s.res.freed ? FREED : null) : s.res.reopened ? REOPEN : AGAIN);
    }
    function render() {
      redraw.forEach(function (f) { f(); });
      clear(rule).appendChild(bi(GAMES[st.game].rule));
      clear(say).appendChild(bi(now().ask));
      pic.innerHTML = drawPicture(st.game, now(), !!st.shown[st.game]);
      clear(msg).appendChild(bi(note()));
    }
    render();
  }

  mount.model = { marks: marks, GAMES: GAMES, NEED: NEED };
  KL.registerWidget('p8-vacuum-cleaner/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

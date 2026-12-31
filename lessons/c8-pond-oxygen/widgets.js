/* Widget: c8-pond-oxygen/lab — hai trò đoán trước rồi mới thấy kết quả. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    SLATE = '#475569', LINE = '#334155', SKY = '#e0f2fe', NIGHT = '#1e293b',
    WATER = '#60a5fa', WATER_DK = '#2563eb', MUD = '#92400e', ALGAE = '#16a34a',
    AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (giờ|phút|câu|lần|m³|cm|kg|g)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (hours?|minutes?|cases?|times?|m³|cm|kg|g)(?![a-z²³])/g, '$1\u00a0$2');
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
  function fish(cx, cy, tiltUp) {
    var tf = tiltUp ? ' transform="rotate(-32 ' + cx + ' ' + cy + ')"' : '';
    return '<g' + tf + '>' +
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="12" ry="6" fill="#475569" stroke="' + INK + '" stroke-width="1.2"/>' +
      '<polygon points="' + (cx - 12) + ',' + cy + ' ' + (cx - 20) + ',' + (cy - 5) + ' ' + (cx - 20) + ',' + (cy + 5) + '" fill="#64748b"/>' +
      dot(cx + 6, cy - 2, 1.4, '#ffffff', null) +
      '</g>';
  }
  function o2Pair(cx, cy) {
    return dot(cx - 3, cy, 3.2, RED, '#ffffff', 0.8) + dot(cx + 3, cy, 3.2, RED, '#ffffff', 0.8);
  }
  function aerator(cx, cy, spin) {
    var s = path('M' + (cx - 18) + ',' + cy + ' H' + (cx + 18), INK, 3);
    s += dot(cx, cy, 5, '#cbd5e1', INK, 1.4);
    s += path('M' + cx + ',' + (cy - 12) + ' V' + (cy + 12), INK, 2.2);
    s += path('M' + (cx - 9) + ',' + (cy - 9) + ' L' + (cx + 9) + ',' + (cy + 9), INK, 2.2);
    if (spin) {
      s += dot(cx - 14, cy - 10, 3, '#ffffff', BLUE, 1) +
        dot(cx + 14, cy - 11, 3.2, '#ffffff', BLUE, 1) +
        dot(cx, cy - 16, 2.8, '#ffffff', BLUE, 1);
    }
    return s;
  }

  function pondScene(opts) {
    opts = opts || {};
    var sky = opts.night ? NIGHT : SKY;
    var s = rect(14, 14, 372, 150, sky, LINE, 1.6, 8);
    s += rect(15, 66, 370, 80, WATER, null);
    s += path('M15,66 H385', WATER_DK, 2.2);
    s += rect(15, 145, 370, 18, MUD, null);
    if (opts.night) s += dot(354, 34, 10, '#fef08a', null) + dot(359, 31, 9, NIGHT, null);
    else s += dot(354, 34, 11, AMBER, '#ea580c', 1.4);
    if (opts.aerator) s += aerator(196, 66, opts.spin !== false);
    if (opts.algae) {
      [[60, 84], [90, 94], [130, 82], [250, 86], [290, 96], [330, 84], [160, 100], [220, 92]].forEach(function (p) {
        s += dot(p[0], p[1], 3.2, ALGAE, null);
      });
    }
    if (opts.feed) {
      for (var i = 0; i < 9; i++) s += dot(76 + i * 28, 143, 3.5, '#78350f', null);
    }
    if (opts.fence) s += rect(36, 38, 62, 26, '#fb923c', LINE, 1.4, 3);
    if (opts.sign) s += path('M312,66 V34', LINE, 2.4) + rect(294, 22, 38, 18, '#fef3c7', LINE, 1.4, 3);
    if (opts.granules) {
      [[156, 136], [198, 138], [242, 136]].forEach(function (p) {
        s += dot(p[0], p[1], 5, '#ffffff', LINE, 1.2);
        if (opts.fizz) {
          s += dot(p[0] - 4, p[1] - 14, 2.5, '#ffffff', BLUE, 0.9) +
            dot(p[0] + 5, p[1] - 24, 2.5, '#ffffff', BLUE, 0.9) +
            dot(p[0], p[1] - 36, 2.2, '#ffffff', BLUE, 0.9);
        }
      });
    }
    if (opts.meter) {
      s += rect(46, 22, 54, 26, '#ffffff', BLUE, 1.6, 5) +
        path('M73,48 V104', SLATE, 2.2) + dot(73, 104, 4, BLUE, null);
    }
    var fishes = opts.fishes || [[112, 112, false], [274, 112, false]];
    fishes.forEach(function (f) { s += fish(f[0], f[1], f[2]); });
    if (opts.o2Count) {
      var pts = [[88, 90], [148, 106], [218, 92], [288, 104], [336, 90], [182, 122]];
      for (var k = 0; k < opts.o2Count && k < pts.length; k++) s += o2Pair(pts[k][0], pts[k][1]);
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
    q('Đỡ thiếu hơn', 'Less likely'),
    q('Gần như vẫn thế', 'About the same'),
    q('Dễ thiếu hơn', 'More likely')
  ];

  var GAMES = [
    {
      id: 'g1',
      task: 'c8ov-t1',
      name: q('Rạng sáng ao dễ thiếu oxygen hơn hay đỡ hơn?', 'At dawn, is the pond more or less likely to run low on oxygen?'),
      rule: q('Ao mẫu giả sử: cá vừa, tảo vừa, quạt chạy nửa đêm. Mỗi ca đổi đúng một thứ.', 'Supposed baseline pond: moderate fish, moderate algae, half-night aerator. Each case changes one thing.'),
      cases: [
        {
          id: 'g1-1', opts: G1_PICKS, answer: 0,
          ask: q('Giả sử ao mẫu chạy quạt nước suốt cả đêm thay vì chỉ nửa đêm.', 'Suppose the baseline pond runs its aerator all night instead of half the night.'),
          why: q('Cánh quạt đánh tung nước suốt đêm nên nhiều oxygen từ không khí tan vào nước hơn.', 'Splashing all night lets more oxygen from the air dissolve into the water.'),
          draw: function (rev) {
            return pondScene({ night: true, aerator: true, spin: true,
              fishes: [[116, 114, false], [268, 114, false]], o2Count: rev ? 6 : 0 });
          }
        },
        {
          id: 'g1-2', opts: G1_PICKS, answer: 2,
          ask: q('Giả sử đổ dư rất nhiều thức ăn, phần thừa chìm thối ở đáy ao.', 'Suppose far too much feed is dumped in and rots on the pond bottom.'),
          why: q('Thức ăn thừa phân huỷ ở đáy làm vi khuẩn đông lên và tiêu tốn thêm nhiều oxygen.', 'Rotting feed on the bed multiplies bacteria that use up much more oxygen.'),
          draw: function (rev) {
            return pondScene({ night: true, feed: true,
              fishes: rev ? [[118, 74, true], [270, 74, true]] : [[118, 110, false], [270, 110, false]], o2Count: rev ? 1 : 0 });
          }
        },
        {
          id: 'g1-3', opts: G1_PICKS, answer: 2,
          ask: q('Giả sử thả thêm gấp đôi số cá vào cùng một ao mẫu ấy.', 'Suppose twice as many fish are stocked into the same baseline pond.'),
          why: q('Số cá tăng gấp đôi nên lượng oxygen tiêu thụ qua hô hấp suốt đêm cũng tăng mạnh.', 'Twice as many fish breathe through the night and use up dissolved oxygen faster.'),
          draw: function (rev) {
            var fs = rev
              ? [[84, 74, true], [156, 76, true], [236, 74, true], [308, 76, true]]
              : [[84, 110, false], [156, 120, false], [236, 110, false], [308, 120, false]];
            return pondScene({ night: true, fishes: fs, o2Count: rev ? 1 : 0 });
          }
        },
        {
          id: 'g1-4', opts: G1_PICKS, answer: 1,
          ask: q('Giả sử sơn lại hàng rào gỗ trên bờ quanh ao cho mới.', 'Suppose the wooden fence along the bank is repainted.'),
          why: q('Màu hàng rào trên bờ không đổi lượng oxygen hoà tan hay hô hấp dưới nước.', 'Fence paint on the bank does not change dissolved oxygen or respiration in the pond.'),
          draw: function (rev) {
            return pondScene({ night: true, fence: true, fishes: [[118, 110, false], [270, 110, false]], o2Count: rev ? 3 : 0 });
          }
        },
        {
          id: 'g1-5', opts: G1_PICKS, answer: 1,
          ask: q('Giả sử dời tấm bảng ghi tên ao sang cắm ở bờ bên kia.', 'Suppose the pond nameplate sign is moved to the opposite bank.'),
          why: q('Vị trí tấm bảng trên bờ không tác động tới sinh vật hay lượng khí tan trong ao.', 'Moving a sign on the bank does not affect living things or dissolved gas in the pond.'),
          draw: function (rev) {
            return pondScene({ night: true, sign: true, fishes: [[118, 110, false], [270, 110, false]], o2Count: rev ? 3 : 0 });
          }
        },
        {
          id: 'g1-6', opts: G1_PICKS, answer: 0,
          ask: q('Giả sử thu bớt một nửa số cá trong ao đem bán.', 'Suppose half the fish in the pond are harvested and sold.'),
          why: q('Ít cá hơn nên cả đêm tổng lượng oxygen cá hô hấp giảm đi rõ rệt.', 'Fewer fish mean less oxygen is used by respiration through the night.'),
          draw: function (rev) {
            return pondScene({ night: true, fishes: [[196, 112, false]], o2Count: rev ? 5 : 0 });
          }
        }
      ]
    },
    {
      id: 'g2',
      task: 'c8ov-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc hiện tượng bên ao rồi đoán xem dấu hiệu đó cho biết điều gì.', 'Read the pond clue and guess what it tells you.'),
      cases: [
        {
          id: 'g2-1', answer: 1,
          ask: q('5 giờ sáng cả ao ngoi miệng sát mặt nước; 9 giờ nắng lên thì cá lặn hết.', 'At 5 am the pond gasps at the surface; by 9 am in sunlight the fish dive back down.'),
          opts: [
            q('Cá thích hóng gió lúc 5 giờ rồi xuống đáy tránh nóng', 'Fish enjoy 5 am air then dive to dodge heat'),
            q('Đêm oxygen xuống thấp, sáng có nắng tảo nhả lại oxygen', 'Oxygen drops overnight; in morning sun algae release it again'),
            q('Nước 9 giờ nặng hơn nên tự ép cả đàn cá chìm xuống đáy', 'Water at 9 am is heavier and pushes the fish down')
          ],
          why: q('Suốt đêm không có quang hợp nên rạng sáng ít oxygen; nắng lên tảo quang hợp nhả khí lại.', 'No photosynthesis overnight leaves dawn low in oxygen; sunlight lets algae release oxygen again.'),
          draw: function (rev) {
            return pondScene({ night: !rev, algae: true,
              fishes: rev ? [[116, 116, false], [268, 116, false]] : [[116, 74, true], [268, 74, true]], o2Count: rev ? 5 : 0 });
          }
        },
        {
          id: 'g2-2', answer: 0,
          ask: q('Viên trắng vừa chìm xuống nước đã thấy bọt khí li ti bám quanh và nổi lên.', 'White granules sink and tiny gas bubbles immediately form around them and rise.'),
          opts: [
            q('Phản ứng phân huỷ đang sinh ra khí oxygen mới', 'A breakdown reaction is making new oxygen gas'),
            q('Nước ao đang sôi nóng bốc hơi quanh từng viên trắng', 'Pond water is boiling into steam around each granule'),
            q('Viên trắng hút hết bọt không khí trên bờ kéo xuống đáy', 'The granules pull air bubbles from the bank to the bed')
          ],
          why: q('Viên gặp nước thả hydrogen peroxide rồi phân huỷ thành nước và khí oxygen tạo bọt li ti.', 'In water the granules release hydrogen peroxide, which breaks down into water and oxygen bubbles.'),
          draw: function (rev) {
            return pondScene({ night: true, granules: true, fizz: true, fishes: [[92, 112, false], [312, 112, false]], o2Count: rev ? 5 : 0 });
          }
        },
        {
          id: 'g2-3', answer: 0,
          ask: q('Sau khi rải viên trắng xuống ao, đo thấy pH của nước tăng lên rõ rệt.', 'After scattering white granules into the pond, measured water pH rises noticeably.'),
          opts: [
            q('Chất kiềm sodium carbonate trong viên đã tan ra nước', 'Alkaline sodium carbonate from the granules dissolved in water'),
            q('Khí oxygen vừa sinh ra làm nước chuyển sang tính kiềm', 'Fresh oxygen gas turned the pond water alkaline'),
            q('Cánh quạt nước quay nhanh đã tạo thêm chất kiềm mới', 'Spinning aerator blades created new alkaline matter')
          ],
          why: q('Viên gồm sodium carbonate giữ hydrogen peroxide; sodium carbonate tan làm nước kiềm hơn.', 'The granules contain sodium carbonate, which dissolves and makes the water more alkaline.'),
          draw: function (rev) {
            return pondScene({ night: true, granules: true, fizz: true, meter: true, fishes: [[296, 112, false]], o2Count: rev ? 3 : 0 });
          }
        },
        {
          id: 'g2-4', answer: 2,
          ask: q('Viên cũ để nơi ẩm ướt lâu ngày, thả vào nước hầu như không thấy sủi bọt.', 'Old granules kept in a damp place barely fizz at all when dropped into water.'),
          opts: [
            q('Nước ao hôm đó đặc quá nên bọt không thoát lên được', 'Pond water that day was too thick for bubbles to rise'),
            q('Viên cũ trở nên nặng hơn nên giữ chặt toàn bộ khí bên trong', 'Old granules grew heavier and trapped all gas inside'),
            q('Viên đã hút ẩm và phân huỷ mất phần lớn oxygen từ trước', 'Moisture broke down most of the oxygen before use')
          ],
          why: q('Gặp hơi ẩm lâu ngày, hydrogen peroxide trong viên đã tự phân huỷ gần hết trước khi rải.', 'With moisture over time, hydrogen peroxide inside already broke down before scattering.'),
          draw: function (rev) {
            return pondScene({ night: true, granules: true, fizz: false,
              fishes: rev ? [[102, 74, true], [300, 74, true]] : [[102, 112, false], [300, 112, false]], o2Count: 0 });
          }
        },
        {
          id: 'g2-5', answer: 2,
          ask: q('Nước quanh cánh quạt bắn trắng xoá, cả đàn cá kéo nhau tụ lại gần chỗ ấy.', 'Water splashes white around the aerator blades and fish gather closely there.'),
          opts: [
            q('Cánh quạt tự tách phân tử nước ra thành khí oxygen cho cá', 'The blades split water molecules into oxygen gas'),
            q('Cá tụ lại tránh bùn đáy vì tiếng quạt xua hết thức ăn', 'Fish gather there only because noise chases feed away'),
            q('Chỗ nước bị đánh tung có nhiều oxygen không khí tan vào hơn', 'Splashed water dissolves more oxygen from the air')
          ],
          why: q('Quạt nước đánh tung nước giúp không khí tiếp xúc rộng hơn nên oxygen tan vào chỗ ấy nhiều hơn.', 'Splashing mixes water with air over a larger area so more oxygen dissolves there.'),
          draw: function (rev) {
            return pondScene({ night: true, aerator: true, spin: true, fishes: [[154, 100, false], [238, 100, false]], o2Count: rev ? 6 : 0 });
          }
        },
        {
          id: 'g2-6', answer: 1,
          ask: q('Trưa nắng gắt, máy đo oxygen ở ao nhiều tảo báo mức rất cao.', 'At sunny midday, an oxygen meter in an algae-rich pond reads very high.'),
          opts: [
            q('Trưa nước ấm hơn nên tự giữ được nhiều khí oxygen hơn', 'Warmer midday water naturally holds more dissolved oxygen'),
            q('Có nắng mạnh nên tảo đang quang hợp nhả nhiều oxygen', 'Strong sunlight drives algae to photosynthesise and release oxygen'),
            q('Buổi trưa cá ngừng thở hoàn toàn nên oxygen không bị dùng', 'At noon fish stop breathing so no oxygen is used')
          ],
          why: q('Ban ngày có ánh nắng, tảo quang hợp mạnh và nhả nhiều oxygen hoà tan vào lớp nước mặt.', 'In strong daylight, algae photosynthesise briskly and release abundant oxygen into surface water.'),
          draw: function (rev) {
            return pondScene({ night: false, algae: true, meter: true, fishes: [[196, 116, false]], o2Count: rev ? 6 : 0 });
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
    KL.ui.addStyle('c8-pond-oxygen-w', '.c8ov .kl-svg{max-width:460px;display:block;margin:.6rem auto}.c8ov .wk-seg{flex-wrap:wrap}.c8ov .wk-seg button{min-height:46px;min-width:48px}.c8ov .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.c8ov'), redraw = [];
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
  KL.registerWidget('c8-pond-oxygen/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);

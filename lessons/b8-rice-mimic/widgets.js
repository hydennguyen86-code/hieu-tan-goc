/* Widget: b8-rice-mimic/lab — hai trò đoán trước rồi mới thấy kết quả. */
(function (root) {
  'use strict';
  var KL = root.KL;
  if (!KL || !KL.registerWidget) return;

  var INK = '#0f172a', BLUE = '#1d4ed8', GREEN = '#15803d', RED = '#dc2626',
    SLATE = '#475569', LINE = '#334155', SKY = '#e0f2fe', WATER = '#bae6fd',
    WATER_DK = '#38bdf8', MUD = '#92400e', RICE = '#22c55e', WEED = '#16a34a',
    AMBER = '#f59e0b';

  function nbVi(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (tuần|tháng|câu|lần|cm|m|hạt|cây)(?![a-zà-ỹ²³])/g, '$1\u00a0$2');
  }
  function nbEn(s) {
    return s.replace(/(\d) (?=\d{3}(?!\d))/g, '$1\u00a0')
      .replace(/(\d) (weeks?|months?|cases?|times?|cm|m|seeds?|plants?)(?![a-z²³])/g, '$1\u00a0$2');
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
  function riceClump(cx, by, h, yellow) {
    var col = yellow ? '#eab308' : RICE;
    return path('M' + cx + ',' + by + ' Q' + (cx - 10) + ',' + (by - h * 0.6) + ' ' + (cx - 14) + ',' + (by - h), col, 3.2) +
      path('M' + cx + ',' + by + ' L' + cx + ',' + (by - h - 4), col, 3.2) +
      path('M' + cx + ',' + by + ' Q' + (cx + 10) + ',' + (by - h * 0.6) + ' ' + (cx + 14) + ',' + (by - h), col, 3.2);
  }
  function weedClump(cx, by, h, panicle) {
    var s = path('M' + cx + ',' + by + ' Q' + (cx - 11) + ',' + (by - h * 0.6) + ' ' + (cx - 15) + ',' + (by - h), WEED, 4.2) +
      path('M' + cx + ',' + by + ' Q' + (cx - 11) + ',' + (by - h * 0.6) + ' ' + (cx - 15) + ',' + (by - h), '#ffffff', 1.3) +
      path('M' + cx + ',' + by + ' L' + cx + ',' + (by - h - 4), WEED, 4.2) +
      path('M' + cx + ',' + by + ' L' + cx + ',' + (by - h - 4), '#ffffff', 1.3) +
      path('M' + cx + ',' + by + ' Q' + (cx + 11) + ',' + (by - h * 0.6) + ' ' + (cx + 15) + ',' + (by - h), WEED, 4.2) +
      path('M' + cx + ',' + by + ' Q' + (cx + 11) + ',' + (by - h * 0.6) + ' ' + (cx + 15) + ',' + (by - h), '#ffffff', 1.3);
    if (panicle) {
      var ty = by - h - 18;
      s += path('M' + cx + ',' + (by - h - 2) + ' V' + ty, '#65a30d', 2.4) +
        dot(cx - 5, ty + 4, 2.8, '#84cc16', null) +
        dot(cx + 5, ty + 2, 2.8, '#84cc16', null) +
        dot(cx, ty - 2, 3, '#84cc16', null);
    }
    return s;
  }
  function collarInset(x, y, isRice) {
    var s = rect(x, y, 108, 92, '#ffffff', BLUE, 1.8, 10);
    s += rect(x + 44, y + 48, 20, 38, isRice ? RICE : WEED, LINE, 1.2, 2);
    s += path('M' + (x + 54) + ',' + (y + 48) + ' L' + (x + 86) + ',' + (y + 18), isRice ? RICE : WEED, 7);
    if (!isRice) s += path('M' + (x + 54) + ',' + (y + 48) + ' L' + (x + 86) + ',' + (y + 18), '#ffffff', 2);
    if (isRice) {
      s += '<polygon points="' + (x + 52) + ',' + (y + 48) + ' ' + (x + 56) + ',' + (y + 28) + ' ' + (x + 62) + ',' + (y + 48) + '" fill="#ffffff" stroke="' + INK + '" stroke-width="1.2"/>';
      s += path('M' + (x + 44) + ',' + (y + 50) + ' Q' + (x + 34) + ',' + (y + 44) + ' ' + (x + 40) + ',' + (y + 38), '#65a30d', 2.2);
      s += path('M' + (x + 64) + ',' + (y + 50) + ' Q' + (x + 74) + ',' + (y + 44) + ' ' + (x + 68) + ',' + (y + 38), '#65a30d', 2.2);
    }
    return s;
  }

  function fieldScene(opts) {
    opts = opts || {};
    var s = rect(14, 14, 372, 150, SKY, LINE, 1.6, 8);
    if (!opts.dry) {
      s += rect(15, 114, 370, 20, WATER, null);
      s += path('M15,114 H385', WATER_DK, 1.8);
    }
    s += rect(15, 134, 370, 29, MUD, null);
    if (opts.mound) {
      s += '<path d="M210,134 Q290,94 370,134 Z" fill="' + MUD + '"/>';
    }
    if (opts.sun) {
      s += dot(352, 34, 10, AMBER, '#ea580c', 1.3);
    }
    if (opts.flag) {
      s += path('M348,134 V46', LINE, 2.4) +
        '<polygon points="348,46 378,56 348,66" fill="' + opts.flag + '"/>';
    }
    if (opts.rake) {
      s += path('M346,134 L362,56', AMBER, 4) +
        path('M334,134 H358', LINE, 2.6);
    }
    if (opts.bag) {
      s += rect(38, 66, 56, 68, '#fef3c7', LINE, 1.6, 8);
      for (var bi = 0; bi < (opts.bag === 'dirty' ? 8 : 2); bi++) {
        s += dot(52 + (bi % 4) * 9, 86 + Math.floor(bi / 4) * 14, 2.8, opts.bag === 'dirty' ? '#78350f' : '#eab308', null);
      }
    }
    if (opts.seeds) {
      for (var si = 0; si < opts.seeds; si++) {
        s += dot(54 + si * 34, 146 + (si % 2) * 6, 3.2, '#451a03', null);
      }
    }
    (opts.rice || [[86, 54, false], [156, 54, false], [226, 54, false], [296, 54, false]]).forEach(function (r) {
      s += riceClump(r[0], r[3] || 134, r[1], r[2]);
    });
    (opts.weeds || []).forEach(function (w) {
      s += weedClump(w[0], w[3] || 134, w[1], w[2]);
    });
    if (opts.inset === 'rice') s += collarInset(264, 22, true);
    if (opts.inset === 'weed') s += collarInset(264, 22, false);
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
    q('Nhiều hơn', 'More weeds'),
    q('Gần như vẫn thế', 'About the same'),
    q('Ít hơn', 'Fewer weeds')
  ];

  var GAMES = [
    {
      id: 'g1',
      task: 'b8vc-t1',
      name: q('Vụ này cỏ lồng vực mọc nhiều hơn hay ít hơn?', 'Will barnyard grass grow more or less this season?'),
      rule: q('Ruộng mẫu giả sử: giống khá sạch, mặt ruộng bằng, nước mỏng, vụ trước ít cỏ sót. Mỗi ca đổi một thứ.', 'Supposed baseline plot: clean seed, level bed, thin water, few weeds left last crop. Each case changes one thing.'),
      cases: [
        {
          id: 'g1-1', opts: G1_PICKS, answer: 1,
          ask: q('Giả sử cắm lá cờ đỏ ở góc ruộng mẫu thay cho lá cờ xanh.', 'Suppose a red flag is placed at the corner of the baseline plot instead of a blue flag.'),
          why: q('Màu lá cờ ở góc ruộng không đổi lượng hạt cỏ hay lớp nước trên mặt bùn.', 'Flag colour at the corner does not change weed seeds or water depth on the mud.'),
          draw: function (rev) {
            return fieldScene({ flag: RED, weeds: rev ? [[190, 48, false]] : [] });
          }
        },
        {
          id: 'g1-2', opts: G1_PICKS, answer: 0,
          ask: q('Giả sử để mặt bùn ruộng mẫu hở không nước suốt mấy tuần đầu.', 'Suppose the mud of the baseline plot is left exposed with no water for the first weeks.'),
          why: q('Không có lớp nước phủ, nhiều hạt cỏ trong bùn gặp đủ khí và nắng nên nảy mầm mạnh.', 'Without a water layer, many buried weed seeds get air and light and sprout thickly.'),
          draw: function (rev) {
            return fieldScene({ dry: true, sun: true, weeds: rev ? [[118, 52, false], [190, 56, false], [260, 52, false], [330, 50, false]] : [] });
          }
        },
        {
          id: 'g1-3', opts: G1_PICKS, answer: 0,
          ask: q('Giả sử gieo bao thóc giống có lẫn nhiều hạt cỏ lồng vực.', 'Suppose the plot is sown with a seed bag mixed with many barnyard grass seeds.'),
          why: q('Hạt cỏ đi theo thóc giống rơi thẳng xuống ruộng nên cỏ mọc dày ngay từ đầu vụ.', 'Weed seeds ride in with the rice seed, so weeds sprout thickly from the start.'),
          draw: function (rev) {
            return fieldScene({ bag: 'dirty', weeds: rev ? [[122, 52, false], [192, 54, false], [262, 52, false], [326, 52, false]] : [] });
          }
        },
        {
          id: 'g1-4', opts: G1_PICKS, answer: 2,
          ask: q('Giả sử vụ trước nhổ sạch hết cỏ trước khi chúng kịp rụng hạt.', 'Suppose every weed was pulled last season before it could shed seeds.'),
          why: q('Không có đợt hạt mới rơi vào bùn nên nguồn hạt cỏ cho vụ này ít đi rõ rệt.', 'Stopping seed drop cuts the supply of weed seeds in the mud for this season.'),
          draw: function (rev) {
            return fieldScene({ rice: [[86, 58, false], [156, 58, false], [226, 58, false], [296, 58, false]], weeds: [] });
          }
        },
        {
          id: 'g1-5', opts: G1_PICKS, answer: 2,
          ask: q('Giả sử sàng kĩ bao thóc giống để nhặt bỏ hết hạt lạ trước khi gieo.', 'Suppose the rice seed is carefully winnowed to remove foreign seeds before sowing.'),
          why: q('Bỏ hạt lạ khỏi giống giúp không tự tay gieo thêm cỏ xuống ruộng.', 'Removing foreign seeds stops new weed seeds from being sown with the rice.'),
          draw: function (rev) {
            return fieldScene({ bag: 'clean', weeds: [] });
          }
        },
        {
          id: 'g1-6', opts: G1_PICKS, answer: 1,
          ask: q('Giả sử sơn lại cán chiếc cào cỏ từ màu nâu sang màu vàng.', 'Suppose the handle of the weeding rake is repainted from brown to yellow.'),
          why: q('Màu cán cào không tác động tới hạt cỏ, lớp nước hay cây lúa trong ruộng.', 'Rake handle paint has no effect on weed seeds, water depth, or rice plants.'),
          draw: function (rev) {
            return fieldScene({ rake: true, weeds: rev ? [[190, 48, false]] : [] });
          }
        }
      ]
    },
    {
      id: 'g2',
      task: 'b8vc-t2',
      name: q('Dấu này nói gì?', 'What does this clue say?'),
      rule: q('Đọc dấu hiệu ngoài ruộng rồi đoán xem dấu đó cho biết điều gì.', 'Read the field clue and guess what it tells you.'),
      cases: [
        {
          id: 'g2-1', answer: 0,
          ask: q('Lá cây có gân giữa màu trắng rõ, chỗ cổ lá trơn nhẵn không có màng trắng.', 'The leaf has a clear white midrib and a smooth collar with no white membrane.'),
          opts: [
            q('Đó là cây cỏ lồng vực chứ không phải cây lúa', 'This plant is barnyard grass, not rice'),
            q('Đó là giống lúa tốt đang sắp đẻ thêm nhiều nhánh', 'This is healthy rice about to tiller fast'),
            q('Đó là cây lúa bị thiếu nắng nên lá mất màng trắng', 'This is shaded rice that lost its white membrane')
          ],
          why: q('Cỏ lồng vực có gân giữa trắng rõ và cổ lá trơn, khác với lúa có màng trắng ở cổ lá.', 'Barnyard grass shows a white midrib and smooth collar, whereas rice has a white membrane.'),
          draw: function () {
            return fieldScene({ rice: [[86, 54, false], [156, 54, false]], weeds: [[210, 56, false]], inset: 'weed' });
          }
        },
        {
          id: 'g2-2', answer: 1,
          ask: q('Chỗ phiến lá gặp bẹ có mảnh màng trắng nhỏ dựng lên và hai tai lá có lông.', 'Where the blade meets the sheath sits a small upright white membrane and two hairy ears.'),
          opts: [
            q('Đó là cỏ lồng vực đang bắt đầu trổ bông cao', 'That is barnyard grass starting to head tall'),
            q('Đó là cây lúa thật, không nên nhổ nhầm', 'That is a real rice plant, do not pull it'),
            q('Đó là cây bị sâu cắn nên bẹ lá xơ thành lông', 'That is insect damage fraying the leaf sheath')
          ],
          why: q('Màng trắng dựng lên cùng hai tai lá có lông ở cổ lá là dấu nhận ra cây lúa.', 'An upright white membrane and two hairy auricles at the collar identify rice.'),
          draw: function () {
            return fieldScene({ rice: [[86, 54, false], [156, 54, false], [210, 54, false]], inset: 'rice' });
          }
        },
        {
          id: 'g2-3', answer: 1,
          ask: q('Quanh cụm cỏ lồng vực mọc dày, các khóm lúa bên cạnh thấp và vàng lá hơn.', 'Around a dense clump of barnyard grass, nearby rice clumps are shorter and yellower.'),
          opts: [
            q('Cỏ tiết chất độc giết ngay rễ lúa trong một đêm', 'The weed releases poison killing rice roots overnight'),
            q('Cỏ đang cạnh tranh mạnh ánh sáng và chất dinh dưỡng với lúa', 'The weed strongly competes with rice for light and nutrients'),
            q('Lúa tự thu thấp lại để nhường chỗ cho cỏ che nắng hộ', 'Rice stays short on purpose so the weed shades it')
          ],
          why: q('Cỏ và lúa chung một ruộng nên cỏ mọc dày sẽ giành ánh sáng, nước và chất dinh dưỡng của lúa.', 'Sharing the same plot, dense weeds take sunlight, water, and nutrients away from rice.'),
          draw: function (rev) {
            return fieldScene({ sun: true,
              rice: [[80, 44, true], [148, 38, true], [268, 38, true], [330, 56, false]],
              weeds: [[194, 62, false], [222, 60, false]] });
          }
        },
        {
          id: 'g2-4', answer: 2,
          ask: q('Đầu vụ nhìn thoáng thấy rất ít cỏ; một tháng sau bông cỏ lô nhô cao hơn cả ngọn lúa.', 'Early on few weeds are noticed; a month later weed heads rise above the rice tips.'),
          opts: [
            q('Hạt cỏ vừa bay từ ruộng khác tới và lớn vọt trong hai ngày', 'Weed seeds just blew in and shot up in two days'),
            q('Một số cây lúa gặp mưa lớn tự biến thành cỏ lồng vực', 'Some rice plants turned into barnyard grass after rain'),
            q('Cỏ đã mọc sẵn từ đầu vụ nhưng lẫn vào lúa nên khó nhìn ra', 'Weeds were there all along, blending in with young rice')
          ],
          why: q('Lúc non cỏ đứng thẳng và xanh rất giống lúa nên dễ bị bỏ sót; tới khi trổ bông mới lộ rõ.', 'Young weeds stand upright and green like rice, so they go unnoticed until heading.'),
          draw: function (rev) {
            return fieldScene({
              rice: [[76, 52, false], [142, 52, false], [210, 52, false], [278, 52, false], [336, 52, false]],
              weeds: rev ? [[110, 62, true], [178, 64, true], [246, 62, true]] : [[110, 50, false], [178, 50, false], [246, 50, false]]
            });
          }
        },
        {
          id: 'g2-5', answer: 2,
          ask: q('Vốc một nắm bùn ruộng sau khi gặt thấy lẫn rất nhiều hạt nhỏ màu nâu.', 'A handful of mud scooped after harvest holds many tiny brown seeds.'),
          opts: [
            q('Đó là hạt phân bón tự kết lại thành hạt nâu trong bùn', 'Those are fertiliser grains clumping into brown seeds'),
            q('Hạt này sẽ tan hết trong nước mưa nên vụ sau không còn cỏ', 'These seeds dissolve in rain so no weeds return next crop'),
            q('Cỏ vụ vừa rồi đã kịp rụng hạt nằm sẵn trong bùn cho vụ sau', 'Last crop weeds dropped seeds that wait in the mud for next season')
          ],
          why: q('Cỏ lồng vực rụng hàng vạn hạt xuống bùn trước khi gặt, tạo nguồn mầm cỏ cho các vụ tiếp theo.', 'Barnyard grass sheds thousands of seeds into mud before harvest, seeding future crops.'),
          draw: function () {
            return fieldScene({ dry: true, rice: [[92, 22, true], [192, 22, true], [292, 22, true]], seeds: 9 });
          }
        },
        {
          id: 'g2-6', answer: 0,
          ask: q('Chỗ luống có lớp nước mỏng hầu như ít mầm cỏ, còn mô đất nhô lên khỏi nước thì đầy cỏ.', 'Where thin water covers the mud few weeds sprout, yet a mud mound above water is thick with weeds.'),
          opts: [
            q('Lớp nước phủ mặt bùn đã kìm phần lớn hạt cỏ nảy mầm', 'The water layer over mud holds back most weed seeds from sprouting'),
            q('Mô đất nhô lên có nhiều phân bón hơn hẳn chỗ có nước', 'The raised mound always holds far more fertiliser than wet spots'),
            q('Nước cuốn hết cây lúa đi nên chỉ còn cỏ bám được trên mô đất', 'Water washed rice away leaving weeds only on the dry mound')
          ],
          why: q('Nước phủ mặt bùn hạn chế không khí chạm hạt cỏ nên phần lớn hạt bị kìm, còn chỗ đất hở cỏ mọc mạnh.', 'Water limits air reaching buried seeds so most stay suppressed, while exposed mud lets them sprout.'),
          draw: function () {
            return fieldScene({ mound: true,
              rice: [[76, 54, false], [142, 54, false]],
              weeds: [[252, 46, false, 118], [290, 50, false, 114], [326, 46, false, 120]] });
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
      var col = gi === 0 ? (c.answer === 2 ? GREEN : (c.answer === 0 ? RED : SLATE)) : BLUE;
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
    KL.ui.addStyle('b8-rice-mimic-w', '.b8vc .kl-svg{max-width:460px;display:block;margin:.6rem auto}.b8vc .wk-seg{flex-wrap:wrap}.b8vc .wk-seg button{min-height:46px;min-width:48px}.b8vc .wk-group{margin-top:.6rem}');
    var st = { game: 0, at: [0, 0], shown: [null, null] };
    var book = GAMES.map(function (g) { return marks(g.cases.map(function (c) { return c.id; })); });
    function now() { return GAMES[st.game].cases[st.at[st.game]]; }
    var wrap = h('div.b8vc'), redraw = [];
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
  KL.registerWidget('b8-rice-mimic/lab', mount);
})(typeof window !== 'undefined' ? window : globalThis);
